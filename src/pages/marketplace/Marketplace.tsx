import { useMemo, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Link } from '@/lib/router-compat';
import { useApp } from '@/context/AppContext';
import { Clock, Filter, Gavel, MapPin, Search, ShieldCheck, SlidersHorizontal, Weight } from 'lucide-react';

import { useI18n } from '@/context/I18nContext';

const VISIBLE_STATUSES = ['LISTED', 'BIDDING', 'VERIFIED'];

function timeRemaining(iso: string) {
  const diff = new Date(iso).getTime() - Date.now();
  if (diff <= 0) return 'Ending soon';
  const hrs = Math.floor(diff / 3600000);
  if (hrs < 24) return `${Math.max(1, hrs)}h left`;
  return `${Math.floor(hrs / 24)}d left`;
}

export default function Marketplace() {
  const { listings, commodities, gradingBoxes } = useApp();
  const { t } = useI18n();
  const [search, setSearch] = useState('');
  const [commodityFilter, setCommodityFilter] = useState('ALL');
  const [gradeFilter, setGradeFilter] = useState('ALL');
  const [tradeFilter, setTradeFilter] = useState('ALL');
  const [locationFilter, setLocationFilter] = useState('ALL');

  const locations = [...new Set(listings.map((l) => l.location.split(',')[0]))];

  const visible = useMemo(() => listings
    .filter((l) => VISIBLE_STATUSES.includes(l.status))
    .filter((l) => commodityFilter === 'ALL' || l.commodityId === commodityFilter)
    .filter((l) => gradeFilter === 'ALL' || l.quality.aiGrade === gradeFilter)
    .filter((l) => tradeFilter === 'ALL' || l.tradeType === tradeFilter)
    .filter((l) => locationFilter === 'ALL' || l.location.startsWith(locationFilter))
    .filter((l) => {
      const commodity = commodities.find((c) => c.id === l.commodityId)?.name ?? '';
      return !search || `${commodity} ${l.lotNumber} ${l.location}`.toLowerCase().includes(search.toLowerCase());
    })
    .sort((a, b) => new Date(a.auctionEndsAt).getTime() - new Date(b.auctionEndsAt).getTime()), [listings, commodityFilter, gradeFilter, tradeFilter, locationFilter, search, commodities]);

  return (
    <div className="min-h-screen bg-paper">
      <Navbar />
      <main className="container py-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge variant="soft" className="mb-3"><ShieldCheck className="h-3.5 w-3.5" /> Verified B2B marketplace</Badge>
            <h1 className="font-display text-4xl font-extrabold">{t('marketplace_title')}</h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">{t('marketplace_desc')}</p>
          </div>
          <p className="text-sm font-semibold text-muted-foreground">{visible.length} verified lots</p>
        </div>

        <div className="mb-6 grid gap-3 rounded-2xl border bg-card/80 p-4 shadow-soft lg:grid-cols-[1.5fr_repeat(4,1fr)_auto]">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input className="pl-9" placeholder="Search crop, lot, or location..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <select className="h-10 rounded-lg border bg-card px-3 text-sm" value={commodityFilter} onChange={(e) => setCommodityFilter(e.target.value)}>
            <option value="ALL">All crops</option>
            {commodities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <select className="h-10 rounded-lg border bg-card px-3 text-sm" value={gradeFilter} onChange={(e) => setGradeFilter(e.target.value)}>
            <option value="ALL">All grades</option><option value="A">Grade A</option><option value="B">Grade B</option><option value="C">Grade C</option>
          </select>
          <select className="h-10 rounded-lg border bg-card px-3 text-sm" value={tradeFilter} onChange={(e) => setTradeFilter(e.target.value)}>
            <option value="ALL">All trade types</option><option value="AUCTION">Live Auction</option><option value="NEGOTIATION">Negotiable</option><option value="DIRECT">Fixed Price</option>
          </select>
          <select className="h-10 rounded-lg border bg-card px-3 text-sm" value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)}>
            <option value="ALL">All locations</option>
            {locations.map((loc) => <option key={loc} value={loc}>{loc}</option>)}
          </select>
          <Button variant="outline" onClick={() => { setSearch(''); setCommodityFilter('ALL'); setGradeFilter('ALL'); setTradeFilter('ALL'); setLocationFilter('ALL'); }}>
            <SlidersHorizontal className="h-4 w-4" /> Reset
          </Button>
        </div>

        <div className="grid gap-5">
          {visible.map((listing) => {
            const commodity = commodities.find((c) => c.id === listing.commodityId)!;
            const box = gradingBoxes.find((b) => b.id === listing.gradingBoxId);
            const price = listing.tradeType === 'DIRECT' ? listing.fixedPrice : listing.currentHighestBid ?? listing.floorPrice;
            return (
              <Card key={listing.id} className="overflow-hidden border-border/70 hover-lift">
                <CardContent className="grid gap-0 p-0 md:grid-cols-[240px_1fr]">
                  <div className="relative min-h-48 overflow-hidden bg-primary-soft">
                    <img src={listing.photos[0] || commodity.imageQuery} alt={commodity.name} className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
                    <Badge className="absolute left-3 top-3" variant={listing.tradeType === 'AUCTION' ? 'destructive' : listing.tradeType === 'NEGOTIATION' ? 'warning' : 'success'}>
                      {listing.tradeType === 'AUCTION' ? 'Live Auction' : listing.tradeType === 'NEGOTIATION' ? 'Negotiable' : 'Fixed Price'}
                    </Badge>
                  </div>
                  <div className="space-y-5 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <h2 className="font-display text-2xl font-extrabold">Premium {commodity.name}</h2>
                          <Badge variant="outline">Grade {listing.quality.aiGrade}</Badge>
                          <Badge variant="success"><ShieldCheck className="h-3.5 w-3.5" /> AI + IoT Verified</Badge>
                        </div>
                        <p className="font-mono text-xs text-muted-foreground">{listing.lotNumber} · {box?.name}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-display text-3xl font-extrabold text-primary">₹{price?.toFixed(2)}/kg</p>
                        <p className="text-xs text-muted-foreground">{listing.bidCount ? `${listing.bidCount} bids` : 'MSP floor protected'}</p>
                      </div>
                    </div>
                    <div className="grid gap-3 rounded-xl bg-muted/50 p-4 sm:grid-cols-5">
                      <div><p className="text-xs uppercase text-muted-foreground">Quantity</p><p className="font-bold"><Weight className="mr-1 inline h-4 w-4 text-primary" />{listing.quantityKg} kg</p></div>
                      <div><p className="text-xs uppercase text-muted-foreground">Location</p><p className="font-bold"><MapPin className="mr-1 inline h-4 w-4 text-primary" />{listing.location}</p></div>
                      <div><p className="text-xs uppercase text-muted-foreground">Score</p><p className="font-bold">{listing.quality.aiQualityScore}/100</p></div>
                      <div><p className="text-xs uppercase text-muted-foreground">Moisture</p><p className="font-bold">{listing.quality.moisture}%</p></div>
                      <div><p className="text-xs uppercase text-muted-foreground">Time</p><p className="font-bold"><Clock className="mr-1 inline h-4 w-4 text-primary" />{timeRemaining(listing.auctionEndsAt)}</p></div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-sm font-semibold text-primary"><Filter className="h-4 w-4" /> Digital quality report attached</div>
                      <Link to={`/listing/${listing.id}`}><Button variant="hero"><Gavel className="h-4 w-4" /> View Details</Button></Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
          {visible.length === 0 && <div className="rounded-2xl border bg-card p-16 text-center text-muted-foreground">No listings match these filters.</div>}
        </div>
      </main>
    </div>
  );
}
