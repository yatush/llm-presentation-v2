import React, { useEffect, useMemo, useRef, useState } from 'react';

interface CalloutBadge {
  text: string;
  positionClass: string;
  styleClass: string;
}

interface KidCastMember {
  id: number;
  word: string;
  image: string;
  ringClass: string;
  activeBgClass: string;
  textClass: string;
}

const KID_CAST: KidCastMember[] = [
  {
    id: 0,
    word: 'הכלב',
    image: 'storyboard/kids/kid_01_dog.jpg',
    ringClass: 'border-sky-400/70',
    activeBgClass: 'bg-sky-500/20 border-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.25)]',
    textClass: 'text-sky-200',
  },
  {
    id: 1,
    word: 'המהיר',
    image: 'storyboard/kids/kid_02_fast.jpg',
    ringClass: 'border-orange-400/70',
    activeBgClass: 'bg-orange-500/20 border-orange-400 shadow-[0_0_15px_rgba(251,146,60,0.25)]',
    textClass: 'text-orange-200',
  },
  {
    id: 2,
    word: 'תפס',
    image: 'storyboard/kids/kid_03_caught.jpg',
    ringClass: 'border-emerald-400/70',
    activeBgClass: 'bg-emerald-500/20 border-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.25)]',
    textClass: 'text-emerald-200',
  },
  {
    id: 3,
    word: 'כדור',
    image: 'storyboard/kids/kid_04_ball.jpg',
    ringClass: 'border-amber-400/70',
    activeBgClass: 'bg-amber-500/20 border-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.25)]',
    textClass: 'text-amber-200',
  },
  {
    id: 4,
    word: 'אדום',
    image: 'storyboard/kids/kid_05_red.jpg',
    ringClass: 'border-rose-400/80',
    activeBgClass: 'bg-rose-500/25 border-rose-400 shadow-[0_0_16px_rgba(251,113,133,0.3)]',
    textClass: 'text-rose-200',
  },
];

interface MovieScene {
  id: number;
  image: string;
  durationSec: number;
  shortTitle: string;
  floorBadge: string;
  badgeClass: string;
  subtitleLine1: string;
  subtitleLine2: string;
  kenBurnsClass: string;
  objectPosition?: string;
  highlightKids?: number[];
  callouts?: CalloutBadge[];
}

const SCENES: MovieScene[] = [
  {
    id: 1,
    image: 'storyboard/scene_01.jpg',
    durationSec: 9.0,
    shortTitle: '1. כניסה',
    floorBadge: 'קומה 0 • הכניסה לבניין ההבנה',
    badgeClass: 'bg-sky-500/25 border-sky-400/50 text-sky-200',
    subtitleLine1: '5 ילדים נכנסים לבניין ההבנה — כל ילד הוא מילה: "הכלב המהיר תפס כדור אדום".',
    subtitleLine2: 'מעל כל ראש מרחף כרטיס תכונות. ל"אדום" דולק רק פס אדום אחד — הוא עוד לא יודע כלום על הכלב!',
    kenBurnsClass: 'kb-zoom-in-left',
  },
  {
    id: 2,
    image: 'storyboard/scene_01b_building.jpg',
    durationSec: 8.0,
    shortTitle: '2. הבניין',
    floorBadge: 'מפת-על • בניין ההבנה (המון קומות!)',
    badgeClass: 'bg-indigo-500/30 border-indigo-400/55 text-indigo-100',
    subtitleLine1: 'ב"בניין ההבנה" יש המון קומות שעולות עד העננים — ובכל קומה בדיוק 4 חדרים קבועים.',
    subtitleLine2: 'ולמעלה על הגג מחכה מכונת הניחוש, שתנחש בסוף מהי המילה הבאה!',
    kenBurnsClass: 'kb-pan-up',
    callouts: [
      {
        text: '🎯 מכונת הניחוש על הגג',
        positionClass: 'top-14 left-5',
        styleClass: 'bg-amber-500/25 border-amber-300/60 text-amber-100',
      },
      {
        text: '🏢 המון קומות • 4 חדרים בכל קומה',
        positionClass: 'top-14 right-5',
        styleClass: 'bg-sky-500/25 border-sky-300/60 text-sky-100',
      },
    ],
  },
  {
    id: 3,
    image: 'storyboard/scene_02.jpg',
    durationSec: 7.0,
    shortTitle: '3. מעלית 1',
    floorBadge: 'מעלית • עולים יחד לקומה 1',
    badgeClass: 'bg-amber-500/25 border-amber-400/50 text-amber-200',
    subtitleLine1: 'חמשת הילדים נכנסים יחד למעלית העגולה ולוחצים על קומה 1.',
    subtitleLine2: 'שימו לב: הכרטיסים מעל הראש עדיין זהים לגמרי לכניסה לבניין!',
    kenBurnsClass: 'kb-zoom-in-right',
  },
  {
    id: 4,
    image: 'storyboard/scene_03.jpg',
    durationSec: 8.5,
    shortTitle: '4. מסדרון 1',
    floorBadge: 'קומה 1 • 4 החדרים במסדרון',
    badgeClass: 'bg-sky-500/25 border-sky-400/50 text-sky-200',
    subtitleLine1: 'קומה 1 — 4 חדרים: 1. יועצי שאלות • 2. יועצי תשובות • 3. דיון בכיתה • 4. ינשוף חכם.',
    subtitleLine2: 'הילדים מסתדרים בטור — ונכנסים לחדרים אחד אחרי השני לפי הסדר.',
    kenBurnsClass: 'kb-pan-right',
    callouts: [
      {
        text: '1️⃣ יועצי שאלות  •  2️⃣ יועצי תשובות  •  3️⃣ דיון בכיתה  •  4️⃣ ינשוף חכם',
        positionClass: 'top-14 left-1/2 -translate-x-1/2',
        styleClass: 'bg-slate-950/75 border-white/25 text-white',
      },
    ],
  },
  {
    id: 5,
    image: 'storyboard/scene_04.jpg',
    durationSec: 8.5,
    shortTitle: '5. שאלות',
    floorBadge: 'חדר 1 • יועצי השאלות (Q)',
    badgeClass: 'bg-amber-500/30 border-amber-400/60 text-amber-100',
    subtitleLine1: 'חדר 1 — יועצי השאלות: נותנים לכל ילד פתק צהוב עם שאלות למי שעבר כאן קודם.',
    subtitleLine2: 'לילדה "מהיר" הם נותנים פתק: "תשאלי מי מהיר?" (הכרטיסים עדיין לא משתנים!)',
    kenBurnsClass: 'kb-zoom-in-center',
    highlightKids: [1],
    callouts: [
      {
        text: '📝 הפתק ל"מהיר": "תשאלי מי מהיר?"',
        positionClass: 'top-14 left-1/2 -translate-x-1/2',
        styleClass: 'bg-amber-400/90 border-amber-200 text-slate-950 font-black',
      },
    ],
  },
  {
    id: 6,
    image: 'storyboard/scene_05.jpg',
    durationSec: 8.5,
    shortTitle: '6. תשובות',
    floorBadge: 'חדר 2 • יועצי התשובות (K)',
    badgeClass: 'bg-cyan-500/30 border-cyan-400/60 text-cyan-100',
    subtitleLine1: 'חדר 2 — יועצי התשובות: קוראים את הכרטיס ונותנים פתק כחול עם תשובה לשאלות.',
    subtitleLine2: 'לילד "הכלב" הם כותבים: "אתה חיה מהירה שאוהבת לשחק!" (עדיין לא מעדכנים כרטיסים!)',
    kenBurnsClass: 'kb-zoom-in-left',
    highlightKids: [0],
    callouts: [
      {
        text: '💬 הפתק ל"כלב": "אתה חיה מהירה שאוהבת לשחק!"',
        positionClass: 'top-14 left-1/2 -translate-x-1/2',
        styleClass: 'bg-cyan-400/90 border-cyan-200 text-slate-950 font-black',
      },
    ],
  },
  {
    id: 7,
    image: 'storyboard/scene_06.jpg',
    durationSec: 9.5,
    shortTitle: '7. הכיתה',
    floorBadge: 'חדר 3 • הדיון בכיתה עם המורה (Attention)',
    badgeClass: 'bg-emerald-500/30 border-emerald-400/60 text-emerald-100',
    subtitleLine1: 'חדר 3 — דיון בכיתה: נכנסים בתור עם שני הפתקים (צהוב + כחול), והמורה מעדכן כרטיסים!',
    subtitleLine2: 'הילד האדום ממתין בחוץ — כל מילה רואה רק את מי שכבר נכנס לפניה, והכרטיס שלו עוד לא השתנה.',
    kenBurnsClass: 'kb-zoom-in-center',
    highlightKids: [4],
  },
  {
    id: 8,
    image: 'storyboard/scene_07.jpg',
    durationSec: 7.5,
    shortTitle: '8. הינשוף',
    floorBadge: 'חדר 4 • הינשוף החכם (FFN)',
    badgeClass: 'bg-violet-500/30 border-violet-400/60 text-violet-100',
    subtitleLine1: 'חדר 4 — הינשוף החכם: עובר על כל כרטיס לבד ומחדד את התובנות החדשות.',
    subtitleLine2: 'הכרטיס של הילד "אדום" מתעדכן בעדינות — ונדלק בו עוד פס קטן!',
    kenBurnsClass: 'kb-zoom-out',
    highlightKids: [4],
  },
  {
    id: 9,
    image: 'storyboard/scene_08.jpg',
    durationSec: 7.5,
    shortTitle: '9. מעלית 2',
    floorBadge: 'מעלית • עולים לקומה 2!',
    badgeClass: 'bg-teal-500/30 border-teal-400/60 text-teal-100',
    subtitleLine1: 'סיימנו קומה 1! חוזרים למעלית ולוחצים על קומה 2.',
    subtitleLine2: 'הכרטיס של "אדום" השתנה רק בקצת — כי הבנה עמוקה נבנית לאט לאט, קומה אחרי קומה.',
    kenBurnsClass: 'kb-pan-up',
    highlightKids: [4],
  },
  {
    id: 10,
    image: 'storyboard/scene_09.jpg',
    durationSec: 8.0,
    shortTitle: '10. קומה 2',
    floorBadge: 'קומה 2 • צוות יועצים חדש לגמרי!',
    badgeClass: 'bg-fuchsia-500/30 border-fuchsia-400/60 text-fuchsia-100',
    subtitleLine1: 'קומה 2 — שוב אותם 4 חדרים בטור, אבל הפעם עם צוות יועצים חדש לגמרי!',
    subtitleLine2: 'בכל קומה (ובמודלים אמיתיים עשרות קומות!) לומדים עוד שכבה של משמעות.',
    kenBurnsClass: 'kb-pan-right',
    callouts: [
      {
        text: '✨ צוות יועצים חדש לגמרי בקומה 2!',
        positionClass: 'top-14 left-1/2 -translate-x-1/2',
        styleClass: 'bg-fuchsia-500/30 border-fuchsia-300/60 text-fuchsia-100',
      },
    ],
  },
  {
    id: 11,
    image: 'storyboard/scene_10.jpg',
    durationSec: 7.5,
    shortTitle: '11. הגג!',
    floorBadge: 'הגג • יוצאים מהמעלית עם כרטיס כבד!',
    badgeClass: 'bg-orange-500/30 border-orange-400/60 text-orange-100',
    subtitleLine1: 'אחרי המון קומות — דלתות המעלית נפתחות על הגג בשקיעה!',
    subtitleLine2: 'הכרטיס של הילד "אדום" כבר עמוס במידע מגוון וממש כבד לסחיבה! 😄',
    kenBurnsClass: 'kb-zoom-in-left',
    highlightKids: [4],
  },
  {
    id: 12,
    image: 'storyboard/scene_11.jpg',
    durationSec: 9.0,
    shortTitle: '12. המכונה!',
    floorBadge: 'הגג • מכונת הניחוש: "בחצר!"',
    badgeClass: 'bg-emerald-500/35 border-emerald-300/70 text-emerald-100',
    subtitleLine1: 'הילד "אדום" מכניס את הכרטיס למכונה — ובום! כלב מהיר רץ עם כדור אדום!',
    subtitleLine2: 'כך מודל שפה הופך מילה בודדת להבנה שלמה — ומנחש בקלות את המילה הבאה: "בחצר!"',
    kenBurnsClass: 'kb-zoom-out-hero',
    objectPosition: 'object-[50%_22%]',
    highlightKids: [4],
  },
];

const TOTAL_DURATION = SCENES.reduce((acc, s) => acc + s.durationSec, 0);

function formatTime(sec: number): string {
  const clamped = Math.max(0, Math.min(TOTAL_DURATION, sec));
  const m = Math.floor(clamped / 60);
  const s = Math.floor(clamped % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const Slide08PixarMovie: React.FC = () => {
  const autoplay = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('autoplay') === '1';
  }, []);

  const [elapsed, setElapsed] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoplay);
  const [speed, setSpeed] = useState<0.75 | 1 | 1.25 | 1.5>(1);

  const lastTickRef = useRef<number | null>(null);

  // Precompute scene start/end windows
  const windows = useMemo(() => {
    let cursor = 0;
    return SCENES.map((scene) => {
      const start = cursor;
      const end = cursor + scene.durationSec;
      cursor = end;
      return { start, end, scene };
    });
  }, []);

  const activeIndex = useMemo(() => {
    const idx = windows.findIndex((w) => elapsed < w.end);
    return idx === -1 ? windows.length - 1 : idx;
  }, [elapsed, windows]);

  const activeWindow = windows[activeIndex];
  const activeScene = activeWindow.scene;
  const isFinished = elapsed >= TOTAL_DURATION - 0.05;

  // Animation timeline clock
  useEffect(() => {
    if (!isPlaying) {
      lastTickRef.current = null;
      return;
    }

    let rafId = 0;
    const tick = (now: number) => {
      if (lastTickRef.current !== null) {
        const dt = ((now - lastTickRef.current) / 1000) * speed;
        setElapsed((prev) => {
          const next = prev + dt;
          if (next >= TOTAL_DURATION) {
            setIsPlaying(false);
            return TOTAL_DURATION;
          }
          return next;
        });
      }
      lastTickRef.current = now;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speed]);

  const handlePlayToggle = () => {
    if (isFinished) {
      setElapsed(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((p) => !p);
    }
  };

  const handleReplay = () => {
    setElapsed(0);
    setIsPlaying(true);
  };

  const handleJumpToScene = (idx: number) => {
    setElapsed(windows[idx].start + 0.01);
  };

  const handleCycleSpeed = () => {
    setSpeed((s) => (s === 0.75 ? 1 : s === 1 ? 1.25 : s === 1.25 ? 1.5 : 0.75));
  };

  return (
    <div className="h-full w-full flex flex-col gap-2 overflow-hidden select-none">
      {/* Inline keyframes for smooth Disney/Pixar Ken Burns motion */}
      <style>{`
        @keyframes kbZoomInLeft {
          0%   { transform: scale(1.0) translate(0%, 0%); }
          100% { transform: scale(1.04) translate(-0.8%, -0.3%); }
        }
        @keyframes kbPanRight {
          0%   { transform: scale(1.03) translate(-0.8%, 0%); }
          100% { transform: scale(1.03) translate(0.8%, -0.2%); }
        }
        @keyframes kbZoomInCenter {
          0%   { transform: scale(1.0) translate(0%, 0%); }
          100% { transform: scale(1.04) translate(0%, -0.4%); }
        }
        @keyframes kbZoomOut {
          0%   { transform: scale(1.04) translate(0.4%, -0.4%); }
          100% { transform: scale(1.0) translate(0%, 0%); }
        }
        @keyframes kbPanUp {
          0%   { transform: scale(1.04) translate(0%, 0.8%); }
          100% { transform: scale(1.02) translate(0%, -0.6%); }
        }
        @keyframes kbZoomInRight {
          0%   { transform: scale(1.0) translate(0%, 0%); }
          100% { transform: scale(1.04) translate(0.8%, -0.3%); }
        }
        @keyframes kbZoomOutHero {
          0%   { transform: scale(1.03) translate(0%, 0.4%); }
          100% { transform: scale(1.0) translate(0%, 0%); }
        }
        .kb-zoom-in-left   { animation: kbZoomInLeft 10s ease-out forwards; }
        .kb-pan-right      { animation: kbPanRight 9s ease-in-out forwards; }
        .kb-zoom-in-center { animation: kbZoomInCenter 10s ease-out forwards; }
        .kb-zoom-out       { animation: kbZoomOut 9s ease-out forwards; }
        .kb-pan-up         { animation: kbPanUp 9s ease-in-out forwards; }
        .kb-zoom-in-right  { animation: kbZoomInRight 9s ease-out forwards; }
        .kb-zoom-out-hero  { animation: kbZoomOutHero 10s ease-out forwards; }
      `}</style>

      {/* Main Area: Side Cast Legend (5 Kids = 5 Words) + Cinema Frame */}
      <div className="flex-1 min-h-0 w-full flex gap-2.5">
        {/* Side Legend: Each Kid with Their Matching Word */}
        <aside className="w-32 shrink-0 rounded-2xl bg-[#0E1320] border border-white/10 p-1.5 flex flex-col gap-1">
          <div className="text-center pb-1 border-b border-white/10">
            <div className="text-[11px] font-black text-amber-300 tracking-wide">מי זו כל מילה?</div>
          </div>

          <div className="flex-1 min-h-0 flex flex-col justify-between gap-1.5">
            {KID_CAST.map((kid, idx) => {
              const isHighlighted = activeScene.highlightKids?.includes(kid.id) ?? false;
              return (
                <div
                  key={kid.id}
                  className={`flex-1 min-h-0 rounded-xl border px-2 py-1 flex items-center gap-2 transition-all duration-300 ${
                    isHighlighted
                      ? `${kid.activeBgClass} scale-[1.02]`
                      : 'bg-[#07090F]/80 border-white/10'
                  }`}
                >
                  <img
                    src={`${import.meta.env.BASE_URL}${kid.image}`}
                    alt={kid.word}
                    className={`w-11 h-11 rounded-xl object-cover shrink-0 border-2 ${kid.ringClass}`}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] font-bold text-slate-400 leading-none">
                      מילה {idx + 1}
                    </div>
                    <div className={`text-sm font-black leading-tight truncate mt-0.5 ${isHighlighted ? 'text-white' : kid.textClass}`}>
                      {kid.word}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Main 16:9 Cinema Frame */}
        <div className="relative flex-1 min-w-0 min-h-0 rounded-2xl overflow-hidden border border-white/15 bg-black shadow-2xl">
        {/* Stacked preloaded scenes for silky crossfades */}
        {SCENES.map((scene, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={scene.id}
              className={`absolute inset-0 transition-opacity duration-700 ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={`${import.meta.env.BASE_URL}${scene.image}`}
                alt={scene.floorBadge}
                className={`w-full h-full object-contain ${
                  scene.objectPosition ?? 'object-center'
                } ${isActive ? scene.kenBurnsClass : ''}`}
                style={{
                  animationPlayState: isPlaying ? 'running' : 'paused',
                }}
              />
            </div>
          );
        })}

        {/* Subtle cinema vignette gradient for crisp text contrast */}
        <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-b from-black/55 via-transparent via-45% to-black/88" />

        {/* Top Bar Overlay: Floor Badge (right in RTL) + Timecode (left in RTL) */}
        <div className="absolute top-3 inset-x-4 z-30 flex items-center justify-between gap-3">
          <div
            className={`px-4 py-1.5 rounded-full border backdrop-blur-md text-sm md:text-base font-extrabold shadow-lg transition-all duration-500 ${activeScene.badgeClass}`}
          >
            {activeScene.floorBadge}
          </div>

          <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-black/65 border border-white/15 backdrop-blur-md text-sm font-mono text-slate-200">
            <span
              className={`inline-block w-2.5 h-2.5 rounded-full ${
                isPlaying
                  ? 'bg-emerald-400 animate-pulse'
                  : isFinished
                    ? 'bg-amber-400'
                    : 'bg-slate-400'
              }`}
            />
            <span dir="ltr">
              {formatTime(elapsed)} / {formatTime(TOTAL_DURATION)}
            </span>
          </div>
        </div>

        {/* Crisp Hebrew Visual Callout Badges for key scenes */}
        {activeScene.callouts?.map((callout, cIdx) => (
          <div
            key={`${activeScene.id}-${cIdx}`}
            className={`absolute z-30 pointer-events-none px-4 py-1.5 rounded-xl border backdrop-blur-md text-sm md:text-base font-extrabold shadow-xl whitespace-nowrap ${callout.positionClass} ${callout.styleClass}`}
          >
            {callout.text}
          </div>
        ))}

        {/* Center Big Play Overlay when paused at t=0 or finished */}
        {!isPlaying && (elapsed < 0.05 || isFinished) && (
          <button
            type="button"
            onClick={handlePlayToggle}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/30 hover:bg-black/20 transition-colors cursor-pointer group"
          >
            <div className="w-20 h-20 rounded-full bg-white/95 text-slate-950 flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.45)] group-hover:scale-110 transition-transform">
              {isFinished ? (
                <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
              ) : (
                <svg className="w-9 h-9 -mr-1" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </div>
            <div className="mt-3 px-4 py-1.5 rounded-full bg-black/75 border border-white/20 text-white text-base font-bold backdrop-blur-md">
              {isFinished
                ? 'צפו שוב בסרטון המלא'
                : `הפעילו את הסרטון: המסע בבניין ההבנה (${formatTime(TOTAL_DURATION)})`}
            </div>
          </button>
        )}

        {/* Bottom Subtitles Overlay */}
        <div className="absolute bottom-3 inset-x-5 z-30 pointer-events-none flex justify-center">
          <div className="max-w-4xl w-full rounded-xl bg-black/75 border border-white/15 backdrop-blur-md px-5 py-2 text-center shadow-2xl">
            <p className="text-base md:text-lg font-extrabold text-white leading-snug">
              {activeScene.subtitleLine1}
            </p>
            <p className="text-sm md:text-base font-semibold text-amber-200 leading-snug mt-0.5">
              {activeScene.subtitleLine2}
            </p>
          </div>
        </div>
        </div>
      </div>

      {/* Bottom Controls + 12-Chapter Interactive Timeline */}
      <div className="shrink-0 rounded-xl bg-[#0E1320] border border-white/10 px-2.5 py-2 flex items-center gap-2.5">
        {/* Playback + Voiceover Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handlePlayToggle}
            className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs md:text-sm transition-colors cursor-pointer flex items-center gap-1.5"
          >
            {isPlaying ? (
              <>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
                </svg>
                <span>השהה</span>
              </>
            ) : isFinished ? (
              <>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
                <span>שוב</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
                <span>הפעל</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReplay}
            className="px-2 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 font-bold text-xs transition-colors cursor-pointer flex items-center justify-center"
            title="התחל מהתחלה"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
          </button>

          <button
            type="button"
            onClick={handleCycleSpeed}
            className="px-2 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 font-mono font-bold text-xs transition-colors cursor-pointer"
            title="מהירות ניגון"
            dir="ltr"
          >
            ×{speed}
          </button>
        </div>

        {/* 12 Clickable Scene Chapters with live fill progress */}
        <div className="flex-1 grid grid-cols-12 gap-1">
          {windows.map((w, idx) => {
            const isCurrent = idx === activeIndex;
            const isPast = elapsed >= w.end;
            const pct = isPast
              ? 100
              : isCurrent
                ? Math.max(0, Math.min(100, ((elapsed - w.start) / w.scene.durationSec) * 100))
                : 0;

            return (
              <button
                key={w.scene.id}
                type="button"
                onClick={() => handleJumpToScene(idx)}
                title={w.scene.floorBadge}
                className={`relative overflow-hidden rounded-lg px-1 py-1.5 text-center border transition-all cursor-pointer ${
                  isCurrent
                    ? 'border-amber-400/80 bg-amber-500/15 text-white shadow-sm'
                    : isPast
                      ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20'
                      : 'border-white/10 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200'
                }`}
              >
                {/* Live progress fill bar at bottom of chapter pill */}
                <div
                  className="absolute bottom-0 right-0 h-1 bg-gradient-to-l from-amber-400 to-emerald-400 transition-[width] duration-100"
                  style={{ width: `${pct}%` }}
                />
                <span className="relative z-10 block text-[11px] font-bold truncate">
                  {w.scene.shortTitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
