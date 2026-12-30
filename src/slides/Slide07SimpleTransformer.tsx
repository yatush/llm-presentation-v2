import React from 'react';
import { ArrowLeft, Brain, Clapperboard, Layers, Repeat, Sparkles, Zap } from 'lucide-react';

export const Slide07SimpleTransformer: React.FC = () => {
  const goToVisualTrack = () => {
    window.dispatchEvent(new CustomEvent('v2-goto-slide', { detail: 'building-impl' }));
  };

  const goToHarryPotterLab = () => {
    window.dispatchEvent(new CustomEvent('v2-goto-slide', { detail: 'hp-lab-prep' }));
  };

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2.5 animate-slide-up">
      {/* Header */}
      <div className="text-center space-y-1">
        <h2 className="text-xl md:text-3xl font-black text-white leading-tight">
          איך זה עובד בפועל? שרשרת של שלבים שנקראים <span className="text-emerald-300">טרנספורמר (Transformer)</span>
        </h2>
        <p className="text-xs md:text-sm font-bold text-slate-300">
          המשפט עובר דרך כמה שלבים זהים ברצף — ובכל שלב קורים בדיוק <strong className="text-white">שני דברים פשוטים</strong>:
        </p>
      </div>

      {/* Main Split: Part 1 (Transferring Traits) | Part 2 (Internal Sanity / Logic Check) */}
      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        {/* Right (7 cols): Step A — Transferring Traits Between Words */}
        <div className="md:col-span-7 p-4 rounded-3xl bg-[#0E1320] border-2 border-sky-500/45 flex flex-col justify-between gap-2.5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-300 text-xs font-black">
              <Layers className="w-3.5 h-3.5" />
              <span>חלק א׳ בכל טרנספורמר • העברת תכונות בין מילים (Attention)</span>
            </div>
            <p className="text-sm md:text-base font-bold text-slate-100 leading-snug">
              כל טרנספורמר אחראי להעביר <strong className="text-sky-300">חלק מהתכונות</strong> מהמילים הקודמות אל המילים שאחריהן — וכל אחד מתמחה בסוג אחר של קשר:
            </p>
          </div>

          <div className="space-y-2 my-auto">
            <div className="p-3 rounded-2xl bg-[#07090F] border border-amber-500/35 flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-black text-amber-300">מומחה לשמות תואר</div>
                <div className="text-xs md:text-sm font-bold text-slate-200">
                  מעביר תכונות של עצם אל המילה שמתארת אותו
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-xl bg-amber-500/15 border border-amber-400/35 text-xs font-black text-amber-200 shrink-0">
                "כדור" ← "אדום"
              </span>
            </div>

            <div className="p-3 rounded-2xl bg-[#07090F] border border-cyan-500/35 flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-black text-cyan-300">מומחה לפעולות</div>
                <div className="text-xs md:text-sm font-bold text-slate-200">
                  מעביר מי ביצע את הפעולה ומה קרה במשפט
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-xl bg-cyan-500/15 border border-cyan-400/35 text-xs font-black text-cyan-200 shrink-0">
                "הכלב המהיר" ← "תפס"
              </span>
            </div>

            <div className="p-3 rounded-2xl bg-[#07090F] border border-emerald-500/35 flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-black text-emerald-300">מומחה לחריזה / סגנון</div>
                <div className="text-xs md:text-sm font-bold text-slate-200">
                  מעביר קצב, שפה או צליל סיום ממילים קודמות בשיר
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-xs font-black text-emerald-200 shrink-0">
                "חתול" ← "טיול"
              </span>
            </div>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-sky-950/40 border border-sky-500/30 text-xs font-bold text-sky-100 flex items-center gap-2">
            <Repeat className="w-4 h-4 text-sky-300 shrink-0" />
            <span>חוזרים על השלב הזה שוב ושוב (עשרות שלבים!) — כך התכונות זורמות עד המילה האחרונה.</span>
          </div>
        </div>

        {/* Left (5 cols): Step B — Internal Logic / Consistency Check (FFN) */}
        <div className="md:col-span-5 p-4 rounded-3xl bg-gradient-to-b from-violet-950/45 to-[#0E1320] border-2 border-violet-400/50 flex flex-col justify-between gap-2.5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/20 border border-violet-400/40 text-violet-200 text-xs font-black">
              <Brain className="w-3.5 h-3.5" />
              <span>חלק ב׳ בסוף כל טרנספורמר • בדיקת היגיון פנימית</span>
            </div>
            <p className="text-sm font-bold text-slate-200 leading-snug">
              אחרי שהתכונות עברו, אזור נוסף עובר על <strong className="text-white">כל כרטיס לבד</strong>, מתקן דברים לא הגיוניים ומסיק מסקנות:
            </p>
          </div>

          <div className="space-y-2.5 my-auto">
            <div className="p-3 rounded-2xl bg-[#07090F] border border-violet-500/35 space-y-1">
              <div className="text-xs font-black text-violet-300">שילוב תכונות למשמעות מדויקת:</div>
              <div className="flex items-center justify-between gap-2 text-sm font-black">
                <span className="text-slate-200">תינוק + בת</span>
                <span className="text-violet-300">←</span>
                <span className="px-2.5 py-0.5 rounded-lg bg-violet-500/25 border border-violet-400/50 text-white">
                  תינוקת!
                </span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-[#07090F] border border-emerald-500/35 space-y-1">
              <div className="text-xs font-black text-emerald-300">פתרון דו-משמעות לפי הקשר:</div>
              <div className="flex items-center justify-between gap-2 text-sm font-black">
                <span className="text-slate-200">כדור + תפיסה</span>
                <span className="text-emerald-300">←</span>
                <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/25 border border-emerald-400/50 text-white">
                  כדור משחק (לא תרופה)
                </span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-[#07090F] border border-rose-500/35 space-y-1">
              <div className="text-xs font-black text-rose-300">תיקון סתירות לא הגיוניות:</div>
              <div className="flex items-center justify-between gap-2 text-xs md:text-sm font-black">
                <span className="text-slate-200">גם איש + גם תינוק?</span>
                <span className="text-rose-300">←</span>
                <span className="px-2 py-0.5 rounded-lg bg-rose-500/20 border border-rose-400/40 text-rose-100">
                  מאזן ל"ילד"
                </span>
              </div>
            </div>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-violet-950/50 border border-violet-400/35 text-xs font-bold text-violet-100 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
            <span>בסוף השרשרת, הכרטיס האחרון שלם והגיוני ← ניחוש המילה הבאה!</span>
          </div>
        </div>
      </div>

      {/* Bottom Presenter Fork: Choose Fast Track (Harry Potter Lab) OR Visual Story Track (Building + Movie) */}
      <div className="p-2.5 rounded-2xl bg-[#0E1320] border border-white/15 flex flex-wrap items-center justify-between gap-2.5">
        <span className="text-xs md:text-sm font-black text-slate-200 px-1">
          בחירת מסלול המשך למצגת:
        </span>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={goToVisualTrack}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-amber-400/45 text-amber-200 text-xs md:text-sm font-black transition cursor-pointer"
          >
            <Clapperboard className="w-4 h-4" />
            <span>מסלול מאויר: בניין ההבנה + הסרטון</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={goToHarryPotterLab}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-gradient-to-l from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 text-xs md:text-sm font-black shadow-lg transition cursor-pointer"
          >
            <Zap className="w-4 h-4" />
            <span>מסלול מהיר: דלג ישר למודל הארי פוטר!</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
