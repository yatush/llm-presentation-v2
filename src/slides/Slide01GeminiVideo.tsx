import React, { useEffect, useState } from 'react';
import { Gauge, Pause, Play, RotateCcw, Sparkles } from 'lucide-react';

interface DemoPrompt {
  id: string;
  label: string;
  question: string;
  answerWords: string[];
}

const PROMPTS: DemoPrompt[] = [
  {
    id: 'sky',
    label: 'למה השמיים כחולים?',
    question: 'למה השמיים כחולים? תסביר בקצרה לילדים בכיתה ז׳.',
    answerWords: [
      'אור',
      'השמש',
      'נראה',
      'לבן,',
      'אבל',
      'הוא',
      'בעצם',
      'מורכב',
      'מכל',
      'צבעי',
      'הקשת.',
      'כשהאור',
      'פוגע',
      'באוויר',
      'שבאטמוספרה,',
      'הצבע',
      'הכחול',
      'מתפזר',
      'לכל',
      'הכיוונים',
      'הרבה',
      'יותר',
      'משאר',
      'הצבעים',
      '—',
      'ולכן',
      'אנחנו',
      'רואים',
      'שמיים',
      'כחולים!',
    ],
  },
  {
    id: 'dog',
    label: 'סיפור קצר על כלב',
    question: 'תמציא משפט פתיחה קצר וחמוד על כלב מהיר בחצר.',
    answerWords: [
      'בבוקר',
      'שמשי',
      'אחד,',
      'הכלב',
      'המהיר',
      'זינק',
      'באוויר',
      'ותפס',
      'כדור',
      'אדום',
      'בחצר',
      'הירוקה,',
      'ורץ',
      'בגאווה',
      'להביא',
      'אותו',
      'בחזרה!',
    ],
  },
  {
    id: 'ai',
    label: 'איך אתה עובד?',
    question: 'היי Gemini, איך אתה בכלל יודע לענות לי על שאלות?',
    answerWords: [
      'סוד',
      'קטן:',
      'אין',
      'לי',
      'תשובות',
      'מוכנות',
      'מראש.',
      'בכל',
      'רגע',
      'אני',
      'קורא',
      'את',
      'המילים',
      'שנכתבו',
      'עד',
      'עכשיו',
      '—',
      'ומנחש',
      'רק',
      'מילה',
      'אחת',
      'הבאה',
      'בתור!',
    ],
  },
];

export const Slide01GeminiVideo: React.FC = () => {
  const [promptIdx, setPromptIdx] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'thinking' | 'streaming' | 'done'>('idle');
  const [shownCount, setShownCount] = useState(0);
  const [slowMo, setSlowMo] = useState(false);

  const cur = PROMPTS[promptIdx];

  useEffect(() => {
    if (phase === 'thinking') {
      const t = window.setTimeout(() => {
        setPhase('streaming');
        setShownCount(1);
      }, 600);
      return () => clearTimeout(t);
    }
    if (phase === 'streaming') {
      if (shownCount >= cur.answerWords.length) {
        setPhase('done');
        return;
      }
      const delay = slowMo ? 480 : 150;
      const t = window.setTimeout(() => {
        setShownCount((c) => c + 1);
      }, delay);
      return () => clearTimeout(t);
    }
  }, [phase, shownCount, slowMo, cur.answerWords.length]);

  const startPlayback = () => {
    setShownCount(0);
    setPhase('thinking');
  };

  const togglePlayPause = () => {
    if (phase === 'idle' || phase === 'done') startPlayback();
    else setPhase('idle');
  };

  const selectPrompt = (idx: number) => {
    setPromptIdx(idx);
    setShownCount(0);
    setPhase('idle');
  };

  const progressPct = Math.round((shownCount / cur.answerWords.length) * 100);

  return (
    <div className="w-full h-full flex flex-col justify-between gap-3 animate-slide-up">
      {/* Hero Title */}
      <div className="text-center space-y-1">
        <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
          שואלים את <span className="bg-gradient-to-l from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">Gemini</span> שאלה — תסתכלו טוב על המסך!
        </h2>
      </div>

      {/* Dark Gemini Video Player Frame */}
      <div className="flex-1 min-h-0 flex flex-col rounded-3xl bg-[#0E1320] border border-slate-700/80 shadow-2xl overflow-hidden">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 bg-[#131A2B] border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-600 flex items-center justify-center text-white shadow">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-black text-white text-base">Gemini</span>
            <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-blue-500/20 border border-blue-400/40 text-blue-200">
              הדמיית וידאו חיה
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {PROMPTS.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => selectPrompt(idx)}
                className={`px-3 py-1 rounded-full text-sm font-extrabold transition cursor-pointer ${
                  promptIdx === idx
                    ? 'bg-blue-600 text-white shadow'
                    : 'bg-slate-900 border border-slate-700 text-slate-300 hover:text-white'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 p-5 md:p-6 flex flex-col justify-between gap-4 overflow-y-auto">
          <div className="space-y-4 max-w-4xl mx-auto w-full">
            {/* User Bubble */}
            <div className="flex justify-start">
              <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl rounded-tr-sm bg-blue-600 text-white shadow-lg">
                <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-xs font-black shrink-0">
                  אני
                </span>
                <span className="text-base md:text-xl font-bold">{cur.question}</span>
              </div>
            </div>

            {/* Gemini Response Area */}
            <div className="flex items-start gap-3">
              <div
                className={`w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-600 flex items-center justify-center text-white shrink-0 shadow-md ${
                  phase === 'thinking' || phase === 'streaming' ? 'animate-pulse' : ''
                }`}
              >
                <Sparkles className="w-5 h-5" />
              </div>

              <div className="flex-1 p-5 rounded-2xl rounded-tl-sm bg-[#090D16] border border-slate-700/80 min-h-[145px] flex flex-col justify-between gap-3">
                {phase === 'idle' && shownCount === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 py-3">
                    <p className="text-base font-bold text-slate-300">
                      לחצו על <strong className="text-blue-400">"הפעל תגובה ▶"</strong> ושימו לב איך הטקסט מופיע על המסך!
                    </p>
                    <button
                      onClick={startPlayback}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white text-base font-black shadow-lg transition hover:scale-105 cursor-pointer"
                    >
                      <Play className="w-5 h-5 fill-current" />
                      <span>הפעל תגובה (שלח ל-Gemini)</span>
                    </button>
                  </div>
                ) : phase === 'thinking' ? (
                  <div className="flex items-center gap-2.5 text-blue-300 font-bold text-lg py-5">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-bounce" />
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:120ms]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-violet-400 animate-bounce [animation-delay:240ms]" />
                    <span className="mr-1">Gemini חושב...</span>
                  </div>
                ) : (
                  <div className="text-xl md:text-2xl font-bold text-slate-100 leading-relaxed flex flex-wrap items-baseline gap-x-2 gap-y-1.5">
                    {cur.answerWords.slice(0, shownCount).map((word, idx) => {
                      const isNewest = idx === shownCount - 1 && phase === 'streaming';
                      return (
                        <span
                          key={`${cur.id}-${idx}`}
                          className={`inline-block rounded-lg transition-all duration-200 ${
                            isNewest
                              ? 'bg-blue-500/30 text-blue-200 px-2 ring-2 ring-blue-400 scale-105'
                              : 'text-slate-100'
                          }`}
                        >
                          {word}
                        </span>
                      );
                    })}
                    {phase === 'streaming' && (
                      <span className="inline-block w-3 h-6 rounded-sm bg-blue-400 animate-caret align-middle" />
                    )}
                  </div>
                )}

                {(shownCount > 0 || phase === 'thinking') && (
                  <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-sm">
                    <span className="font-mono font-bold text-blue-300">
                      מילה #{shownCount} מתוך {cur.answerWords.length}
                      {slowMo ? ' (הילוך איטי ×0.25!)' : ''}
                    </span>
                    <span className="font-bold text-slate-400">
                      {phase === 'done'
                        ? 'הסתיים! שמתם לב איך המילים הופיעו?'
                        : 'מילה אחת בכל פעם...'}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="max-w-4xl mx-auto w-full flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
            <div className="flex items-center gap-2">
              <button
                onClick={togglePlayPause}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-slate-200 text-slate-950 text-sm font-black transition cursor-pointer"
              >
                {phase === 'streaming' ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>השהה</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>{shownCount > 0 && phase !== 'done' ? 'המשך' : 'נגן מחדש'}</span>
                  </>
                )}
              </button>

              <button
                onClick={() => setSlowMo((s) => !s)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-sm font-extrabold transition cursor-pointer ${
                  slowMo
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                    : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
                }`}
              >
                <Gauge className="w-4 h-4" />
                <span>{slowMo ? 'הילוך איטי פעיל' : 'הילוך איטי'}</span>
              </button>

              {shownCount > 0 && (
                <button
                  onClick={() => {
                    setPhase('idle');
                    setShownCount(0);
                  }}
                  className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 cursor-pointer"
                  title="אפס"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex-1 min-w-[160px] flex items-center gap-2.5">
              <div className="flex-1 h-2.5 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-l from-blue-500 to-cyan-400 transition-all duration-150"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="font-mono text-sm font-bold text-slate-300 w-10 text-left">
                {progressPct}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Reveal */}
      <div className="px-5 py-3 rounded-2xl bg-blue-950/60 border border-blue-500/40 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm md:text-base font-extrabold text-blue-100">
          שמתם לב? <span className="text-blue-300">Gemini לא כותב את כל התשובה מראש</span> — הוא מוסיף <span className="text-amber-300 underline decoration-2">מילה אחת, ועוד מילה, ועוד מילה!</span>
        </p>
        <button
          onClick={() => window.dispatchEvent(new CustomEvent('v2-next-slide'))}
          className="px-4 py-2 rounded-xl bg-blue-500 hover:bg-blue-400 text-white text-sm font-black shadow transition cursor-pointer shrink-0"
        >
          איך הוא מנחש כל מילה? ←
        </button>
      </div>
    </div>
  );
};
