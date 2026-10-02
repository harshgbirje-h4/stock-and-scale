import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';
import { Scale, MapPin, ShieldCheck, Gavel, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function ListingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { listings, commodities, farmers, reviewers, mills, bids, currentUser, placeBid, acceptBid } = useApp();

  const listing = listings.find((l) => l.id === id);
  const [bidAmount, setBidAmount] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [accepting, setAccepting] = useState(false);

  if (!listing) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <p className="text-center py-20 text-muted-foreground">Listing not found.</p>
      </div>
    );
  }

  const commodity = commodities.find((c) => c.id === listing.commodityId)!;
  const farmer = farmers.find((f) => f.id === listing.farmerId)!;
  const reviewer = reviewers.find((r) => r.id === listing.reviewerId)!;
  const listingBids = bids.filter((b) => b.listingId === listing.id).sort((a, b) => b.amount - a.amount);

  const isMill = currentUser?.role === 'BUYER';
  const iAmHighest = currentUser && listing.currentHighestBidderId === currentUser.id;

  const handleBid = () => {
    setError(null);
    setSuccess(false);
    if (!currentUser) { navigate('/login'); return; }
    const amount = parseFloat(bidAmount);
    if (isNaN(amount)) { setError('Enter a valid bid amount.'); return; }
    const result = placeBid(listing.id, currentUser.id, amount);
    if (!result.success) { setError(result.reason || 'Bid rejected.'); return; }
    setSuccess(true);
    setBidAmount('');
  };

  const handleAccept = async () => {
    setAccepting(true);
    const txn = await acceptBid(listing.id);
    setAccepting(false);
    if (txn) navigate(`/contract/${txn.transactionId}`);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 container mx-auto py-8 max-w-5xl">
        <div className="flex items-center gap-2 mb-6 flex-wrap">
          <h1 className="text-3xl font-bold">{commodity.name}</h1>
          <Badge variant="outline">Grade {listing.quality.reviewerGrade}</Badge>
          <Badge>{listing.status.replace(/_/g, ' ')}</Badge>
          <span className="text-sm font-mono text-muted-foreground">{listing.lotNumber}</span>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <Card>
              <CardContent className="p-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div><p className="text-xs text-muted-foreground uppercase mb-1">Quantity</p><p className="font-semibold flex items-center gap-1.5"><Scale className="w-4 h-4 text-primary/70" /> {listing.quantityKg} kg</p></div>
                <div><p className="text-xs text-muted-foreground uppercase mb-1">Location</p><p className="font-semibold flex items-center gap-1.5"><MapPin className="w-4 h-4 text-primary/70" /> {listing.location}</p></div>
                <div><p className="text-xs text-muted-foreground uppercase mb-1">Reviewer</p><p className="font-semibold">{reviewer.name}</p></div>
                <div><p className="text-xs text-muted-foreground uppercase mb-1">Verification</p><p className="font-semibold flex items-center gap-1.5 text-green-700"><ShieldCheck className="w-4 h-4" /> Verified</p></div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="text-lg">AI Quality Analysis</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-4 text-center bg-slate-50 rounded-lg p-4 border">
                  <div><p className="text-xs text-muted-foreground">AI Grade</p><p className="text-2xl font-bold text-primary">{listing.quality.aiGrade}</p></div>
                  <div><p className="text-xs text-muted-foreground">Confidence</p><p className="text-2xl font-bold">{(listing.quality.aiConfidence * 100).toFixed(0)}%</p></div>
                  <div><p className="text-xs text-muted-foreground">Quality Score</p><p className="text-2xl font-bold">{listing.quality.aiQualityScore}/100</p></div>
                </div>
                <div>
                  <p className="text-sm font-medium mb-2">Detected Characteristics</p>
                  <ul className="text-sm text-muted-foreground list-disc pl-5 space-y-1">
                    {listing.quality.aiDefects.map((d) => <li key={d}>{d}</li>)}
                  </ul>
                </div>
                <div className={`rounded-lg p-4 flex items-center gap-3 ${listing.quality.mismatch ? 'bg-amber-50 border border-amber-200' : 'bg-green-50 border border-green-200'}`}>
                  {listing.quality.mismatch ? <AlertTriangle className="w-5 h-5 text-amber-600" /> : <CheckCircle2 className="w-5 h-5 text-green-600" />}
                  <p className="text-sm">Reviewer Grade <strong>{listing.quality.reviewerGrade}</strong> — {listing.quality.mismatch ? 'Minor difference from AI grade' : 'Matches AI grade'}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="text-lg">Bid History</CardTitle></CardHeader>
              <CardContent className="space-y-2">
                {listingBids.length === 0 && <p className="text-sm text-muted-foreground">No bids yet — be the first.</p>}
                {listingBids.map((b) => {
                  const mill = mills.find((m) => m.id === b.millId);
                  return (
                    <div key={b.id} className="flex justify-between items-center border-b last:border-0 py-2 text-sm">
                      <span>{mill?.businessName}</span>
                      <span className="font-semibold">₹{b.amount}/kg</span>
                      <Badge variant={b.status === 'PENDING' ? 'default' : 'outline'}>{b.status}</Badge>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-primary/30">
              <CardHeader><CardTitle className="text-lg">Pricing</CardTitle></CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">MSP Base</span><span className="font-semibold">₹{listing.mspBase}/kg</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Quality Factor</span><span className="font-semibold">×{listing.qualityFactor}</span></div>
                <div className="flex justify-between border-t pt-3"><span className="text-muted-foreground">MSP Floor</span><span className="font-bold text-primary">₹{listing.floorPrice}/kg</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Current Highest</span><span className="font-bold">{listing.currentHighestBid ? `₹${listing.currentHighestBid}/kg` : '—'}</span></div>
              </CardContent>
            </Card>

            {(listing.status === 'BIDDING' || listing.status === 'LISTED') && (
              <Card>
                <CardHeader><CardTitle className="text-lg flex items-center gap-2"><Gavel className="w-4 h-4" /> Place a Bid</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  {!currentUser ? (
                    <Link to="/login"><Button className="w-full">Log in to Bid</Button></Link>
                  ) : !isMill ? (
                    <p className="text-sm text-muted-foreground">Only mill accounts can place bids.</p>
                  ) : (
                    <>
                      <Input type="number" step="0.25" placeholder={`Min ₹${(listing.currentHighestBid ?? listing.floorPrice).toFixed(2)}`} value={bidAmount} onChange={(e) => setBidAmount(e.target.value)} />
                      {error && <p className="text-sm text-red-600 flex items-center gap-1.5"><AlertTriangle className="w-4 h-4" /> {error}</p>}
                      {success && <p className="text-sm text-green-600 flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> Bid accepted.</p>}
                      <Button className="w-full" onClick={handleBid}>Submit Bid</Button>
                      <p className="text-xs text-muted-foreground">Bids below the MSP floor of ₹{listing.floorPrice}/kg will be rejected automatically.</p>
                    </>
                  )}
                </CardContent>
              </Card>
            )}

            {currentUser?.role === 'REVIEWER' && listing.currentHighestBid && listing.status === 'BIDDING' && listing.reviewerId === currentUser.id && (
              <Card className="border-green-300">
                <CardContent className="p-5 space-y-3">
                  <p className="text-sm font-medium">Accept the current highest bid on behalf of the farmer?</p>
                  <Button className="w-full bg-green-600 hover:bg-green-700" onClick={handleAccept} disabled={accepting}>
                    {accepting ? 'Processing...' : `Accept ₹${listing.currentHighestBid}/kg`}
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
