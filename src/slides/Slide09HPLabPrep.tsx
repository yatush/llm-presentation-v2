import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Cpu,
  EyeOff,
  Play,
  RefreshCw,
  RotateCcw,
  Target,
  Zap,
} from 'lucide-react';
import { HP_TRAIN_META } from '../data/harryPotterCorpusData';
import { useHPModels, type PairMetric } from '../ml/hpBackgroundStore';

/**
 * Visualizes the TRUE 10-feature distance between two words:
 * higher similarity (+100%) pulls the two word pills close together in the center;
 * lower/negative similarity (-100%) pushes them far apart to the edges!
 */
const PairDistanceRail: React.FC<{ pair: PairMetric }> = ({ pair }) => {
  // Map simPct (-100..+100) to a gap percentage (0% = touching, 100% = far apart)
  const closeness = Math.max(0, Math.min(1, (pair.simPct + 100) / 200));
  // Each pill moves inward by up to 34% from its edge when simPct approaches +100%
  const insetPct = Math.round(closeness * 31);
  const isClose = pair.simPct >= 45;
  const isFar = pair.simPct <= 10;

  return (
    <div className="px-3 py-1.5 rounded-2xl bg-[#07090F] border border-slate-800 space-y-1">
      <div className="flex items-center justify-between text-[11px]">
        <div className="flex items-center gap-1.5">
          <span
            className={`w-2 h-2 rounded-full ${
              pair.expected === 'close' ? 'bg-emerald-400' : 'bg-rose-400'
            }`}
          />
          <span className="font-black text-slate-200">
            {pair.wordA} ↔ {pair.wordB}
          </span>
          <span className="text-[10px] font-bold text-slate-500">({pair.tag})</span>
        </div>

        <span
          dir="ltr"
          className={`font-mono font-black text-xs ${
            isClose ? 'text-emerald-300' : isFar ? 'text-rose-300' : 'text-amber-300'
          }`}
        >
          {pair.simPct > 0 ? `+${pair.simPct}` : pair.simPct}%
        </span>
      </div>

      {/* Physical distance rail: pills slide closer together or push farther apart */}
      <div className="relative h-6 rounded-xl bg-slate-900/90 border border-slate-800/90 overflow-hidden flex items-center">
        {/* Connecting line between the two pills */}
        <div
          className={`absolute top-1/2 -translate-y-1/2 h-0.5 transition-all duration-200 ${
            isClose ? 'bg-emerald-400/70' : isFar ? 'bg-rose-400/45' : 'bg-amber-400/50'
          }`}
          style={{
            left: `${insetPct + 10}%`,
            right: `${insetPct + 10}%`,
          }}
        />

        {/* Word A pill (starts on right side) */}
        <span
          className={`absolute px-2 py-0.5 rounded-lg text-[11px] font-black border transition-all duration-200 ${
            pair.expected === 'close'
              ? 'bg-sky-950/90 border-sky-400/60 text-sky-100'
              : 'bg-slate-800/95 border-slate-600 text-slate-100'
          }`}
          style={{ right: `${insetPct + 2}%` }}
        >
          {pair.wordA}
        </span>

        {/* Word B pill (starts on left side) */}
        <span
          className={`absolute px-2 py-0.5 rounded-lg text-[11px] font-black border transition-all duration-200 ${
            pair.expected === 'close'
              ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-100'
              : 'bg-rose-950/90 border-rose-400/60 text-rose-100'
          }`}
          style={{ left: `${insetPct + 2}%` }}
        >
          {pair.wordB}
        </span>
      </div>
    </div>
  );
};

export const Slide09HPLabPrep: React.FC = () => {
  const {
    dim,
    setDim,
    w2vReady,
    tfReady,
    w2vPct,
    tfPct,
    w2vRun,
    isTraining,
    liveSnapshot,
    checkpoints,
    resetToRandom,
    startLiveTraining,
  } = useHPModels(false);

  const [selectedCheckpointIdx, setSelectedCheckpointIdx] = useState<number | null>(null);
  const [dimInput, setDimInput] = useState<string>(String(dim));

  useEffect(() => {
    setDimInput(String(dim));
  }, [dim]);

  const applyDim = (val: number) => {
    if (isTraining) return;
    const clamped = Math.max(2, Math.min(32, Math.round(val)));
    setSelectedCheckpointIdx(null);
    setDim(clamped);
    setDimInput(String(clamped));
  };

  const bothReady = w2vReady && tfReady;
  const totalPct = Math.round((w2vPct + tfPct) / 2);

  useEffect(() => {
    if (isTraining) {
      setSelectedCheckpointIdx(null);
    }
  }, [isTraining]);

  const activeSnap =
    selectedCheckpointIdx !== null && checkpoints[selectedCheckpointIdx]
      ? checkpoints[selectedCheckpointIdx]
      : liveSnapshot;

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 animate-slide-up">
      {/* Top 4-Step Pipeline */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-right">
        <div className="p-2.5 rounded-2xl bg-[#0E1320] border border-cyan-500/35 space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-black text-cyan-300">
            <BookOpen className="w-3.5 h-3.5" />
            <span>1. אוספים טקסט</span>
          </div>
          <p className="text-[11px] text-slate-200 leading-snug font-semibold">
            <strong className="text-white">{HP_TRAIN_META.sentences.toLocaleString()} משפטים</strong> על הארי פוטר ({HP_TRAIN_META.vocabSize} מילים) — בלי שום מילון ידני.
          </p>
        </div>

        <div className="p-2.5 rounded-2xl bg-[#0E1320] border border-amber-500/35 space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-black text-amber-300">
            <EyeOff className="w-3.5 h-3.5" />
            <span>2. מסתירים מילה</span>
          </div>
          <p className="text-[11px] text-slate-200 leading-snug font-semibold">
            מסתירים מילה (<strong className="text-amber-200">"נשלח לבית [???]"</strong>) ומכריחים את המחשב לנחש!
          </p>
        </div>

        <div className="p-2.5 rounded-2xl bg-[#0E1320] border border-emerald-500/35 space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-black text-emerald-300">
            <RefreshCw className="w-3.5 h-3.5" />
            <span>3. טועים ומתקנים</span>
          </div>
          <p className="text-[11px] text-slate-200 leading-snug font-semibold">
            מתחילים מ<strong className="text-rose-300">כרטיסים אקראיים לגמרי</strong> ומעדכנים את 10 התכונות בכל כרטיס + 3 הקומות!
          </p>
        </div>

        <div className="p-2.5 rounded-2xl bg-[#0E1320] border border-violet-500/35 space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-black text-violet-300">
            <Target className="w-3.5 h-3.5" />
            <span>4. איך מודדים?</span>
          </div>
          <p className="text-[11px] text-slate-200 leading-snug font-semibold">
            עוקבים אחרי <strong className="text-violet-200">המרחקים האמיתיים בין זוגות</strong> ואחרי ניחושי 3 הקומות בזמן אמת!
          </p>
        </div>
      </div>

      {/* Main Split: Live True 10D Pair Distances (7 cols) | Live 3-Floor Predictions + Scale (5 cols) */}
      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        {/* Right side (RTL): 6 True Pair-Distance Rails + Interactive Checkpoint Bar */}
        <div className="md:col-span-7 p-3 rounded-3xl bg-[#0E1320] border-2 border-emerald-400/40 flex flex-col justify-between gap-2 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-300 shrink-0" />
              <span className="text-xs md:text-sm font-black text-white">
                מרחקים אמיתיים ({dim} תכונות) — ריצה #{w2vRun} ({activeSnap.label})
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-[10px] font-bold">
              <span className="inline-flex items-center gap-1 text-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                אמורים להתקרב
              </span>
              <span className="inline-flex items-center gap-1 text-rose-300">
                <span className="w-2 h-2 rounded-full bg-rose-400" />
                אמורים להתרחק
              </span>
            </div>
          </div>

          {/* 2x3 Grid of Live Sliding Distance Rails */}
          <div className="flex-1 min-h-0 grid grid-cols-1 sm:grid-cols-2 gap-2 content-center">
            {activeSnap.pairs.map((p) => (
              <PairDistanceRail key={p.id} pair={p} />
            ))}
          </div>

          {/* Interactive Progress Bar with Clickable Checkpoints (0% -> 30% -> 65% -> 100%) */}
          <div className="space-y-1.5">
            <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-l from-emerald-400 to-cyan-400 transition-all duration-150"
                style={{ width: `${activeSnap.pct}%` }}
              />
            </div>

            <div className="flex items-center justify-between gap-1.5">
              {checkpoints.map((cp, idx) => {
                const isViewing =
                  (selectedCheckpointIdx === null && idx === checkpoints.length - 1) ||
                  selectedCheckpointIdx === idx;
                return (
                  <button
                    key={`${cp.pct}-${idx}`}
                    type="button"
                    disabled={isTraining}
                    onClick={() => setSelectedCheckpointIdx(idx)}
                    className={`flex-1 px-2 py-1 rounded-lg text-[11px] font-black border transition cursor-pointer disabled:cursor-default ${
                      isViewing
                        ? 'bg-amber-400 text-slate-950 border-amber-200'
                        : 'bg-[#07090F] text-slate-300 border-slate-700 hover:border-slate-500'
                    }`}
                  >
                    {cp.label}
                  </button>
                );
              })}
              {checkpoints.length < 4 && (
                <span className="text-[10px] font-bold text-slate-500 px-2">
                  לחצו "הפעל אימון חי" לראות את הזוגות מתקרבים ומתרחקים (0% ← 100%)
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Left side (RTL): Live 3-Floor Spell Predictions + Gemini Scale */}
        <div className="md:col-span-5 flex flex-col justify-between gap-2.5">
          {/* Live 3-Floor Predictions */}
          <div className="flex-1 p-3.5 rounded-3xl bg-[#0E1320] border border-slate-700/90 flex flex-col justify-between gap-2">
            <div className="text-xs font-black text-amber-300">
              ניחוש 3 הקומות בנקודה זו ({activeSnap.label}):
            </div>

            <div className="space-y-2.5 my-auto">
              <div className="p-3 rounded-2xl bg-[#07090F] border border-rose-500/30 space-y-1">
                <div className="text-[11px] font-bold text-slate-400">
                  "וולדמורט שלף שרביט מול הארי וצעק..."
                </div>
                <div className="flex items-center justify-between">
                  <span
                    className={`text-base font-black ${
                      activeSnap.voldyPred.word === 'אבדה' ? 'text-emerald-300' : 'text-rose-300'
                    }`}
                  >
                    "{activeSnap.voldyPred.word}"
                  </span>
                  <span dir="ltr" className="text-xs font-mono font-black text-amber-300">
                    {activeSnap.voldyPred.pct}%
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-[#07090F] border border-sky-500/30 space-y-1">
                <div className="text-[11px] font-bold text-slate-400">
                  "הארי שלף שרביט מול וולדמורט וצעק..."
                </div>
                <div className="flex items-center justify-between">
                  <span
                    className={`text-base font-black ${
                      activeSnap.harryPred.word === 'אקספליארמוס' ? 'text-emerald-300' : 'text-rose-300'
                    }`}
                  >
                    "{activeSnap.harryPred.word}"
                  </span>
                  <span dir="ltr" className="text-xs font-mono font-black text-amber-300">
                    {activeSnap.harryPred.pct}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Compact Gemini / ChatGPT Scale Box */}
          <div className="p-3 rounded-3xl bg-gradient-to-b from-violet-950/45 to-[#0E1320] border border-violet-400/40 space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-xs font-black text-violet-300">
              <span className="inline-flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" />
                <span>אצלנו מול ChatGPT / Gemini:</span>
              </span>
            </div>
            <div className="space-y-1 text-[11px]">
              <div className="flex items-center justify-between px-2.5 py-1 rounded-lg bg-[#07090F]">
                <span className="text-slate-400 font-bold">תכונות בכרטיס:</span>
                <span className="text-emerald-300 font-black">{dim} אצלנו • 4,000–12,000+ ב-Gemini</span>
              </div>
              <div className="flex items-center justify-between px-2.5 py-1 rounded-lg bg-[#07090F]">
                <span className="text-slate-400 font-bold">קומות הבנה:</span>
                <span className="text-cyan-300 font-black">3 אצלנו • עשרות–100+ ב-Gemini</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Live Training Action Bar — Dimension Picker + Single Train / Reset Button */}
      <div className="px-3.5 py-2 rounded-2xl bg-[#0E1320] border-2 border-emerald-500/35 flex flex-wrap items-center justify-between gap-2.5">
        {/* Interactive Feature Count Selector (2..32) */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-black text-amber-300">תכונות בכרטיס:</span>
          {[2, 3, 6, 10, 24].map((preset) => (
            <button
              key={preset}
              type="button"
              disabled={isTraining}
              onClick={() => applyDim(preset)}
              className={`px-2 py-1 rounded-lg text-xs font-mono font-black border transition cursor-pointer disabled:opacity-40 ${
                dim === preset
                  ? 'bg-amber-400 text-slate-950 border-amber-200 shadow'
                  : 'bg-[#07090F] text-slate-300 border-slate-700 hover:border-slate-500'
              }`}
            >
              {preset}
            </button>
          ))}
          <input
            type="number"
            min={2}
            max={32}
            disabled={isTraining}
            value={dimInput}
            onChange={(e) => setDimInput(e.target.value)}
            onBlur={() => {
              const n = parseInt(dimInput, 10);
              if (!Number.isNaN(n)) applyDim(n);
              else setDimInput(String(dim));
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                const n = parseInt(dimInput, 10);
                if (!Number.isNaN(n)) applyDim(n);
              }
            }}
            dir="ltr"
            title="הכניסו מספר תכונות בין 2 ל-32 ולחצו Enter"
            className="w-12 px-1.5 py-1 rounded-lg bg-[#07090F] border border-slate-700 text-center font-mono text-xs font-black text-white focus:outline-none focus:border-amber-400 disabled:opacity-40"
          />
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
          {bothReady ? (
            <span className="inline-flex items-center gap-1.5 text-emerald-300 font-black">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>הסתיים ({dim} תכונות)! שנו מספר או אפסו לניסוי חדש</span>
            </span>
          ) : isTraining ? (
            <span className="text-amber-300 font-black">
              מאמן ({dim} תכונות) — {totalPct}%...
            </span>
          ) : (
            <span className="text-slate-300 hidden xl:inline">
              ריצה #{w2vRun} (אקראי) — מוכן לאימון חי!
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            if (bothReady) {
              setSelectedCheckpointIdx(null);
              resetToRandom();
            } else {
              startLiveTraining(false);
            }
          }}
          disabled={isTraining}
          className={`inline-flex items-center gap-2 px-5 py-1.5 rounded-xl text-sm font-black shadow-lg transition cursor-pointer disabled:opacity-60 shrink-0 ${
            bothReady
              ? 'bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200'
              : 'bg-gradient-to-l from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950'
          }`}
        >
          {isTraining ? (
            <>
              <RotateCcw className="w-4 h-4 animate-spin" />
              <span>מאמן ({totalPct}%)...</span>
            </>
          ) : bothReady ? (
            <>
              <RotateCcw className="w-4 h-4" />
              <span>איפוס (התחלה אקראית חדשה)</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              <span>הפעל אימון חי מולכם!</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
