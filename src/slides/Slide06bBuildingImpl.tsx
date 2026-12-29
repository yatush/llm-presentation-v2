import React from 'react';
import { ArrowUpCircle, Building2, Layers, Sparkles } from 'lucide-react';

export const Slide06bBuildingImpl: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col justify-between gap-3 animate-slide-up">
      {/* Header */}
      <div className="text-center space-y-1">
        <h2 className="text-xl md:text-3xl font-black text-white leading-tight">
          איך מממשים את הרעיון? הכירו את <span className="text-emerald-300">"בניין ההבנה"</span>!
        </h2>
        <p className="text-xs md:text-sm font-bold text-slate-300">
          הדרך להכניס את כל המשפט לתוך הכרטיס של המילה האחרונה — בצורה חכמה, קומה אחרי קומה
        </p>
      </div>

      {/* Main Split: Building Artwork (5 cols) | Step-by-Step Implementation (7 cols) */}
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

        {/* Left (7 cols): How the implementation works */}
        <div className="md:col-span-7 flex flex-col justify-between gap-2.5">
          <div className="flex-1 flex flex-col justify-between gap-2.5">
            <div className="p-3.5 rounded-2xl bg-[#0E1320] border-2 border-sky-500/40 space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-black text-sky-300">
                <Layers className="w-4 h-4" />
                <span>1. כל המילים עולות יחד — קומה אחרי קומה</span>
              </div>
              <p className="text-sm md:text-base font-bold text-slate-100 leading-snug">
                במקום לערבב את כל המילים בבת אחת, מעבירים את כל 5 המילים יחד דרך <strong className="text-white">סדרה של קומות</strong> — ובכל קומה בדיוק <strong className="text-amber-300">4 חדרים קבועים</strong>.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#0E1320] border-2 border-emerald-500/40 space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-300">
                <Sparkles className="w-4 h-4" />
                <span>2. הכלל בכל קומה: מסתכלים רק אחורה ומעדכנים כרטיס</span>
              </div>
              <p className="text-sm md:text-base font-bold text-slate-100 leading-snug">
                בכל קומה, כל מילה בודקת את הכרטיסים של <strong className="text-emerald-300">המילים שלפניה</strong> (למשל "מהיר" רואה את "הכלב", ו"אדום" רואה את "כדור") — ומעדכנת את הכרטיס שלה.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#0E1320] border-2 border-amber-500/40 space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-black text-amber-300">
                <ArrowUpCircle className="w-4 h-4" />
                <span>3. קומה אחרי קומה — כל הסיפור מתרכז במילה האחרונה!</span>
              </div>
              <p className="text-sm md:text-base font-bold text-slate-100 leading-snug">
                בקומה הבאה כל מילה קוראת את <strong className="text-white">הכרטיסים שכבר התעדכנו</strong>! כך המידע זורם קדימה עד שעל הגג הכרטיס של <strong className="text-amber-300">"אדום"</strong> מחזיק את כל המשפט — ונכנס ל<strong className="text-emerald-300">מכונת הניחוש</strong>!
              </p>
            </div>
          </div>

          <div className="px-4 py-2.5 rounded-2xl bg-gradient-to-l from-emerald-950/60 to-sky-950/60 border border-emerald-400/45 flex items-center justify-between gap-2 text-xs md:text-sm font-black text-white">
            <span>מוכנים לראות בדיוק מה קורה בתוך 4 החדרים של בניין ההבנה?</span>
            <span className="text-emerald-300 shrink-0">קדימה לסרטון! ←</span>
          </div>
        </div>
      </div>
    </div>
  );
};
