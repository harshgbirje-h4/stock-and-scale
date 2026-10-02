import { Farmer, Reviewer, Mill, Commodity, Listing, Bid, Transaction, AppNotification } from '@/lib/types';
import { getPricingBreakdown } from '@/services/pricingEngine';
import { verifyGrades } from '@/services/verificationService';
import { runAIGrading } from '@/services/aiGradingService';

// Deterministic hex string generator for pre-seeded ("historical") ledger
// hashes only. Real transactions created during the demo use actual
// SHA-256 via ledgerService.ts.
function seedHex(seed: string): string {
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < seed.length; i++) {
    const ch = seed.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = (h1 ^ (h1 >>> 16)) >>> 0;
  h2 = (h2 ^ (h2 >>> 16)) >>> 0;
  const hex = (h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0')).repeat(4);
  return hex.slice(0, 64);
}

export const COMMODITIES: Commodity[] = [
  { id: 'c-onion', name: 'Onion', unit: 'kg', mspBase: 20, imageQuery: 'red onions farm produce' },
  { id: 'c-tomato', name: 'Tomato', unit: 'kg', mspBase: 18, imageQuery: 'fresh tomatoes crate' },
  { id: 'c-wheat', name: 'Wheat', unit: 'kg', mspBase: 24, imageQuery: 'wheat grain sacks' },
  { id: 'c-potato', name: 'Potato', unit: 'kg', mspBase: 15, imageQuery: 'potatoes harvest sacks' },
  { id: 'c-soybean', name: 'Soybean', unit: 'kg', mspBase: 45, imageQuery: 'soybean harvest' },
];

export const REVIEWERS: Reviewer[] = [
  { id: 'rev-1', name: 'Suresh Kadam', mobile: '9822011111', region: 'Nashik', rating: 4.8, totalListingsCreated: 42, totalMismatches: 3 },
  { id: 'rev-2', name: 'Anita Deshmukh', mobile: '9822022222', region: 'Pune', rating: 4.6, totalListingsCreated: 31, totalMismatches: 2 },
  { id: 'rev-3', name: 'Ramesh Joshi', mobile: '9822033333', region: 'Nagpur', rating: 4.9, totalListingsCreated: 55, totalMismatches: 1 },
];

export const FARMERS: Farmer[] = [
  { id: 'f-1', name: 'Ramesh Patil', mobile: '9876500001', village: 'Lasalgaon', district: 'Nashik', state: 'Maharashtra', registeredBy: 'rev-1', registeredAt: '2026-06-01', totalLots: 3, totalEarnings: 48250 },
  { id: 'f-2', name: 'Sunita More', mobile: '9876500002', village: 'Niphad', district: 'Nashik', state: 'Maharashtra', registeredBy: 'rev-1', registeredAt: '2026-06-04', totalLots: 2, totalEarnings: 22100 },
  { id: 'f-3', name: 'Vijay Shinde', mobile: '9876500003', village: 'Baramati', district: 'Pune', state: 'Maharashtra', registeredBy: 'rev-2', registeredAt: '2026-06-10', totalLots: 1, totalEarnings: 15600 },
  { id: 'f-4', name: 'Kavita Jadhav', mobile: '9876500004', village: 'Junnar', district: 'Pune', state: 'Maharashtra', registeredBy: 'rev-2', registeredAt: '2026-06-12', totalLots: 4, totalEarnings: 61300 },
  { id: 'f-5', name: 'Ganesh Wagh', mobile: '9876500005', village: 'Kalmeshwar', district: 'Nagpur', state: 'Maharashtra', registeredBy: 'rev-3', registeredAt: '2026-06-15', totalLots: 2, totalEarnings: 29400 },
  { id: 'f-6', name: 'Meena Pawar', mobile: '9876500006', village: 'Katol', district: 'Nagpur', state: 'Maharashtra', registeredBy: 'rev-3', registeredAt: '2026-06-18', totalLots: 1, totalEarnings: 12800 },
  { id: 'f-7', name: 'Anil Bhosale', mobile: '9876500007', village: 'Sinnar', district: 'Nashik', state: 'Maharashtra', registeredBy: 'rev-1', registeredAt: '2026-06-20', totalLots: 2, totalEarnings: 33900 },
  { id: 'f-8', name: 'Rekha Gaikwad', mobile: '9876500008', village: 'Indapur', district: 'Pune', state: 'Maharashtra', registeredBy: 'rev-2', registeredAt: '2026-06-22', totalLots: 1, totalEarnings: 9500 },
  { id: 'f-9', name: 'Dattatray Kale', mobile: '9876500009', village: 'Saoner', district: 'Nagpur', state: 'Maharashtra', registeredBy: 'rev-3', registeredAt: '2026-06-25', totalLots: 3, totalEarnings: 44700 },
];

export const MILLS: Mill[] = [
  { id: 'm-1', name: 'Rajesh Agarwal', businessName: 'Mill A — Nashik Processors', location: 'Nashik', verified: true, totalBids: 18, totalWins: 6 },
  { id: 'm-2', name: 'Priya Mehta', businessName: 'Mill B — Deccan AgroMills', location: 'Pune', verified: true, totalBids: 22, totalWins: 9 },
  { id: 'm-3', name: 'Sanjay Bhatt', businessName: 'Mill C — Vidarbha Traders', location: 'Nagpur', verified: true, totalBids: 15, totalWins: 5 },
  { id: 'm-4', name: 'Farida Sheikh', businessName: 'Mill D — Konkan Foods Ltd', location: 'Kolhapur', verified: true, totalBids: 9, totalWins: 2 },
  { id: 'm-5', name: 'Karan Oberoi', businessName: 'Mill E — Central Grain Co', location: 'Aurangabad', verified: false, totalBids: 4, totalWins: 0 },
];

function buildListing(params: {
  id: string;
  lotNumber: string;
  farmerId: string;
  reviewerId: string;
  commodityId: string;
  quantityKg: number;
  location: string;
  reviewerGrade: 'A' | 'B' | 'C';
  forceAIGrade?: 'A' | 'B' | 'C';
  status: Listing['status'];
  currentHighestBid?: number | null;
  currentHighestBidderId?: string | null;
  bidCount?: number;
  daysFromNow?: number;
  createdDaysAgo?: number;
}): Listing {
  const commodity = COMMODITIES.find((c) => c.id === params.commodityId)!;
  const ai = params.forceAIGrade
    ? { ...runAIGrading(params.id), grade: params.forceAIGrade }
    : runAIGrading(params.id);
  const verification = verifyGrades(ai.grade, params.reviewerGrade);
  const pricing = getPricingBreakdown(commodity.mspBase, params.reviewerGrade);

  const now = new Date();
  const createdAt = new Date(now.getTime() - (params.createdDaysAgo ?? 2) * 86400000).toISOString();
  const auctionEndsAt = new Date(now.getTime() + (params.daysFromNow ?? 1) * 86400000).toISOString();

  return {
    id: params.id,
    lotNumber: params.lotNumber,
    farmerId: params.farmerId,
    reviewerId: params.reviewerId,
    commodityId: params.commodityId,
    quantityKg: params.quantityKg,
    weightConfirmedBy: params.reviewerId,
    photos: [commodity.imageQuery],
    location: params.location,
    quality: {
      aiGrade: ai.grade,
      aiConfidence: ai.confidence,
      aiQualityScore: ai.qualityScore,
      aiDefects: ai.defects,
      reviewerGrade: params.reviewerGrade,
      mismatch: !verification.match,
      mismatchSeverity: verification.severity,
      auditRequired: verification.auditRequired,
    },
    mspBase: commodity.mspBase,
    qualityFactor: pricing.qualityFactor,
    floorPrice: pricing.floorPrice,
    currentHighestBid: params.currentHighestBid ?? null,
    currentHighestBidderId: params.currentHighestBidderId ?? null,
    bidCount: params.bidCount ?? 0,
    auctionEndsAt,
    status: verification.auditRequired && params.status !== 'COMPLETED' ? 'AUDIT_REQUIRED' : params.status,
    auditStatus: verification.auditRequired ? 'PENDING' : undefined,
    createdAt,
  };
}

export const LISTINGS: Listing[] = [
  // Main demo scenario — Ramesh Patil onion lot, clean match, active bidding
  buildListing({
    id: 'lot-1024', lotNumber: 'SS-2026-1024', farmerId: 'f-1', reviewerId: 'rev-1',
    commodityId: 'c-onion', quantityKg: 1000, location: 'Lasalgaon, Nashik',
    reviewerGrade: 'B', forceAIGrade: 'B', status: 'BIDDING',
    currentHighestBid: 21, currentHighestBidderId: 'm-3', bidCount: 3, daysFromNow: 1, createdDaysAgo: 1,
  }),
  // Mismatch demo scenario — AI says A, reviewer says C
  buildListing({
    id: 'lot-1025', lotNumber: 'SS-2026-1025', farmerId: 'f-4', reviewerId: 'rev-2',
    commodityId: 'c-tomato', quantityKg: 600, location: 'Junnar, Pune',
    reviewerGrade: 'C', forceAIGrade: 'A', status: 'AUDIT_REQUIRED',
    daysFromNow: 2, createdDaysAgo: 0,
  }),
  buildListing({
    id: 'lot-1010', lotNumber: 'SS-2026-1010', farmerId: 'f-2', reviewerId: 'rev-1',
    commodityId: 'c-wheat', quantityKg: 2000, location: 'Niphad, Nashik',
    reviewerGrade: 'A', forceAIGrade: 'A', status: 'BIDDING',
    currentHighestBid: 26.5, currentHighestBidderId: 'm-1', bidCount: 5, daysFromNow: 1, createdDaysAgo: 2,
  }),
  buildListing({
    id: 'lot-1011', lotNumber: 'SS-2026-1011', farmerId: 'f-5', reviewerId: 'rev-3',
    commodityId: 'c-soybean', quantityKg: 800, location: 'Kalmeshwar, Nagpur',
    reviewerGrade: 'B', forceAIGrade: 'B', status: 'LISTED',
    daysFromNow: 3, createdDaysAgo: 0,
  }),
  buildListing({
    id: 'lot-1012', lotNumber: 'SS-2026-1012', farmerId: 'f-3', reviewerId: 'rev-2',
    commodityId: 'c-potato', quantityKg: 1500, location: 'Baramati, Pune',
    reviewerGrade: 'C', forceAIGrade: 'C', status: 'BIDDING',
    currentHighestBid: 14, currentHighestBidderId: 'm-2', bidCount: 2, daysFromNow: 1, createdDaysAgo: 1,
  }),
  buildListing({
    id: 'lot-1013', lotNumber: 'SS-2026-1013', farmerId: 'f-7', reviewerId: 'rev-1',
    commodityId: 'c-onion', quantityKg: 1200, location: 'Sinnar, Nashik',
    reviewerGrade: 'A', forceAIGrade: 'A', status: 'PENDING_REVIEW',
    daysFromNow: 4, createdDaysAgo: 0,
  }),
  buildListing({
    id: 'lot-1014', lotNumber: 'SS-2026-1014', farmerId: 'f-9', reviewerId: 'rev-3',
    commodityId: 'c-wheat', quantityKg: 3000, location: 'Saoner, Nagpur',
    reviewerGrade: 'B', forceAIGrade: 'C', status: 'AUDIT_REQUIRED',
    daysFromNow: 2, createdDaysAgo: 0,
  }),
  buildListing({
    id: 'lot-0990', lotNumber: 'SS-2026-0990', farmerId: 'f-6', reviewerId: 'rev-3',
    commodityId: 'c-tomato', quantityKg: 500, location: 'Katol, Nagpur',
    reviewerGrade: 'B', forceAIGrade: 'B', status: 'COMPLETED',
    currentHighestBid: 19.5, currentHighestBidderId: 'm-3', bidCount: 4, createdDaysAgo: 6,
  }),
  buildListing({
    id: 'lot-0991', lotNumber: 'SS-2026-0991', farmerId: 'f-8', reviewerId: 'rev-2',
    commodityId: 'c-potato', quantityKg: 900, location: 'Indapur, Pune',
    reviewerGrade: 'A', forceAIGrade: 'A', status: 'COMPLETED',
    currentHighestBid: 16.75, currentHighestBidderId: 'm-1', bidCount: 6, createdDaysAgo: 8,
  }),
];

export const BIDS: Bid[] = [
  { id: 'bid-1', listingId: 'lot-1024', millId: 'm-1', amount: 19, status: 'OUTBID', createdAt: '2026-08-19T09:00:00Z' },
  { id: 'bid-2', listingId: 'lot-1024', millId: 'm-2', amount: 20, status: 'OUTBID', createdAt: '2026-08-19T10:30:00Z' },
  { id: 'bid-3', listingId: 'lot-1024', millId: 'm-3', amount: 21, status: 'PENDING', createdAt: '2026-08-19T14:15:00Z' },
  { id: 'bid-4', listingId: 'lot-1010', millId: 'm-1', amount: 26.5, status: 'PENDING', createdAt: '2026-08-19T11:00:00Z' },
  { id: 'bid-5', listingId: 'lot-1012', millId: 'm-2', amount: 14, status: 'PENDING', createdAt: '2026-08-19T08:00:00Z' },
];

export const TRANSACTIONS: Transaction[] = [
  {
    id: 'txn-1', transactionId: 'TX0990', listingId: 'lot-0990', farmerId: 'f-6', reviewerId: 'rev-3',
    millId: 'm-3', winningBidId: 'bid-hist-1', finalPrice: 19.5, totalValue: 9750,
    previousHash: '0000000000000000000000000000000000000000000000000000000000000',
    ledgerHash: seedHex('TX0990'), status: 'COMPLETED', createdAt: '2026-08-15T12:00:00Z',
  },
  {
    id: 'txn-2', transactionId: 'TX0991', listingId: 'lot-0991', farmerId: 'f-8', reviewerId: 'rev-2',
    millId: 'm-1', winningBidId: 'bid-hist-2', finalPrice: 16.75, totalValue: 15075,
    previousHash: seedHex('TX0990'),
    ledgerHash: seedHex('TX0991'), status: 'COMPLETED', createdAt: '2026-08-13T12:00:00Z',
  },
];

export const NOTIFICATIONS: AppNotification[] = [
  { id: 'n-1', audience: 'FARMER', audienceId: 'f-1', title: 'Lot Listed', message: 'Your 1,000 kg onion lot (SS-2026-1024) has been listed for bidding.', simulated: true, read: false, createdAt: '2026-08-19T09:00:00Z' },
  { id: 'n-2', audience: 'FARMER', audienceId: 'f-1', title: 'New Highest Bid', message: 'Your onion lot received a bid of ₹21/kg from a verified mill.', simulated: true, read: false, createdAt: '2026-08-19T14:15:00Z' },
  { id: 'n-3', audience: 'REVIEWER', audienceId: 'rev-2', title: 'Quality Mismatch Detected', message: 'AI grading mismatch detected for Lot SS-2026-1025 — Admin audit required.', simulated: true, read: false, createdAt: '2026-08-20T10:00:00Z' },
  { id: 'n-4', audience: 'BUYER', audienceId: 'm-3', title: 'You Are Highest Bidder', message: 'You are currently the highest bidder on Lot SS-2026-1024 at ₹21/kg.', simulated: true, read: false, createdAt: '2026-08-19T14:15:00Z' },
  { id: 'n-5', audience: 'ADMIN', title: 'Audit Queue Updated', message: '2 listings currently require audit review.', simulated: true, read: false, createdAt: '2026-08-20T10:05:00Z' },
  { id: 'n-6', audience: 'FARMER', audienceId: 'f-6', title: 'Transaction Completed', message: 'Your transaction TX0990 has been completed. Payout processed.', simulated: true, read: true, createdAt: '2026-08-15T12:05:00Z' },
];
