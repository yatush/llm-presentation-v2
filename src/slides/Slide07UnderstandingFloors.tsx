import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { BipolarBar, FUN_TRAITS, formatSigned, type TraitKey } from './Slide04WordsToNumbers';

type Traits = Record<TraitKey, number>;
type RoomId = 0 | 1 | 2 | 3;

const SENTENCE = ['הכלב', 'המהיר', 'תפס', 'כדור', 'אדום'] as const;

// --- Per-Word Trait Snapshots across Floors 0 -> 1 -> 2 -> 3 ---
const BASE_DOG: Traits = { animal: 95, home: 85, edible: -100, chaos: 80, metal: -95, speed: 85, redColor: -85, toyBall: 75, action: 35, outdoors: 85 };
const BASE_FAST: Traits = { animal: 0, home: 0, edible: 0, chaos: 20, metal: 0, speed: 100, redColor: 0, toyBall: 0, action: 60, outdoors: 30 };
const BASE_CAUGHT: Traits = { animal: 0, home: 0, edible: 0, chaos: 25, metal: 0, speed: 85, redColor: 0, toyBall: 45, action: 100, outdoors: 40 };
const BASE_BALL: Traits = { animal: -90, home: 10, edible: -95, chaos: 30, metal: -80, speed: 75, redColor: 0, toyBall: 100, action: 40, outdoors: 90 };
const BASE_RED: Traits = { animal: 0, home: 0, edible: 0, chaos: 0, metal: 0, speed: 0, redColor: 100, toyBall: 0, action: 0, outdoors: 0 };

const F0_WORDS: Traits[] = [BASE_DOG, BASE_FAST, BASE_CAUGHT, BASE_BALL, BASE_RED];

// Floor 1 updates: "המהיר" absorbs "הכלב"; "אדום" absorbs "כדור"
const F1_FAST_C: Traits = { animal: 85, home: 70, edible: -85, chaos: 70, metal: -80, speed: 100, redColor: -65, toyBall: 60, action: 50, outdoors: 75 };
const F1_FAST_O: Traits = { animal: 90, home: 75, edible: -90, chaos: 75, metal: -85, speed: 100, redColor: -70, toyBall: 65, action: 55, outdoors: 80 };
const F1_RED_C: Traits = { animal: -70, home: 10, edible: -75, chaos: 25, metal: -65, speed: 60, redColor: 100, toyBall: 85, action: 30, outdoors: 75 };
const F1_RED_O: Traits = { animal: -75, home: 10, edible: -80, chaos: 25, metal: -70, speed: 65, redColor: 100, toyBall: 95, action: 35, outdoors: 85 };

const F1_CLASS_WORDS: Traits[] = [BASE_DOG, F1_FAST_C, BASE_CAUGHT, BASE_BALL, F1_RED_C];
const F1_OWL_WORDS: Traits[] = [BASE_DOG, F1_FAST_O, BASE_CAUGHT, BASE_BALL, F1_RED_O];

// Floor 2 updates (using Floor 1!): "תפס" absorbs "המהיר" (= fast dog!), "כדור" absorbs "תפס" (= caught toy ball!), "אדום" absorbs action
const F2_CAUGHT_C: Traits = { animal: 85, home: 65, edible: -85, chaos: 70, metal: -80, speed: 92, redColor: -55, toyBall: 60, action: 100, outdoors: 80 };
const F2_CAUGHT_O: Traits = { animal: 90, home: 70, edible: -90, chaos: 75, metal: -85, speed: 95, redColor: -60, toyBall: 65, action: 100, outdoors: 85 };
const F2_BALL_C: Traits = { animal: -80, home: 15, edible: -95, chaos: 40, metal: -80, speed: 85, redColor: 0, toyBall: 100, action: 85, outdoors: 90 };
const F2_BALL_O: Traits = { animal: -75, home: 15, edible: -95, chaos: 45, metal: -80, speed: 90, redColor: 0, toyBall: 100, action: 95, outdoors: 92 };
const F2_RED_C: Traits = { animal: -40, home: 20, edible: -85, chaos: 35, metal: -75, speed: 75, redColor: 100, toyBall: 98, action: 60, outdoors: 88 };
const F2_RED_O: Traits = { animal: -20, home: 25, edible: -90, chaos: 45, metal: -80, speed: 80, redColor: 100, toyBall: 100, action: 70, outdoors: 90 };

const F2_CLASS_WORDS: Traits[] = [BASE_DOG, F1_FAST_O, F2_CAUGHT_C, F2_BALL_C, F2_RED_C];
const F2_OWL_WORDS: Traits[] = [BASE_DOG, F1_FAST_O, F2_CAUGHT_O, F2_BALL_O, F2_RED_O];

// Floor 3 / Rooftop updates (using Floor 2!): "כדור" & "אדום" absorb the full story -> Guess Machine!
const F3_BALL_C: Traits = { animal: 65, home: 45, edible: -95, chaos: 60, metal: -85, speed: 92, redColor: -10, toyBall: 100, action: 95, outdoors: 94 };
const F3_BALL_O: Traits = { animal: 75, home: 50, edible: -95, chaos: 65, metal: -85, speed: 95, redColor: -10, toyBall: 100, action: 95, outdoors: 95 };
const F3_RED_C: Traits = { animal: 65, home: 50, edible: -95, chaos: 65, metal: -85, speed: 92, redColor: 100, toyBall: 100, action: 92, outdoors: 92 };
const F3_RED_O: Traits = { animal: 80, home: 55, edible: -95, chaos: 70, metal: -85, speed: 95, redColor: 100, toyBall: 100, action: 95, outdoors: 98 };

const F3_CLASS_WORDS: Traits[] = [BASE_DOG, F1_FAST_O, F2_CAUGHT_O, F3_BALL_C, F3_RED_C];
const F3_OWL_WORDS: Traits[] = [BASE_DOG, F1_FAST_O, F2_CAUGHT_O, F3_BALL_O, F3_RED_O];

interface RoomMoment {
  badge: string;
  tag: string;
  color: string;
  quote: string;
}

interface RoomContent {
  headline: string;
  explain: string;
  sceneImage: string;
  sceneCaption: string;
  moments: RoomMoment[];
  cards: Traits[];
  prevCards: Traits[];
  changedIndices: number[];
  topPred: { word: string; pct: number };
  secondPred: { word: string; pct: number };
}

interface FloorSpec {
  id: 1 | 2 | 3;
  pill: string;
  theme: string;
  rooms: [RoomContent, RoomContent, RoomContent, RoomContent];
}

const ROOM_META = [
  {
    id: 0 as RoomId,
    name: '1. יועצי השאלות',
    role: 'פתק צהוב (Q)',
    thumb: 'storyboard/scene_04.jpg',
    color: '#FBBF24',
    border: 'border-amber-400',
    bg: 'bg-amber-950/35',
  },
  {
    id: 1 as RoomId,
    name: '2. יועצי התשובות',
    role: 'פתק כחול (K)',
    thumb: 'storyboard/scene_05.jpg',
    color: '#22D3EE',
    border: 'border-cyan-400',
    bg: 'bg-cyan-950/35',
  },
  {
    id: 2 as RoomId,
    name: '3. הדיון בכיתה',
    role: 'המורה מעדכן (Attention)',
    thumb: 'storyboard/scene_06.jpg',
    color: '#34D399',
    border: 'border-emerald-400',
    bg: 'bg-emerald-950/35',
  },
  {
    id: 3 as RoomId,
    name: '4. הינשוף החכם',
    role: 'מחדד תובנות (FFN)',
    thumb: 'storyboard/scene_07.jpg',
    color: '#C084FC',
    border: 'border-violet-400',
    bg: 'bg-violet-950/35',
  },
] as const;

const FLOOR_SPECS: FloorSpec[] = [
  {
    id: 1,
    pill: 'קומה 1',
    theme: 'חיבור תכונות צמודות ("מי מהיר?" ו"מה אדום?")',
    rooms: [
      {
        headline: 'חדר 1 • יועצי השאלות: מחלקים לכל ילד פתק צהוב עם שאלה!',
        explain: 'היועצים קוראים את כרטיס התכונות וכותבים שאלות למי שעבר כאן קודם — הכרטיסים עדיין לא משתנים:',
        sceneImage: 'storyboard/scene_04.jpg',
        sceneCaption: 'סצנה 5 בסרטון • פתק צהוב',
        moments: [
          {
            badge: '📝 הפתק לילדה "המהיר"',
            tag: 'שאלת תיאור',
            color: '#FBBF24',
            quote: '"תשאלי מי מהיר?" — מחפשת מי החיה או האדם שלפניה במשפט!',
          },
          {
            badge: '📝 הפתק לילד "אדום"',
            tag: 'שאלת תיאור',
            color: '#FB923C',
            quote: '"תשאל מה אדום?" — מחפש איזה חפץ קודם הצבע שלו מתאר!',
          },
        ],
        cards: F0_WORDS,
        prevCards: F0_WORDS,
        changedIndices: [],
        topPred: { word: 'עולה', pct: 41 },
        secondPred: { word: 'בחצר!', pct: 3 },
      },
      {
        headline: 'חדר 2 • יועצי התשובות: מחלקים לכל ילד פתק כחול עם תשובה!',
        explain: 'היועצים כותבים לכל ילד מה יש לו להציע לשאלות של הילדים שיבואו אחריו — עדיין בלי לשנות כרטיסים:',
        sceneImage: 'storyboard/scene_05.jpg',
        sceneCaption: 'סצנה 6 בסרטון • פתק כחול',
        moments: [
          {
            badge: '💬 הפתק לילד "הכלב"',
            tag: 'תשובת חיה',
            color: '#22D3EE',
            quote: '"אתה חיה מהירה שאוהבת לשחק!" ← התאמה 90% לפתק הצהוב של "המהיר"!',
          },
          {
            badge: '💬 הפתק לילד "כדור"',
            tag: 'תשובת חפץ',
            color: '#38BDF8',
            quote: '"אתה כדור עגול למשחק בחוץ!" ← התאמה 82% לפתק הצהוב של "אדום"!',
          },
        ],
        cards: F0_WORDS,
        prevCards: F0_WORDS,
        changedIndices: [],
        topPred: { word: 'עולה', pct: 41 },
        secondPred: { word: 'בחצר!', pct: 3 },
      },
      {
        headline: 'חדר 3 • הדיון בכיתה עם המורה: סוף-סוף הכרטיסים מתעדכנים!',
        explain: 'הילדים נכנסים בתור עם שני הפתקים (צהוב + כחול) — כל ילד רואה רק את מי שכבר נכנס לפניו, והמורה מעדכן כרטיסים:',
        sceneImage: 'storyboard/scene_06.jpg',
        sceneCaption: 'סצנה 7 בסרטון • דיון בכיתה',
        moments: [
          {
            badge: '👩‍🏫 עדכון ל"המהיר"',
            tag: 'רואה את "הכלב"',
            color: '#34D399',
            quote: 'הפתק הצהוב ("מי מהיר?") פוגש את הפתק הכחול של "הכלב" ← המורה מדליק ב"המהיר" את פס החיה (+85)!',
          },
          {
            badge: '👩‍🏫 עדכון ל"אדום"',
            tag: 'נכנס אחרון',
            color: '#10B981',
            quote: 'אחרי שחיכה בחוץ ונכנס בתורו, הוא פוגש את "כדור" ← המורה מדליק אצלו כדור (+85) ובחוץ (+75)!',
          },
        ],
        cards: F1_CLASS_WORDS,
        prevCards: F0_WORDS,
        changedIndices: [1, 4],
        topPred: { word: 'ועגול', pct: 36 },
        secondPred: { word: 'בחצר!', pct: 18 },
      },
      {
        headline: 'חדר 4 • הינשוף החכם: עובר על כל כרטיס לבד ומחדד תובנות!',
        explain: 'בלי לדבר עם ילדים אחרים, הינשוף מביט בכל כרטיס בנפרד ומדליק בו עוד פס עדין של הבנה:',
        sceneImage: 'storyboard/scene_07.jpg',
        sceneCaption: 'סצנה 8 בסרטון • הינשוף החכם',
        moments: [
          {
            badge: '🦉 הינשוף על "המהיר"',
            tag: 'חידוד אישי',
            color: '#C084FC',
            quote: 'רואה כלב + מהירות ← מחדד לחיה מהירה (+90) שמוכנה לעלות במעלית לקומה 2!',
          },
          {
            badge: '🦉 הינשוף על "אדום"',
            tag: 'עוד פס נדלק!',
            color: '#A78BFA',
            quote: 'רואה אדום + כדור ← מחדד לכדור משחק (+95) בחוץ (+85). שינוי קטן — כי הבנה נבנית קומה אחרי קומה!',
          },
        ],
        cards: F1_OWL_WORDS,
        prevCards: F1_CLASS_WORDS,
        changedIndices: [1, 4],
        topPred: { word: 'ועגול', pct: 38 },
        secondPred: { word: 'בחצר!', pct: 22 },
      },
    ],
  },
  {
    id: 2,
    pill: 'קומה 2',
    theme: 'צוות יועצים חדש! "תפס" מקבל את הכלב המהיר, ו"כדור" הופך לכדור שנתפס',
    rooms: [
      {
        headline: 'חדר 1 (קומה 2) • צוות יועצי שאלות חדש לגמרי!',
        explain: 'חזרנו למעלית ועלינו לקומה 2 — הפעם היועצים החדשים שואלים שאלות עמוקות יותר על פעולות ואירועים:',
        sceneImage: 'storyboard/scene_09.jpg',
        sceneCaption: 'סצנה 10 • צוות חדש בקומה 2',
        moments: [
          {
            badge: '📝 פתק צהוב ל"תפס"',
            tag: 'שאלת מבצע',
            color: '#FBBF24',
            quote: '"תשאל מי החיה המהירה שביצעה את התפיסה?"',
          },
          {
            badge: '📝 פתק צהוב ל"כדור" ו"אדום"',
            tag: 'שאלת אירוע',
            color: '#FB923C',
            quote: '"תשאלו איזו פעולה קרתה לכדור הזה?"',
          },
        ],
        cards: F1_OWL_WORDS,
        prevCards: F1_OWL_WORDS,
        changedIndices: [],
        topPred: { word: 'ועגול', pct: 38 },
        secondPred: { word: 'בחצר!', pct: 22 },
      },
      {
        headline: 'חדר 2 (קומה 2) • יועצי התשובות קוראים את הכרטיסים המעודכנים!',
        explain: 'בזכות קומה 1, הכרטיס של "המהיר" כבר מכיל את הכלב — ולכן הפתק הכחול שלו חכם הרבה יותר:',
        sceneImage: 'storyboard/scene_05.jpg',
        sceneCaption: 'חדר 2 • פתק כחול מעודכן',
        moments: [
          {
            badge: '💬 פתק כחול ל"המהיר"',
            tag: 'מכיל כלב מקומה 1!',
            color: '#22D3EE',
            quote: '"יש בכרטיס שלי כלב מהיר!" ← התאמה 88% לפתק הצהוב של "תפס"!',
          },
          {
            badge: '💬 פתק כחול ל"תפס"',
            tag: 'תשובת פעולה',
            color: '#38BDF8',
            quote: '"אני פעולת תפיסה מהירה!" ← התאמה 85% ל"כדור" (ועוד לפני שהכלב נכנס ל"תפס"!)',
          },
        ],
        cards: F1_OWL_WORDS,
        prevCards: F1_OWL_WORDS,
        changedIndices: [],
        topPred: { word: 'ועגול', pct: 38 },
        secondPred: { word: 'בחצר!', pct: 22 },
      },
      {
        headline: 'חדר 3 (קומה 2) • המורה בכיתה מחבר פעולות לשחקנים ולחפצים!',
        explain: 'לחצו למעלה על "תפס", "כדור" או "אדום" — וראו איך הכרטיס של כל ילד מתמלא בעוד שכבה של הסיפור:',
        sceneImage: 'storyboard/scene_06.jpg',
        sceneCaption: 'חדר 3 • עדכון בכיתה',
        moments: [
          {
            badge: '👩‍🏫 המורה מעדכן את "תפס"',
            tag: 'המהיר ← תפס',
            color: '#34D399',
            quote: 'מזרים ל"תפס" את הכלב המהיר (חיה קופצת מ-0 ל-+85, מהירות ל-+92)!',
          },
          {
            badge: '👩‍🏫 המורה מעדכן את "כדור" ו"אדום"',
            tag: 'תפס ← כדור, אדום',
            color: '#10B981',
            quote: 'מזרים ל"כדור" פעולת תפיסה (+85) ול"אדום" תנועה ופעולה (+60)!',
          },
        ],
        cards: F2_CLASS_WORDS,
        prevCards: F1_OWL_WORDS,
        changedIndices: [2, 3, 4],
        topPred: { word: 'בחצר!', pct: 33 },
        secondPred: { word: 'ועגול', pct: 30 },
      },
      {
        headline: 'חדר 4 (קומה 2) • הינשוף החכם פותר את חידת ה"כדור"!',
        explain: 'הינשוף מביט בכרטיס של "כדור" לבד ומסיק מיד שזה כדור משחק (+100) ולא כדור תרופה:',
        sceneImage: 'storyboard/scene_07.jpg',
        sceneCaption: 'חדר 4 • חידוד של הינשוף',
        moments: [
          {
            badge: '🦉 הינשוף על "כדור" ו"תפס"',
            tag: 'פתרון דו-משמעות',
            color: '#C084FC',
            quote: 'על "כדור": כדור + תפיסה מהירה = 100% כדור משחק! על "תפס": מחדד ל"כלב מהיר תפס"!',
          },
          {
            badge: '🦉 הינשוף על "אדום"',
            tag: 'בחוץ קופץ ל-+90',
            color: '#A78BFA',
            quote: 'כדור משחק אדום בתנועה ← מעלה "בחוץ/בחצר" ל-+90 ("בחצר!" עולה ל-39%)!',
          },
        ],
        cards: F2_OWL_WORDS,
        prevCards: F2_CLASS_WORDS,
        changedIndices: [2, 3, 4],
        topPred: { word: 'בחצר!', pct: 39 },
        secondPred: { word: 'ועגול', pct: 28 },
      },
    ],
  },
  {
    id: 3,
    pill: 'קומה אחרונה + הגג',
    theme: 'הכרטיס של "אדום" הופך כבד עם כל הסיפור — ומגיע למכונת הניחוש!',
    rooms: [
      {
        headline: 'חדר 1 (קומה אחרונה) • יועצי השאלות סוגרים את התמונה השלמה!',
        explain: 'אחרי שכבר טיפסנו קומות, ל"אדום" יש שאלה אחרונה שמרכזת את כל הסיפור בכרטיס אחד כבד:',
        sceneImage: 'storyboard/scene_10.jpg',
        sceneCaption: 'סצנה 11 • כרטיס עמוס',
        moments: [
          {
            badge: '📝 פתק צהוב ל"כדור" ו"אדום"',
            tag: 'שאלת סיפור שלם',
            color: '#FBBF24',
            quote: '"תשאלו מי המבצע שביצע את התפיסה?" — כדי לחבר את הכלב גם לסוף המשפט!',
          },
          {
            badge: '📝 פתק צהוב ל"אדום"',
            tag: 'שימור החפץ',
            color: '#FB923C',
            quote: '"ודא שגם כל תכונות כדור המשחק נשמרות חזק בכרטיס שלך לפני העלייה לגג!"',
          },
        ],
        cards: F2_OWL_WORDS,
        prevCards: F2_OWL_WORDS,
        changedIndices: [],
        topPred: { word: 'בחצר!', pct: 39 },
        secondPred: { word: 'ועגול', pct: 28 },
      },
      {
        headline: 'חדר 2 (קומה אחרונה) • "תפס" כבר עונה עם הכלב המהיר מקומה 2!',
        explain: 'רק עכשיו — בזכות הקומות הקודמות — הפתק הכחול של "תפס" נושא איתו את כל האירוע:',
        sceneImage: 'storyboard/scene_05.jpg',
        sceneCaption: 'חדר 2 • פתק כחול עם כל האירוע',
        moments: [
          {
            badge: '💬 פתק כחול ל"תפס"',
            tag: 'נושא את הכלב!',
            color: '#22D3EE',
            quote: '"יש בי כלב מהיר שתפס!" ← התאמה גבוהה גם ל"כדור" וגם לילד "אדום"!',
          },
          {
            badge: '💬 פתק כחול ל"כדור"',
            tag: 'כדור משחק שנתפס',
            color: '#38BDF8',
            quote: '"אני כדור משחק שנתפס בחוץ!" ← התאמה גבוהה לילד "אדום"!',
          },
        ],
        cards: F2_OWL_WORDS,
        prevCards: F2_OWL_WORDS,
        changedIndices: [],
        topPred: { word: 'בחצר!', pct: 39 },
        secondPred: { word: 'ועגול', pct: 28 },
      },
      {
        headline: 'חדר 3 (קומה אחרונה) • המורה ממלא את הכרטיס של "אדום" בכל הסיפור!',
        explain: 'לחצו על "אדום" או "כדור" למעלה — פתאום "חיה" מזנקת ל-+65 ו"פעולה" מעל +92! הכרטיס ממש כבד!',
        sceneImage: 'storyboard/scene_06.jpg',
        sceneCaption: 'חדר 3 • הכרטיס מתמלא לגמרי',
        moments: [
          {
            badge: '👩‍🏫 המורה: תפס ← כדור, אדום',
            tag: 'הכלב מגיע לסוף!',
            color: '#34D399',
            quote: 'מזרים מ"תפס" את הכלב המהיר (חיה +65, מהירות +92, פעולה +92) גם ל"כדור" וגם ל"אדום"!',
          },
          {
            badge: '👩‍🏫 המורה: כדור ← אדום',
            tag: 'הסיפור שלם',
            color: '#10B981',
            quote: 'משלב גם את כדור המשחק (+100) — ועכשיו כל המשפט יושב בתוך הכרטיס של "אדום"!',
          },
        ],
        cards: F3_CLASS_WORDS,
        prevCards: F2_OWL_WORDS,
        changedIndices: [3, 4],
        topPred: { word: 'בחצר!', pct: 56 },
        secondPred: { word: 'בפה', pct: 27 },
      },
      {
        headline: 'הינשוף + הגג • מכונת הניחוש קוראת את הכרטיס: "בחצר!" (67%)',
        explain: 'הינשוף מלטש בפעם האחרונה, הילד "אדום" מכניס את הכרטיס הכבד למכונה על הגג — ובום! התמונה השלמה נדלקת:',
        sceneImage: 'storyboard/scene_11.jpg',
        sceneCaption: 'סצנה 12 • מכונת הניחוש',
        moments: [
          {
            badge: '🦉 ליטוש אחרון של הינשוף',
            tag: 'כרטיס שלם',
            color: '#C084FC',
            quote: 'בכרטיס של "אדום": כלב מהיר (+80) + תפיסה (+95) + כדור משחק אדום (+100) + בחוץ (+98)!',
          },
          {
            badge: '🎯 מכונת הניחוש על הגג',
            tag: 'ניחוש המילה הבאה',
            color: '#34D399',
            quote: 'המכונה רואה את כל התכונות האלה יחד ומנחשת בקלות את המילה הבאה: "בחצר!" (67%)',
          },
        ],
        cards: F3_OWL_WORDS,
        prevCards: F3_CLASS_WORDS,
        changedIndices: [3, 4],
        topPred: { word: 'בחצר!', pct: 67 },
        secondPred: { word: 'בפה', pct: 24 },
      },
    ],
  },
];

export const Slide07UnderstandingFloors: React.FC = () => {
  const [floor, setFloor] = useState<0 | 1 | 2 | 3>(0);
  const [room, setRoom] = useState<RoomId>(0);
  const [selectedWord, setSelectedWord] = useState<number>(4);

  const activeFloorSpec = floor > 0 ? FLOOR_SPECS[floor - 1] : null;
  const activeRoomContent = activeFloorSpec ? activeFloorSpec.rooms[room] : null;

  const goNextStep = () => {
    if (floor === 0) {
      setFloor(1);
      setRoom(0);
    } else if (room < 3) {
      setRoom((r) => (r + 1) as RoomId);
    } else if (floor < 3) {
      setFloor((f) => (f + 1) as 0 | 1 | 2 | 3);
      setRoom(0);
    }
  };

  const goPrevStep = () => {
    if (floor === 0) return;
    if (room > 0) {
      setRoom((r) => (r - 1) as RoomId);
    } else if (floor > 1) {
      setFloor((f) => (f - 1) as 0 | 1 | 2 | 3);
      setRoom(3);
    } else {
      setFloor(0);
    }
  };

  const activeWordCard = activeRoomContent ? activeRoomContent.cards[selectedWord] : F0_WORDS[selectedWord];
  const prevWordCard = activeRoomContent ? activeRoomContent.prevCards[selectedWord] : F0_WORDS[selectedWord];
  const wordChangedHere = activeRoomContent ? activeRoomContent.changedIndices.includes(selectedWord) : false;

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2.5 animate-slide-up">
      {/* Top Bar: Floor Selector + Clickable 5-Word Inspector Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {([0, 1, 2, 3] as const).map((fId) => (
            <button
              key={fId}
              onClick={() => {
                setFloor(fId);
                setRoom(0);
              }}
              className={`px-3 py-1 rounded-xl text-xs md:text-sm font-black border transition cursor-pointer ${
                floor === fId
                  ? 'bg-amber-400 text-slate-950 border-amber-200 shadow'
                  : floor > fId
                  ? 'bg-emerald-950/50 text-emerald-300 border-emerald-500/40'
                  : 'bg-[#0E1320] text-slate-400 border-slate-700 hover:text-white'
              }`}
            >
              {fId === 0 ? 'קומה 0: הכניסה' : fId === 3 ? 'קומה אחרונה + הגג 🎯' : `קומה ${fId} (4 חדרים)`}
            </button>
          ))}
        </div>

        {/* All 5 kids/words are ALWAYS clickable to inspect how each card changes */}
        <div className="flex items-center gap-1.5 text-xs md:text-sm font-black">
          <span className="text-[11px] font-bold text-slate-400 hidden xl:inline">הציצו בכרטיס של הילד:</span>
          {SENTENCE.map((w, i) => {
            const isSel = selectedWord === i;
            const changed = activeRoomContent?.changedIndices.includes(i) ?? false;
            return (
              <button
                key={w}
                onClick={() => setSelectedWord(i)}
                className={`px-2.5 py-0.5 rounded-lg border-2 transition cursor-pointer flex items-center gap-1 ${
                  isSel
                    ? 'bg-amber-400 text-slate-950 border-amber-200 shadow'
                    : changed
                    ? 'bg-emerald-950/60 border-emerald-400 text-emerald-200 hover:bg-emerald-900/60'
                    : 'bg-[#0E1320] border-slate-700 text-slate-300 hover:border-slate-500'
                }`}
              >
                <span>{w}</span>
                {changed && !isSel && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* FLOOR 0: ENTRY KNOWLEDGE WITH PIXAR MOVIE STILL */}
      {floor === 0 ? (
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-3.5 items-stretch animate-slide-up">
          <div className="md:col-span-5 p-3 rounded-3xl bg-[#0E1320] border border-slate-700/80 flex flex-col justify-between gap-2 overflow-hidden">
            {/* Movie still linking Slide 7 -> Slide 8 */}
            <div className="relative h-28 rounded-2xl overflow-hidden border border-white/15 shrink-0">
              <img
                src={`${import.meta.env.BASE_URL}storyboard/scene_01.jpg`}
                alt="סצנה 1: 5 הילדים נכנסים לבניין ההבנה"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-2 inset-x-3 flex items-center justify-between gap-2">
                <span className="text-xs font-black text-white">🎬 מתוך הסרטון: הכניסה לבניין ההבנה</span>
                <span className="px-2 py-0.5 rounded-full bg-sky-500/30 border border-sky-300/50 text-[10px] font-black text-sky-100">
                  קומה 0
                </span>
              </div>
            </div>

            <div className="space-y-0.5">
              <h2 className="text-base md:text-lg font-black text-white leading-snug">
                לפני המעלית: כל ילד מכיר רק את המילה שלו!
              </h2>
              <p className="text-xs font-bold text-slate-300">
                לחצו על כל ילד לראות את כרטיס התכונות ההתחלתי שמרחף מעל הראש שלו:
              </p>
            </div>

            <div className="space-y-1 my-auto">
              {SENTENCE.map((w, idx) => (
                <button
                  key={w}
                  onClick={() => setSelectedWord(idx)}
                  className={`w-full px-3 py-1.5 rounded-xl border-2 flex items-center justify-between text-right transition cursor-pointer ${
                    selectedWord === idx
                      ? 'bg-amber-500/20 border-amber-400 text-white shadow'
                      : 'bg-[#07090F] border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <span className="text-sm font-black">{w}</span>
                  <span className="text-xs font-bold text-slate-400">
                    {idx === 0
                      ? 'חיה, כלב'
                      : idx === 1
                      ? 'רק מהירות (+100)'
                      : idx === 2
                      ? 'רק פעולה (+100)'
                      : idx === 3
                      ? 'כדור (משחק/תרופה?)'
                      : 'רק פס אדום אחד (+100)!'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-7 px-4 py-3 rounded-3xl bg-[#0E1320] border-2 border-amber-400/50 flex flex-col justify-between gap-1.5">
            <div className="flex items-center justify-between pb-1 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-sm font-extrabold text-amber-300">כרטיס התחלתי (קומה 0):</span>
                <span className="text-xl font-black text-white">"{SENTENCE[selectedWord]}"</span>
              </div>
              <span className="text-xs font-mono font-bold text-slate-400">-100 ← 0 → +100</span>
            </div>

            <div className="flex flex-col gap-1 my-auto">
              {FUN_TRAITS.map((tr) => {
                const val = F0_WORDS[selectedWord][tr.key];
                return (
                  <div key={tr.key} className="flex items-center gap-3">
                    <span className="w-40 text-right text-sm font-black shrink-0" style={{ color: tr.color }}>
                      {tr.label}
                    </span>
                    <BipolarBar value={val} posColor={tr.color} heightClass="h-3" />
                    <span
                      dir="ltr"
                      className={`w-12 text-right font-mono text-sm font-black shrink-0 ${
                        val > 0 ? 'text-emerald-300' : val < 0 ? 'text-rose-400' : 'text-slate-500'
                      }`}
                    >
                      {formatSigned(val)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* FLOORS 1, 2, 3: 4 ROOMS FROM THE MOVIE + LIVE 10-TRAIT CARD */
        activeFloorSpec &&
        activeRoomContent && (
          <div key={`f${floor}`} className="flex-1 min-h-0 flex flex-col justify-between gap-2.5 animate-slide-up">
            {/* 4-Room Stepper Bar with Movie Thumbnails */}
            <div className="grid grid-cols-4 gap-2">
              {ROOM_META.map((rm) => {
                const active = room === rm.id;
                const done = room > rm.id;
                return (
                  <button
                    key={rm.id}
                    onClick={() => setRoom(rm.id)}
                    className={`p-1.5 rounded-2xl border-2 flex items-center gap-2.5 text-right transition cursor-pointer ${
                      active
                        ? `${rm.bg} ${rm.border} shadow-lg scale-[1.01]`
                        : done
                        ? 'bg-emerald-950/30 border-emerald-500/40 opacity-90'
                        : 'bg-[#0E1320] border-slate-800 hover:border-slate-600 opacity-80'
                    }`}
                  >
                    <img
                      src={`${import.meta.env.BASE_URL}${rm.thumb}`}
                      alt={rm.name}
                      className="w-14 h-10 rounded-xl object-cover shrink-0 border border-white/15"
                    />
                    <div className="min-w-0">
                      <div className="text-xs md:text-sm font-black text-white truncate">{rm.name}</div>
                      <div className="text-[11px] font-bold truncate" style={{ color: rm.color }}>
                        {rm.role}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Main Split: Active Room with Movie Frame (7 cols) + Live Card of ANY Selected Word (5 cols) */}
            <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-3.5 items-stretch">
              {/* Active Room Stage */}
              <div
                className={`md:col-span-7 p-3.5 rounded-3xl border-2 ${ROOM_META[room].bg} ${ROOM_META[room].border} flex flex-col justify-between gap-2`}
              >
                {/* Header row with movie still thumbnail on the left */}
                <div className="flex items-start gap-3">
                  <div className="flex-1 min-w-0 space-y-1">
                    <span className="inline-block text-[11px] font-black px-2.5 py-0.5 rounded-full bg-slate-950/80 text-amber-300 border border-amber-400/40">
                      {activeFloorSpec.pill} • {activeFloorSpec.theme}
                    </span>
                    <h3 className="text-base md:text-lg font-black text-white leading-snug">
                      {activeRoomContent.headline}
                    </h3>
                    <p className="text-xs font-bold text-slate-200 leading-snug">
                      {activeRoomContent.explain}
                    </p>
                  </div>

                  {/* Direct visual link to the Pixar movie frame */}
                  <div className="relative w-36 h-24 rounded-2xl overflow-hidden border-2 border-white/20 shadow-lg shrink-0">
                    <img
                      src={`${import.meta.env.BASE_URL}${activeRoomContent.sceneImage}`}
                      alt={activeRoomContent.sceneCaption}
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-black/75 px-1.5 py-0.5 text-[10px] font-black text-amber-200 text-center truncate">
                      {activeRoomContent.sceneCaption}
                    </div>
                  </div>
                </div>

                {/* 2 Key Moments from the Movie in this Room */}
                <div className="space-y-2 my-auto">
                  {activeRoomContent.moments.map((m) => (
                    <div
                      key={m.badge}
                      className="p-2.5 rounded-2xl bg-[#07090F]/90 border border-slate-700/90 space-y-1 animate-slide-up"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-xs font-black px-2.5 py-0.5 rounded-full bg-slate-900 border"
                          style={{ color: m.color, borderColor: `${m.color}66` }}
                        >
                          {m.badge}
                        </span>
                        <span className="text-[11px] font-bold text-slate-400">{m.tag}</span>
                      </div>
                      <p className="text-sm font-black text-white leading-snug">{m.quote}</p>
                    </div>
                  ))}
                </div>

                {/* Live Mini Prediction Pill (Guess Machine preview) */}
                <div className="px-3.5 py-1.5 rounded-2xl bg-[#07090F]/85 border border-slate-800 flex items-center justify-between gap-3 text-xs md:text-sm">
                  <span className="font-bold text-slate-300">🎯 אם נכניס עכשיו את "אדום" למכונת הניחוש:</span>
                  <div className="flex items-center gap-2 font-black shrink-0">
                    <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                      {activeRoomContent.topPred.word} ({activeRoomContent.topPred.pct}%)
                    </span>
                    <span className="px-2.5 py-0.5 rounded-lg bg-slate-800 text-slate-300">
                      {activeRoomContent.secondPred.word} ({activeRoomContent.secondPred.pct}%)
                    </span>
                  </div>
                </div>
              </div>

              {/* Live 10-Trait Card of ANY Selected Word */}
              <div className="md:col-span-5 px-4 py-3 rounded-3xl bg-[#0E1320] border border-slate-700/90 flex flex-col justify-between gap-1.5">
                <div className="flex items-center justify-between gap-2 pb-1 border-b border-slate-800">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-black text-amber-300">כרטיס "{SENTENCE[selectedWord]}":</span>
                    {wordChangedHere && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-400 text-slate-950 font-black">
                        התעדכן!
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-bold text-slate-400">
                    {activeRoomContent.changedIndices.length === 0
                      ? 'הכרטיסים עוד לא השתנו בחדר זה'
                      : `התעדכנו: ${activeRoomContent.changedIndices.map((idx) => SENTENCE[idx]).join(', ')}`}
                  </span>
                </div>

                <div className="flex flex-col gap-1 my-auto">
                  {FUN_TRAITS.map((tr) => {
                    const val = activeWordCard[tr.key];
                    const delta = val - prevWordCard[tr.key];
                    return (
                      <div key={tr.key} className="flex items-center gap-2">
                        <span className="w-32 text-right text-xs font-black truncate shrink-0" style={{ color: tr.color }}>
                          {tr.label}
                        </span>
                        <BipolarBar value={val} posColor={tr.color} heightClass="h-3" />
                        <span
                          dir="ltr"
                          className={`w-10 text-right font-mono text-xs font-black shrink-0 ${
                            val > 0 ? 'text-emerald-300' : val < 0 ? 'text-rose-400' : 'text-slate-500'
                          }`}
                        >
                          {formatSigned(val)}
                        </span>
                        <span
                          dir="ltr"
                          className={`w-10 text-right font-mono text-[10px] font-black shrink-0 ${
                            delta > 0 ? 'text-amber-300' : delta < 0 ? 'text-rose-300' : 'text-slate-700'
                          }`}
                        >
                          {delta !== 0 ? `(${formatSigned(delta)})` : ''}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )
      )}

      {/* Bottom Step Navigation */}
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={goPrevStep}
          disabled={floor === 0}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-30 border border-slate-700 text-slate-200 text-sm font-extrabold cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
          <span>שלב קודם</span>
        </button>

        <div className="text-center text-xs md:text-sm font-bold text-slate-300">
          {floor === 0
            ? 'מתחילים מקומה 0 — כל ילד עם הכרטיס ההתחלתי שלו!'
            : 'כל 5 הילדים עוברים יחד ב-4 החדרים — לחצו על כל ילד למעלה לראות איך הכרטיס שלו משתנה!'}
        </div>

        {floor < 3 || room < 3 ? (
          <button
            onClick={goNextStep}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-black shadow cursor-pointer shrink-0"
          >
            <span>
              {floor === 0
                ? 'עולים במעלית לקומה 1: יועצי השאלות!'
                : room < 3
                ? `לחדר הבא: ${ROOM_META[room + 1].name}`
                : floor === 1
                ? 'חוזרים למעלית → קומה 2!'
                : 'חוזרים למעלית → קומה אחרונה והגג!'}
            </span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 text-sm font-black shrink-0">
            <Sparkles className="w-4 h-4" />
            <span>🎯 מכונת הניחוש על הגג: בחצר! (67%)</span>
          </span>
        )}
      </div>
    </div>
  );
};
