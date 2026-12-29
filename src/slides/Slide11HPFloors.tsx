import React, { useMemo, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, RotateCcw, Sparkles } from 'lucide-react';
import { HP_DEMO_SENTENCES } from '../ml/hpWordTransformer';
import { useHPModels } from '../ml/hpBackgroundStore';
import { BipolarBar, formatSigned } from './Slide04WordsToNumbers';

const FEATURED_SENTENCES = HP_DEMO_SENTENCES.slice(0, 6);

const FLOOR_LABELS = [
  { id: 0, pill: 'קומה 0: הכניסה', desc: 'רק הכרטיס ההתחלתי של המילה האחרונה — עוד לא ראתה את שאר המשפט!' },
  { id: 1, pill: 'קומה 1', desc: 'סיבוב ראשון של 4 החדרים (שאלות, תשובות, כיתה, ינשוף) — מתחילה לקלוט הקשר!' },
  { id: 2, pill: 'קומה 2', desc: 'צוות יועצים חדש — הכרטיס כבר מחבר מי עומד מול מי!' },
  { id: 3, pill: 'קומה 3: הגג!', desc: 'הכרטיס מלא בכל הסיפור — ומכונת הניחוש על הגג מנחשת את המילה הבאה!' },
] as const;

const CARD_COLORS = [
  '#38BDF8',
  '#FBBF24',
  '#FB7185',
  '#34D399',
  '#C084FC',
  '#FB923C',
  '#22D3EE',
  '#A3E635',
  '#F472B6',
  '#60A5FA',
];

function vecTo100(v: number): number {
  return Math.max(-100, Math.min(100, Math.round(v * 140)));
}

export const Slide11HPFloors: React.FC = () => {
  const { dim, tf, tfReady, tfPct, tfRun, retrainTF } = useHPModels(true);
  const [sentIdx, setSentIdx] = useState<number>(1); // Default: "וולדמורט מול הארי"
  const [floor, setFloor] = useState<number>(0);

  const curSentence = FEATURED_SENTENCES[sentIdx];

  const snapshots = useMemo(() => {
    void tfPct;
    void tfRun;
    return tf.inspectPrompt(curSentence.promptWords);
  }, [tf, tfPct, tfRun, curSentence]);

  const activeSnap = snapshots[floor] ?? snapshots[0];
  const prevSnap = floor > 0 ? snapshots[floor - 1] : activeSnap;
  const lastWord = curSentence.promptWords[curSentence.promptWords.length - 1];

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2.5 animate-slide-up">
      {/* Top Bar: Sentence Presets + Background Trained Status */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {FEATURED_SENTENCES.map((s, idx) => {
            const active = idx === sentIdx;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSentIdx(idx);
                  setFloor(0);
                }}
                className={`px-2.5 py-1 rounded-xl text-xs font-black border transition cursor-pointer ${
                  active
                    ? 'bg-cyan-400 text-slate-950 border-cyan-200 shadow'
                    : 'bg-[#0E1320] text-slate-300 border-slate-700 hover:border-slate-500'
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-black border ${
              tfReady
                ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-300'
                : 'bg-amber-950/50 border-amber-500/40 text-amber-300'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>
              {tfReady
                ? `טרנספורמר 3 קומות אמיתי (${tf.paramCount.toLocaleString()} משקולות)`
                : `מאמן 3 קומות ברקע... ${tfPct}%`}
            </span>
          </span>
          <button
            type="button"
            onClick={retrainTF}
            className="p-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 cursor-pointer"
            title="אמן מחדש מאפס"
          >
            <RotateCcw className={`w-3.5 h-3.5 ${!tfReady ? 'animate-spin text-amber-300' : ''}`} />
          </button>
        </div>
      </div>

      {/* Floor Stepper Bar (matching Slide 8!) */}
      <div className="grid grid-cols-4 gap-2">
        {FLOOR_LABELS.map((fl) => {
          const active = floor === fl.id;
          const passed = floor > fl.id;
          return (
            <button
              key={fl.id}
              type="button"
              onClick={() => setFloor(fl.id)}
              className={`px-3 py-2 rounded-2xl border-2 text-right transition cursor-pointer ${
                active
                  ? 'bg-amber-400 text-slate-950 border-amber-200 shadow-lg'
                  : passed
                  ? 'bg-emerald-950/40 text-emerald-200 border-emerald-500/40'
                  : 'bg-[#0E1320] text-slate-300 border-slate-800 hover:border-slate-600'
              }`}
            >
              <div className="text-xs md:text-sm font-black">{fl.pill}</div>
              <div className={`text-[10px] font-bold truncate ${active ? 'text-slate-900' : 'text-slate-400'}`}>
                {fl.id === 0
                  ? 'לפני הכיתה'
                  : fl.id === 3
                  ? `מכונת הניחוש → ${snapshots[3]?.topPreds[0]?.word ?? '...'}`
                  : '4 חדרים (שאלות ← תשובות ← כיתה ← ינשוף)'}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Split: Sentence Attention + Guess Machine (7 cols) | Live Real Card of Last Word (5 cols) */}
      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-3.5 items-stretch">
        {/* Right side (RTL): Attention Rollout + Live Guess Machine */}
        <div className="md:col-span-7 p-4 rounded-3xl bg-[#0E1320] border border-slate-700/90 flex flex-col justify-between gap-3">
          {/* Prompt words with real Attention weights ("למי המילה האחרונה הקשיבה בכיתה?") */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-black text-amber-300">
                הדיון בכיתה (Attention): מאילו מילים קודמות "{lastWord}" שאבה מידע עד {FLOOR_LABELS[floor].pill}?
              </span>
            </div>

            <div className="grid grid-cols-6 gap-1.5">
              {curSentence.promptWords.map((w, idx) => {
                const isLast = idx === curSentence.promptWords.length - 1;
                const weight = activeSnap?.meaningSources[idx] ?? 0;
                const pct = Math.round(weight * 100);
                return (
                  <div
                    key={`${w}-${idx}`}
                    className={`p-2 rounded-2xl border text-center flex flex-col justify-between gap-1.5 transition-all ${
                      isLast
                        ? 'bg-amber-500/20 border-amber-400 shadow'
                        : pct >= 20
                        ? 'bg-cyan-950/50 border-cyan-400/70'
                        : 'bg-[#07090F] border-slate-800'
                    }`}
                  >
                    <div className={`text-sm font-black truncate ${isLast ? 'text-amber-200' : 'text-white'}`}>
                      {w}
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isLast ? 'bg-amber-400' : 'bg-cyan-400'
                        }`}
                        style={{ width: `${Math.min(100, pct)}%` }}
                      />
                    </div>
                    <div dir="ltr" className={`text-[11px] font-mono font-black ${isLast ? 'text-amber-300' : 'text-cyan-300'}`}>
                      {pct}%
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Live Guess Machine (Logit Lens) */}
          <div className="p-3.5 rounded-2xl bg-[#07090F] border border-slate-800 space-y-2 my-auto">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs md:text-sm font-black text-white">
                מכונת הניחוש אם נעצור ב{FLOOR_LABELS[floor].pill}:
              </span>
              <span className="text-[11px] font-bold text-slate-400">
                תשובה נכונה: <strong className="text-emerald-300">"{curSentence.targetWord}"</strong>
              </span>
            </div>

            <div className="space-y-1.5">
              {(activeSnap?.topPreds ?? []).slice(0, 4).map((p, idx) => {
                const pct = Math.round(p.prob * 100);
                const isTarget = p.word === curSentence.targetWord;
                return (
                  <div key={`${p.word}-${idx}`} className="flex items-center gap-2.5">
                    <span
                      className={`w-28 text-right text-xs md:text-sm font-black truncate shrink-0 ${
                        isTarget ? 'text-emerald-300' : 'text-slate-300'
                      }`}
                    >
                      {p.word}
                    </span>
                    <div className="flex-1 h-4 rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isTarget
                            ? 'bg-gradient-to-l from-emerald-400 to-cyan-400'
                            : idx === 0
                            ? 'bg-amber-400/80'
                            : 'bg-slate-600'
                        }`}
                        style={{ width: `${Math.max(2, pct)}%` }}
                      />
                    </div>
                    <span
                      dir="ltr"
                      className={`w-11 text-right font-mono text-xs font-black shrink-0 ${
                        isTarget ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {pct}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Floor insight callout */}
          <div className="px-3.5 py-2 rounded-2xl bg-blue-950/35 border border-blue-500/30 text-xs font-bold text-blue-100 leading-snug">
            <strong className="text-amber-300">{FLOOR_LABELS[floor].pill}:</strong> {FLOOR_LABELS[floor].desc}{' '}
            <span className="text-slate-300">({curSentence.hint})</span>
          </div>
        </div>

        {/* Left side (RTL): Real 10-row Card of the Last Word changing floor-by-floor! */}
        <div className="md:col-span-5 px-4 py-3 rounded-3xl bg-[#0E1320] border-2 border-amber-400/45 flex flex-col justify-between gap-1.5">
          <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-800">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-black text-amber-300">כרטיס "{lastWord}":</span>
              {floor > 0 && (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-400 text-slate-950 font-black">
                  התעדכן בקומה {floor}!
                </span>
              )}
            </div>
            <span className="text-[11px] font-mono font-bold text-slate-400">
              {dim <= 10 ? `כל ${dim} התכונות בכרטיס` : `10 מתוך ${dim} תכונות`}
            </span>
          </div>

          <div className="flex flex-col gap-1.5 my-auto">
            {(activeSnap?.lastWordVec ?? []).slice(0, 10).map((rawVal, idx) => {
              const val = vecTo100(rawVal);
              const prevVal = vecTo100(prevSnap?.lastWordVec[idx] ?? rawVal);
              const delta = floor > 0 ? val - prevVal : 0;
              const col = CARD_COLORS[idx % CARD_COLORS.length];
              return (
                <div key={idx} className="flex items-center gap-2">
                  <span className="w-20 text-right text-xs font-black shrink-0" style={{ color: col }}>
                    תכונה {idx + 1}
                  </span>
                  <BipolarBar value={val} posColor={col} heightClass="h-3" />
                  <span
                    dir="ltr"
                    className={`w-10 text-right font-mono text-xs font-black shrink-0 ${
                      val > 0 ? 'text-emerald-300' : val < 0 ? 'text-rose-400' : 'text-slate-500'
                    }`}
                  >
                    {formatSigned(val)}
                  </span>
                  <span
                    dir="ltr"
                    className={`w-10 text-right font-mono text-[10px] font-black shrink-0 ${
                      delta > 0 ? 'text-amber-300' : delta < 0 ? 'text-rose-300' : 'text-slate-700'
                    }`}
                  >
                    {delta !== 0 ? `(${formatSigned(delta)})` : ''}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="pt-1 border-t border-slate-800/80 text-[11px] font-bold text-slate-400 text-center">
            השוו בין "וולדמורט מול הארי" ל"הארי מול וולדמורט": בקומה 0 הכרטיס זהה לגמרי!
          </div>
        </div>
      </div>

      {/* Bottom Step Navigation */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setFloor((f) => Math.max(0, f - 1))}
          disabled={floor === 0}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-30 border border-slate-700 text-slate-200 text-sm font-extrabold cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
          <span>קומה קודמת</span>
        </button>

        <div className="text-center text-xs md:text-sm font-bold text-slate-300">
          אותו בניין הבנה בדיוק — הפעם רץ באמת על 3 קומות אמיתיות בדפדפן!
        </div>

        {floor < 3 ? (
          <button
            type="button"
            onClick={() => setFloor((f) => Math.min(3, f + 1))}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-black shadow cursor-pointer shrink-0"
          >
            <span>{floor === 2 ? 'עולים לגג: קומה 3!' : `עולים לקומה ${floor + 1}!`}</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 text-sm font-black shrink-0">
            <Sparkles className="w-4 h-4" />
            <span>
              הגג: "{activeSnap?.topPreds[0]?.word ?? '...'}" ({Math.round((activeSnap?.topPreds[0]?.prob ?? 0) * 100)}%)
            </span>
          </span>
        )}
      </div>
    </div>
  );
};
