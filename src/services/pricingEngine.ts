// pricingEngine.ts — Stock & Scale Pricing Engine
// floor_price = MSP_base × quality_adjustment_factor
//
// This is prototype/demo configuration. Multipliers below are
// illustrative defaults for the demo, NOT official government values.

import { Grade } from '@/lib/types';

export const QUALITY_ADJUSTMENT_FACTORS: Record<Grade, number> = {
  A: 1.05,
  B: 0.95,
  C: 0.90,
};

export function getQualityFactor(grade: Grade): number {
  return QUALITY_ADJUSTMENT_FACTORS[grade];
}

export function calculateFloorPrice(mspBase: number, grade: Grade): number {
  const factor = getQualityFactor(grade);
  return Math.round(mspBase * factor * 100) / 100;
}

export interface PricingBreakdown {
  mspBase: number;
  grade: Grade;
  qualityFactor: number;
  floorPrice: number;
}

export function getPricingBreakdown(mspBase: number, grade: Grade): PricingBreakdown {
  return {
    mspBase,
    grade,
    qualityFactor: getQualityFactor(grade),
    floorPrice: calculateFloorPrice(mspBase, grade),
  };
}

export interface BidValidationResult {
  accepted: boolean;
  reason?: string;
}

/**
 * Validates a bid against Stock & Scale rules:
 * - Must be above the quality-adjusted MSP floor
 * - Must exceed current highest bid by at least the minimum increment
 * - Mill cannot bid on its own listing (n/a for farmer-created here, kept for parity)
 */
export function validateBid(params: {
  amount: number;
  floorPrice: number;
  currentHighestBid: number | null;
  minIncrement?: number;
}): BidValidationResult {
  const { amount, floorPrice, currentHighestBid, minIncrement = 0.25 } = params;

  if (amount < floorPrice) {
    return {
      accepted: false,
      reason: `Bid is below the quality-adjusted MSP floor of ₹${floorPrice.toFixed(2)}/kg.`,
    };
  }

  const minAcceptable = currentHighestBid !== null ? currentHighestBid + minIncrement : floorPrice;

  if (currentHighestBid !== null && amount < minAcceptable) {
    return {
      accepted: false,
      reason: `Bid must be at least ₹${minAcceptable.toFixed(2)}/kg (current highest + ₹${minIncrement.toFixed(2)} increment).`,
    };
  }

  return { accepted: true };
}
