import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  RotateCcw,
} from 'lucide-react';

export interface SlideItem {
  id: string;
  section: 'פתיחה' | 'העולם הישן' | 'העולם החדש' | 'הארי פוטר (חי!)' | 'סיכום';
  title: string;
  shortLabel: string;
  presenterNote: string;
  component: React.ReactNode;
}

interface SlideDeckProps {
  slides: SlideItem[];
}

const SECTION_BADGE: Record<SlideItem['section'], string> = {
  פתיחה: 'bg-blue-500/20 text-blue-300 border-blue-400/40',
  'העולם הישן': 'bg-rose-500/20 text-rose-300 border-rose-400/40',
  'העולם החדש': 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
  'הארי פוטר (חי!)': 'bg-amber-500/20 text-amber-300 border-amber-400/40',
  סיכום: 'bg-violet-500/20 text-violet-300 border-violet-400/40',
};

export const SlideDeck: React.FC<SlideDeckProps> = ({ slides }) => {
  const [current, setCurrent] = useState(0);
  const [showNotes, setShowNotes] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const slide = slides[current];

  const goNext = () => setCurrent((c) => Math.min(slides.length - 1, c + 1));
  const goPrev = () => setCurrent((c) => Math.max(0, c - 1));

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'ArrowLeft' || e.key === 'PageDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowRight' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      }
    };
    const onCustomNext = () => goNext();
    const onCustomPrev = () => goPrev();
    const onCustomGoto = (e: Event) => {
      const targetId = (e as CustomEvent<string>).detail;
      const idx = slides.findIndex((s) => s.id === targetId);
      if (idx >= 0) setCurrent(idx);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('v2-next-slide', onCustomNext);
    window.addEventListener('v2-prev-slide', onCustomPrev);
    window.addEventListener('v2-goto-slide', onCustomGoto);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('v2-next-slide', onCustomNext);
      window.removeEventListener('v2-prev-slide', onCustomPrev);
      window.removeEventListener('v2-goto-slide', onCustomGoto);
    };
  }, [slides]);

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const toggleFs = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-[#07090F] text-white relative overflow-hidden">
      {/* Subtle Dark Studio Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[420px] h-[420px] rounded-full bg-blue-600/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-[420px] h-[420px] rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      {/* Top Dark Header Bar */}
      <header className="relative z-20 flex items-center justify-between gap-3 px-5 py-2.5 bg-[#0C101A]/90 backdrop-blur-md border-b border-slate-800">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="px-2.5 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-200 font-mono text-xs font-bold shrink-0">
            {current + 1} / {slides.length}
          </span>
          <span
            className={`px-2.5 py-0.5 rounded-full border text-xs font-extrabold shrink-0 ${SECTION_BADGE[slide.section]}`}
          >
            {slide.section}
          </span>
          <h1 className="text-sm md:text-base font-black text-slate-100 truncate">
            {slide.title}
          </h1>
        </div>

        {/* Clean Step Strip */}
        <div className="hidden lg:flex items-center gap-1 bg-slate-900/90 p-1 rounded-full border border-slate-800">
          {slides.map((s, idx) => {
            const active = idx === current;
            const past = idx < current;
            return (
              <button
                key={s.id}
                onClick={() => setCurrent(idx)}
                title={`${idx + 1}. ${s.shortLabel}`}
                className={`px-3 py-1 rounded-full text-xs font-extrabold transition cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white shadow-sm'
                    : past
                    ? 'text-emerald-400 hover:bg-slate-800'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                }`}
              >
                {s.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Utility Buttons */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => setCurrent(0)}
            title="חזרה להתחלה"
            className="p-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={() => setShowNotes((v) => !v)}
            title="הערות למנחה"
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer ${
              showNotes
                ? 'bg-blue-600 text-white border-blue-500'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-700'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">מנחה</span>
          </button>
          <button
            onClick={toggleFs}
            title="מסך מלא"
            className="p-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 transition cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Slide Canvas */}
      <main className="relative z-10 flex-1 overflow-y-auto px-4 md:px-7 py-3 flex items-center justify-center">
        <div key={slide.id} className="w-full h-full max-w-6xl flex flex-col">
          {slide.component}
        </div>
      </main>

      {/* Presenter Note Drawer */}
      {showNotes && (
        <div className="relative z-30 mx-6 mb-2 px-4 py-2.5 rounded-2xl bg-slate-900 border border-amber-500/40 text-slate-100 text-sm font-medium shadow-xl flex items-center justify-between gap-4">
          <span>
            <strong className="text-amber-300 ml-1.5">הערה למנחה:</strong>
            {slide.presenterNote}
          </span>
          <button
            onClick={() => setShowNotes(false)}
            className="text-xs font-bold text-slate-400 hover:text-white cursor-pointer shrink-0"
          >
            סגור
          </button>
        </div>
      )}

      {/* Bottom Navigation Footer */}
      <footer className="relative z-20 flex items-center justify-between px-5 py-2 bg-[#0C101A]/90 backdrop-blur-md border-t border-slate-800">
        <button
          onClick={goPrev}
          disabled={current === 0}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-30 border border-slate-700 text-slate-200 text-sm font-extrabold transition cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
          <span>הקודם</span>
        </button>

        <div className="flex items-center gap-2">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setCurrent(idx)}
              title={`${idx + 1}. ${s.shortLabel}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === current
                  ? 'w-8 bg-blue-500'
                  : idx < current
                  ? 'w-2.5 bg-emerald-400'
                  : 'w-2.5 bg-slate-700 hover:bg-slate-500'
              }`}
            />
          ))}
        </div>

        <button
          onClick={goNext}
          disabled={current === slides.length - 1}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-30 text-white text-sm font-extrabold shadow-sm transition cursor-pointer"
        >
          <span>הבא</span>
          <ChevronLeft className="w-4 h-4" />
        </button>
      </footer>
    </div>
  );
};
