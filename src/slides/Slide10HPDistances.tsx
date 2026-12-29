import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import { HP_WORDS } from '../data/harryPotterCorpusData';
import { resolveHPWordIndex } from '../ml/hpWord2Vec';
import { getScaledTraitScore, getWordSimilarityPct } from '../ml/dimensionDecoder';
import { useHPModels } from '../ml/hpBackgroundStore';
import { BipolarBar, formatSigned } from './Slide04WordsToNumbers';

interface PairPreset {
  label: string;
  a: string;
  b: string;
}

const PAIR_PRESETS: PairPreset[] = [
  { label: 'הארי ↔ הרמיוני', a: 'הארי', b: 'הרמיוני' },
  { label: 'רון ↔ ג׳יני', a: 'רון', b: 'ג׳יני' },
  { label: 'הארי ↔ וולדמורט', a: 'הארי', b: 'וולדמורט' },
  { label: 'ג׳יימס ↔ לילי', a: 'ג׳יימס', b: 'לילי' },
  { label: 'הדוויג ↔ פוקס', a: 'הדוויג', b: 'פוקס' },
  { label: 'הארי ↔ שרביט', a: 'הארי', b: 'שרביט' },
];

const QUICK_PICKS = [
  'הארי',
  'הרמיוני',
  'רון',
  'ג׳יני',
  'דמבלדור',
  'וולדמורט',
  'דראקו',
  'סנייפ',
  'ג׳יימס',
  'לילי',
  'הדוויג',
  'פוקס',
  'שרביט',
  'גריפינדור',
  'סלית׳רין',
  'הוגוורטס',
  'סוהרסן',
];

export const Slide10HPDistances: React.FC = () => {
  const { dim, w2v, decodedDims, w2vReady, w2vPct, w2vRun, retrainW2V } = useHPModels(true);
  const [wordA, setWordA] = useState<string>('הארי');
  const [wordB, setWordB] = useState<string>('הרמיוני');

  const idxA = useMemo(() => Math.max(0, resolveHPWordIndex(wordA)), [wordA]);
  const idxB = useMemo(() => Math.max(0, resolveHPWordIndex(wordB)), [wordB]);

  const simPct = useMemo(
    () => (w2vReady ? getWordSimilarityPct(w2v, idxA, idxB) : 0),
    [w2v, w2vReady, idxA, idxB, w2vRun]
  );

  const neighborsA = useMemo(
    () => (w2vReady ? w2v.getNearestNeighbors(idxA, 4) : []),
    [w2v, w2vReady, idxA, w2vRun]
  );

  const neighborsB = useMemo(
    () => (w2vReady ? w2v.getNearestNeighbors(idxB, 4) : []),
    [w2v, w2vReady, idxB, w2vRun]
  );

  const verdict = useMemo(() => {
    if (idxA === idxB) return { text: 'אותה מילה בדיוק!', cls: 'text-emerald-300 bg-emerald-500/20 border-emerald-400/50' };
    if (simPct >= 50) return { text: 'קרובים מאוד במרחב!', cls: 'text-emerald-300 bg-emerald-500/20 border-emerald-400/50' };
    if (simPct >= 20) return { text: 'יש ביניהם קשר מסוים', cls: 'text-amber-300 bg-amber-500/20 border-amber-400/50' };
    if (simPct >= -10) return { text: 'רחוקים — עולמות שונים', cls: 'text-orange-300 bg-orange-500/20 border-orange-400/50' };
    return { text: 'הפוכים כמעט לגמרי!', cls: 'text-rose-300 bg-rose-500/20 border-rose-400/50' };
  }, [idxA, idxB, simPct]);

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2.5 animate-slide-up">
      {/* Top Bar: Preset Pairs + Background Training Status */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-black text-slate-400 ml-1">השוואות מהירות:</span>
          {PAIR_PRESETS.map((p) => {
            const active = wordA === p.a && wordB === p.b;
            return (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setWordA(p.a);
                  setWordB(p.b);
                }}
                className={`px-2.5 py-1 rounded-xl text-xs font-black border transition cursor-pointer ${
                  active
                    ? 'bg-amber-400 text-slate-950 border-amber-200 shadow'
                    : 'bg-[#0E1320] text-slate-300 border-slate-700 hover:border-slate-500'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-black border ${
              w2vReady
                ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-300'
                : 'bg-amber-950/50 border-amber-500/40 text-amber-300'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{w2vReady ? `אומן חי (ריצה #${w2vRun})` : `מאמן... ${w2vPct}%`}</span>
          </span>
          <button
            type="button"
            onClick={retrainW2V}
            className="p-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 cursor-pointer"
            title="אמן מחדש מאפס"
          >
            <RotateCcw className={`w-3.5 h-3.5 ${!w2vReady ? 'animate-spin text-amber-300' : ''}`} />
          </button>
        </div>
      </div>

      {!w2vReady ? (
        <div className="flex-1 flex items-center justify-center rounded-3xl bg-[#0E1320] border border-slate-800 text-slate-300 font-bold">
          מאמן את רשת הארי פוטר ברקע ({w2vPct}%)...
        </div>
      ) : (
        /* Main 3-Column Comparison: Card A (5) | Similarity Meter (2) | Card B (5) */
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
          {/* Card A */}
          <div className="md:col-span-5 p-3.5 rounded-3xl bg-[#0E1320] border-2 border-sky-400/45 flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-sky-300">כרטיס א׳:</span>
                <select
                  value={wordA}
                  onChange={(e) => setWordA(e.target.value)}
                  className="px-2.5 py-1 rounded-xl bg-[#07090F] border border-sky-400/50 text-white text-sm font-black cursor-pointer focus:outline-none"
                >
                  {QUICK_PICKS.map((w) => (
                    <option key={`qa-${w}`} value={w}>
                      {w}
                    </option>
                  ))}
                  <option disabled>──────────</option>
                  {HP_WORDS.map((m) => (
                    <option key={`a-${m.word}`} value={m.word}>
                      {m.word} ({m.category})
                    </option>
                  ))}
                </select>
              </div>
              <span className="text-[11px] font-bold text-slate-400">{HP_WORDS[idxA]?.category}</span>
            </div>

            <div className="flex flex-col gap-1.5 my-auto">
              {decodedDims.map((dim) => {
                const val = getScaledTraitScore(w2v, idxA, dim);
                return (
                  <div key={`a-${dim.dimIdx}`} className="flex items-center gap-2.5">
                    <span className="w-16 text-right text-xs font-bold text-slate-400 shrink-0">
                      תכונה {dim.slot}
                    </span>
                    <BipolarBar value={val} posColor="#38BDF8" heightClass="h-3" />
                    <span
                      dir="ltr"
                      className={`w-10 text-right font-mono text-xs font-black shrink-0 ${
                        val > 0 ? 'text-emerald-300' : val < 0 ? 'text-rose-400' : 'text-slate-500'
                      }`}
                    >
                      {formatSigned(val)}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Nearest Neighbors for A */}
            <div className="pt-1.5 border-t border-slate-800 flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] font-black text-slate-400">הכי קרובים ל"{wordA}":</span>
              {neighborsA.map((n) => (
                <button
                  key={n.meta.word}
                  type="button"
                  onClick={() => setWordB(n.meta.word)}
                  className="px-2 py-0.5 rounded-lg bg-sky-950/60 hover:bg-sky-900/70 border border-sky-500/30 text-[11px] font-bold text-sky-200 cursor-pointer"
                  title="לחצו להשוואה"
                >
                  {n.meta.word} ({Math.round(n.sim * 100)}%)
                </button>
              ))}
            </div>
          </div>

          {/* Center Column: Real Similarity Score */}
          <div className="md:col-span-2 p-3 rounded-3xl bg-gradient-to-b from-[#111827] to-[#0A0F1D] border border-slate-700/90 flex flex-col items-center justify-center gap-3 text-center">
            <Sparkles className="w-6 h-6 text-amber-300" />
            <div>
              <div className="text-[11px] font-bold text-slate-400">ציון קרבה אמיתי</div>
              <div className="text-[10px] font-bold text-slate-500">(על כל {dim} התכונות)</div>
            </div>

            <div
              dir="ltr"
              className={`text-4xl font-mono font-black ${
                simPct >= 50 ? 'text-emerald-300' : simPct >= 20 ? 'text-amber-300' : 'text-rose-400'
              }`}
            >
              {simPct > 0 ? `+${simPct}` : simPct}%
            </div>

            {/* Visual meter */}
            <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden relative border border-slate-700">
              <div className="absolute inset-y-0 left-1/2 w-px bg-white/30" />
              <div
                className={`absolute inset-y-0 rounded-full transition-all duration-500 ${
                  simPct >= 0 ? 'bg-emerald-400' : 'bg-rose-400'
                }`}
                style={
                  simPct >= 0
                    ? { left: '50%', width: `${simPct / 2}%` }
                    : { right: '50%', width: `${Math.abs(simPct) / 2}%` }
                }
              />
            </div>

            <div className={`px-2.5 py-1 rounded-xl border text-xs font-black leading-snug ${verdict.cls}`}>
              {verdict.text}
            </div>

            <p className="text-[11px] font-bold text-slate-400 leading-snug">
              אף אחד לא סיפר למחשב מי חבר של מי — הוא גילה לבד מתוך 6,658 משפטים!
            </p>
          </div>

          {/* Card B */}
          <div className="md:col-span-5 p-3.5 rounded-3xl bg-[#0E1320] border-2 border-amber-400/45 flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-amber-300">כרטיס ב׳:</span>
                <select
                  value={wordB}
                  onChange={(e) => setWordB(e.target.value)}
                  className="px-2.5 py-1 rounded-xl bg-[#07090F] border border-amber-400/50 text-white text-sm font-black cursor-pointer focus:outline-none"
                >
                  {QUICK_PICKS.map((w) => (
                    <option key={`qb-${w}`} value={w}>
                      {w}
                    </option>
                  ))}
                  <option disabled>──────────</option>
                  {HP_WORDS.map((m) => (
                    <option key={`b-${m.word}`} value={m.word}>
                      {m.word} ({m.category})
                    </option>
                  ))}
                </select>
              </div>
              <span className="text-[11px] font-bold text-slate-400">{HP_WORDS[idxB]?.category}</span>
            </div>

            <div className="flex flex-col gap-1.5 my-auto">
              {decodedDims.map((dim) => {
                const val = getScaledTraitScore(w2v, idxB, dim);
                return (
                  <div key={`b-${dim.dimIdx}`} className="flex items-center gap-2.5">
                    <span className="w-16 text-right text-xs font-bold text-slate-400 shrink-0">
                      תכונה {dim.slot}
                    </span>
                    <BipolarBar value={val} posColor="#FBBF24" heightClass="h-3" />
                    <span
                      dir="ltr"
                      className={`w-10 text-right font-mono text-xs font-black shrink-0 ${
                        val > 0 ? 'text-emerald-300' : val < 0 ? 'text-rose-400' : 'text-slate-500'
                      }`}
                    >
                      {formatSigned(val)}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Nearest Neighbors for B */}
            <div className="pt-1.5 border-t border-slate-800 flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] font-black text-slate-400">הכי קרובים ל"{wordB}":</span>
              {neighborsB.map((n) => (
                <button
                  key={n.meta.word}
                  type="button"
                  onClick={() => setWordA(n.meta.word)}
                  className="px-2 py-0.5 rounded-lg bg-amber-950/60 hover:bg-amber-900/70 border border-amber-500/30 text-[11px] font-bold text-amber-200 cursor-pointer"
                  title="לחצו להשוואה"
                >
                  {n.meta.word} ({Math.round(n.sim * 100)}%)
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
