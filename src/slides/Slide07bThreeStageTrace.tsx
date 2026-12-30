import React, { useState } from 'react';
import {
  ArrowLeft,
  Brain,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Layers,
  Link2,
  Sparkles,
  Zap,
} from 'lucide-react';
import { BipolarBar, FUN_TRAITS, formatSigned, type TraitKey } from './Slide04WordsToNumbers';

type Traits = Record<TraitKey, number>;

// --- Realistic, gradual 10-Trait Snapshots per Word across Stage 0 -> 1 -> 2 -> 3 ---
const BASE_DOG: Traits = { animal: 95, home: 85, edible: -100, chaos: 80, metal: -95, speed: 85, redColor: -85, toyBall: 75, action: 35, outdoors: 85 };
const BASE_FAST: Traits = { animal: 0, home: 0, edible: 0, chaos: 20, metal: 0, speed: 100, redColor: 0, toyBall: 0, action: 60, outdoors: 30 };
const BASE_CAUGHT: Traits = { animal: 0, home: 0, edible: 0, chaos: 25, metal: 0, speed: 85, redColor: 0, toyBall: 45, action: 100, outdoors: 40 };
const BASE_BALL: Traits = { animal: -90, home: 10, edible: -95, chaos: 30, metal: -80, speed: 75, redColor: 0, toyBall: 100, action: 40, outdoors: 90 };
const BASE_RED: Traits = { animal: 0, home: 0, edible: 0, chaos: 0, metal: 0, speed: 0, redColor: 100, toyBall: 0, action: 0, outdoors: 0 };

const S0_CARDS: Traits[] = [BASE_DOG, BASE_FAST, BASE_CAUGHT, BASE_BALL, BASE_RED];

// Stage 1: gentle partial updates! "המהיר" absorbs part of "הכלב"; "אדום" absorbs only a little of "כדור"
const S1_FAST: Traits = { animal: 50, home: 40, edible: -45, chaos: 45, metal: -40, speed: 100, redColor: -30, toyBall: 30, action: 55, outdoors: 50 };
const S1_RED: Traits = { animal: -15, home: 5, edible: -20, chaos: 10, metal: -15, speed: 15, redColor: 98, toyBall: 35, action: 10, outdoors: 20 };
const S1_CARDS: Traits[] = [BASE_DOG, S1_FAST, BASE_CAUGHT, BASE_BALL, S1_RED];

// Stage 2: builds on Stage 1! "תפס" absorbs part of "המהיר" (= fast dog); "כדור" absorbs "תפס"; "אדום" shifts a bit more
const S2_CAUGHT: Traits = { animal: 35, home: 25, edible: -35, chaos: 45, metal: -30, speed: 90, redColor: -20, toyBall: 50, action: 100, outdoors: 55 };
const S2_BALL: Traits = { animal: -80, home: 15, edible: -95, chaos: 40, metal: -80, speed: 85, redColor: 0, toyBall: 100, action: 70, outdoors: 90 };
const S2_RED: Traits = { animal: -5, home: 15, edible: -40, chaos: 20, metal: -35, speed: 35, redColor: 96, toyBall: 55, action: 30, outdoors: 40 };
const S2_CARDS: Traits[] = [BASE_DOG, S1_FAST, S2_CAUGHT, S2_BALL, S2_RED];

// Stage 3: builds on Stage 2! "אדום" lands cleanly on the balanced final card from Slide 6!
const S3_BALL: Traits = { animal: 20, home: 25, edible: -90, chaos: 50, metal: -75, speed: 88, redColor: -5, toyBall: 100, action: 80, outdoors: 92 };
const S3_RED: Traits = { animal: 45, home: 30, edible: -60, chaos: 40, metal: -55, speed: 55, redColor: 95, toyBall: 75, action: 50, outdoors: 65 };
const S3_CARDS: Traits[] = [BASE_DOG, S1_FAST, S2_CAUGHT, S3_BALL, S3_RED];

interface WordState {
  word: string;
  meaning: string;
  updated?: boolean;
  resolvedConflict?: boolean;
}

interface StageSpec {
  id: 0 | 1 | 2 | 3;
  pill: string;
  title: string;
  dependencyNote: string;
  words: WordState[];
  cards: Traits[];
  prevCards: Traits[];
  transferTitle: string;
  transfers: Array<{ from: string; to: string; detail: string; color: string }>;
  logicTitle: string;
  logicNotes: Array<{ target: string; before: string; after: string; isConflict?: boolean }>;
  nextWordGuess: string;
}

const STAGES: StageSpec[] = [
  {
    id: 0,
    pill: 'התחלה (לפני השלבים)',
    title: 'כל מילה מתחילה לבד — רק עם הכרטיס הבסיסי שלה',
    dependencyNote: 'לחצו על כל מילה למעלה להציץ בכרטיס שלה!',
    words: [
      { word: 'הכלב', meaning: 'חיה (כלב)' },
      { word: 'המהיר', meaning: 'מהירות (של מי?)' },
      { word: 'תפס', meaning: 'פעולת תפיסה' },
      { word: 'כדור', meaning: 'משחק או תרופה?!' },
      { word: 'אדום', meaning: 'רק צבע אדום' },
    ],
    cards: S0_CARDS,
    prevCards: S0_CARDS,
    transferTitle: 'לפני שלב 1: אין עדיין העברת תכונות',
    transfers: [
      {
        from: 'כל מילה',
        to: 'לעצמה בלבד',
        detail: 'המילים עדיין מנותקות — "אדום" לא יודע כלום על הכלב או על הכדור.',
        color: '#94A3B8',
      },
    ],
    logicTitle: 'בדיקת היגיון פנימית',
    logicNotes: [
      {
        target: 'כדור',
        before: 'דו-משמעי!',
        after: 'יכול להיות כדור משחק או כדור תרופה — אין עדיין הקשר.',
        isConflict: true,
      },
    ],
    nextWordGuess: 'תפוח? / רמזור? (ניחוש אקראי)',
  },
  {
    id: 1,
    pill: 'שלב 1 (טרנספורמר 1)',
    title: 'שלב 1: חיבורים צמודים בין מילים שכנות',
    dependencyNote: 'התוצאות של שלב 1 יהיו חומר הגלם לשלב 2!',
    words: [
      { word: 'הכלב', meaning: 'חיה (כלב)' },
      { word: 'המהיר', meaning: 'כלב שרץ מהר!', updated: true },
      { word: 'תפס', meaning: 'פעולת תפיסה (לבד)' },
      { word: 'כדור', meaning: 'משחק או תרופה?!' },
      { word: 'אדום', meaning: 'כדור אדום', updated: true },
    ],
    cards: S1_CARDS,
    prevCards: S0_CARDS,
    transferTitle: 'חלק א׳: העברת תכונות בשלב 1',
    transfers: [
      {
        from: 'הכלב',
        to: 'המהיר',
        detail: 'מומחה שמות תואר מעביר חלק מתכונות ה"כלב" אל "המהיר" (חיה עולה בעדינות ל-+50).',
        color: '#38BDF8',
      },
      {
        from: 'כדור',
        to: 'אדום',
        detail: 'מעביר חלק קטן מתכונות ה"כדור" אל "אדום" (משחק/כדור עולה רק ל-+35 — שינוי עדין!).',
        color: '#34D399',
      },
    ],
    logicTitle: 'חלק ב׳: בדיקת היגיון פנימית בשלב 1',
    logicNotes: [
      {
        target: 'המהיר',
        before: 'חיה + מהירות',
        after: 'מחדד: כלב רץ במהירות!',
      },
      {
        target: 'אדום',
        before: 'אדום + כדור',
        after: 'עדיין יכול להיות כדור משחק אדום או גלולה אדומה...',
        isConflict: true,
      },
    ],
    nextWordGuess: 'ועגול (38%) / בחצר! (22%)',
  },
  {
    id: 2,
    pill: 'שלב 2 (טרנספורמר 2)',
    title: 'שלב 2: מסתמכים על שלב 1 — ופותרים את חידת ה"כדור"!',
    dependencyNote: 'תלוי בשלב 1! רק כי "המהיר" קיבל את הכלב בשלב 1, "תפס" מקבל את "הכלב המהיר"!',
    words: [
      { word: 'הכלב', meaning: 'חיה (כלב)' },
      { word: 'המהיר', meaning: 'כלב שרץ מהר!' },
      { word: 'תפס', meaning: 'כלב מהיר תפס!', updated: true },
      { word: 'כדור', meaning: 'כדור משחק שנתפס!', updated: true, resolvedConflict: true },
      { word: 'אדום', meaning: 'כדור אדום בתנועה', updated: true },
    ],
    cards: S2_CARDS,
    prevCards: S1_CARDS,
    transferTitle: 'חלק א׳: העברת תכונות בשלב 2 (על בסיס שלב 1!)',
    transfers: [
      {
        from: 'המהיר (כבר = כלב מהיר!)',
        to: 'תפס',
        detail: 'מעביר ל"תפס" חלק ממי שביצע אותה — כולל הכלב משלב 1 (חיה ב"תפס" עולה ל-+35).',
        color: '#FBBF24',
      },
      {
        from: 'תפס',
        to: 'כדור',
        detail: 'מעביר ל"כדור" פעולת תפיסה מהירה (פעולה עולה מ-+40 ל-+70).',
        color: '#C084FC',
      },
    ],
    logicTitle: 'חלק ב׳: בדיקת היגיון ופתרון סתירה בשלב 2',
    logicNotes: [
      {
        target: 'כדור',
        before: 'תרופה? + תפיסה מהירה!',
        after: 'פתרון סתירה: לא תופסים תרופה בריצה ← 100% כדור משחק!',
        isConflict: true,
      },
    ],
    nextWordGuess: 'בחצר! (39%) / ועגול (28%)',
  },
  {
    id: 3,
    pill: 'שלב 3 (טרנספורמר 3)',
    title: 'שלב 3: מסתמכים על שלב 2 — כל הסיפור נכנס לתוך "אדום"!',
    dependencyNote: 'תלוי בשלב 2! "תפס" (כלב מהיר) + "כדור" (משחק) עוברים יחד ל"אדום"!',
    words: [
      { word: 'הכלב', meaning: 'חיה (כלב)' },
      { word: 'המהיר', meaning: 'כלב שרץ מהר!' },
      { word: 'תפס', meaning: 'כלב מהיר תפס!' },
      { word: 'כדור', meaning: 'כדור משחק שכלב תפס!', updated: true },
      { word: 'אדום', meaning: 'כלב מהיר תפס כדור אדום!', updated: true, resolvedConflict: true },
    ],
    cards: S3_CARDS,
    prevCards: S2_CARDS,
    transferTitle: 'חלק א׳: העברת תכונות בשלב 3 (על בסיס שלב 2!)',
    transfers: [
      {
        from: 'תפס (כבר = כלב מהיר תפס!)',
        to: 'אדום',
        detail: 'הכלב והפעולה מגיעים סוף-סוף ל"אדום" (חיה עולה מ--5 ל-+45, פעולה ל-+50!).',
        color: '#34D399',
      },
      {
        from: 'כדור (כבר = כדור משחק!)',
        to: 'אדום',
        detail: 'מעדכן את "אדום" שזה בוודאות כדור משחק ולא תרופה.',
        color: '#38BDF8',
      },
    ],
    logicTitle: 'חלק ב׳: בדיקת היגיון סופית בשלב 3',
    logicNotes: [
      {
        target: 'אדום',
        before: 'כלב מהיר + תפיסה + כדור משחק אדום',
        after: 'פתרון סתירה: לא חפץ דומם בבית ← משחק בחוץ / בחצר (+65)!',
        isConflict: true,
      },
    ],
    nextWordGuess: '"בחצר!" (67% — ניחוש מדויק!)',
  },
];

export const Slide07bThreeStageTrace: React.FC = () => {
  const [stageIdx, setStageIdx] = useState<number>(0);
  const [selectedWord, setSelectedWord] = useState<number>(4); // Default: "אדום"
  const stage = STAGES[stageIdx];

  const activeWordCard = stage.cards[selectedWord];
  const prevWordCard = stage.prevCards[selectedWord];
  const wordMeta = stage.words[selectedWord];

  const goToVisualTrack = () => {
    window.dispatchEvent(new CustomEvent('v2-goto-slide', { detail: 'building-impl' }));
  };

  const goToHarryPotterLab = () => {
    window.dispatchEvent(new CustomEvent('v2-goto-slide', { detail: 'hp-lab-prep' }));
  };

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 animate-slide-up">
      {/* Top Stage Stepper */}
      <div className="grid grid-cols-4 gap-2">
        {STAGES.map((st, idx) => {
          const active = idx === stageIdx;
          const done = idx < stageIdx;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => setStageIdx(idx)}
              className={`px-3 py-1.5 rounded-2xl border-2 text-right transition cursor-pointer ${
                active
                  ? 'bg-amber-400 text-slate-950 border-amber-200 shadow-lg'
                  : done
                  ? 'bg-emerald-950/45 text-emerald-200 border-emerald-500/45'
                  : 'bg-[#0E1320] text-slate-300 border-slate-800 hover:border-slate-600'
              }`}
            >
              <div className="text-xs md:text-sm font-black">{st.pill}</div>
              <div className={`text-[10px] font-bold truncate ${active ? 'text-slate-900' : 'text-slate-400'}`}>
                {idx === 0
                  ? 'לפני העברת תכונות'
                  : idx === 1
                  ? 'זוגות צמודים'
                  : idx === 2
                  ? 'תלוי בשלב 1 • פתרון סתירה'
                  : 'תלוי בשלב 2 • תמונה שלמה'}
              </div>
            </button>
          );
        })}
      </div>

      {/* Clickable 5-Word Strip — click any word to inspect its live 10-trait card! */}
      <div className="p-2 rounded-3xl bg-[#0E1320] border border-slate-700/80 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <span className="text-xs font-black text-white">{stage.title}</span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-[11px] font-black text-amber-200">
            <Link2 className="w-3.5 h-3.5" />
            <span>{stage.dependencyNote}</span>
          </span>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {stage.words.map((w, idx) => {
            const isSel = selectedWord === idx;
            return (
              <button
                key={w.word}
                type="button"
                onClick={() => setSelectedWord(idx)}
                className={`p-2 rounded-2xl border-2 text-center flex flex-col justify-between gap-0.5 transition-all cursor-pointer ${
                  isSel
                    ? 'bg-amber-400/20 border-amber-400 shadow-[0_0_16px_rgba(251,191,36,0.25)] scale-[1.02]'
                    : w.resolvedConflict
                    ? 'bg-emerald-950/50 border-emerald-400/70 hover:border-emerald-300'
                    : w.updated
                    ? 'bg-sky-950/50 border-sky-400/70 hover:border-sky-300'
                    : 'bg-[#07090F] border-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-center gap-1.5">
                  <span className={`text-sm md:text-base font-black ${isSel ? 'text-amber-200' : 'text-white'}`}>
                    {w.word}
                  </span>
                  {w.updated && (
                    <span className="px-1.5 py-0.5 rounded-md bg-emerald-400 text-slate-950 text-[9px] font-black">
                      התעדכן!
                    </span>
                  )}
                </div>
                <div
                  className={`text-[11px] font-bold leading-tight truncate ${
                    isSel
                      ? 'text-white'
                      : w.resolvedConflict
                      ? 'text-emerald-200'
                      : w.updated
                      ? 'text-sky-200'
                      : 'text-slate-400'
                  }`}
                >
                  {w.meaning}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Stage Logic (7 cols) | Live 10-Trait Card of Selected Word (5 cols) */}
      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        {/* Right (7 cols): Transfers + Internal Logic & Conflict Resolution */}
        <div className="md:col-span-7 flex flex-col justify-between gap-2">
          {/* Part A: Trait Transfers */}
          <div className="flex-1 p-3 rounded-3xl bg-[#0E1320] border-2 border-sky-500/40 flex flex-col justify-between gap-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-black text-sky-300">
              <Layers className="w-3.5 h-3.5" />
              <span>{stage.transferTitle}</span>
            </div>

            <div className="space-y-1.5 my-auto">
              {stage.transfers.map((tr) => (
                <div
                  key={`${tr.from}-${tr.to}`}
                  className="px-3 py-2 rounded-2xl bg-[#07090F] border border-slate-800 space-y-0.5"
                >
                  <div className="flex items-center gap-2 text-xs font-black">
                    <span style={{ color: tr.color }}>{tr.from}</span>
                    <span className="text-slate-400">←</span>
                    <span className="text-white px-2 py-0.5 rounded-lg bg-white/10">{tr.to}</span>
                  </div>
                  <p className="text-xs font-bold text-slate-300 leading-snug">{tr.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Part B: Internal Logic & Conflict Resolution */}
          <div className="flex-1 p-3 rounded-3xl bg-gradient-to-b from-violet-950/40 to-[#0E1320] border-2 border-violet-400/45 flex flex-col justify-between gap-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-black text-violet-300">
              <Brain className="w-3.5 h-3.5" />
              <span>{stage.logicTitle}</span>
            </div>

            <div className="space-y-1.5 my-auto">
              {stage.logicNotes.map((ln) => (
                <div
                  key={`${ln.target}-${ln.before}`}
                  className={`px-3 py-2 rounded-2xl border space-y-0.5 ${
                    ln.isConflict
                      ? 'bg-emerald-950/30 border-emerald-400/45'
                      : 'bg-[#07090F] border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-black text-amber-300">בכרטיס של "{ln.target}":</span>
                    <span className="text-[11px] font-bold text-slate-400">{ln.before}</span>
                  </div>
                  <p className="text-xs font-black text-white leading-snug">{ln.after}</p>
                </div>
              ))}
            </div>

            <div className="px-3 py-1 rounded-xl bg-[#07090F] border border-slate-800 flex items-center justify-between gap-2 text-xs">
              <span className="font-bold text-slate-400">הניחוש של "אדום" בסוף שלב זה:</span>
              <span className="font-black text-emerald-300 inline-flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                {stage.nextWordGuess}
              </span>
            </div>
          </div>
        </div>

        {/* Left (5 cols): Live 10-Trait Card of ANY Selected Word (with +delta!) */}
        <div className="md:col-span-5 px-4 py-3 rounded-3xl bg-[#0E1320] border-2 border-amber-400/45 flex flex-col justify-between gap-1.5">
          <div className="flex items-center justify-between gap-2 pb-1 border-b border-slate-800">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-black text-amber-300">כרטיס "{wordMeta.word}":</span>
              {wordMeta.updated && (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-400 text-slate-950 font-black">
                  התעדכן!
                </span>
              )}
            </div>
            <span className="text-[11px] font-bold text-slate-400">לחצו על כל מילה למעלה</span>
          </div>

          <div className="flex flex-col gap-1 my-auto">
            {FUN_TRAITS.map((tr) => {
              const val = activeWordCard[tr.key];
              const delta = stageIdx > 0 ? val - prevWordCard[tr.key] : 0;
              return (
                <div key={tr.key} className="flex items-center gap-2">
                  <span className="w-32 text-right text-xs font-black truncate shrink-0" style={{ color: tr.color }}>
                    {tr.label}
                  </span>
                  <BipolarBar value={val} posColor={tr.color} heightClass="h-2.5" />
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
        </div>
      </div>

      {/* Bottom Controls: Stage Prev/Next + Fast Track / Visual Track Fork */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStageIdx((s) => Math.max(0, s - 1))}
            disabled={stageIdx === 0}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-30 border border-slate-700 text-slate-200 text-xs md:text-sm font-extrabold cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
            <span>שלב קודם</span>
          </button>

          {stageIdx < STAGES.length - 1 && (
            <button
              type="button"
              onClick={() => setStageIdx((s) => Math.min(STAGES.length - 1, s + 1))}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs md:text-sm font-black shadow cursor-pointer"
            >
              <span>לשלב הבא: {STAGES[stageIdx + 1].pill}</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goToVisualTrack}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-amber-400/40 text-amber-200 text-xs font-black cursor-pointer"
          >
            <Clapperboard className="w-3.5 h-3.5" />
            <span>לסרטון המאויר</span>
          </button>

          <button
            type="button"
            onClick={goToHarryPotterLab}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-l from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 text-xs font-black shadow cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>דלג ישר למודל הארי פוטר!</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
