import React, { useState } from 'react';
import { Sparkles, Wand2 } from 'lucide-react';

export type TraitKey =
  | 'animal'
  | 'home'
  | 'edible'
  | 'chaos'
  | 'metal'
  | 'speed'
  | 'redColor'
  | 'toyBall'
  | 'action'
  | 'outdoors';

export interface FunWord {
  id: string;
  word: string;
  tagline: string;
  traits: Record<TraitKey, number>; // -100 (מאוד לא) .. 0 (לא רלוונטי) .. +100 (מאוד כן)
}

export const FUN_TRAITS: Array<{ key: TraitKey; label: string; color: string }> = [
  { key: 'animal', label: 'חיה', color: '#34D399' },
  { key: 'home', label: 'נמצא בבית', color: '#FBBF24' },
  { key: 'edible', label: 'אכיל? (טעים)', color: '#FB7185' },
  { key: 'chaos', label: 'עושה בלגן', color: '#C084FC' },
  { key: 'metal', label: 'מתכת / טכנולוגיה', color: '#38BDF8' },
  { key: 'speed', label: 'מהירות / תנועה', color: '#FB923C' },
  { key: 'redColor', label: 'צבע אדום', color: '#F43F5E' },
  { key: 'toyBall', label: 'משחק / כדור', color: '#10B981' },
  { key: 'action', label: 'פעולה (קורה משהו!)', color: '#60A5FA' },
  { key: 'outdoors', label: 'בחוץ / בחצר', color: '#A3E635' },
];

export const FUN_WORDS: FunWord[] = [
  {
    id: 'dog',
    word: 'כלב',
    tagline: 'חבר הכי טוב — רץ מהר, אוהב כדורים ולועס נעליים!',
    traits: { animal: 95, home: 85, edible: -100, chaos: 80, metal: -95, speed: 85, redColor: -85, toyBall: 75, action: 35, outdoors: 85 },
  },
  {
    id: 'cat',
    word: 'חתול',
    tagline: 'כמעט אותם מספרים כמו כלב — רק בטוח שהוא המלך של הבית!',
    traits: { animal: 95, home: 90, edible: -100, chaos: 75, metal: -95, speed: 80, redColor: -85, toyBall: 55, action: 30, outdoors: 65 },
  },
  {
    id: 'pizza',
    word: 'פיצה',
    tagline: '100+ אכילה, 95- חיה — ועם רוטב עגבניות אדום!',
    traits: { animal: -95, home: 85, edible: 100, chaos: 35, metal: -100, speed: -80, redColor: 65, toyBall: -60, action: 0, outdoors: 0 },
  },
  {
    id: 'fridge',
    word: 'מקרר',
    tagline: 'יושב בשקט (85- בלגן), לא זז לשום מקום (95- מהירות), ושומר על הפיצה!',
    traits: { animal: -100, home: 98, edible: -95, chaos: -85, metal: 95, speed: -95, redColor: -70, toyBall: -90, action: -85, outdoors: -90 },
  },
  {
    id: 'brother',
    word: 'אח קטן',
    tagline: 'לא באמת חיה (60-), אבל 100+ בלגן ו-100+ בבית!',
    traits: { animal: -60, home: 100, edible: -100, chaos: 100, metal: -100, speed: 90, redColor: -90, toyBall: 80, action: 75, outdoors: 60 },
  },
  {
    id: 'trex',
    word: 'טירקס (T-Rex)',
    tagline: '100+ חיה, 100+ בלגן — וטוב מאוד ש-100- בבית!',
    traits: { animal: 100, home: -100, edible: -100, chaos: 100, metal: -100, speed: 85, redColor: -80, toyBall: -80, action: 80, outdoors: 100 },
  },
  {
    id: 'phone',
    word: 'טלפון',
    tagline: 'מתכת וטכנולוגיה בבית — כמעט אותם מספרים כמו מקרר!',
    traits: { animal: -100, home: 95, edible: -100, chaos: -40, metal: 95, speed: -70, redColor: -50, toyBall: 10, action: -30, outdoors: 0 },
  },
  {
    id: 'ball',
    word: 'כדור',
    tagline: 'משחק מתגלגל בחצר — לא חיה ולא מתכת, מושלם לתפיסה!',
    traits: { animal: -90, home: 10, edible: -95, chaos: 30, metal: -80, speed: 75, redColor: 0, toyBall: 100, action: 40, outdoors: 90 },
  },
  {
    id: 'caught',
    word: 'תפס',
    tagline: 'מילת פעולה מהירה (100+ פעולה) — רוב שאר התכונות 0 (לא רלוונטי)!',
    traits: { animal: 0, home: 0, edible: 0, chaos: 25, metal: 0, speed: 85, redColor: 0, toyBall: 45, action: 100, outdoors: 40 },
  },
  {
    id: 'red',
    word: 'אדום',
    tagline: 'רק צבע אדום (+100) — כל השאר 0 (לא רלוונטי), כי הכול יכול להיות אדום!',
    traits: { animal: 0, home: 0, edible: 0, chaos: 0, metal: 0, speed: 0, redColor: 100, toyBall: 0, action: 0, outdoors: 0 },
  },
];

export function formatSigned(v: number): string {
  if (v > 0) return `+${v}`;
  return `${v}`;
}

export const BipolarBar: React.FC<{ value: number; posColor: string; heightClass?: string }> = ({
  value,
  posColor,
  heightClass = 'h-5',
}) => {
  const pct = Math.min(50, Math.abs(value) / 2);
  const isPos = value > 0;
  const isNeg = value < 0;

  return (
    <div
      dir="ltr"
      className={`relative flex-1 ${heightClass} rounded-lg bg-[#07090F] border border-slate-800 overflow-hidden`}
    >
      {/* Center 0 Line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-slate-600 z-10" />

      {/* Positive Bar (0 -> left in RTL Hebrew!) */}
      {isPos && (
        <div
          className="absolute top-0.5 bottom-0.5 right-1/2 rounded-l-md transition-all duration-400"
          style={{ width: `${Math.max(2, pct)}%`, backgroundColor: posColor }}
        />
      )}

      {/* Negative Bar (0 -> right in RTL Hebrew!) */}
      {isNeg && (
        <div
          className="absolute top-0.5 bottom-0.5 left-1/2 rounded-r-md transition-all duration-400 bg-rose-500/85"
          style={{ width: `${Math.max(2, pct)}%` }}
        />
      )}

      {/* Neutral 0 dot */}
      {value === 0 && (
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-slate-500 z-20" />
      )}
    </div>
  );
};

export const Slide04WordsToNumbers: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('dog');
  const [droppedIds, setDroppedIds] = useState<string[]>(['dog']);

  const cur = FUN_WORDS.find((w) => w.id === selectedId) ?? FUN_WORDS[0];

  const handleDrop = (id: string) => {
    setSelectedId(id);
    setDroppedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2.5 animate-slide-up">
      {/* Header */}
      <div className="text-center space-y-1">
        <h2 className="text-2xl md:text-4xl font-black text-white">
          העולם החדש: לכל מילה יש <span className="text-emerald-400">תכונות במספרים!</span>
        </h2>
        <p className="text-xs md:text-sm font-bold text-slate-300">
          כל תכונה נעה מ-<strong className="text-rose-400">-100 (מאוד לא)</strong> • דרך{' '}
          <strong className="text-slate-200">0 (לא רלוונטי)</strong> • ועד{' '}
          <strong className="text-emerald-400">+100 (מאוד כן)</strong>! לחצו על מילה להפיל אותה לסורק:
        </p>
      </div>

      {/* Word Drop Tray */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {FUN_WORDS.map((w) => {
          const active = w.id === selectedId;
          const seen = droppedIds.includes(w.id);
          return (
            <button
              key={w.id}
              onClick={() => handleDrop(w.id)}
              className={`px-3.5 py-1.5 rounded-2xl text-sm md:text-base font-black border-2 transition cursor-pointer ${
                active
                  ? 'bg-emerald-400 text-slate-950 border-emerald-200 shadow-lg scale-105'
                  : seen
                  ? 'bg-emerald-950/50 text-emerald-200 border-emerald-500/50 hover:border-emerald-300'
                  : 'bg-[#0E1320] text-white border-slate-700 hover:border-emerald-400 hover:-translate-y-0.5'
              }`}
            >
              {w.word}
            </button>
          );
        })}
      </div>

      {/* Main 10-Trait Bipolar Scanner Card */}
      <div className="flex-1 min-h-0 p-4 md:p-5 rounded-3xl bg-[#0E1320] border-2 border-emerald-500/40 shadow-2xl flex flex-col justify-between gap-2.5 max-w-5xl mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-extrabold">
              <Wand2 className="w-3.5 h-3.5" />
              <span>סורק התכונות</span>
            </span>
            <span className="text-2xl md:text-3xl font-black text-white">{cur.word}</span>
          </div>
          <span className="text-sm md:text-base font-extrabold text-amber-300">{cur.tagline}</span>
        </div>

        {/* Scale Legend (single column) */}
        <div className="flex items-center gap-3 text-sm font-mono font-bold text-slate-400">
          <div className="w-52 md:w-56 shrink-0" />
          <div dir="rtl" className="flex-1 flex items-center justify-between px-1">
            <span className="text-rose-400">-100 (מאוד לא)</span>
            <span className="text-slate-400">0</span>
            <span className="text-emerald-400">+100 (מאוד כן)</span>
          </div>
          <div className="w-14 shrink-0" />
        </div>

        {/* 10 Bipolar Equalizer Trait Bars in 1 clean vertical column */}
        <div className="flex flex-col gap-1 my-auto">
          {FUN_TRAITS.map((tr) => {
            const val = cur.traits[tr.key];
            return (
              <div key={tr.key} className="flex items-center gap-3">
                <div className="w-52 md:w-56 text-right text-lg md:text-xl font-black shrink-0 leading-tight" style={{ color: tr.color }}>
                  {tr.label}
                </div>
                <BipolarBar value={val} posColor={tr.color} heightClass="h-5" />
                <div
                  dir="ltr"
                  className={`w-14 text-right font-mono text-lg md:text-xl font-black shrink-0 ${
                    val > 0 ? 'text-emerald-300' : val < 0 ? 'text-rose-400' : 'text-slate-500'
                  }`}
                >
                  {formatSigned(val)}
                </div>
              </div>
            );
          })}
        </div>

        {/* Number Signature Strip (RTL order: first trait on the right, each signed number properly formatted) */}
        <div className="px-4 py-2 rounded-2xl bg-[#07090F] border border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs md:text-sm">
          <span className="font-bold text-slate-300">
            ככה המחשב רואה את המילה <strong className="text-white">"{cur.word}"</strong>:
          </span>
          <span className="font-mono font-black text-emerald-300 inline-flex items-center gap-1" dir="rtl">
            <span>[</span>
            {FUN_TRAITS.map((t, i) => {
              const v = cur.traits[t.key];
              return (
                <React.Fragment key={t.key}>
                  <span
                    dir="ltr"
                    className={v > 0 ? 'text-emerald-300' : v < 0 ? 'text-rose-400' : 'text-slate-500'}
                  >
                    {formatSigned(v)}
                  </span>
                  {i < FUN_TRAITS.length - 1 && <span className="text-slate-500">,</span>}
                </React.Fragment>
              );
            })}
            <span>]</span>
          </span>
        </div>
      </div>

      {/* Bottom Bridge */}
      <div className="px-5 py-2.5 rounded-2xl bg-blue-950/60 border border-blue-500/40 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm md:text-base font-extrabold text-blue-100">
          <Sparkles className="w-4 h-4 inline ml-1 text-amber-300" />
          ב-ChatGPT יש <span className="text-amber-300">אלפי תכונות (ממדים)</span> כאלה מ-100- עד 100+! ועכשיו: איך יודעים מי קרוב למי?
        </p>
        <button
          onClick={() => window.dispatchEvent(new CustomEvent('v2-next-slide'))}
          className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-black shadow transition cursor-pointer shrink-0"
        >
          בואו נשווה 2 כרטיסים! ←
        </button>
      </div>
    </div>
  );
};
