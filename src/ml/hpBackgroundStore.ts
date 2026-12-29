import { useEffect, useState } from 'react';
import { LiveHPWord2Vec, resolveHPWordIndex } from './hpWord2Vec';
import { LiveHPWordTransformer } from './hpWordTransformer';
import { decodeTopDimensions, getWordSimilarityPct, type DecodedDimension } from './dimensionDecoder';

export interface PairMetric {
  id: string;
  wordA: string;
  wordB: string;
  tag: string;
  expected: 'close' | 'far';
  simPct: number; // -100..+100
}

export interface TrainingCheckpoint {
  pct: number;
  label: string;
  pairs: PairMetric[];
  voldyPred: { word: string; pct: number };
  harryPred: { word: string; pct: number };
}

const TRACKED_PAIRS: Array<{
  id: string;
  wordA: string;
  wordB: string;
  tag: string;
  expected: 'close' | 'far';
}> = [
  { id: 'harry-hermione', wordA: 'הארי', wordB: 'הרמיוני', tag: 'חברים טובים', expected: 'close' },
  { id: 'james-lily', wordA: 'ג׳יימס', wordB: 'לילי', tag: 'הורים', expected: 'close' },
  { id: 'hedwig-fawkes', wordA: 'הדוויג', wordB: 'פוקס', tag: 'חיות קסומות', expected: 'close' },
  { id: 'harry-wand', wordA: 'הארי', wordB: 'שרביט', tag: 'ילד מול חפץ', expected: 'far' },
  { id: 'dumbledore-dementor', wordA: 'דמבלדור', wordB: 'סוהרסן', tag: 'אור מול אופל', expected: 'far' },
  { id: 'hedwig-voldy', wordA: 'הדוויג', wordB: 'וולדמורט', tag: 'ינשוף מול נבל', expected: 'far' },
];

const VOLDY_PROMPT = ['וולדמורט', 'שלף', 'שרביט', 'מול', 'הארי', 'וצעק'];
const HARRY_PROMPT = ['הארי', 'שלף', 'שרביט', 'מול', 'וולדמורט', 'וצעק'];

class HPBackgroundStore {
  public dim = 10;
  public w2v = new LiveHPWord2Vec(10);
  public tf = new LiveHPWordTransformer(10);

  public decodedDims: DecodedDimension[] = [];
  public dimsRevealed = false;
  public version = 0;
  public checkpoints: TrainingCheckpoint[] = [];
  public liveSnapshot: TrainingCheckpoint;

  private started = false;
  private listeners = new Set<() => void>();
  private trainTimer: number | null = null;
  private capturedMilestones = new Set<number>();

  constructor() {
    this.liveSnapshot = this.buildSnapshot(0, 'התחלה 0%');
    this.checkpoints = [this.liveSnapshot];
  }

  private buildSnapshot(pct: number, label: string): TrainingCheckpoint {
    const pairs: PairMetric[] = TRACKED_PAIRS.map((p) => {
      const idxA = Math.max(0, resolveHPWordIndex(p.wordA));
      const idxB = Math.max(0, resolveHPWordIndex(p.wordB));
      return {
        ...p,
        simPct: getWordSimilarityPct(this.w2v, idxA, idxB),
      };
    });

    const vSnaps = this.tf.inspectPrompt(VOLDY_PROMPT);
    const vTop = vSnaps[3]?.topPreds[0];
    const voldyPred = {
      word: vTop?.word ?? '...',
      pct: Math.round((vTop?.prob ?? 0) * 100),
    };

    const hSnaps = this.tf.inspectPrompt(HARRY_PROMPT);
    const hTop = hSnaps[3]?.topPreds[0];
    const harryPred = {
      word: hTop?.word ?? '...',
      pct: Math.round((hTop?.prob ?? 0) * 100),
    };

    return { pct, label, pairs, voldyPred, harryPred };
  }

  public setDim(newDim: number) {
    const clamped = Math.max(2, Math.min(32, Math.round(newDim)));
    if (clamped === this.dim) return;
    if (this.trainTimer !== null) {
      window.clearTimeout(this.trainTimer);
      this.trainTimer = null;
    }
    this.dim = clamped;
    this.w2v = new LiveHPWord2Vec(clamped);
    this.tf = new LiveHPWordTransformer(clamped);
    this.decodedDims = [];
    this.dimsRevealed = false;
    this.started = false;
    this.capturedMilestones = new Set([0]);
    const snap0 = this.buildSnapshot(0, 'התחלה 0%');
    this.liveSnapshot = snap0;
    this.checkpoints = [snap0];
    this.emit();
  }

  public resetToRandom() {
    if (this.trainTimer !== null) {
      window.clearTimeout(this.trainTimer);
      this.trainTimer = null;
    }
    this.w2v.reset();
    this.tf.reset();
    this.decodedDims = [];
    this.dimsRevealed = false;
    this.started = false;
    this.capturedMilestones = new Set([0]);
    const snap0 = this.buildSnapshot(0, 'התחלה 0%');
    this.liveSnapshot = snap0;
    this.checkpoints = [snap0];
    this.emit();
  }

  public startLiveTraining(resetFirst = false) {
    if (this.trainTimer !== null) {
      window.clearTimeout(this.trainTimer);
      this.trainTimer = null;
    }
    if (resetFirst) {
      this.w2v.reset();
      this.tf.reset();
      this.decodedDims = [];
      this.dimsRevealed = false;
    }
    this.started = true;
    this.capturedMilestones = new Set([0]);
    const snap0 = this.buildSnapshot(0, 'התחלה 0%');
    this.liveSnapshot = snap0;
    this.checkpoints = [snap0];
    this.emit();
    this.scheduleUnifiedStep();
  }

  public ensureTrained() {
    if (!this.started) {
      this.startLiveTraining(false);
    }
  }

  private emit() {
    this.version += 1;
    this.listeners.forEach((fn) => fn());
  }

  public subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private scheduleUnifiedStep() {
    const step = () => {
      const wDone = this.w2v.epoch >= this.w2v.maxEpochs;
      const tDone = this.tf.epoch >= this.tf.maxEpochs;

      if (!wDone) {
        this.w2v.trainEpochs(Math.min(2, this.w2v.maxEpochs - this.w2v.epoch));
      }
      if (!tDone) {
        this.tf.trainEpochs(Math.min(2, this.tf.maxEpochs - this.tf.epoch));
      }

      const pct = Math.round((this.w2vPct + this.tfPct) / 2);
      const nowDone = this.w2v.epoch >= this.w2v.maxEpochs && this.tf.epoch >= this.tf.maxEpochs;

      if (nowDone) {
        this.decodedDims = decodeTopDimensions(this.w2v, 10);
      }

      const snap = this.buildSnapshot(pct, nowDone ? 'סיום 100%' : `${pct}%`);
      this.liveSnapshot = snap;

      for (const m of [30, 65, 100]) {
        if (pct >= m && !this.capturedMilestones.has(m)) {
          this.capturedMilestones.add(m);
          const label = m === 100 ? 'סיום 100%' : `${m}%`;
          this.checkpoints = [...this.checkpoints, { ...snap, pct: m, label }];
        }
      }

      this.emit();

      if (!nowDone) {
        this.trainTimer = window.setTimeout(step, 55);
      } else {
        this.trainTimer = null;
      }
    };

    this.trainTimer = window.setTimeout(step, 45);
  }

  public setDimsRevealed(revealed: boolean) {
    this.dimsRevealed = revealed;
    this.emit();
  }

  public retrainW2V() {
    this.startLiveTraining(true);
  }

  public retrainTF() {
    this.startLiveTraining(true);
  }

  public get w2vReady(): boolean {
    return this.w2v.epoch >= this.w2v.maxEpochs && this.decodedDims.length > 0;
  }

  public get tfReady(): boolean {
    return this.tf.epoch >= this.tf.maxEpochs;
  }

  public get isTraining(): boolean {
    return this.started && (!this.w2vReady || !this.tfReady);
  }

  public get hasStarted(): boolean {
    return this.started;
  }

  public get w2vPct(): number {
    return Math.round((this.w2v.epoch / this.w2v.maxEpochs) * 100);
  }

  public get tfPct(): number {
    return Math.round((this.tf.epoch / this.tf.maxEpochs) * 100);
  }
}

export const hpStore = new HPBackgroundStore();

export function useHPModels(autoEnsure = false) {
  const [, setTick] = useState(hpStore.version);

  useEffect(() => {
    if (autoEnsure) {
      hpStore.ensureTrained();
    }
    return hpStore.subscribe(() => setTick(hpStore.version));
  }, [autoEnsure]);

  return {
    dim: hpStore.dim,
    setDim: (d: number) => hpStore.setDim(d),
    w2v: hpStore.w2v,
    tf: hpStore.tf,
    decodedDims: hpStore.decodedDims,
    dimsRevealed: hpStore.dimsRevealed,
    setDimsRevealed: (v: boolean) => hpStore.setDimsRevealed(v),
    w2vReady: hpStore.w2vReady,
    tfReady: hpStore.tfReady,
    w2vPct: hpStore.w2vPct,
    tfPct: hpStore.tfPct,
    w2vLoss: hpStore.w2v.loss,
    tfLoss: hpStore.tf.loss,
    w2vRun: hpStore.w2v.runNumber,
    tfRun: hpStore.tf.runNumber,
    isTraining: hpStore.isTraining,
    hasStarted: hpStore.hasStarted,
    liveSnapshot: hpStore.liveSnapshot,
    checkpoints: hpStore.checkpoints,
    resetToRandom: () => hpStore.resetToRandom(),
    startLiveTraining: (resetFirst = false) => hpStore.startLiveTraining(resetFirst),
    retrainW2V: () => hpStore.retrainW2V(),
    retrainTF: () => hpStore.retrainTF(),
  };
}
