// Stock & Scale — Core Domain Types

export type Grade = 'A' | 'B' | 'C';

export type ListingStatus =
  | 'DRAFT'
  | 'PENDING_REVIEW'
  | 'GRADED'
  | 'VERIFIED'
  | 'LISTED'
  | 'BIDDING'
  | 'BID_ACCEPTED'
  | 'CONTRACT_GENERATED'
  | 'PAYMENT_PENDING'
  | 'COMPLETED'
  | 'REJECTED'
  | 'AUDIT_REQUIRED'
  | 'CANCELLED'
  | 'DISPUTED';

export interface Farmer {
  id: string;
  name: string;
  mobile: string;
  village: string;
  district: string;
  state: string;
  registeredBy: string; // reviewerId
  registeredAt: string;
  totalLots: number;
  totalEarnings: number;
}

export interface Reviewer {
  id: string;
  name: string;
  mobile: string;
  region: string;
  rating: number;
  totalListingsCreated: number;
  totalMismatches: number;
}

export interface Mill {
  id: string;
  name: string;
  businessName: string;
  location: string;
  verified: boolean;
  totalBids: number;
  totalWins: number;
}

export interface Commodity {
  id: string;
  name: string;
  unit: string;
  mspBase: number; // MSP reference ₹/kg
  imageQuery: string;
}

export interface QualityAssessment {
  aiGrade: Grade;
  aiConfidence: number; // 0-1
  aiQualityScore: number; // 0-100
  aiDefects: string[];
  reviewerGrade: Grade;
  mismatch: boolean;
  mismatchSeverity: 'NONE' | 'MINOR' | 'MAJOR';
  auditRequired: boolean;
}

export interface Listing {
  id: string;
  lotNumber: string;
  farmerId: string;
  reviewerId: string;
  commodityId: string;
  quantityKg: number;
  weightConfirmedBy: string;
  photos: string[]; // image search queries used as stand-ins
  location: string;

  quality: QualityAssessment;

  mspBase: number;
  qualityFactor: number;
  floorPrice: number;

  currentHighestBid: number | null;
  currentHighestBidderId: string | null;
  bidCount: number;
  auctionEndsAt: string;

  status: ListingStatus;
  auditStatus?: 'PENDING' | 'RESOLVED' | 'REGRADE_REQUESTED';
  auditNotes?: string;

  createdAt: string;
}

export interface Bid {
  id: string;
  listingId: string;
  millId: string;
  amount: number;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'OUTBID';
  createdAt: string;
}

export interface Transaction {
  id: string;
  transactionId: string; // TX1024 style
  listingId: string;
  farmerId: string;
  reviewerId: string;
  millId: string;
  winningBidId: string;
  finalPrice: number;
  totalValue: number;
  ledgerHash: string;
  previousHash: string;
  status: 'PENDING_PAYMENT' | 'COMPLETED';
  createdAt: string;
}

export interface AppNotification {
  id: string;
  audience: 'FARMER' | 'REVIEWER' | 'BUYER' | 'ADMIN';
  audienceId?: string; // specific farmer/reviewer/mill id, or undefined = broadcast to role
  title: string;
  message: string;
  simulated: boolean;
  read: boolean;
  createdAt: string;
}

export type UserRole = 'FARMER' | 'REVIEWER' | 'BUYER' | 'ADMIN';

export interface DemoUser {
  id: string;
  role: UserRole;
  name: string;
  email: string;
}
