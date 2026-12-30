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
    title: 'כל מילה מתחילה לבד — רק עם המשמעות הבסיסית שלה',
    dependencyNote: 'עדיין לא עברנו אף טרנספורמר — אף מילה לא יודעת מה המילים האחרות במשפט.',
    words: [
      { word: 'הכלב', meaning: 'חיה (כלב)' },
      { word: 'המהיר', meaning: 'מהירות (של מי?)' },
      { word: 'תפס', meaning: 'פעולת תפיסה (מי? מה?)' },
      { word: 'כדור', meaning: 'כדור משחק או תרופה?!' },
      { word: 'אדום', meaning: 'רק צבע אדום' },
    ],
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
        after: 'יכול להיות כדור משחק או כדור תרופה — אין מספיק מידע.',
        isConflict: true,
      },
    ],
    nextWordGuess: 'תפוח? / רמזור? (ניחוש אקראי)',
  },
  {
    id: 1,
    pill: 'שלב 1 (טרנספורמר 1)',
    title: 'שלב 1: חיבורים ראשונים וצמודים בין מילים שכנות',
    dependencyNote: 'השלב הראשון מחבר זוגות פשוטים — והתוצאות שלו יהיו חומר הגלם לשלב 2!',
    words: [
      { word: 'הכלב', meaning: 'חיה (כלב)' },
      { word: 'המהיר', meaning: 'כלב שרץ מהר!', updated: true },
      { word: 'תפס', meaning: 'פעולת תפיסה (עדיין לבד)' },
      { word: 'כדור', meaning: 'כדור משחק או תרופה?!' },
      { word: 'אדום', meaning: 'כדור אדום (משחק/תרופה?)', updated: true },
    ],
    transferTitle: 'חלק א׳: העברת תכונות בשלב 1',
    transfers: [
      {
        from: 'הכלב',
        to: 'המהיר',
        detail: 'מומחה שמות תואר מעביר את תכונות ה"כלב" אל "המהיר".',
        color: '#38BDF8',
      },
      {
        from: 'כדור',
        to: 'אדום',
        detail: 'מומחה שמות תואר מעביר את תכונות ה"כדור" אל "אדום".',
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
        before: 'צבע אדום + כדור',
        after: 'עדיין יכול להיות כדור משחק אדום או גלולה אדומה...',
        isConflict: true,
      },
    ],
    nextWordGuess: 'ועגול / לבליעה (עדיין לא יודע שזה משחק!)',
  },
  {
    id: 2,
    pill: 'שלב 2 (טרנספורמר 2)',
    title: 'שלב 2: מסתמכים על שלב 1 — ופותרים את חידת ה"כדור"!',
    dependencyNote: 'תלוי בשלב 1! רק כי "המהיר" כבר קיבל את הכלב בשלב 1, "תפס" מקבל עכשיו את כל "הכלב המהיר"!',
    words: [
      { word: 'הכלב', meaning: 'חיה (כלב)' },
      { word: 'המהיר', meaning: 'כלב שרץ מהר!' },
      { word: 'תפס', meaning: 'כלב מהיר תפס!', updated: true },
      { word: 'כדור', meaning: 'כדור משחק שנתפס!', updated: true, resolvedConflict: true },
      { word: 'אדום', meaning: 'כדור אדום בתנועה', updated: true },
    ],
    transferTitle: 'חלק א׳: העברת תכונות בשלב 2 (על בסיס שלב 1!)',
    transfers: [
      {
        from: 'המהיר (כבר = כלב מהיר!)',
        to: 'תפס',
        detail: 'מומחה פעולות מעביר ל"תפס" את מי שביצע אותה — כולל הכלב משלב 1!',
        color: '#FBBF24',
      },
      {
        from: 'תפס',
        to: 'כדור',
        detail: 'מעביר ל"כדור" שמישהו תפס אותו תוך כדי תנועה מהירה.',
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
      {
        target: 'תפס',
        before: 'כלב מהיר + תפיסה',
        after: 'מחדד: סצנת משחק אנרגטית של כלב!',
      },
    ],
    nextWordGuess: 'בחצר! (39%) / ועגול (28%)',
  },
  {
    id: 3,
    pill: 'שלב 3 (טרנספורמר 3)',
    title: 'שלב 3: מסתמכים על שלב 2 — כל הסיפור נכנס לתוך "אדום"!',
    dependencyNote: 'תלוי בשלב 2! עכשיו "תפס" כבר מכיל את הכלב המהיר ו"כדור" כבר הוכרע ככדור משחק — ושניהם עוברים ל"אדום"!',
    words: [
      { word: 'הכלב', meaning: 'חיה (כלב)' },
      { word: 'המהיר', meaning: 'כלב שרץ מהר!' },
      { word: 'תפס', meaning: 'כלב מהיר תפס!' },
      { word: 'כדור', meaning: 'כדור משחק שכלב תפס!', updated: true },
      { word: 'אדום', meaning: 'כלב מהיר תפס כדור משחק אדום (בחוץ!)', updated: true, resolvedConflict: true },
    ],
    transferTitle: 'חלק א׳: העברת תכונות בשלב 3 (על בסיס שלב 2!)',
    transfers: [
      {
        from: 'תפס (כבר = כלב מהיר תפס!)',
        to: 'אדום',
        detail: 'הכלב והפעולה מגיעים סוף-סוף עד למילה האחרונה במשפט!',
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
        after: 'פתרון סתירה: לא חפץ דומם בבית ← משחק בחוץ / בחצר!',
        isConflict: true,
      },
    ],
    nextWordGuess: '"בחצר!" (ניחוש מדויק!)',
  },
];

export const Slide07bThreeStageTrace: React.FC = () => {
  const [stageIdx, setStageIdx] = useState<number>(0);
  const stage = STAGES[stageIdx];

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

      {/* Live 5-Word Meaning Strip — shows how each word's understanding evolves across stages! */}
      <div className="p-2.5 rounded-3xl bg-[#0E1320] border border-slate-700/80 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <span className="text-xs md:text-sm font-black text-white">{stage.title}</span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-[11px] font-black text-amber-200">
            <Link2 className="w-3.5 h-3.5" />
            <span>{stage.dependencyNote}</span>
          </span>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {stage.words.map((w, idx) => {
            const isLast = idx === 4;
            return (
              <div
                key={w.word}
                className={`p-2.5 rounded-2xl border-2 text-center flex flex-col justify-between gap-1 transition-all duration-300 ${
                  w.resolvedConflict
                    ? 'bg-emerald-950/55 border-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.2)]'
                    : w.updated
                    ? 'bg-sky-950/55 border-sky-400 shadow'
                    : isLast
                    ? 'bg-amber-950/25 border-amber-400/50'
                    : 'bg-[#07090F] border-slate-800'
                }`}
              >
                <div className="flex items-center justify-center gap-1.5">
                  <span className="text-base font-black text-white">{w.word}</span>
                  {w.updated && (
                    <span className="px-1.5 py-0.5 rounded-md bg-emerald-400 text-slate-950 text-[9px] font-black">
                      התעדכן!
                    </span>
                  )}
                </div>
                <div
                  className={`text-xs font-bold leading-snug ${
                    w.resolvedConflict
                      ? 'text-emerald-200'
                      : w.updated
                      ? 'text-sky-200'
                      : 'text-slate-400'
                  }`}
                >
                  {w.meaning}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Split: Part A (Transfers in this Stage) | Part B (Internal Logic & Conflict Resolution) */}
      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-3.5 items-stretch">
        {/* Right (6 cols): Trait Transfers */}
        <div className="md:col-span-6 p-3.5 rounded-3xl bg-[#0E1320] border-2 border-sky-500/40 flex flex-col justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-black text-sky-300">
            <Layers className="w-4 h-4" />
            <span>{stage.transferTitle}</span>
          </div>

          <div className="space-y-2 my-auto">
            {stage.transfers.map((tr) => (
              <div
                key={`${tr.from}-${tr.to}`}
                className="p-3 rounded-2xl bg-[#07090F] border border-slate-800 space-y-1 animate-slide-up"
              >
                <div className="flex items-center gap-2 text-xs md:text-sm font-black">
                  <span style={{ color: tr.color }}>{tr.from}</span>
                  <span className="text-slate-400">←</span>
                  <span className="text-white px-2 py-0.5 rounded-lg bg-white/10">{tr.to}</span>
                </div>
                <p className="text-xs font-bold text-slate-300 leading-snug">{tr.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Left (6 cols): Internal Sanity Check & Conflict Resolution */}
        <div className="md:col-span-6 p-3.5 rounded-3xl bg-gradient-to-b from-violet-950/40 to-[#0E1320] border-2 border-violet-400/45 flex flex-col justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-black text-violet-300">
            <Brain className="w-4 h-4" />
            <span>{stage.logicTitle}</span>
          </div>

          <div className="space-y-2 my-auto">
            {stage.logicNotes.map((ln) => (
              <div
                key={`${ln.target}-${ln.before}`}
                className={`p-3 rounded-2xl border space-y-1 animate-slide-up ${
                  ln.isConflict
                    ? 'bg-emerald-950/30 border-emerald-400/45'
                    : 'bg-[#07090F] border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black text-amber-300">בכרטיס של "{ln.target}":</span>
                  <span className="text-[11px] font-bold text-slate-400">{ln.before}</span>
                </div>
                <p className="text-xs md:text-sm font-black text-white leading-snug">{ln.after}</p>
              </div>
            ))}
          </div>

          {/* Guess preview at end of this stage */}
          <div className="px-3 py-1.5 rounded-xl bg-[#07090F] border border-slate-800 flex items-center justify-between gap-2 text-xs">
            <span className="font-bold text-slate-400">הניחוש של "אדום" בסוף שלב זה:</span>
            <span className="font-black text-emerald-300 inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              {stage.nextWordGuess}
            </span>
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

        {/* Fork buttons right here too when presenter finishes Stage 3 */}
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
