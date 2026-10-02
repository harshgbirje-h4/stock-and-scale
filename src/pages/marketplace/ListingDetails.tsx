import { useMemo, useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from '@/lib/router-compat';
import Navbar from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';
import { AlertTriangle, CheckCircle2, Clock, Gavel, MessageSquare, Send, ShieldCheck, ShoppingCart, Sparkles, Trophy, Users, Weight } from 'lucide-react';

function formatTimer(ms: number) {
  if (ms <= 0) return '00:00';
  const mins = Math.floor(ms / 60000);
  const secs = Math.floor((ms % 60000) / 1000);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function ListingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { listings, commodities, farmers, gradingBoxes, mills, bids, currentUser, placeBid, acceptBid } = useApp();
  const listing = listings.find((l) => l.id === id);

  const [bidAmount, setBidAmount] = useState('');
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState([
    { from: 'Farmer', text: 'Quality report is verified and lot is ready for pickup after deal confirmation.' },
    { from: 'Buyer', text: 'Can you hold the lot for pickup tomorrow morning?' },
  ]);
  const [status, setStatus] = useState<string | null>(null);
  const [accepting, setAccepting] = useState(false);
  const [winningAnim, setWinningAnim] = useState(false);

  // Live Auction State
  const isAuction = listing?.tradeType === 'AUCTION';
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const auctionEndTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (!listing || !isAuction) return;
    
    // Initialize demo auction timer to 60 seconds from page load to guarantee a live demo experience
    if (!auctionEndTimeRef.current) {
      auctionEndTimeRef.current = Date.now() + 60000;
    }

    const interval = setInterval(() => {
      const remaining = Math.max(0, auctionEndTimeRef.current! - Date.now());
      setTimeLeft(remaining);
      if (remaining <= 0) clearInterval(interval);
    }, 1000);

    return () => clearInterval(interval);
  }, [listing, isAuction]);

  if (!listing) {
    return <div className="min-h-screen bg-background"><Navbar /><p className="py-20 text-center text-muted-foreground">Listing not found.</p></div>;
  }

  const commodity = commodities.find((c) => c.id === listing.commodityId)!;
  const farmer = farmers.find((f) => f.id === listing.farmerId)!;
  const box = gradingBoxes.find((b) => b.id === listing.gradingBoxId);
  const listingBids = bids.filter((b) => b.listingId === listing.id).sort((a, b) => b.amount - a.amount);
  const isBuyer = currentUser?.role === 'BUYER';
  const iAmHighest = currentUser && listing.currentHighestBidderId === currentUser.id;
  const minBid = useMemo(() => Math.round(((listing.currentHighestBid ?? listing.floorPrice) + 0.5) * 100) / 100, [listing]);
  const activeBiddersCount = new Set(listingBids.map(b => b.millId)).size;
  const isAuctionEnded = timeLeft !== null && timeLeft <= 0;

  const handleBid = () => {
    setStatus(null);
    if (!currentUser) { navigate('/login'); return; }
    const amount = Number(bidAmount);
    if (!amount || amount < minBid) { setStatus('Enter a valid bid amount.'); return; }
    
    const result = placeBid(listing.id, currentUser.id, amount);
    if (!result.success) { setStatus(result.reason ?? 'Bid rejected.'); return; }
    
    setStatus('Bid placed successfully!');
    setBidAmount('');
    setWinningAnim(true);
    setTimeout(() => setWinningAnim(false), 2000);

    // Simulate competitor outbidding after a random delay
    if (!isAuctionEnded && timeLeft! > 5000) {
      setTimeout(() => {
        // Find a random opponent mill ID
        const opponents = mills.filter(m => m.id !== currentUser.id);
        const opponent = opponents[Math.floor(Math.random() * opponents.length)];
        // Opponent bids higher
        placeBid(listing.id, opponent.id, amount + 0.5);
      }, Math.random() * 2000 + 1500); // 1.5s to 3.5s delay
    }
  };

  const sendMessage = (offer?: string) => {
    const text = offer ?? message;
    if (!text.trim()) return;
    setChat((items) => [...items, { from: currentUser?.role === 'BUYER' ? 'Buyer' : 'Farmer', text }]);
    setMessage('');
    window.setTimeout(() => {
      setChat((items) => [...items, { from: 'Farmer', text: offer ? 'Counter noted. I can confirm pickup after buyer verification.' : 'Thanks, I will review this and respond shortly.' }]);
    }, 450);
  };

  const generateContract = async () => {
    setAccepting(true);
    const txn = await acceptBid(listing.id);
    setAccepting(false);
    if (txn) navigate(`/contract/${txn.transactionId}`);
  };

  return (
    <div className="min-h-screen bg-paper">
      <Navbar />
      <main className="container py-8">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-3 flex flex-wrap gap-2">
              <Badge variant="success"><ShieldCheck className="h-3.5 w-3.5" /> AI + IoT Verified</Badge>
              <Badge variant="outline">Grade {listing.quality.aiGrade}</Badge>
              <Badge variant={isAuction ? 'destructive' : listing.tradeType === 'NEGOTIATION' ? 'warning' : 'success'}>
                {isAuction ? 'Live Auction' : listing.tradeType === 'NEGOTIATION' ? 'Negotiable' : 'Fixed Price'}
              </Badge>
            </div>
            <h1 className="font-display text-4xl font-extrabold">Premium {commodity.name}</h1>
            <p className="font-mono text-sm text-muted-foreground">{listing.lotNumber} · {listing.location}</p>
          </div>
          <Link to="/marketplace"><Button variant="outline">Back to Marketplace</Button></Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="space-y-6">
            <Card className="overflow-hidden">
              <img src={listing.photos[0] || commodity.imageQuery} alt={commodity.name} className="h-80 w-full object-cover" />
              <CardContent className="grid gap-4 p-5 sm:grid-cols-4">
                <div><p className="text-xs uppercase text-muted-foreground">Quantity</p><p className="font-bold"><Weight className="mr-1 inline h-4 w-4 text-primary" />{listing.quantityKg} kg</p></div>
                <div><p className="text-xs uppercase text-muted-foreground">Farmer / FPO</p><p className="font-bold">{farmer.name}</p></div>
                <div><p className="text-xs uppercase text-muted-foreground">Grading Box</p><p className="font-bold">{box?.area}</p></div>
                <div><p className="text-xs uppercase text-muted-foreground">Floor Price</p><p className="font-bold text-primary">₹{listing.floorPrice}/kg</p></div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><Sparkles className="h-5 w-5 text-primary" /> Digital Quality Report</CardTitle></CardHeader>
              <CardContent className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl bg-field p-5 text-primary-foreground"><p className="text-sm opacity-80">Final Grade</p><p className="font-display text-6xl font-extrabold">{listing.quality.aiGrade}</p></div>
                  <div className="rounded-xl border bg-card p-5"><p className="text-xs uppercase text-muted-foreground">Quality Score</p><p className="mt-2 text-4xl font-extrabold">{listing.quality.aiQualityScore}/100</p></div>
                  <div className="rounded-xl border bg-card p-5"><p className="text-xs uppercase text-muted-foreground">AI Confidence</p><p className="mt-2 text-4xl font-extrabold">{(listing.quality.aiConfidence * 100).toFixed(0)}%</p></div>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    ['Sample Weight', `${listing.quality.sampleWeight} kg`],
                    ['Moisture', `${listing.quality.moisture}%`],
                    ['Average Size', listing.quality.size],
                    ['Visual Quality', `${listing.quality.visualQuality}/100`],
                    ['Defect Level', `${listing.quality.defectLevel}%`],
                    ['Shelf-Life Estimate', `${listing.quality.shelfLifeDays} days`],
                  ].map(([label, value]) => <div key={label} className="rounded-lg bg-muted/50 p-4"><p className="text-xs uppercase text-muted-foreground">{label}</p><p className="font-bold">{value}</p></div>)}
                </div>
                <div className="rounded-xl border border-primary/20 bg-primary-soft p-4">
                  <p className="text-sm font-bold text-primary">Verified using {box?.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{listing.quality.iotSignals.join(' · ')}</p>
                </div>
              </CardContent>
            </Card>
          </section>

          <aside className="space-y-6">
            {isAuctionEnded ? (
              iAmHighest ? (
                <Card className="border-green-500 shadow-glow animate-scale-in">
                  <CardContent className="p-8 text-center space-y-4">
                    <Trophy className="w-16 h-16 text-green-500 mx-auto animate-float" />
                    <h2 className="font-display text-3xl font-extrabold text-green-700">Congratulations!</h2>
                    <p className="font-bold text-xl">You Won the Auction</p>
                    <p className="text-muted-foreground">Winning Bid: <span className="text-foreground font-bold">₹{listing.currentHighestBid?.toFixed(2)}/kg</span></p>
                    <div className="p-4 bg-muted/50 rounded-xl mt-4">
                      <p className="text-sm">Quantity: {listing.quantityKg} kg</p>
                      <p className="text-sm">Total Value: ₹{((listing.currentHighestBid ?? 0) * listing.quantityKg).toLocaleString('en-IN')}</p>
                    </div>
                    <Button size="lg" className="w-full mt-4 bg-green-600 hover:bg-green-700" onClick={generateContract} disabled={accepting}>
                      {accepting ? 'Generating...' : 'Generate Smart Contract & Order'}
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-red-200 animate-scale-in">
                  <CardContent className="p-8 text-center space-y-4">
                    <AlertTriangle className="w-12 h-12 text-red-500 mx-auto" />
                    <h2 className="font-display text-2xl font-bold">Auction Ended</h2>
                    <p className="text-muted-foreground">You didn't win this auction.</p>
                    <p className="text-sm">Winning Bid: <span className="font-bold">₹{listing.currentHighestBid?.toFixed(2)}/kg</span></p>
                    <Link to="/marketplace"><Button variant="outline" className="w-full mt-4">Browse Similar Produce</Button></Link>
                  </CardContent>
                </Card>
              )
            ) : (
              <Card className={iAmHighest ? 'border-green-400 shadow-soft transition-all duration-300' : 'border-primary/30 transition-all duration-300'}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2"><Gavel className="h-5 w-5 text-primary" /> Live Auction</span>
                    {isAuction && timeLeft !== null && (
                      <Badge variant="destructive" className="animate-pulse">Live</Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-lg bg-muted/50 p-4 relative overflow-hidden">
                      <div className={`absolute inset-0 bg-green-400/20 transition-opacity duration-500 ${winningAnim ? 'opacity-100' : 'opacity-0'}`} />
                      <p className="text-xs uppercase text-muted-foreground relative z-10">Current Bid</p>
                      <p className="text-3xl font-extrabold text-primary relative z-10 transition-all duration-300">₹{(listing.currentHighestBid ?? listing.floorPrice).toFixed(2)}</p>
                    </div>
                    <div className="rounded-lg bg-muted/50 p-4">
                      <p className="text-xs uppercase text-muted-foreground">Time Remaining</p>
                      <p className={`text-3xl font-extrabold font-mono ${timeLeft !== null && timeLeft <= 10000 ? 'text-red-500' : ''}`}>
                        <Clock className="mr-1 inline h-5 w-5" />
                        {timeLeft !== null ? formatTimer(timeLeft) : '--:--'}
                      </p>
                    </div>
                  </div>

                  {listingBids.length > 0 && (
                    <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground bg-slate-50 p-2 rounded-lg">
                      <Users className="w-4 h-4" /> {activeBiddersCount} active bidder{activeBiddersCount !== 1 ? 's' : ''}
                    </div>
                  )}

                  {iAmHighest ? (
                    <div className="p-3 bg-green-100 text-green-800 rounded-lg flex items-center justify-center gap-2 font-bold animate-fade-in">
                      <Trophy className="w-5 h-5" /> YOU ARE WINNING
                    </div>
                  ) : listing.currentHighestBidderId ? (
                    <div className="p-3 bg-red-100 text-red-800 rounded-lg flex items-center justify-center gap-2 font-bold animate-fade-in">
                      <AlertTriangle className="w-5 h-5" /> YOU HAVE BEEN OUTBID
                    </div>
                  ) : null}
                  
                  {status && !status.includes('placed') && <p className={`text-sm text-center ${status.includes('accepted') ? 'text-green-700' : 'text-red-600'}`}>{status}</p>}
                  
                  {isAuction ? (
                    <>
                      <div className="flex gap-2">
                        <Input type="number" step="0.5" placeholder={`Minimum ₹${minBid}/kg`} value={bidAmount} onChange={(e) => setBidAmount(e.target.value)} className="font-mono text-lg" />
                        <Button size="lg" disabled={!isBuyer} onClick={handleBid} className="min-w-28 bg-primary hover:bg-primary/90 text-white shadow-lift">
                          <Gavel className="h-4 w-4 mr-1" /> Bid
                        </Button>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <Button variant="outline" size="sm" onClick={() => { setBidAmount(minBid.toString()); handleBid(); }}>+₹0.5</Button>
                        <Button variant="outline" size="sm" onClick={() => { setBidAmount((minBid + 1).toString()); handleBid(); }}>+₹1.5</Button>
                        <Button variant="outline" size="sm" onClick={() => { setBidAmount((minBid + 4.5).toString()); handleBid(); }}>+₹5.0</Button>
                      </div>
                    </>
                  ) : (
                    <Button className="w-full" disabled={!isBuyer}><ShoppingCart className="h-4 w-4" /> Purchase at ₹{listing.fixedPrice}/kg</Button>
                  )}
                  {!currentUser && <Link to="/login"><Button variant="outline" className="w-full">Log in to continue</Button></Link>}
                </CardContent>
              </Card>
            )}

            {!isAuction && (
              <Card>
                <CardHeader><CardTitle className="flex items-center gap-2"><MessageSquare className="h-5 w-5 text-primary" /> Negotiation Chat</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  <div className="max-h-56 space-y-2 overflow-y-auto rounded-lg bg-muted/40 p-3">
                    {chat.map((item, index) => <div key={index} className={`rounded-lg p-3 text-sm ${item.from === 'Buyer' ? 'ml-8 bg-primary text-primary-foreground' : 'mr-8 bg-card'}`}><p className="text-xs font-bold opacity-70">{item.from}</p>{item.text}</div>)}
                  </div>
                  <div className="flex gap-2"><Input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Type message or offer..." /><Button size="icon" onClick={() => sendMessage()}><Send className="h-4 w-4" /></Button></div>
                  <div className="grid grid-cols-3 gap-2">
                    <Button variant="outline" size="sm" onClick={() => sendMessage(`Offer ₹${listing.floorPrice + 2}/kg with pickup tomorrow.`)}>Make Offer</Button>
                    <Button variant="outline" size="sm" onClick={() => sendMessage('Counteroffer: can close at current bid with same-day pickup.')}>Counter</Button>
                    <Button variant="outline" size="sm" onClick={() => setStatus('Offer accepted. Order is ready for confirmation.')}><CheckCircle2 className="h-4 w-4" /> Accept</Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader><CardTitle>Live Bid History</CardTitle></CardHeader>
              <CardContent className="space-y-2 max-h-64 overflow-y-auto">
                {listingBids.length === 0 && <p className="text-sm text-muted-foreground">No bids yet. Be the first to bid.</p>}
                {listingBids.map((bid, index) => {
                  const mill = mills.find((m) => m.id === bid.millId);
                  const isMe = bid.millId === currentUser?.id;
                  return (
                    <div key={bid.id} className={`flex items-center justify-between rounded-lg border p-3 text-sm transition-all animate-fade-up ${index === 0 ? 'bg-primary/5 border-primary/20 shadow-sm' : 'opacity-80'}`}>
                      <div className="flex items-center gap-2">
                        {index === 0 && <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span></span>}
                        <span className={isMe ? 'font-bold text-primary' : 'font-medium'}>{isMe ? 'You' : mill?.businessName ?? 'Anonymous Mill'}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <strong className="text-base font-display">₹{bid.amount.toFixed(2)}/kg</strong>
                        {isMe && index === 0 && <Trophy className="w-4 h-4 text-green-500" />}
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {!isBuyer && currentUser?.role !== 'FARMER' && <p className="flex items-center gap-2 text-sm text-muted-foreground"><AlertTriangle className="h-4 w-4" /> Log in as buyer to bid or negotiate.</p>}
          </aside>
        </div>
      </main>
    </div>
  );
}
