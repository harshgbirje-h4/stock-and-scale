import { Farmer, GradingBox, Mill, Commodity, Listing, Bid, Transaction, AppNotification } from '@/lib/types';
import { getPricingBreakdown } from '@/services/pricingEngine';
import { runAIGrading } from '@/services/aiGradingService';

function seedHex(seed: string): string {
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < seed.length; i++) {
    const ch = seed.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = (h1 ^ (h1 >>> 16)) >>> 0;
  h2 = (h2 ^ (h2 >>> 16)) >>> 0;
  return (h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0')).repeat(4).slice(0, 64);
}

export const COMMODITIES: Commodity[] = [
  { id: 'c-onion', name: 'Onion', unit: 'kg', mspBase: 20, imageQuery: '/commodities/onion.jpg' },
  { id: 'c-tomato', name: 'Tomato', unit: 'kg', mspBase: 18, imageQuery: '/commodities/tomato.jpg' },
  { id: 'c-wheat', name: 'Wheat', unit: 'kg', mspBase: 24, imageQuery: '/commodities/wheat.jpg' },
  { id: 'c-potato', name: 'Potato', unit: 'kg', mspBase: 15, imageQuery: '/commodities/potato.jpg' },
  { id: 'c-soybean', name: 'Soybean', unit: 'kg', mspBase: 45, imageQuery: '/commodities/soybean.jpg' },
];

export const GRADING_BOXES: GradingBox[] = [
  { id: 'BOX-001', name: 'Stock & Scale Box - Panvel', location: 'Panvel, Navi Mumbai', area: 'Panvel', lat: 18.9894, lng: 73.1175, status: 'ONLINE', slotsAvailable: 6, temperature: 23.4, cameraHealth: 98, sensorHealth: 97, lastSyncedAt: '2026-08-22T08:00:00Z' },
  { id: 'BOX-002', name: 'Stock & Scale Box - Kharghar', location: 'Kharghar, Navi Mumbai', area: 'Kharghar', lat: 19.0473, lng: 73.0699, status: 'ONLINE', slotsAvailable: 4, temperature: 24.1, cameraHealth: 96, sensorHealth: 95, lastSyncedAt: '2026-08-22T07:40:00Z' },
  { id: 'BOX-003', name: 'Stock & Scale Box - Nerul', location: 'Nerul, Navi Mumbai', area: 'Nerul', lat: 19.0330, lng: 73.0297, status: 'OFFLINE', slotsAvailable: 0, temperature: 25.8, cameraHealth: 0, sensorHealth: 0, lastSyncedAt: '2026-08-21T16:15:00Z' },
  { id: 'BOX-004', name: 'Stock & Scale Box - Nashik', location: 'Lasalgaon, Nashik', area: 'Nashik', lat: 20.1495, lng: 74.2390, status: 'ONLINE', slotsAvailable: 8, temperature: 22.9, cameraHealth: 97, sensorHealth: 96, lastSyncedAt: '2026-08-22T08:05:00Z' },
  { id: 'BOX-005', name: 'Stock & Scale Box - Pune', location: 'Market Yard, Pune', area: 'Pune', lat: 18.4860, lng: 73.8580, status: 'DEGRADED', slotsAvailable: 2, temperature: 26.2, cameraHealth: 91, sensorHealth: 83, lastSyncedAt: '2026-08-22T07:25:00Z' },
];

export const FARMERS: Farmer[] = [
  { id: 'f-1', name: 'Ramesh Patil', mobile: '9876500001', village: 'Panvel', district: 'Raigad', state: 'Maharashtra', registeredBy: 'BOX-001', registeredAt: '2026-06-01', totalLots: 3, totalEarnings: 48250 },
  { id: 'f-2', name: 'Sunita More', mobile: '9876500002', village: 'Kharghar', district: 'Raigad', state: 'Maharashtra', registeredBy: 'BOX-002', registeredAt: '2026-06-04', totalLots: 2, totalEarnings: 22100 },
  { id: 'f-3', name: 'Vijay Shinde', mobile: '9876500003', village: 'Baramati', district: 'Pune', state: 'Maharashtra', registeredBy: 'BOX-005', registeredAt: '2026-06-10', totalLots: 1, totalEarnings: 15600 },
];

export const MILLS: Mill[] = [
  { id: 'm-1', name: 'Rajesh Agarwal', businessName: 'Mill A — Nashik Processors', location: 'Nashik', verified: true, totalBids: 18, totalWins: 6 },
  { id: 'm-2', name: 'Priya Mehta', businessName: 'Mill B — Deccan AgroMills', location: 'Pune', verified: true, totalBids: 22, totalWins: 9 },
  { id: 'm-3', name: 'Sanjay Bhatt', businessName: 'Mill C — Vidarbha Traders', location: 'Nagpur', verified: true, totalBids: 15, totalWins: 5 },
];

function buildListing(params: {
  id: string;
  lotNumber: string;
  farmerId: string;
  gradingBoxId: string;
  commodityId: string;
  quantityKg: number;
  location: string;
  status: Listing['status'];
  tradeType?: Listing['tradeType'];
  fixedPrice?: number;
  bidStartDate?: string;
  currentHighestBid?: number | null;
  currentHighestBidderId?: string | null;
  bidCount?: number;
  daysFromNow?: number;
  createdDaysAgo?: number;
}) {
  const commodity = COMMODITIES.find((c) => c.id === params.commodityId)!;
  const ai = runAIGrading(params.id);
  const pricing = getPricingBreakdown(commodity.mspBase, ai.grade);
  const createdAt = new Date(Date.now() - (params.createdDaysAgo ?? 2) * 86400000).toISOString();
  const auctionEndsAt = new Date(Date.now() + (params.daysFromNow ?? 2) * 86400000).toISOString();
  const sampleWeight = Math.round(params.quantityKg * 0.02);

  return {
    id: params.id,
    lotNumber: params.lotNumber,
    farmerId: params.farmerId,
    gradingBoxId: params.gradingBoxId,
    commodityId: params.commodityId,
    quantityKg: params.quantityKg,
    weightConfirmedBy: params.gradingBoxId,
    photos: [commodity.imageQuery],
    location: params.location,
    quality: {
      sampleWeight,
      moisture: ai.grade === 'A' ? 8.5 : ai.grade === 'B' ? 11.2 : 14.8,
      size: ai.grade === 'A' ? 'Large' : ai.grade === 'B' ? 'Medium' : 'Mixed',
      visualQuality: ai.qualityScore,
      defectLevel: ai.grade === 'A' ? 4 : ai.grade === 'B' ? 12 : 23,
      shelfLifeDays: ai.grade === 'A' ? 14 : ai.grade === 'B' ? 9 : 5,
      aiGrade: ai.grade,
      aiConfidence: ai.confidence,
      aiQualityScore: ai.qualityScore,
      aiDefects: ai.defects,
      iotSignals: ['Fingerprint verified', 'Camera matched', 'Weight sensor stable', 'Moisture sensor synced'],
    },
    mspBase: commodity.mspBase,
    qualityFactor: pricing.qualityFactor,
    floorPrice: pricing.floorPrice,
    fixedPrice: params.fixedPrice ?? Math.round(pricing.floorPrice * 1.12 * 100) / 100,
    tradeType: params.tradeType ?? 'AUCTION',
    bidStartDate: params.bidStartDate ?? createdAt,
    verified: true,
    currentHighestBid: params.currentHighestBid ?? null,
    currentHighestBidderId: params.currentHighestBidderId ?? null,
    bidCount: params.bidCount ?? 0,
    auctionEndsAt,
    status: params.status,
    createdAt,
  } as Listing;
}

export const LISTINGS: Listing[] = [
  buildListing({ id: 'lot-1024', lotNumber: 'SS-2026-1024', farmerId: 'f-1', gradingBoxId: 'BOX-001', commodityId: 'c-onion', quantityKg: 1000, location: 'Panvel, Navi Mumbai', status: 'BIDDING', currentHighestBid: 25, currentHighestBidderId: 'm-3', bidCount: 3, daysFromNow: 1, createdDaysAgo: 1 }),
  buildListing({ id: 'lot-1025', lotNumber: 'SS-2026-1025', farmerId: 'f-2', gradingBoxId: 'BOX-002', commodityId: 'c-tomato', quantityKg: 600, location: 'Kharghar, Navi Mumbai', status: 'LISTED', tradeType: 'NEGOTIATION', daysFromNow: 2, createdDaysAgo: 0 }),
  buildListing({ id: 'lot-1010', lotNumber: 'SS-2026-1010', farmerId: 'f-3', gradingBoxId: 'BOX-005', commodityId: 'c-wheat', quantityKg: 2000, location: 'Baramati, Pune', status: 'BIDDING', currentHighestBid: 26.5, currentHighestBidderId: 'm-1', bidCount: 5, daysFromNow: 1, createdDaysAgo: 2 }),
];

export const BIDS: Bid[] = [
  { id: 'bid-1', listingId: 'lot-1024', millId: 'm-1', amount: 19, status: 'OUTBID', createdAt: '2026-08-19T09:00:00Z' },
  { id: 'bid-2', listingId: 'lot-1024', millId: 'm-2', amount: 20, status: 'OUTBID', createdAt: '2026-08-19T10:30:00Z' },
  { id: 'bid-3', listingId: 'lot-1024', millId: 'm-3', amount: 21, status: 'PENDING', createdAt: '2026-08-19T14:15:00Z' },
];

export const TRANSACTIONS: Transaction[] = [
  { id: 'txn-1', transactionId: 'TX0990', listingId: 'lot-1024', farmerId: 'f-1', gradingBoxId: 'BOX-001', millId: 'm-3', winningBidId: 'bid-hist-1', finalPrice: 19.5, totalValue: 9750, previousHash: '0000000000000000000000000000000000000000000000000000000000000', ledgerHash: seedHex('TX0990'), status: 'COMPLETED', createdAt: '2026-08-15T12:00:00Z' },
];

export const NOTIFICATIONS: AppNotification[] = [
  { id: 'n-1', audience: 'FARMER', audienceId: 'f-1', title: 'Verified Listing Published', message: 'Your onion lot has been published after AI + IoT grading.', simulated: true, read: false, createdAt: '2026-08-19T09:00:00Z' },
  { id: 'n-2', audience: 'BUYER', audienceId: 'm-3', title: 'You Are Highest Bidder', message: 'You are currently the highest bidder on Lot SS-2026-1024 at ₹21/kg.', simulated: true, read: false, createdAt: '2026-08-19T14:15:00Z' },
  { id: 'n-3', audience: 'ADMIN', title: 'AI Grading Pipeline Healthy', message: 'All grading boxes synced successfully.', simulated: true, read: false, createdAt: '2026-08-20T10:05:00Z' },
];
