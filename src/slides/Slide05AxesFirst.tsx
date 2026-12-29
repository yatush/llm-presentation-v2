import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { BipolarBar, FUN_TRAITS, FUN_WORDS, formatSigned } from './Slide04WordsToNumbers';

const PRESETS = [
  { a: 'dog', b: 'cat', label: 'כלב מול חתול (כמעט זהים!)' },
  { a: 'fridge', b: 'phone', label: 'מקרר מול טלפון (מכשירים!)' },
  { a: 'brother', b: 'trex', label: 'אח קטן מול טירקס!' },
  { a: 'dog', b: 'fridge', label: 'כלב מול מקרר (הפוכים!)' },
  { a: 'ball', b: 'red', label: 'כדור מול אדום' },
];

export const Slide05AxesFirst: React.FC = () => {
  const [idA, setIdA] = useState('dog');
  const [idB, setIdB] = useState('cat');

  const wordA = FUN_WORDS.find((w) => w.id === idA) ?? FUN_WORDS[0];
  const wordB = FUN_WORDS.find((w) => w.id === idB) ?? FUN_WORDS[1];

  // Real signed similarity on -100 .. 0 .. +100 (Cosine Similarity × 100):
  // +100 = identical traits, 0 = unrelated/noise, -100 = exact opposites!
  const dot = FUN_TRAITS.reduce((sum, tr) => sum + wordA.traits[tr.key] * wordB.traits[tr.key], 0);
  const normA = Math.sqrt(FUN_TRAITS.reduce((sum, tr) => sum + wordA.traits[tr.key] ** 2, 0)) || 1;
  const normB = Math.sqrt(FUN_TRAITS.reduce((sum, tr) => sum + wordB.traits[tr.key] ** 2, 0)) || 1;
  const simScore = Math.round((dot / (normA * normB)) * 100);

  const verdict =
    simScore >= 70
      ? {
          title: `ציון קרבה: ${formatSigned(simScore)} — מילים קרובות מאוד!`,
          note: `הפסים של "${wordA.word}" ו"${wordB.word}" מצביעים לאותו צד — לכן הציון חיובי גבוה (קרוב ל-+100)!`,
          box: 'bg-emerald-950/50 border-emerald-400/60',
          titleColor: 'text-emerald-300',
        }
      : simScore >= 20
      ? {
          title: `ציון קרבה: ${formatSigned(simScore)} — דומות רק בחלק מהתכונות!`,
          note: `"${wordA.word}" ו"${wordB.word}" מסכימות על חלק מהתכונות (למשל בלגן או מהירות), ושונות באחרות.`,
          box: 'bg-amber-950/45 border-amber-400/60',
          titleColor: 'text-amber-300',
        }
      : simScore > -20
      ? {
          title: `ציון קרבה: ${formatSigned(simScore)} — אין קשר (סביב 0 = ניטרלי)!`,
          note: `ל"${wordA.word}" ו"${wordB.word}" כמעט אין תכונות משותפות — ולכן הציון קרוב ל-0!`,
          box: 'bg-slate-900/90 border-slate-600',
          titleColor: 'text-slate-200',
        }
      : {
          title: `ציון קרבה: ${formatSigned(simScore)} — מילים הפוכות ורחוקות!`,
          note: `איפה ש"${wordA.word}" חיובי (+), "${wordB.word}" שלילי (-) — ולכן הציון שלילי!`,
          box: 'bg-rose-950/50 border-rose-400/60',
          titleColor: 'text-rose-300',
        };

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2.5 animate-slide-up">
      {/* Header */}
      <div className="text-center space-y-0.5">
        <h2 className="text-2xl md:text-4xl font-black text-white">
          איך יודעים מי <span className="text-emerald-400">קרוב</span> ומי <span className="text-rose-400">רחוק</span>? משווים כרטיסים!
        </h2>
        <p className="text-xs md:text-sm font-bold text-slate-300">
          <strong className="text-emerald-300">מספרים דומים = ציון חיובי (+100)</strong> •{' '}
          <strong className="text-slate-200">אין קשר = 0</strong> •{' '}
          <strong className="text-rose-300">מספרים הפוכים = ציון שלילי (-100)</strong>
        </p>
      </div>

      {/* Fun 1-Click Presets */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {PRESETS.map((p) => {
          const active = idA === p.a && idB === p.b;
          return (
            <button
              key={p.label}
              onClick={() => {
                setIdA(p.a);
                setIdB(p.b);
              }}
              className={`px-3.5 py-1 rounded-full text-xs md:text-sm font-extrabold border transition cursor-pointer ${
                active
                  ? 'bg-blue-600 text-white border-blue-400 shadow'
                  : 'bg-[#0E1320] text-slate-300 border-slate-700 hover:text-white'
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      {/* Side-by-Side 10-Trait Bipolar Comparison */}
      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-2 gap-3.5 items-stretch">
        {[
          { item: wordA, setId: setIdA, label: 'מילה א׳' },
          { item: wordB, setId: setIdB, label: 'מילה ב׳' },
        ].map(({ item, setId, label }) => (
          <div
            key={label}
            className="p-3 rounded-3xl bg-[#0E1320] border-2 border-slate-700/80 shadow-2xl flex flex-col justify-between gap-1.5"
          >
            <div className="flex items-center justify-between gap-2 pb-1 border-b border-slate-800">
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-extrabold text-slate-400">{label}:</span>
                <span className="text-xl font-black text-white">{item.word}</span>
              </div>
              <select
                value={item.id}
                onChange={(e) => setId(e.target.value)}
                className="px-2.5 py-1 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-200 cursor-pointer"
              >
                {FUN_WORDS.map((w) => (
                  <option key={w.id} value={w.id}>
                    החלף ל: {w.word}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1 my-auto">
              {FUN_TRAITS.map((tr) => {
                const val = item.traits[tr.key];
                const otherVal = (label === 'מילה א׳' ? wordB : wordA).traits[tr.key];
                const isCloseTrait = Math.abs(val - otherVal) <= 25;
                return (
                  <div key={tr.key} className="flex items-center gap-3">
                    <span className="w-48 md:w-52 text-right text-base md:text-lg font-black truncate shrink-0 leading-tight" style={{ color: tr.color }}>
                      {tr.label}
                    </span>
                    <BipolarBar value={val} posColor={tr.color} heightClass="h-4" />
                    <span
                      dir="ltr"
                      className={`w-14 text-right font-mono text-base md:text-lg font-black shrink-0 ${
                        val > 0
                          ? isCloseTrait
                            ? 'text-emerald-300'
                            : 'text-emerald-200'
                          : val < 0
                          ? 'text-rose-400'
                          : 'text-slate-500'
                      }`}
                    >
                      {formatSigned(val)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="text-sm font-bold text-amber-300/90 text-right pt-1 border-t border-slate-800 truncate">
              {item.tagline}
            </div>
          </div>
        ))}
      </div>

      {/* Big Closeness Verdict */}
      <div className={`px-5 py-2 rounded-2xl border-2 flex flex-wrap items-center justify-between gap-3 shrink-0 ${verdict.box}`}>
        <div className="space-y-0.5">
          <div className={`inline-flex items-center gap-1.5 text-base font-black ${verdict.titleColor}`}>
            <Sparkles className="w-4 h-4" />
            <span>{verdict.title}</span>
          </div>
          <p className="text-xs md:text-sm font-bold text-slate-100">{verdict.note}</p>
        </div>
        <button
          onClick={() => window.dispatchEvent(new CustomEvent('v2-next-slide'))}
          className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs md:text-sm font-black shadow transition cursor-pointer shrink-0"
        >
          השלב הבא: מעבירים תכונות במשפט! ←
        </button>
      </div>
    </div>
  );
};
