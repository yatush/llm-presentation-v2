import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Database, Search } from 'lucide-react';

interface SuggestCase {
  id: string;
  tab: string;
  query: string;
  looksAt: string;
  suggestions: Array<{ prefix: string; rest: string; count: string }>;
  verdictGood: boolean;
  verdictTitle: string;
  verdictText: string;
}

const CASES: SuggestCase[] = [
  {
    id: 'sky',
    tab: '1. ביטוי נפוץ ("למה השמיים")',
    query: 'למה השמיים',
    looksAt: 'למה השמיים',
    suggestions: [
      { prefix: 'למה השמיים ', rest: 'כחולים', count: '142,000 חיפושים' },
      { prefix: 'למה השמיים ', rest: 'אדומים בשקיעה', count: '28,000 חיפושים' },
      { prefix: 'למה השמיים ', rest: 'שחורים בלילה', count: '19,000 חיפושים' },
    ],
    verdictGood: true,
    verdictTitle: 'כאן זה עובד מעולה!',
    verdictText: 'המון אנשים כבר חיפשו בדיוק את הצירוף הזה — אז ספירה פשוטה פוגעת בול.',
  },
  {
    id: 'red',
    tab: '2. מילה אחת ("אדום")',
    query: 'אדום',
    looksAt: 'אדום',
    suggestions: [
      { prefix: 'אדום ', rest: 'עולה', count: '95,000 חיפושים' },
      { prefix: 'אדום ', rest: 'לבן', count: '71,000 חיפושים' },
      { prefix: 'אדום ', rest: 'חזה', count: '34,000 חיפושים' },
    ],
    verdictGood: false,
    verdictTitle: 'בלי הקשר — רק סטטיסטיקה!',
    verdictText: 'המכונה סופרת אילו מילים הכי הרבה אנשים כתבו אחרי "אדום" — בלי לדעת על מה מדברים.',
  },
  {
    id: 'dog',
    tab: '3. משפט חדש וארוך!',
    query: 'הכלב המהיר תפס כדור אדום',
    looksAt: 'כדור אדום',
    suggestions: [
      { prefix: '...כדור אדום ', rest: 'במשחק מחשב', count: 'נפוץ אחרי "כדור אדום"' },
      { prefix: '...כדור אדום ', rest: 'או כדור כחול (מטריקס)', count: 'נפוץ אחרי "כדור אדום"' },
      { prefix: '...כדור אדום ', rest: 'לכאב ראש', count: 'נפוץ אחרי "כדור אדום"' },
    ],
    verdictGood: false,
    verdictTitle: 'כאן העולם הישן נשבר!',
    verdictText: 'אף אחד לא חיפש בדיוק את המשפט הזה! המערכת מסתכלת רק על "כדור אדום" ושוכחת לגמרי שהכלב המהיר תפס אותו!',
  },
];

export const Slide03OldWorld: React.FC = () => {
  const [caseIdx, setCaseIdx] = useState(0);
  const cur = CASES[caseIdx];

  return (
    <div className="w-full h-full flex flex-col justify-between gap-3 animate-slide-up">
      {/* Header */}
      <div className="text-center space-y-1">
        <h2 className="text-3xl md:text-4xl font-black text-white">
          העולם הישן: <span className="text-rose-400">Google Autocomplete</span>
        </h2>
        <p className="text-sm md:text-base font-bold text-slate-300">
          מאגר ענק של חיפושים — מסתכלים רק על <strong className="text-white">כמה מילים אחרונות</strong> ובוחרים מה הכי נפוץ אחריהן!
        </p>
      </div>

      {/* Case Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {CASES.map((c, idx) => (
          <button
            key={c.id}
            onClick={() => setCaseIdx(idx)}
            className={`px-4 py-1.5 rounded-full text-sm font-extrabold border transition cursor-pointer ${
              caseIdx === idx
                ? 'bg-rose-500 text-white border-rose-400 shadow'
                : 'bg-[#0E1320] text-slate-300 border-slate-700 hover:text-white'
            }`}
          >
            {c.tab}
          </button>
        ))}
      </div>

      {/* Main Split */}
      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        {/* Authentic Google Search Box (7 cols) */}
        <div className="md:col-span-7 p-5 rounded-3xl bg-[#0E1320] border border-slate-700/80 shadow-2xl flex flex-col justify-center gap-3.5">
          <div className="text-center select-none" style={{ direction: 'ltr' }}>
            <span className="text-4xl font-black tracking-tight">
              <span className="text-[#4285F4]">G</span>
              <span className="text-[#EA4335]">o</span>
              <span className="text-[#FBBC05]">o</span>
              <span className="text-[#4285F4]">g</span>
              <span className="text-[#34A853]">l</span>
              <span className="text-[#EA4335]">e</span>
            </span>
          </div>

          {/* Crisp White Google Search Box pops against true-black background! */}
          <div className="rounded-3xl bg-white text-slate-900 shadow-2xl overflow-hidden">
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <div className="text-base md:text-lg font-black text-slate-900 flex-1 truncate">
                {cur.query}
                <span className="inline-block w-0.5 h-5 bg-blue-600 align-middle mr-1 animate-caret" />
              </div>
              <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-rose-100 text-rose-700 border border-rose-200 shrink-0">
                רואה רק: "{cur.looksAt}"
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {cur.suggestions.map((s) => (
                <div
                  key={s.rest}
                  className="flex items-center justify-between gap-2 px-4 py-3 hover:bg-slate-50 transition"
                >
                  <div className="flex items-center gap-2.5 text-base text-slate-700">
                    <Search className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>
                      {s.prefix}
                      <strong className="font-black text-slate-950">{s.rest}</strong>
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-500 shrink-0">
                    {s.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Diagnosis Card (5 cols) */}
        <div className="md:col-span-5 flex flex-col justify-between gap-3">
          <div className="p-4 rounded-3xl bg-[#0E1320] border border-slate-700/80 space-y-2.5">
            <div className="inline-flex items-center gap-2 text-sm font-black text-blue-300">
              <Database className="w-4 h-4" />
              <span>איך העולם הישן עבד?</span>
            </div>
            <ul className="space-y-2 text-sm md:text-base text-slate-200 font-bold">
              <li>• אסף מיליארדי חיפושים קודמים של אנשים.</li>
              <li>• הסתכל רק על <strong className="text-white">המילים האחרונות</strong>.</li>
              <li>• שלף את המילה שהופיעה אחריהן הכי הרבה.</li>
              <li>• <strong className="text-rose-400">אפס הבנה של משמעות!</strong></li>
            </ul>
          </div>

          <div
            className={`flex-1 p-4 rounded-3xl border-2 flex flex-col justify-center gap-2 ${
              cur.verdictGood
                ? 'bg-emerald-950/50 border-emerald-400/60 text-emerald-100'
                : 'bg-rose-950/50 border-rose-400/60 text-rose-100'
            }`}
          >
            <div className="flex items-center gap-2 text-base font-black">
              {cur.verdictGood ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
              )}
              <span>{cur.verdictTitle}</span>
            </div>
            <p className="text-sm md:text-base font-bold leading-relaxed">{cur.verdictText}</p>
          </div>
        </div>
      </div>

      {/* Bottom Transition */}
      <div className="px-5 py-3 rounded-2xl bg-emerald-950/60 border border-emerald-400/50 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm md:text-base font-extrabold text-emerald-100">
          זה היה העולם הישן! עכשיו עוברים ל<span className="text-emerald-300 underline decoration-2">עולם החדש</span>: איך מחשב מבין מילים באמת?
        </p>
        <button
          onClick={() => window.dispatchEvent(new CustomEvent('v2-next-slide'))}
          className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-black shadow transition cursor-pointer shrink-0"
        >
          כניסה לעולם החדש ←
        </button>
      </div>
    </div>
  );
};
