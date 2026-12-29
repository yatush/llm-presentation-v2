import React from 'react';
import { ArrowUp, ArrowUpCircle, Building2, Layers, Sparkles } from 'lucide-react';

export const Slide06bBuildingImpl: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col justify-between gap-2.5 animate-slide-up">
      {/* Header */}
      <div className="text-center space-y-0.5">
        <h2 className="text-xl md:text-3xl font-black text-white leading-tight">
          איך מממשים את הרעיון? הכירו את <span className="text-emerald-300">"בניין ההבנה"</span>!
        </h2>
        <p className="text-xs md:text-sm font-bold text-slate-300">
          הדרך להכניס את כל המשפט לתוך הכרטיס של המילה האחרונה — עולים מלמטה למעלה, קומה אחרי קומה
        </p>
      </div>

      {/* Main Split: Building Artwork (5 cols) | Bottom-to-Top Steps with Up Arrows (7 cols) */}
      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        {/* Right (5 cols): Pixar Building Image directly bridging to the Movie */}
        <div className="md:col-span-5 relative rounded-3xl overflow-hidden border-2 border-indigo-400/50 bg-black shadow-2xl">
          <img
            src={`${import.meta.env.BASE_URL}storyboard/scene_01b_building.jpg`}
            alt="בניין ההבנה"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/45" />

          <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-amber-500/25 border border-amber-300/60 backdrop-blur-md text-xs font-black text-amber-100">
            מכונת הניחוש על הגג
          </div>

          <div className="absolute bottom-3 inset-x-3 p-3 rounded-2xl bg-black/75 border border-white/15 backdrop-blur-md space-y-0.5">
            <div className="text-xs font-black text-sky-300 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5" />
              <span>בניין ההבנה (Transformer)</span>
            </div>
            <p className="text-xs font-bold text-slate-200 leading-snug">
              כל מילה נכנסת למטה עם הכרטיס שלה בלבד — ועולה קומה אחרי קומה עד הגג!
            </p>
          </div>
        </div>

        {/* Left (7 cols): Steps arranged BOTTOM -> TOP with Upward Arrows matching the building! */}
        <div className="md:col-span-7 flex flex-col justify-between gap-2">
          <div className="flex-1 min-h-0 flex flex-col justify-between gap-1">
            {/* TOP: Step 3 (Roof / Guess Machine) */}
            <div className="p-3 rounded-2xl bg-[#0E1320] border-2 border-amber-500/45 space-y-0.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-black text-amber-300">
                <ArrowUpCircle className="w-4 h-4" />
                <span>3. על הגג — כל הסיפור מתרכז במילה האחרונה!</span>
              </div>
              <p className="text-xs md:text-sm font-bold text-slate-100 leading-snug">
                בקומות הבאות כל מילה קוראת את <strong className="text-white">הכרטיסים שכבר התעדכנו</strong>! כך המידע זורם למעלה עד שעל הגג הכרטיס של <strong className="text-amber-300">"אדום"</strong> מחזיק את כל המשפט — ונכנס ל<strong className="text-emerald-300">מכונת הניחוש</strong>!
              </p>
            </div>

            {/* Upward Arrow (2 -> 3) */}
            <div className="flex items-center justify-center py-0.5">
              <div className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 text-[11px] font-black">
                <ArrowUp className="w-3.5 h-3.5" />
                <span>עולים קומה אחרי קומה</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* MIDDLE: Step 2 (Inside each floor) */}
            <div className="p-3 rounded-2xl bg-[#0E1320] border-2 border-emerald-500/45 space-y-0.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-300">
                <Sparkles className="w-4 h-4" />
                <span>2. בכל קומה — מסתכלים רק אחורה ומעדכנים כרטיס</span>
              </div>
              <p className="text-xs md:text-sm font-bold text-slate-100 leading-snug">
                בכל קומה יש <strong className="text-amber-300">4 חדרים קבועים</strong>: כל מילה בודקת את הכרטיסים של <strong className="text-emerald-300">המילים שלפניה</strong> (למשל "מהיר" רואה את "הכלב", ו"אדום" רואה את "כדור") — ומעדכנת את הכרטיס שלה.
              </p>
            </div>

            {/* Upward Arrow (1 -> 2) */}
            <div className="flex items-center justify-center py-0.5">
              <div className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-sky-500/15 border border-sky-400/35 text-sky-300 text-[11px] font-black">
                <ArrowUp className="w-3.5 h-3.5" />
                <span>נכנסים למעלית ועולים לקומה 1</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* BOTTOM: Step 1 (Ground floor entry) */}
            <div className="p-3 rounded-2xl bg-[#0E1320] border-2 border-sky-500/45 space-y-0.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-black text-sky-300">
                <Layers className="w-4 h-4" />
                <span>1. למטה (קומה 0) — כל המילים נכנסות יחד לבניין</span>
              </div>
              <p className="text-xs md:text-sm font-bold text-slate-100 leading-snug">
                במקום לערבב את כל המילים בבת אחת, כל 5 המילים נכנסות יחד בקומה 0 — כל מילה עם <strong className="text-white">הכרטיס ההתחלתי שלה בלבד</strong>.
              </p>
            </div>
          </div>

          <div className="px-4 py-2 rounded-2xl bg-gradient-to-l from-emerald-950/60 to-sky-950/60 border border-emerald-400/45 flex items-center justify-between gap-2 text-xs md:text-sm font-black text-white">
            <span>מוכנים לראות בדיוק מה קורה בתוך 4 החדרים של בניין ההבנה?</span>
            <span className="text-emerald-300 shrink-0">קדימה לסרטון! ←</span>
          </div>
        </div>
      </div>
    </div>
  );
};
