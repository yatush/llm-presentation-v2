import React from 'react';
import { Lightbulb, Sparkles, Unlink } from 'lucide-react';
import { BipolarBar, FUN_TRAITS, FUN_WORDS, formatSigned, type TraitKey } from './Slide04WordsToNumbers';

const SENTENCE = ['הכלב', 'המהיר', 'תפס', 'כדור', 'אדום'];

// Target card of "אדום" once it absorbs the traits of all preceding words
const FULL_RED_TRAITS: Record<TraitKey, number> = {
  animal: 80,
  home: 55,
  edible: -95,
  chaos: 70,
  metal: -85,
  speed: 95,
  redColor: 100,
  toyBall: 100,
  action: 95,
  outdoors: 98,
};

export const Slide06SentenceTrick: React.FC = () => {
  const redWord = FUN_WORDS.find((w) => w.id === 'red')!;
  const previewTraits = FUN_TRAITS.filter((t) =>
    ['animal', 'speed', 'redColor', 'toyBall', 'action', 'outdoors'].includes(t.key)
  );

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2.5 animate-slide-up">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-xl md:text-3xl font-black text-white leading-tight">
          הבעיה והרעיון: איך מנחשים מילה הבאה כשלכל מילה יש כרטיס רק של עצמה?
        </h2>
      </div>

      {/* Sentence Strip */}
      <div className="p-2.5 rounded-3xl bg-[#0E1320] border border-slate-700/80 flex flex-wrap items-center justify-center gap-2">
        {SENTENCE.map((w, i) => {
          const isLast = i === SENTENCE.length - 1;
          return (
            <span
              key={w}
              className={`px-3.5 py-1 rounded-2xl border-2 text-base md:text-lg font-black ${
                isLast
                  ? 'bg-amber-500/20 border-amber-400 text-amber-200 shadow-lg'
                  : 'bg-[#07090F] border-dashed border-slate-700 text-slate-300'
              }`}
            >
              {w}
            </span>
          );
        })}
        <span className="text-slate-500 font-black text-lg px-1">←</span>
        <span className="px-3.5 py-1 rounded-2xl bg-emerald-500/15 border-2 border-emerald-400/60 text-emerald-300 text-base md:text-lg font-black">
          ???
        </span>
      </div>

      {/* Split: The Problem ("אדום" alone) vs The Idea ("אדום" absorbing all preceding words!) */}
      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        {/* Right (6 cols): The Problem */}
        <div className="md:col-span-6 p-4 rounded-3xl bg-[#0E1320] border-2 border-rose-500/45 flex flex-col justify-between gap-2">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-400/40 text-rose-300 text-xs font-extrabold">
              <Unlink className="w-3.5 h-3.5" />
              <span>הבעיה: הכרטיס של "אדום" מכיר רק את עצמו</span>
            </div>
            <p className="text-xs md:text-sm font-bold text-slate-200">
              בלי התכונות של המילים שלפניה, כמעט כל התכונות בכרטיס של <strong className="text-amber-300">"אדום"</strong> הן <strong className="text-white">0</strong>!
            </p>
          </div>

          <div className="space-y-1.5 my-auto">
            {previewTraits.map((tr) => {
              const val = redWord.traits[tr.key];
              return (
                <div key={tr.key} className="flex items-center gap-2.5">
                  <span className="w-32 text-right text-xs md:text-sm font-black shrink-0" style={{ color: tr.color }}>
                    {tr.label}
                  </span>
                  <BipolarBar value={val} posColor={tr.color} heightClass="h-3" />
                  <span
                    dir="ltr"
                    className={`w-11 text-right font-mono text-xs md:text-sm font-black shrink-0 ${
                      val > 0 ? 'text-emerald-300' : 'text-slate-500'
                    }`}
                  >
                    {formatSigned(val)}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="px-3.5 py-2 rounded-xl bg-rose-950/50 border border-rose-500/35 text-xs md:text-sm font-extrabold text-rose-200">
            עם כרטיס כזה, המכונה תנחש אחרי "אדום": תפוח? רמזור? — בלי שום מושג על הכלב והכדור!
          </div>
        </div>

        {/* Left (6 cols): The Idea / Solution */}
        <div className="md:col-span-6 p-4 rounded-3xl bg-gradient-to-b from-emerald-950/45 to-[#0E1320] border-2 border-emerald-400/55 flex flex-col justify-between gap-2">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-extrabold">
              <Lightbulb className="w-3.5 h-3.5" />
              <span>הרעיון (הפתרון!): להכניס למילה האחרונה את כל המשפט</span>
            </div>
            <p className="text-xs md:text-sm font-bold text-slate-200">
              אם נצליח להכניס לתוך הכרטיס של <strong className="text-amber-300">"אדום"</strong> את התכונות של <strong className="text-emerald-300">כל המילים שלפניה</strong> — כרטיס אחד כבר יכיל את כל הסיפור!
            </p>
          </div>

          <div className="space-y-1.5 my-auto">
            {previewTraits.map((tr) => {
              const val = FULL_RED_TRAITS[tr.key];
              return (
                <div key={`full-${tr.key}`} className="flex items-center gap-2.5">
                  <span className="w-32 text-right text-xs md:text-sm font-black shrink-0" style={{ color: tr.color }}>
                    {tr.label}
                  </span>
                  <BipolarBar value={val} posColor={tr.color} heightClass="h-3" />
                  <span
                    dir="ltr"
                    className="w-11 text-right font-mono text-xs md:text-sm font-black text-emerald-300 shrink-0"
                  >
                    {formatSigned(val)}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="px-3.5 py-2 rounded-xl bg-emerald-950/60 border border-emerald-400/45 text-xs md:text-sm font-extrabold text-emerald-200 flex items-center justify-between gap-2">
            <span>עכשיו כרטיס אחד מחזיק את כל התמונה ← הניחוש קל: <strong className="text-white">"בחצר!"</strong></span>
            <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
          </div>
        </div>
      </div>

      {/* Bottom Bridge to Slide 7 (Implementation) */}
      <div className="px-4 py-2 rounded-2xl bg-[#0E1320] border border-amber-400/35 flex items-center justify-between gap-3">
        <span className="text-xs md:text-sm font-bold text-slate-200">
          <strong className="text-amber-300">השאלה הבאה:</strong> הרעיון מעולה — אבל <strong className="text-white">איך</strong> מכניסים את התכונות של כל המשפט לתוך הכרטיס של המילה האחרונה בצורה מסודרת?
        </span>
        <span className="text-xs font-black text-emerald-300 shrink-0">
          המימוש בשקף הבא ←
        </span>
      </div>
    </div>
  );
};
