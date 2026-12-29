import React from 'react';
import { Layers, Sparkles, Unlink } from 'lucide-react';
import { BipolarBar, FUN_TRAITS, FUN_WORDS, formatSigned } from './Slide04WordsToNumbers';

const SENTENCE = ['הכלב', 'המהיר', 'תפס', 'כדור', 'אדום'];

export const Slide06SentenceTrick: React.FC = () => {
  const redWord = FUN_WORDS.find((w) => w.id === 'red')!;
  const previewTraits = FUN_TRAITS.filter((t) =>
    ['animal', 'speed', 'redColor', 'toyBall', 'action', 'outdoors'].includes(t.key)
  );

  return (
    <div className="w-full h-full flex flex-col justify-between gap-3 animate-slide-up">
      {/* Header */}
      <div className="text-center space-y-1">
        <h2 className="text-2xl md:text-4xl font-black text-white">
          השאלה: איך מנחשים מילה הבאה ב<span className="text-amber-300">משפט שלם</span> — אם לכל מילה יש כרטיס רק של עצמה?
        </h2>
      </div>

      {/* Sentence Strip */}
      <div className="p-3.5 rounded-3xl bg-[#0E1320] border border-slate-700/80 flex flex-wrap items-center justify-center gap-2.5">
        {SENTENCE.map((w, i) => {
          const isLast = i === SENTENCE.length - 1;
          return (
            <span
              key={w}
              className={`px-4 py-1.5 rounded-2xl border-2 text-lg md:text-xl font-black ${
                isLast
                  ? 'bg-amber-500/20 border-amber-400 text-amber-200 shadow-lg'
                  : 'bg-[#07090F] border-dashed border-slate-700 text-slate-400'
              }`}
            >
              {w}
            </span>
          );
        })}
        <span className="text-slate-500 font-black text-xl px-1">←</span>
        <span className="px-4 py-1.5 rounded-2xl bg-emerald-500/15 border-2 border-emerald-400/60 text-emerald-300 text-lg md:text-xl font-black">
          ???
        </span>
      </div>

      {/* Split: Problem (Red's Empty Card) vs Solution (Building of Understanding) */}
      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        {/* Right (6 cols): The Problem — "אדום" alone knows nothing about the dog or ball! */}
        <div className="md:col-span-6 p-4 rounded-3xl bg-[#0E1320] border-2 border-rose-500/45 flex flex-col justify-between gap-2.5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-400/40 text-rose-300 text-xs font-extrabold">
              <Unlink className="w-3.5 h-3.5" />
              <span>הבעיה: הכרטיס של המילה האחרונה ("אדום") לבד</span>
            </div>
            <p className="text-sm font-bold text-slate-200">
              בלי לדבר עם המילים שלפניה, כמעט כל התכונות בכרטיס של <strong className="text-amber-300">"אדום"</strong> הן <strong className="text-white">0</strong>!
            </p>
          </div>

          <div className="space-y-1.5 my-auto">
            {previewTraits.map((tr) => {
              const val = redWord.traits[tr.key];
              return (
                <div key={tr.key} className="flex items-center gap-2.5">
                  <span className="w-36 text-right text-sm font-black shrink-0" style={{ color: tr.color }}>
                    {tr.label}
                  </span>
                  <BipolarBar value={val} posColor={tr.color} heightClass="h-3.5" />
                  <span
                    dir="ltr"
                    className={`w-12 text-right font-mono text-sm font-black shrink-0 ${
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
            עם כרטיס כזה, המכונה תנחש אחרי "אדום": תפוח? רמזור? עולה? — בלי שום מושג על הכלב והכדור!
          </div>
        </div>

        {/* Left (6 cols): The Solution — Building of Understanding */}
        <div className="md:col-span-6 p-4 rounded-3xl bg-gradient-to-b from-emerald-950/45 to-[#0E1320] border-2 border-emerald-400/55 flex flex-col justify-between gap-3">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-extrabold">
              <Layers className="w-3.5 h-3.5" />
              <span>הפתרון: בניין ההבנה (שבנוי מקומות!)</span>
            </div>
            <p className="text-base md:text-lg font-black text-white leading-snug">
              מעבירים את כל הכרטיסים דרך <span className="text-emerald-300">קומות של הבנה</span> — כדי שהכרטיס של המילה האחרונה יספוג את כל המשפט!
            </p>
          </div>

          <div className="space-y-2.5 text-sm md:text-base font-bold text-slate-100">
            <div className="p-3 rounded-2xl bg-[#07090F]/90 border border-cyan-500/35">
              <strong className="text-cyan-300">הכלל בכל קומה:</strong> כל מילה מסתכלת על הכרטיסים של המילים שלפניה — ו<strong className="text-emerald-300">מעדכנת את כרטיס התכונות שלה</strong> בהתאם!
            </div>
            <div className="p-3 rounded-2xl bg-[#07090F]/90 border border-amber-500/35">
              <strong className="text-amber-300">ובקומה הבאה:</strong> היא שוב מתעדכנת, אבל הפעם על בסיס <strong className="text-white">הכרטיסים החדשים</strong> של המילים שלפניה — וכן הלאה!
            </div>
            <div className="text-xs md:text-sm font-bold text-slate-300 px-1">
              * חשוב לדעת: מה בדיוק קורה בכל קומה תלוי במודל ובאימון שלו — בשקף הבא נראה דוגמה אחת חיה!
            </div>
          </div>

          <button
            onClick={() => window.dispatchEvent(new CustomEvent('v2-next-slide'))}
            className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm md:text-base font-black shadow transition cursor-pointer inline-flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>בואו נראה איך הכרטיס משתנה מקומה לקומה! ←</span>
          </button>
        </div>
      </div>
    </div>
  );
};
