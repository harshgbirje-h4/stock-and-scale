import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';
import { Package, Wallet, Gavel, Link as LinkIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

const STATUS_LABEL: Record<string, string> = {
  LISTED: 'Listed', BIDDING: 'Bidding Open', AUDIT_REQUIRED: 'Under Review',
  PENDING_REVIEW: 'Being Graded', COMPLETED: 'Sold', REJECTED: 'Rejected',
};

export default function FarmerDashboard() {
  const { currentUser, farmers, listings, commodities, reviewers, mills } = useApp();
  const farmer = farmers.find((f) => f.id === currentUser?.id);
  const myLots = listings.filter((l) => l.farmerId === currentUser?.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const activeLot = myLots.find((l) => l.status === 'BIDDING' || l.status === 'LISTED');
  const reviewer = farmer ? reviewers.find((r) => r.id === farmer.registeredBy) : null;

  return (
    <DashboardLayout role="FARMER">
      <h1 className="text-3xl font-bold mb-1">Namaste, {farmer?.name.split(' ')[0]}</h1>
      <p className="text-muted-foreground mb-8">Here's what's happening with your produce.</p>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <Card><CardContent className="p-5 text-center">
          <Package className="w-6 h-6 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold">{farmer?.totalLots ?? 0}</p>
          <p className="text-xs text-muted-foreground">Total Lots</p>
        </CardContent></Card>
        <Card><CardContent className="p-5 text-center">
          <Wallet className="w-6 h-6 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold">₹{(farmer?.totalEarnings ?? 0).toLocaleString('en-IN')}</p>
          <p className="text-xs text-muted-foreground">Total Earnings</p>
        </CardContent></Card>
        <Card><CardContent className="p-5 text-center">
          <Gavel className="w-6 h-6 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold">{myLots.filter(l => l.status === 'BIDDING').length}</p>
          <p className="text-xs text-muted-foreground">Active Auctions</p>
        </CardContent></Card>
      </div>

      {activeLot && (
        <Card className="mb-8 border-primary/30 bg-primary/5">
          <CardContent className="p-6">
            <p className="text-xs uppercase text-muted-foreground tracking-wide mb-1">Currently Bidding</p>
            <h3 className="text-2xl font-bold mb-4">{commodities.find(c => c.id === activeLot.commodityId)?.name} — {activeLot.quantityKg} kg</h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-xs text-muted-foreground">Current Bid</p>
                <p className="text-xl font-bold text-primary">{activeLot.currentHighestBid ? `₹${activeLot.currentHighestBid}/kg` : 'No bids yet'}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Expected Value</p>
                <p className="text-xl font-bold">₹{((activeLot.currentHighestBid ?? activeLot.floorPrice) * activeLot.quantityKg).toLocaleString('en-IN')}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Status</p>
                <p className="text-xl font-bold">{STATUS_LABEL[activeLot.status]}</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-4">Reviewer: {reviewer?.name} · Listed via your local Authorized Reviewer, no action needed from you.</p>
          </CardContent>
        </Card>
      )}

      <h2 className="text-xl font-bold mb-4">My Produce</h2>
      <div className="space-y-3">
        {myLots.map((l) => {
          const commodity = commodities.find((c) => c.id === l.commodityId);
          return (
            <Card key={l.id}>
              <CardContent className="p-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-semibold">{commodity?.name} — {l.quantityKg} kg</p>
                  <p className="text-sm text-muted-foreground">Lot {l.lotNumber}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge>{STATUS_LABEL[l.status] || l.status}</Badge>
                  {l.status === 'COMPLETED' && (
                    <Link to="/farmer/transactions" className="text-sm text-primary font-medium flex items-center gap-1">
                      <LinkIcon className="w-3.5 h-3.5" /> View Bill
                    </Link>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
        {myLots.length === 0 && <p className="text-sm text-muted-foreground text-center py-12">No produce listed yet. Your Reviewer will register your lots here.</p>}
      </div>
    </DashboardLayout>
  );
}
