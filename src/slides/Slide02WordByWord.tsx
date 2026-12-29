import React, { useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';

interface StepOption {
  word: string;
  pct: number;
  note: string;
  next?: StepOption[];
}

const TREE: StepOption[] = [
  {
    word: 'בחצר',
    pct: 64,
    note: 'הכי הגיוני למשחק בכדור',
    next: [
      {
        word: 'הירוקה',
        pct: 58,
        note: 'תיאור טבעי של החצר',
        next: [
          { word: 'ורץ', pct: 68, note: 'המשך פעולה' },
          { word: 'בשמחה!', pct: 32, note: 'סיום חמוד' },
        ],
      },
      {
        word: 'והביא',
        pct: 42,
        note: 'התנהגות של כלב',
        next: [
          { word: 'אותו', pct: 74, note: 'חוזר אל הכדור' },
          { word: 'לבעלים!', pct: 26, note: 'סיום המשפט' },
        ],
      },
    ],
  },
  {
    word: 'בפה',
    pct: 26,
    note: 'איך כלב תופס כדור',
    next: [
      {
        word: 'שלו',
        pct: 66,
        note: 'שייכות לכלב',
        next: [
          { word: 'ורץ', pct: 62, note: 'תנועה' },
          { word: 'בגאווה!', pct: 38, note: 'רגש' },
        ],
      },
      {
        word: 'והתגאה',
        pct: 34,
        note: 'המשך סיפור',
        next: [{ word: 'מאוד!', pct: 100, note: 'סיום' }],
      },
    ],
  },
  {
    word: 'בפארק',
    pct: 9,
    note: 'מקום משחק אפשרי',
    next: [
      {
        word: 'הגדול',
        pct: 65,
        note: 'תיאור הפארק',
        next: [{ word: 'בשמש!', pct: 100, note: 'אווירה' }],
      },
      {
        word: 'בשמש',
        pct: 35,
        note: 'אווירה',
        next: [{ word: 'החמימה!', pct: 100, note: 'סיום' }],
      },
    ],
  },
  {
    word: 'בחללית',
    pct: 1,
    note: 'הפתעה פרועה (1%)!',
    next: [
      {
        word: 'כסופה',
        pct: 65,
        note: 'המודל זורם עם ההפתעה!',
        next: [{ word: 'למאדים!', pct: 100, note: 'מדע בדיוני!' }],
      },
      {
        word: 'סודית',
        pct: 35,
        note: 'הרפתקה',
        next: [{ word: 'בחלל!', pct: 100, note: 'המשך מפתיע' }],
      },
    ],
  },
];

const BASE_WORDS = ['הכלב', 'המהיר', 'תפס', 'כדור', 'אדום'];

export const Slide02WordByWord: React.FC = () => {
  const [pickedPath, setPickedPath] = useState<StepOption[]>([]);

  const currentOptions: StepOption[] =
    pickedPath.length === 0 ? TREE : pickedPath[pickedPath.length - 1].next ?? [];

  const handlePick = (opt: StepOption) => setPickedPath((prev) => [...prev, opt]);
  const reset = () => setPickedPath([]);

  return (
    <div className="w-full h-full flex flex-col justify-between gap-3 animate-slide-up">
      {/* Header */}
      <div className="text-center space-y-1">
        <h2 className="text-3xl md:text-4xl font-black text-white">
          כל הקסם: מכונה שמנחשת <span className="text-blue-400">מילה אחת קדימה</span>!
        </h2>
      </div>

      {/* 3-Step Loop Strip */}
      <div className="grid grid-cols-3 gap-3 max-w-5xl mx-auto w-full">
        {[
          { n: '1', title: 'קוראים מה שכבר נכתב', sub: 'כל המילים עד עכשיו' },
          { n: '2', title: 'מחשבים סיכוי לכל מילה', sub: 'מי הכי מתאימה עכשיו?' },
          { n: '3', title: 'מדביקים לסוף — וחוזרים!', sub: 'ושוב מנחשים מילה הבאה' },
        ].map((step) => (
          <div
            key={step.n}
            className="px-4 py-3 rounded-2xl bg-[#0E1320] border border-slate-700/80 flex items-center gap-3"
          >
            <span className="w-8 h-8 rounded-xl bg-blue-600 text-white text-sm font-black flex items-center justify-center shrink-0">
              {step.n}
            </span>
            <div className="min-w-0">
              <div className="text-sm md:text-base font-black text-white truncate">{step.title}</div>
              <div className="text-xs font-bold text-slate-400 truncate">{step.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Sentence + Probability Picker */}
      <div className="flex-1 min-h-0 flex flex-col justify-center gap-4 p-5 rounded-3xl bg-[#0E1320] border border-slate-700/80 shadow-2xl">
        {/* Growing Sentence */}
        <div className="p-4 rounded-2xl bg-[#07090F] border border-slate-800 flex flex-wrap items-center justify-center gap-2.5">
          {BASE_WORDS.map((w) => (
            <span
              key={w}
              className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-lg md:text-xl font-black text-white"
            >
              {w}
            </span>
          ))}
          {pickedPath.map((p, i) => (
            <span
              key={`${p.word}-${i}`}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white text-lg md:text-xl font-black shadow-lg animate-pop-in"
            >
              {p.word}
            </span>
          ))}
          {currentOptions.length > 0 && (
            <span className="px-4 py-2 rounded-xl bg-amber-500/15 border-2 border-dashed border-amber-400 text-amber-300 text-lg md:text-xl font-black">
              ???
            </span>
          )}
        </div>

        {/* Next Word Candidates */}
        {currentOptions.length > 0 ? (
          <div className="space-y-2.5 max-w-4xl mx-auto w-full">
            <div className="flex items-center justify-between text-sm font-extrabold text-slate-300 px-1">
              <span>לחצו על מילה כדי להדביק אותה למשפט ולהריץ את הלולאה שוב:</span>
              <span className="text-blue-400">סבב #{pickedPath.length + 1}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentOptions.map((opt, i) => {
                const isTop = i === 0;
                return (
                  <button
                    key={opt.word}
                    onClick={() => handlePick(opt)}
                    className={`p-3.5 rounded-2xl border-2 text-right transition hover:scale-[1.01] cursor-pointer space-y-2 ${
                      isTop
                        ? 'bg-blue-950/60 border-blue-400 hover:bg-blue-950/80 shadow-md'
                        : 'bg-[#090D16] border-slate-700 hover:border-blue-400/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-lg md:text-xl font-black text-white">{opt.word}</span>
                      <span
                        className={`font-mono text-base font-black px-2.5 py-0.5 rounded-full ${
                          isTop ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {opt.pct}%
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${isTop ? 'bg-blue-400' : 'bg-slate-500'}`}
                        style={{ width: `${Math.max(4, opt.pct)}%` }}
                      />
                    </div>
                    <div className="text-xs md:text-sm font-bold text-slate-400">{opt.note}</div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="text-center space-y-3 py-2 animate-pop-in">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 text-sm font-extrabold">
              <Sparkles className="w-4 h-4" />
              <span>המשפט הושלם מילה אחרי מילה!</span>
            </div>
            <div>
              <button
                onClick={reset}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-200 text-slate-950 text-sm font-black cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>נסו מסלול אחר (למשל את ה-1%!)</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Bridge to Old World */}
      <div className="px-5 py-3 rounded-2xl bg-rose-950/50 border border-rose-500/40 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm md:text-base font-extrabold text-rose-100">
          רגע — <span className="text-amber-300">לנחש את המילה הבאה</span> זה רעיון חדש? לא! כבר עשו את זה בעבר...
        </p>
        <div className="flex items-center gap-2 shrink-0">
          {pickedPath.length > 0 && (
            <button
              onClick={reset}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold cursor-pointer"
            >
              אפס
            </button>
          )}
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('v2-next-slide'))}
            className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-white text-sm font-black cursor-pointer"
          >
            העולם הישן: Google Autocomplete ←
          </button>
        </div>
      </div>
    </div>
  );
};
