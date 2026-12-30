import React, { useState } from 'react';
import { EyeOff, Lightbulb, Sparkles, Unlink } from 'lucide-react';
import { BipolarBar, FUN_TRAITS, FUN_WORDS, formatSigned, type TraitKey } from './Slide04WordsToNumbers';

const SENTENCE = [
  { word: 'הכלב', traitHint: 'חיה', color: '#34D399' },
  { word: 'המהיר', traitHint: 'מהירות', color: '#FB923C' },
  { word: 'תפס', traitHint: 'פעולה', color: '#38BDF8' },
  { word: 'כדור', traitHint: 'כדור / בחוץ', color: '#A3E635' },
  { word: 'אדום', traitHint: 'צבע אדום', color: '#FBBF24' },
];

// Target card of "אדום" once each preceding word passes PART of its traits (balanced!)
const FULL_RED_TRAITS: Record<TraitKey, number> = {
  animal: 45,
  home: 30,
  edible: -60,
  chaos: 40,
  metal: -55,
  speed: 55,
  redColor: 95,
  toyBall: 75,
  action: 50,
  outdoors: 65,
};

export const Slide06SentenceTrick: React.FC = () => {
  const [showSolution, setShowSolution] = useState(false);

  const redWord = FUN_WORDS.find((w) => w.id === 'red')!;
  const previewTraits = FUN_TRAITS.filter((t) =>
    ['animal', 'speed', 'redColor', 'toyBall', 'action', 'outdoors'].includes(t.key)
  );

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 animate-slide-up">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-xl md:text-2xl font-black text-white leading-tight">
          {showSolution
            ? 'הבעיה והרעיון: מעבירים חלק מהתכונות של כל מילה למילה האחרונה!'
            : 'הבעיה: איך מנחשים מילה הבאה כשלכל מילה יש כרטיס רק של עצמה?'}
        </h2>
      </div>

      {/* Sentence Strip — arrows smoothly appear only after clicking to reveal the solution! */}
      <div className="px-4 pt-1 pb-2.5 rounded-3xl bg-[#0E1320] border border-slate-700/80 flex flex-col items-center">
        <div className="w-full max-w-3xl">
          {/* SVG Curved Arrows (visible when showSolution is true; keeps height stable so nothing jumps!) */}
          <svg
            viewBox="0 0 768 66"
            preserveAspectRatio="none"
            className={`w-full h-14 overflow-visible transition-opacity duration-500 ${
              showSolution ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <defs>
              <marker id="arr-dog" markerWidth="6" markerHeight="6" refX="4.5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#34D399" />
              </marker>
              <marker id="arr-fast" markerWidth="6" markerHeight="6" refX="4.5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#FB923C" />
              </marker>
              <marker id="arr-caught" markerWidth="6" markerHeight="6" refX="4.5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#38BDF8" />
              </marker>
              <marker id="arr-ball" markerWidth="6" markerHeight="6" refX="4.5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#A3E635" />
              </marker>
            </defs>

            <text
              x="448"
              y="12"
              textAnchor="middle"
              fill="#FDE68A"
              fontSize="12"
              fontWeight="900"
            >
              כל מילה מעבירה חלק מהתכונות שלה למילה האחרונה!
            </text>

            {/* From "הכלב" (704) -> "אדום" (180) */}
            <path
              d="M 704 64 C 680 16, 205 16, 180 58"
              fill="none"
              stroke="#34D399"
              strokeWidth="2.5"
              strokeDasharray="6 3"
              markerEnd="url(#arr-dog)"
              opacity="0.92"
            />
            {/* From "המהיר" (576) -> "אדום" (188) */}
            <path
              d="M 576 64 C 555 24, 215 24, 188 58"
              fill="none"
              stroke="#FB923C"
              strokeWidth="2.5"
              strokeDasharray="6 3"
              markerEnd="url(#arr-fast)"
              opacity="0.92"
            />
            {/* From "תפס" (448) -> "אדום" (196) */}
            <path
              d="M 448 64 C 430 33, 225 33, 196 58"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.5"
              strokeDasharray="6 3"
              markerEnd="url(#arr-caught)"
              opacity="0.92"
            />
            {/* From "כדור" (320) -> "אדום" (204) */}
            <path
              d="M 320 64 C 305 42, 232 42, 204 58"
              fill="none"
              stroke="#A3E635"
              strokeWidth="2.5"
              strokeDasharray="6 3"
              markerEnd="url(#arr-ball)"
              opacity="0.95"
            />
          </svg>

          {/* 5 Word Pills + Target ??? aligned under the arrows */}
          <div className="grid grid-cols-6 gap-2 items-center text-center">
            {SENTENCE.map((item, i) => {
              const isLast = i === SENTENCE.length - 1;
              return (
                <div
                  key={item.word}
                  className={`px-2 py-1.5 rounded-2xl border-2 transition ${
                    isLast
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200 shadow-lg'
                      : showSolution
                      ? 'bg-[#07090F] border-slate-700 text-slate-200'
                      : 'bg-[#07090F] border-dashed border-slate-700 text-slate-400'
                  }`}
                >
                  <div className="text-base md:text-lg font-black leading-tight">{item.word}</div>
                  <div
                    className="text-[10px] font-extrabold leading-tight mt-0.5 transition-opacity duration-300"
                    style={{ color: showSolution ? item.color : '#64748B' }}
                  >
                    {showSolution
                      ? isLast
                        ? 'סופג את כולן!'
                        : `+ ${item.traitHint}`
                      : isLast
                      ? 'המילה האחרונה'
                      : 'מילה קודמת'}
                  </div>
                </div>
              );
            })}

            <div className="px-2 py-1.5 rounded-2xl bg-emerald-500/15 border-2 border-emerald-400/60 text-emerald-300">
              <div className="text-base md:text-lg font-black leading-tight">← ???</div>
              <div className="text-[10px] font-extrabold text-emerald-200 leading-tight mt-0.5">המילה הבאה</div>
            </div>
          </div>
        </div>
      </div>

      {/* Split: Step 1 (The Problem) | Step 2 (Click to Reveal the Idea!) */}
      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        {/* Right (6 cols): Step 1 — The Problem (Always Visible) */}
        <div className="md:col-span-6 p-3.5 rounded-3xl bg-[#0E1320] border-2 border-rose-500/45 flex flex-col justify-between gap-2">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-400/40 text-rose-300 text-xs font-extrabold">
              <Unlink className="w-3.5 h-3.5" />
              <span>חלק 1 • הבעיה: הכרטיס של "אדום" מכיר רק את עצמו</span>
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

        {/* Left (6 cols): Step 2 — Hidden behind click until presenter reveals the Solution */}
        {!showSolution ? (
          <button
            type="button"
            onClick={() => setShowSolution(true)}
            className="md:col-span-6 p-6 rounded-3xl bg-gradient-to-b from-emerald-950/35 to-[#0E1320] border-2 border-dashed border-emerald-400/55 hover:border-emerald-300 hover:bg-emerald-950/45 flex flex-col items-center justify-center gap-4 text-center transition cursor-pointer group"
          >
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center text-emerald-300 group-hover:scale-110 transition-transform shadow-lg">
              <Lightbulb className="w-9 h-9" />
            </div>
            <div className="space-y-1.5 max-w-sm">
              <div className="text-lg md:text-xl font-black text-white">
                איך אפשר לפתור את הבעיה הזו?
              </div>
              <p className="text-xs md:text-sm font-bold text-slate-300">
                עצרו רגע ושאלו את הכיתה — ואז לחצו לחשיפת הרעיון!
              </p>
            </div>
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-emerald-500 group-hover:bg-emerald-400 text-slate-950 text-sm font-black shadow-lg transition">
              <Sparkles className="w-4 h-4" />
              <span>לחצו לחשיפת הפתרון!</span>
            </span>
          </button>
        ) : (
          <div className="md:col-span-6 p-3.5 rounded-3xl bg-gradient-to-b from-emerald-950/45 to-[#0E1320] border-2 border-emerald-400/55 flex flex-col justify-between gap-2 animate-slide-up">
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-extrabold">
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>חלק 2 • הרעיון (הפתרון!): העברת תכונות למילה האחרונה</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSolution(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
                  title="הסתר פתרון (חזרה לחלק 1)"
                >
                  <EyeOff className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-xs md:text-sm font-bold text-slate-200 leading-snug">
                <strong className="text-emerald-300">כל מילה מעבירה חלק מהתכונות שלה למילה האחרונה ("אדום")</strong> — כך שהמשמעות של המילה האחרונה כבר כוללת את <strong className="text-white">משמעות כל המשפט</strong>!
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
              <span>עכשיו הכרטיס האחרון מחזיק את כל המשפט ← הניחוש קל: <strong className="text-white">"בחצר!"</strong></span>
              <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
            </div>
          </div>
        )}
      </div>

      {/* Bottom Bridge */}
      <div className="px-4 py-1.5 rounded-2xl bg-[#0E1320] border border-amber-400/35 flex items-center justify-between gap-3">
        <span className="text-xs md:text-sm font-bold text-slate-200">
          {showSolution ? (
            <>
              <strong className="text-amber-300">השאלה הבאה:</strong> איך מעבירים את התכונות האלה בצורה חכמה ומסודרת (בלי לערבב הכול)?
            </>
          ) : (
            <>
              <strong className="text-rose-300">חלק 1 מתוך 2:</strong> ראינו למה "אדום" לבד לא מספיק — לחצו למעלה כדי לחשוף את הרעיון!
            </>
          )}
        </span>
        <span className="text-xs font-black text-emerald-300 shrink-0">
          {showSolution ? 'המימוש בשקף הבא ←' : 'לחצו לחשיפת הפתרון'}
        </span>
      </div>
    </div>
  );
};
