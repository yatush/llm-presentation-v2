import React from 'react';
import { SlideDeck, type SlideItem } from './components/SlideDeck';
import { Slide01GeminiVideo } from './slides/Slide01GeminiVideo';
import { Slide02WordByWord } from './slides/Slide02WordByWord';
import { Slide03OldWorld } from './slides/Slide03OldWorld';
import { Slide04WordsToNumbers } from './slides/Slide04WordsToNumbers';
import { Slide05AxesFirst } from './slides/Slide05AxesFirst';
import { Slide06SentenceTrick } from './slides/Slide06SentenceTrick';
import { Slide07SimpleTransformer } from './slides/Slide07SimpleTransformer';
import { Slide07bThreeStageTrace } from './slides/Slide07bThreeStageTrace';
import { Slide06bBuildingImpl } from './slides/Slide06bBuildingImpl';
import { Slide07UnderstandingFloors } from './slides/Slide07UnderstandingFloors';
import { Slide08PixarMovie } from './slides/Slide08PixarMovie';
import { Slide09HPLabPrep } from './slides/Slide09HPLabPrep';
import { Slide10HPDistances } from './slides/Slide10HPDistances';
import { Slide11HPFloors } from './slides/Slide11HPFloors';

const SLIDES: SlideItem[] = [
  {
    id: 'gemini-video',
    section: 'פתיחה',
    title: 'שואלים את Gemini — ורואים מילה אחרי מילה',
    shortLabel: '1. Gemini חי',
    presenterNote:
      'הפעילו את ההדמיה (ואפשר גם בהילוך איטי!) ושאלו את התלמידים: מה שמתם לב שקורה לתשובה? היא נכתבת מילה אחת בכל פעם!',
    component: <Slide01GeminiVideo />,
  },
  {
    id: 'word-by-word',
    section: 'פתיחה',
    title: 'הסוד: לולאת ניחוש המילה הבאה',
    shortLabel: '2. מילה הבאה',
    presenterNote:
      'חושפים את הסוד: כל התשובה של Gemini היא לולאה אחת שחוזרת על עצמה — מנחשים מילה אחת קדימה, מדביקים לסוף, וחוזרים!',
    component: <Slide02WordByWord />,
  },
  {
    id: 'old-world',
    section: 'העולם הישן',
    title: 'Google Autocomplete: לספור מה אנשים חיפשו',
    shortLabel: '3. העולם הישן',
    presenterNote:
      'עברו בין 3 הטאבים כדי להראות מתי העולם הישן עבד (ביטוי נפוץ) ומתי הוא נשבר לגמרי (משפט חדש וארוך) — כי הוא רק ספר צירופים של מילים אחרונות.',
    component: <Slide03OldWorld />,
  },
  {
    id: 'words-to-numbers',
    section: 'העולם החדש',
    title: 'לכל מילה יש תכונות במספרים — בואו נפיל מילים לסורק!',
    shortLabel: '4. תכונות',
    presenterNote:
      'בלי צירים ובלי נוסחאות: כל מילה היא סט מספרים לפי תכונות (חיה, בית, אכיל, בלגן, מתכת, מהירות, אדום, כדור, פעולה, בחצר) — שגם יעזרו לנו מיד בהעברת תכונות במשפט!',
    component: <Slide04WordsToNumbers />,
  },
  {
    id: 'axes-first',
    section: 'העולם החדש',
    title: 'מי קרוב ומי רחוק? משווים כרטיסי תכונות!',
    shortLabel: '5. קרוב / רחוק',
    presenterNote:
      'משווים 2 כרטיסים זה לצד זה: כלב מול חתול (+99!), מקרר מול טלפון (+94!), אח קטן מול טירקס, וכלב מול מקרר (שלילי!).',
    component: <Slide05AxesFirst />,
  },
  {
    id: 'sentence-trick',
    section: 'העולם החדש',
    title: 'הבעיה והרעיון: להכניס את כל המשפט לכרטיס המילה האחרונה!',
    shortLabel: '6. הרעיון',
    presenterNote:
      'מפרידים בבירור בין הרעיון למימוש: הבעיה היא ש"אדום" לבד כמעט כולו 0 — והפתרון הוא להכניס לתוך הכרטיס של "אדום" את התכונות של כל המילים שלפניה! בשקף הבא נראה איך מממשים את זה.',
    component: <Slide06SentenceTrick />,
  },
  {
    id: 'simple-transformer',
    section: 'העולם החדש',
    title: 'הסבר פשוט: שרשרת של טרנספורמרים (העברת תכונות + בדיקת היגיון)',
    shortLabel: '7. טרנספורמר',
    presenterNote:
      'הסבר מילולי ונקי בלי סרטון: כל טרנספורמר עושה 2 דברים — מעביר חלק מהתכונות בין מילים (למשל שמות תואר, פעולות, חריזה) ובסוף בודק היגיון פנימי (תינוק+בת ← תינוקת). למטה יש 2 כפתורי פיצול: אפשר לדלג ישר למודל הארי פוטר, או להמשיך למסלול המאויר (בניין ההבנה + הסרטון)!',
    component: <Slide07SimpleTransformer />,
  },
  {
    id: 'three-stage-trace',
    section: 'העולם החדש',
    title: 'דוגמה ב-3 שלבים: איך כל שלב מסתמך על השלב שלפניו ופותח סתירות!',
    shortLabel: '8. 3 שלבים',
    presenterNote:
      'עוברים שלב אחרי שלב (0 ← 1 ← 2 ← 3) ורואים למה חייבים כמה שלבים: בשלב 2 "תפס" מקבל את "הכלב המהיר" רק כי "המהיר" קיבל אותו בשלב 1, ו"כדור" פותר את הסתירה (משחק ולא תרופה!); ובשלב 3 הכול מגיע ל"אדום" ← "בחצר!". למטה אפשר להמשיך לסרטון המאויר או לדלג ישר להארי פוטר.',
    component: <Slide07bThreeStageTrace />,
  },
  {
    id: 'building-impl',
    section: 'העולם החדש',
    title: 'המסלול המאויר: איך מממשים את זה? "בניין ההבנה"!',
    shortLabel: '9. הבניין',
    presenterNote:
      'מציגים את הדרך המאוירת להבין את הטרנספורמר: מעבירים את כל המילים יחד דרך קומות של הבנה (4 חדרים בכל קומה), שבהן כל מילה מסתכלת אחורה ומעדכנת את הכרטיס שלה — עד שהמילה האחרונה מגיעה לגג עם כל הסיפור. מכאן עוברים ישר לסרטון!',
    component: <Slide06bBuildingImpl />,
  },
  {
    id: 'pixar-movie',
    section: 'העולם החדש',
    title: 'הסרטון: המסע בבניין ההבנה — מהכניסה ועד הגג!',
    shortLabel: '10. הסרטון',
    presenterNote:
      'קודם צופים בסרטון המונפש (12 סצנות עם כתוביות בעברית) כדי להבין אינטואיטיבית את בניין ההבנה, 4 החדרים והכרטיסים — ואז בשקף הבא מפרקים יחד מה בדיוק קרה לכל כרטיס!',
    component: <Slide08PixarMovie />,
  },
  {
    id: 'understanding-floors',
    section: 'העולם החדש',
    title: 'מה קרה בדיוק בסרטון? עוקבים אחרי הכרטיסים חדר אחרי חדר!',
    shortLabel: '11. מאחורי הסרטון',
    presenterNote:
      'מחברים את הסרטון למספרים האמיתיים: עוברים קומה אחרי קומה (0 ← 1 ← 2 ← 3) דרך יועצי השאלות (פתק צהוב), יועצי התשובות (פתק כחול), הדיון בכיתה עם המורה והינשוף החכם — ולוחצים על כל ילד/מילה לראות איך הכרטיס שלה מתמלא עד למכונת הניחוש על הגג ("בחצר!" 67%)!',
    component: <Slide07UnderstandingFloors />,
  },
  {
    id: 'hp-lab-prep',
    section: 'הארי פוטר (חי!)',
    title: 'עוברים לעולם האמיתי: בניית מודל חי על הארי פוטר!',
    shortLabel: '12. בניית מודל',
    presenterNote:
      'מסבירים לכיתה איך בונים מודל אמיתי אחד על הארי פוטר (שלומד יחד גם את כרטיסי המילים וגם את 3 קומות ההבנה!): 6,658 משפטים, תכונות בכל כרטיס, מסתירים כל פעם מילה, מתקנים טעויות, ולוחצים על "הפעל אימון חי מולכם!"',
    component: <Slide09HPLabPrep />,
  },
  {
    id: 'hp-distances',
    section: 'הארי פוטר (חי!)',
    title: 'קרוב או רחוק? משווים כרטיסים אמיתיים מעולם הארי פוטר!',
    shortLabel: '13. מרחקים',
    presenterNote:
      'משווים 2 כרטיסים אמיתיים שאומנו בדפדפן (הארי מול הרמיוני, רון מול ג׳יני, הארי מול וולדמורט, ג׳יימס מול לילי, הדוויג מול פוקס) ורואים את ציון הקרבה האמיתי ואת השכנים הקרובים ביותר של כל דמות — בלי שאף אחד הסביר למחשב מי זה מי!',
    component: <Slide10HPDistances />,
  },
  {
    id: 'hp-floors',
    section: 'הארי פוטר (חי!)',
    title: 'בניין ההבנה האמיתי: טרנספורמר 3 קומות חי על הארי פוטר!',
    shortLabel: '14. קומות (חי!)',
    presenterNote:
      'אותו בניין הבנה מהסרטון — הפעם על טרנספורמר 3-שכבתי אמיתי! החליפו בין "וולדמורט מול הארי" ל"הארי מול וולדמורט" ו"הארי מול סוהרסן", ועלו מקומה 0 עד קומה 3 לראות את הכרטיס של "וצעק" ואת מכונת הניחוש מתהפכים בזמן אמת!',
    component: <Slide11HPFloors />,
  },
];

export const App: React.FC = () => {
  return <SlideDeck slides={SLIDES} />;
};

export default App;
