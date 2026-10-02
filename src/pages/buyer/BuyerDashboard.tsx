import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';
import { Link } from '@/lib/router-compat';
import { Gavel, Trophy, Receipt, Package } from 'lucide-react';

export default function BuyerDashboard() {
  const { currentUser, mills, bids, listings, commodities, transactions } = useApp();
  const mill = mills.find((m) => m.id === currentUser?.id);
  const myBids = bids.filter((b) => b.millId === currentUser?.id);
  const activeBids = myBids.filter((b) => b.status === 'PENDING');
  const wins = transactions.filter((t) => t.millId === currentUser?.id);
  const openLots = listings.filter((l) => l.status === 'BIDDING' || l.status === 'LISTED');

  return (
    <DashboardLayout role="BUYER">
      <h1 className="font-display text-3xl font-extrabold mb-1 animate-fade-up">{mill?.businessName}</h1>
      <p className="text-muted-foreground mb-8">{mill?.location} · {mill?.verified ? 'Verified Mill' : 'Pending Verification'}</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 stagger-children">
        <Card className="hover-lift"><CardContent className="p-5"><Gavel className="w-5 h-5 text-primary mb-2 transition-transform duration-300 group-hover:scale-110" /><p className="font-display text-2xl font-bold">{activeBids.length}</p><p className="text-xs text-muted-foreground">Active Bids</p></CardContent></Card>
        <Card className="hover-lift"><CardContent className="p-5"><Trophy className="w-5 h-5 text-primary mb-2 transition-transform duration-300 group-hover:scale-110" /><p className="font-display text-2xl font-bold">{wins.length}</p><p className="text-xs text-muted-foreground">Lots Won</p></CardContent></Card>
        <Card className="hover-lift"><CardContent className="p-5"><Package className="w-5 h-5 text-primary mb-2 transition-transform duration-300 group-hover:scale-110" /><p className="font-display text-2xl font-bold">{openLots.length}</p><p className="text-xs text-muted-foreground">Open Lots</p></CardContent></Card>
        <Card className="hover-lift"><CardContent className="p-5"><Receipt className="w-5 h-5 text-primary mb-2 transition-transform duration-300 group-hover:scale-110" /><p className="font-display text-2xl font-bold">₹{wins.reduce((s, t) => s + t.totalValue, 0).toLocaleString('en-IN')}</p><p className="text-xs text-muted-foreground">Total Purchased</p></CardContent></Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Marketplace Highlights</CardTitle>
          <Link to="/marketplace"><Button variant="outline" size="sm">Browse All</Button></Link>
        </CardHeader>
        <CardContent className="space-y-3">
          {openLots.slice(0, 5).map((l) => (
            <div key={l.id} className="flex items-center justify-between border-b last:border-0 pb-3 last:pb-0">
              <div>
                <p className="font-medium text-sm">{commodities.find(c => c.id === l.commodityId)?.name} · {l.lotNumber}</p>
                <p className="text-xs text-muted-foreground">{l.quantityKg} kg · Floor ₹{l.floorPrice}/kg</p>
              </div>
              <Link to={`/listing/${l.id}`}><Button size="sm">View</Button></Link>
            </div>
          ))}
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
