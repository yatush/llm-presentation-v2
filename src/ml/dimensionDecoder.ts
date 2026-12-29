import { HP_TRAIN_META, HP_WORDS } from '../data/harryPotterCorpusData';
import { LiveHPWord2Vec } from './hpWord2Vec';

export interface DecodedDimension {
  /** 0-based index in the 24D embedding */
  dimIdx: number;
  /** Display rank 1..10 */
  slot: number;
  /** Short clean label for the BipolarBar row */
  shortLabel: string;
  /** Positive pole label */
  posLabel: string;
  /** Negative pole label */
  negLabel: string;
  /** Strength / confidence 0..99 */
  confidence: number;
  /** True when the dimension mixes several concepts (superposition) */
  isMixed: boolean;
  /** One-sentence explanation */
  summary: string;
  /** Top words on the + side */
  posWords: Array<{ word: string; score: number }>;
  /** Top words on the - side */
  negWords: Array<{ word: string; score: number }>;
  /** Max abs value across vocab on this dim (for scaling to -100..+100) */
  maxAbs: number;
  /** Row accent color */
  color: string;
}

const DIM_COLORS = [
  '#38BDF8', // sky
  '#FBBF24', // amber
  '#FB7185', // rose
  '#34D399', // emerald
  '#C084FC', // violet
  '#FB923C', // orange
  '#22D3EE', // cyan
  '#A3E635', // lime
  '#F472B6', // pink
  '#60A5FA', // blue
];

function shortenPole(label: string): string {
  const map: Record<string, string> = {
    'דמויות נשיות (נקבה)': 'בנות / נשים',
    'דמויות גבריות (זכר)': 'בנים / גברים',
    'הצד הטוב והאור': 'טובים ואור',
    'הצד האפל והרע': 'אופל ונבלים',
    'הורים ומבוגרים': 'הורים ומבוגרים',
    'מורים ונבלים': 'מורים ונבלים',
    'חיות ויצורים': 'חיות ויצורים',
    'קסם וחפצים': 'קסם וחפצים',
  };
  return map[label] ?? label;
}

/**
 * Inspects all 24 learned dimensions of the live Harry Potter Word2Vec model,
 * computes semantic separation across categories/gender/alignment,
 * and returns the 10 most informative dimensions (including ~1-2 genuinely mixed ones
 * when present) scaled for -100..+100 BipolarBar display.
 */
export function decodeTopDimensions(model: LiveHPWord2Vec, count = 10): DecodedDimension[] {
  const dimCount = model.dim;
  const targetCount = Math.min(count, dimCount);
  const vocabSize = HP_WORDS.length;

  const all = [];
  for (let d = 0; d < dimCount; d++) {
    const analysis = model.analyzeDimension(d);
    const extremes = model.getDimensionExtremes(d, 3);

    // Compute maxAbs across vocab for clean -100..+100 scaling
    let maxAbs = 0.01;
    for (let i = 0; i < vocabSize; i++) {
      const vec = model.getWordVector(i);
      const a = Math.abs(vec[d] ?? 0);
      if (a > maxAbs) maxAbs = a;
    }

    const posShort = shortenPole(analysis.posLabel);
    const negShort = shortenPole(analysis.negLabel);
    const confidence = Math.max(18, Math.min(96, Math.round((analysis.strength / 0.62) * 100)));

    const shortLabel = analysis.isMixed
      ? `מעורבב (${posShort}?)`
      : `${posShort} ↔ ${negShort}`;

    all.push({
      dimIdx: d,
      posLabel: posShort,
      negLabel: negShort,
      shortLabel,
      confidence,
      isMixed: analysis.isMixed,
      summary: analysis.summary,
      strength: analysis.strength,
      posWords: extremes.highest.map((e) => ({
        word: e.word,
        score: Math.round((e.val / maxAbs) * 100),
      })),
      negWords: extremes.lowest.map((e) => ({
        word: e.word,
        score: Math.round((e.val / maxAbs) * 100),
      })),
      maxAbs,
    });
  }

  // Sort by strength descending, deduplicating identical pole pairs so the 10 rows are diverse!
  all.sort((a, b) => b.strength - a.strength);
  const picked: typeof all = [];
  const seenPairs = new Set<string>();

  for (const item of all) {
    if (picked.length >= targetCount) break;
    const key = [item.posLabel, item.negLabel].sort().join('|');
    if (!seenPairs.has(key) || item.isMixed) {
      seenPairs.add(key);
      picked.push(item);
    }
  }
  // Fill remaining slots if deduplication left fewer than `targetCount`
  for (const item of all) {
    if (picked.length >= targetCount) break;
    if (!picked.includes(item)) picked.push(item);
  }

  return picked.map((item, idx) => ({
    dimIdx: item.dimIdx,
    slot: idx + 1,
    shortLabel: item.shortLabel,
    posLabel: item.posLabel,
    negLabel: item.negLabel,
    confidence: item.confidence,
    isMixed: item.isMixed,
    summary: item.summary,
    posWords: item.posWords,
    negWords: item.negWords,
    maxAbs: item.maxAbs,
    color: DIM_COLORS[idx % DIM_COLORS.length],
  }));
}

/** Scales a word's raw embedding value along a DecodedDimension to -100..+100 */
export function getScaledTraitScore(
  model: LiveHPWord2Vec,
  wordIdx: number,
  dim: DecodedDimension
): number {
  const vec = model.getWordVector(wordIdx);
  if (!vec.length) return 0;
  const raw = vec[dim.dimIdx] ?? 0;
  return Math.max(-100, Math.min(100, Math.round((raw / dim.maxAbs) * 100)));
}

/** Real Cosine Similarity between two words, returned in -100..+100 */
export function getWordSimilarityPct(
  model: LiveHPWord2Vec,
  idxA: number,
  idxB: number
): number {
  const va = model.getWordVector(idxA);
  const vb = model.getWordVector(idxB);
  if (!va.length || !vb.length) return 0;
  let dot = 0;
  for (let d = 0; d < va.length; d++) dot += va[d] * vb[d];
  return Math.max(-100, Math.min(100, Math.round(dot * 100)));
}
