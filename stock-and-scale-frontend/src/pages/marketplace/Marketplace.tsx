import { useState, useMemo } from 'react';
import Navbar from '@/components/layout/Navbar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Scale, Clock, ShieldCheck, Gavel } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';

const VISIBLE_STATUSES = ['LISTED', 'BIDDING'];

function timeRemaining(iso: string): string {
  const diff = new Date(iso).getTime() - Date.now();
  if (diff <= 0) return 'Ending now';
  const hrs = Math.floor(diff / 3600000);
  if (hrs < 24) return `${hrs}h left`;
  return `${Math.floor(hrs / 24)}d left`;
}

export default function Marketplace() {
  const { listings, commodities, farmers, reviewers } = useApp();
  const [search, setSearch] = useState('');
  const [commodityFilter, setCommodityFilter] = useState('ALL');
  const [gradeFilter, setGradeFilter] = useState('ALL');

  const visible = useMemo(() => {
    return listings
      .filter((l) => VISIBLE_STATUSES.includes(l.status))
      .filter((l) => commodityFilter === 'ALL' || l.commodityId === commodityFilter)
      .filter((l) => gradeFilter === 'ALL' || l.quality.reviewerGrade === gradeFilter)
      .filter((l) => {
        if (!search) return true;
        const commodity = commodities.find((c) => c.id === l.commodityId)?.name || '';
        return commodity.toLowerCase().includes(search.toLowerCase()) ||
          l.lotNumber.toLowerCase().includes(search.toLowerCase()) ||
          l.location.toLowerCase().includes(search.toLowerCase());
      })
      .sort((a, b) => new Date(a.auctionEndsAt).getTime() - new Date(b.auctionEndsAt).getTime());
  }, [listings, commodityFilter, gradeFilter, search, commodities]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <div className="flex-1 container mx-auto py-8 flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-64 flex-shrink-0 space-y-6">
          <div>
            <h3 className="font-semibold text-lg mb-4">Filters</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Commodity</label>
                <select className="w-full text-sm border rounded p-2 bg-background" value={commodityFilter} onChange={(e) => setCommodityFilter(e.target.value)}>
                  <option value="ALL">All Commodities</option>
                  {commodities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Grade</label>
                <select className="w-full text-sm border rounded p-2 bg-background" value={gradeFilter} onChange={(e) => setGradeFilter(e.target.value)}>
                  <option value="ALL">All Grades</option>
                  <option value="A">Grade A</option>
                  <option value="B">Grade B</option>
                  <option value="C">Grade C</option>
                </select>
              </div>
            </div>
          </div>
          <Button className="w-full" variant="outline" onClick={() => { setSearch(''); setCommodityFilter('ALL'); setGradeFilter('ALL'); }}>Reset Filters</Button>
        </aside>

        <main className="flex-1">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search by lot ID, commodity, or location..." className="pl-9 bg-white border-muted-foreground/20 shadow-sm" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <p className="text-sm text-muted-foreground">{visible.length} verified lots</p>
          </div>

          <div className="grid gap-6">
            {visible.map((l) => {
              const commodity = commodities.find((c) => c.id === l.commodityId)!;
              const reviewer = reviewers.find((r) => r.id === l.reviewerId);
              return (
                <Card key={l.id} className="overflow-hidden hover:shadow-lg transition-all duration-200 border-muted-foreground/20 group">
                  <div className="flex flex-col sm:flex-row h-full">
                    <div className="w-full sm:w-56 h-40 sm:h-auto relative overflow-hidden bg-slate-100 flex items-center justify-center flex-shrink-0">
                      <Scale className="w-10 h-10 text-slate-300" />
                      <div className="absolute top-2 left-2 bg-slate-900/80 text-white text-xs font-bold px-2 py-1 rounded shadow-sm flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {timeRemaining(l.auctionEndsAt)}
                      </div>
                    </div>
                    <div className="flex-1 p-6 flex flex-col justify-between bg-white">
                      <div className="flex justify-between items-start mb-4 flex-wrap gap-2">
                        <div>
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <h3 className="text-2xl font-bold text-gray-900">{commodity.name}</h3>
                            <Badge variant="outline">Grade {l.quality.reviewerGrade}</Badge>
                            <Badge variant="secondary">{(l.quality.aiConfidence * 100).toFixed(0)}% AI Confidence</Badge>
                          </div>
                          <p className="text-xs font-mono text-muted-foreground">{l.lotNumber}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-3xl font-extrabold text-primary">₹{(l.currentHighestBid ?? l.floorPrice).toFixed(2)}/kg</p>
                          <p className="text-sm text-muted-foreground mt-1">{l.bidCount > 0 ? `Current Bid (${l.bidCount} bids)` : 'Starting at MSP floor'}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-slate-50 rounded-lg border border-slate-100">
                        <div><p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Quantity</p><p className="font-semibold flex items-center gap-1.5"><Scale className="w-4 h-4 text-primary/70" /> {l.quantityKg} kg</p></div>
                        <div><p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Location</p><p className="font-semibold flex items-center gap-1.5"><MapPin className="w-4 h-4 text-primary/70" /> {l.location}</p></div>
                        <div><p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">MSP Floor</p><p className="font-semibold">₹{l.floorPrice}/kg</p></div>
                        <div><p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Reviewer</p><p className="font-semibold truncate">{reviewer?.name}</p></div>
                      </div>

                      <div className="flex justify-between items-center mt-auto pt-4 border-t border-slate-100">
                        <div className="flex items-center gap-2 text-sm text-green-700 font-medium bg-green-50 px-3 py-1 rounded-full">
                          <ShieldCheck className="w-4 h-4" /> Reviewer Verified
                        </div>
                        <Link to={`/listing/${l.id}`}>
                          <Button className="font-semibold px-6 shadow-sm"><Gavel className="w-4 h-4 mr-2" /> View & Bid</Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
            {visible.length === 0 && <p className="text-center text-muted-foreground py-20">No listings match your filters.</p>}
          </div>
        </main>
      </div>
    </div>
  );
}
