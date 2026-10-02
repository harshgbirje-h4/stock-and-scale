// verificationService.ts — Anti-Fraud / Grade Verification
//
// Compares the Reviewer's manual grade against the AI/CV grade and
// determines whether the discrepancy requires Admin audit.

import { Grade } from '@/lib/types';

const GRADE_ORDER: Record<Grade, number> = { A: 0, B: 1, C: 2 };

export type MismatchSeverity = 'NONE' | 'MINOR' | 'MAJOR';

export interface VerificationResult {
  match: boolean;
  severity: MismatchSeverity;
  auditRequired: boolean;
  reason: string;
}

// A difference greater than 1 grade level triggers a mandatory audit.
const AUDIT_THRESHOLD_LEVELS = 1;

export function verifyGrades(aiGrade: Grade, reviewerGrade: Grade): VerificationResult {
  const diff = Math.abs(GRADE_ORDER[aiGrade] - GRADE_ORDER[reviewerGrade]);

  if (diff === 0) {
    return {
      match: true,
      severity: 'NONE',
      auditRequired: false,
      reason: 'AI grade and Reviewer grade match.',
    };
  }

  if (diff <= AUDIT_THRESHOLD_LEVELS) {
    return {
      match: false,
      severity: 'MINOR',
      auditRequired: false,
      reason: `Grades differ by ${diff} level — within acceptable tolerance, no audit required.`,
    };
  }

  return {
    match: false,
    severity: 'MAJOR',
    auditRequired: true,
    reason: `Grades differ by ${diff} levels — exceeds tolerance. Admin audit required.`,
  };
}
