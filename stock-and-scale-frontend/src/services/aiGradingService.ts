// aiGradingService.ts
//
// PROTOTYPE SIMULATION.
// This stands in for a real CNN/transfer-learning (MobileNet/ResNet-style)
// quality grading model. In production this would be:
//    POST /api/ml/grade  (multipart image upload -> trained model inference)
// The interface below is shaped exactly like that future contract so the
// mock can be swapped for a real backend call without touching callers.

import { Grade } from '@/lib/types';

export interface AIGradeResult {
  grade: Grade;
  confidence: number; // 0-1
  qualityScore: number; // 0-100
  defects: string[];
}

const DEFECT_POOL = [
  'Minor surface blemishes',
  'Slight size inconsistency',
  'Low visible impurity',
  'Good size consistency',
  'Mild discoloration on a few units',
  'Minor moisture spotting',
  'Uniform shape and color',
  'Trace foreign matter detected',
];

function pick<T>(arr: T[], n: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

/**
 * Simulates running the CV model on uploaded produce photos.
 * Deterministic-ish based on a seed string (e.g. listing id) so results
 * are stable across re-renders, but still feel "inferred".
 */
export function runAIGrading(seed: string): AIGradeResult {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }

  const roll = hash % 100;
  let grade: Grade;
  let qualityScore: number;

  if (roll < 55) {
    grade = 'A';
    qualityScore = 88 + (hash % 10);
  } else if (roll < 85) {
    grade = 'B';
    qualityScore = 72 + (hash % 12);
  } else {
    grade = 'C';
    qualityScore = 55 + (hash % 15);
  }

  const confidence = Math.min(0.99, 0.80 + ((hash % 18) / 100));
  const defects = pick(DEFECT_POOL, 2 + (hash % 2));

  return { grade, confidence: Math.round(confidence * 100) / 100, qualityScore, defects };
}
