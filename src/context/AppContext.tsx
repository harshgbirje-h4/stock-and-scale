import React, { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import {
  Farmer, Reviewer, GradingBox, Mill, Commodity, Listing, Bid, Transaction, AppNotification, DemoUser, UserRole, Grade
} from '@/lib/types';
import { FARMERS, GRADING_BOXES, MILLS, COMMODITIES, LISTINGS, BIDS, TRANSACTIONS, NOTIFICATIONS } from '@/data/seedData';
import { validateBid, getPricingBreakdown } from '@/services/pricingEngine';
import { runAIGrading } from '@/services/aiGradingService';
import { computeLedgerHash, GENESIS_HASH } from '@/services/ledgerService';

export const DEMO_ACCOUNTS: DemoUser[] = [
  { id: 'f-1', role: 'FARMER', name: 'Ramesh Patil', email: 'farmer@stockscale.demo' },
  { id: 'm-3', role: 'BUYER', name: 'Sanjay Bhatt (Mill C)', email: 'buyer@stockscale.demo' },
  { id: 'admin-1', role: 'ADMIN', name: 'Platform Admin', email: 'admin@stockscale.demo' },
];

interface AppContextValue {
  // data
  farmers: Farmer[];
  reviewers: Reviewer[];
  gradingBoxes: GradingBox[];
  mills: Mill[];
  commodities: Commodity[];
  listings: Listing[];
  bids: Bid[];
  transactions: Transaction[];
  notifications: AppNotification[];

  // auth
  currentUser: DemoUser | null;
  login: (userId: string) => void;
  logout: () => void;

  // actions
  addFarmer: (f: Omit<Farmer, 'id' | 'totalLots' | 'totalEarnings' | 'registeredAt'>) => Farmer;
  createListing: (params: {
    farmerId: string; gradingBoxId: string; commodityId: string; quantityKg: number;
    location: string; tradeType: 'AUCTION' | 'NEGOTIATION' | 'DIRECT'; bidStartDate: string; photos: string[]; fixedPrice?: number;
  }) => Listing;
  placeBid: (listingId: string, millId: string, amount: number) => { success: boolean; reason?: string };
  acceptBid: (listingId: string) => Promise<Transaction | null>;
  resolveAudit: (listingId: string, action: 'APPROVE' | 'REJECT' | 'REGRADE', notes: string) => void;
  markNotificationRead: (id: string) => void;
  getNotificationsFor: (role: UserRole, id?: string) => AppNotification[];
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [farmers, setFarmers] = useState<Farmer[]>(FARMERS);
  const [gradingBoxes] = useState<GradingBox[]>(GRADING_BOXES);
  const [reviewers] = useState<Reviewer[]>(
    GRADING_BOXES.map((b, i) => ({
      id: b.id,
      name: b.name,
      mobile: `90000000${i + 1}`,
      region: b.location,
      rating: b.status === 'ONLINE' ? 4.9 : 4.4,
      totalListingsCreated: 24 + i * 3,
      totalMismatches: i,
    }))
  );
  const [mills] = useState<Mill[]>(MILLS);
  const [commodities] = useState<Commodity[]>(COMMODITIES);
  const [listings, setListings] = useState<Listing[]>(LISTINGS);
  const [bids, setBids] = useState<Bid[]>(BIDS);
  const [transactions, setTransactions] = useState<Transaction[]>(TRANSACTIONS);
  const [notifications, setNotifications] = useState<AppNotification[]>(NOTIFICATIONS);
  const [currentUser, setCurrentUser] = useState<DemoUser | null>(null);

  // Recompute genuine SHA-256 hashes for the seeded ("historical") transactions
  // on mount, so the ledger verification page has real, passing hashes from
  // the start rather than cosmetic placeholders.
  useEffect(() => {
    (async () => {
      const chronological = [...TRANSACTIONS].sort(
        (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      );
      let prevHash = GENESIS_HASH;
      const recomputed: Transaction[] = [];
      for (const t of chronological) {
        const hash = await computeLedgerHash({
          transactionId: t.transactionId,
          listingId: t.listingId,
          farmerId: t.farmerId,
          millId: t.millId,
          finalPrice: t.finalPrice,
          totalValue: t.totalValue,
          createdAt: t.createdAt,
        }, prevHash);
        recomputed.push({ ...t, previousHash: prevHash, ledgerHash: hash });
        prevHash = hash;
      }
      // newest first, matching existing ordering convention
      setTransactions(recomputed.reverse());
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = useCallback((userId: string) => {
    const acc = DEMO_ACCOUNTS.find((a) => a.id === userId) || null;
    setCurrentUser(acc);
  }, []);

  const logout = useCallback(() => setCurrentUser(null), []);

  const pushNotification = useCallback((n: Omit<AppNotification, 'id' | 'createdAt' | 'read'>) => {
    setNotifications((prev) => [
      { ...n, id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, createdAt: new Date().toISOString(), read: false },
      ...prev,
    ]);
  }, []);

  const addFarmer = useCallback((f: Omit<Farmer, 'id' | 'totalLots' | 'totalEarnings' | 'registeredAt'>) => {
    const newFarmer: Farmer = {
      ...f,
      id: `f-${Date.now()}`,
      totalLots: 0,
      totalEarnings: 0,
      registeredAt: new Date().toISOString(),
    };
    setFarmers((prev) => [...prev, newFarmer]);
    return newFarmer;
  }, []);

  const createListing = useCallback((params: {
    farmerId: string; gradingBoxId: string; commodityId: string; quantityKg: number;
    location: string; tradeType: 'AUCTION' | 'NEGOTIATION' | 'DIRECT'; bidStartDate: string; photos: string[]; fixedPrice?: number;
  }) => {
    const commodity = commodities.find((c) => c.id === params.commodityId)!;
    const id = `lot-${Date.now()}`;
    const ai = runAIGrading(id + params.gradingBoxId);
    const pricing = getPricingBreakdown(commodity.mspBase, ai.grade);

    const newListing: Listing = {
      id,
      lotNumber: `SS-2026-${Math.floor(1100 + Math.random() * 8899)}`,
      farmerId: params.farmerId,
      gradingBoxId: params.gradingBoxId,
      commodityId: params.commodityId,
      quantityKg: params.quantityKg,
      weightConfirmedBy: params.gradingBoxId,
      photos: params.photos.length ? params.photos : [commodity.imageQuery],
      location: params.location,
      quality: {
        sampleWeight: Math.max(1, Math.round(params.quantityKg * 0.02)),
        moisture: ai.grade === 'A' ? 8.2 : ai.grade === 'B' ? 10.6 : 13.9,
        size: ai.grade === 'A' ? 'Large' : ai.grade === 'B' ? 'Medium' : 'Mixed',
        visualQuality: ai.qualityScore,
        defectLevel: ai.grade === 'A' ? 5 : ai.grade === 'B' ? 13 : 24,
        shelfLifeDays: ai.grade === 'A' ? 14 : ai.grade === 'B' ? 9 : 5,
        aiGrade: ai.grade,
        aiConfidence: ai.confidence,
        aiQualityScore: ai.qualityScore,
        aiDefects: ai.defects,
        iotSignals: ['Fingerprint authenticated', 'Weight sensor stable', 'Camera frames synced', 'Moisture sensor matched'],
      },
      mspBase: commodity.mspBase,
      qualityFactor: pricing.qualityFactor,
      floorPrice: pricing.floorPrice,
      fixedPrice: params.fixedPrice ?? Math.round(pricing.floorPrice * 1.12 * 100) / 100,
      tradeType: params.tradeType,
      bidStartDate: params.bidStartDate,
      verified: true,
      currentHighestBid: null,
      currentHighestBidderId: null,
      bidCount: 0,
      auctionEndsAt: new Date(Date.now() + 3 * 86400000).toISOString(),
      status: params.tradeType === 'AUCTION' ? 'LISTED' : 'LISTED',
      createdAt: new Date().toISOString(),
    };

    setListings((prev) => [newListing, ...prev]);
    setFarmers((prev) => prev.map((f) => f.id === params.farmerId ? { ...f, totalLots: f.totalLots + 1 } : f));

    pushNotification({
      audience: 'FARMER', audienceId: params.farmerId,
      title: 'Lot Listed', simulated: true,
      message: `Your ${params.quantityKg} kg ${commodity.name.toLowerCase()} lot (${newListing.lotNumber}) has been listed.`,
    });

    pushNotification({
      audience: 'ADMIN', simulated: true,
      title: 'Verified Listing Created',
      message: `Lot ${newListing.lotNumber} published after AI + IoT grading at ${params.gradingBoxId}.`,
    });

    return newListing;
  }, [commodities, pushNotification]);

  const placeBid = useCallback((listingId: string, millId: string, amount: number) => {
    const listing = listings.find((l) => l.id === listingId);
    if (!listing) return { success: false, reason: 'Listing not found.' };

    const result = validateBid({
      amount, floorPrice: listing.floorPrice, currentHighestBid: listing.currentHighestBid,
    });

    if (!result.accepted) return { success: false, reason: result.reason };

    const newBid: Bid = {
      id: `bid-${Date.now()}`, listingId, millId, amount, status: 'PENDING', createdAt: new Date().toISOString(),
    };

    setBids((prev) => [
      ...prev.map((b) => b.listingId === listingId ? { ...b, status: 'OUTBID' as const } : b),
      newBid,
    ]);
    setListings((prev) => prev.map((l) => l.id === listingId ? {
      ...l, currentHighestBid: amount, currentHighestBidderId: millId, bidCount: l.bidCount + 1, status: 'BIDDING',
    } : l));

    pushNotification({
      audience: 'FARMER', audienceId: listing.farmerId, simulated: true,
      title: 'New Highest Bid',
      message: `Your lot ${listing.lotNumber} received a new bid of ₹${amount}/kg.`,
    });
    pushNotification({
      audience: 'BUYER', audienceId: millId, simulated: true,
      title: 'You Are Highest Bidder',
      message: `You are currently the highest bidder on Lot ${listing.lotNumber} at ₹${amount}/kg.`,
    });

    return { success: true };
  }, [listings, pushNotification]);

  const acceptBid = useCallback(async (listingId: string): Promise<Transaction | null> => {
    const listing = listings.find((l) => l.id === listingId);
    if (!listing || !listing.currentHighestBid || !listing.currentHighestBidderId) return null;

    const winningBid = bids.find((b) => b.listingId === listingId && b.status === 'PENDING');
    const lastTxn = transactions[0];
    const previousHash = lastTxn ? lastTxn.ledgerHash : GENESIS_HASH;
    const totalValue = Math.round(listing.currentHighestBid * listing.quantityKg * 100) / 100;
    const transactionId = `TX${Math.floor(1100 + Math.random() * 8899)}`;
    const createdAt = new Date().toISOString();

    const ledgerHash = await computeLedgerHash({
      transactionId, listingId, farmerId: listing.farmerId, millId: listing.currentHighestBidderId,
      finalPrice: listing.currentHighestBid, totalValue, createdAt,
    }, previousHash);

    const newTxn: Transaction = {
      id: `txn-${Date.now()}`, transactionId, listingId, farmerId: listing.farmerId,
      gradingBoxId: listing.gradingBoxId, millId: listing.currentHighestBidderId,
      winningBidId: winningBid?.id || 'unknown', finalPrice: listing.currentHighestBid,
      totalValue, ledgerHash, previousHash, status: 'COMPLETED', createdAt,
    };

    setTransactions((prev) => [newTxn, ...prev]);
    setListings((prev) => prev.map((l) => l.id === listingId ? { ...l, status: 'COMPLETED' } : l));
    setBids((prev) => prev.map((b) => b.id === winningBid?.id ? { ...b, status: 'ACCEPTED' } : b));
    setFarmers((prev) => prev.map((f) => f.id === listing.farmerId ? { ...f, totalEarnings: f.totalEarnings + totalValue } : f));

    pushNotification({
      audience: 'FARMER', audienceId: listing.farmerId, simulated: true,
      title: 'Transaction Completed',
      message: `Your transaction ${transactionId} has been completed. Total value ₹${totalValue.toLocaleString('en-IN')}.`,
    });
    pushNotification({
      audience: 'BUYER', audienceId: listing.currentHighestBidderId, simulated: true,
      title: 'Auction Won',
      message: `You won Lot ${listing.lotNumber} at ₹${listing.currentHighestBid}/kg. Contract generated.`,
    });

    return newTxn;
  }, [listings, bids, transactions, pushNotification]);

  const resolveAudit = useCallback((listingId: string, action: 'APPROVE' | 'REJECT' | 'REGRADE', notes: string) => {
    setListings((prev) => prev.map((l) => {
      if (l.id !== listingId) return l;
      if (action === 'APPROVE') {
        return { ...l, status: 'LISTED', auditStatus: 'RESOLVED', auditNotes: notes };
      }
      if (action === 'REJECT') {
        return { ...l, status: 'REJECTED', auditStatus: 'RESOLVED', auditNotes: notes };
      }
      return { ...l, auditStatus: 'REGRADE_REQUESTED', auditNotes: notes };
    }));

    const listing = listings.find((l) => l.id === listingId);
    if (listing) {
      pushNotification({
        audience: 'ADMIN', simulated: true,
        title: 'Listing Review Updated',
        message: `Admin ${action === 'APPROVE' ? 'approved' : action === 'REJECT' ? 'rejected' : 'requested re-grade for'} Lot ${listing.lotNumber}.`,
      });
    }
  }, [listings, pushNotification]);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));
  }, []);

  const getNotificationsFor = useCallback((role: UserRole, id?: string) => {
    return notifications
      .filter((n) => n.audience === role && (!n.audienceId || n.audienceId === id))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [notifications]);

  return (
    <AppContext.Provider value={{
      farmers, reviewers, gradingBoxes, mills, commodities, listings, bids, transactions, notifications,
      currentUser, login, logout,
      addFarmer, createListing, placeBid, acceptBid, resolveAudit, markNotificationRead, getNotificationsFor,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
