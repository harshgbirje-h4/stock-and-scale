import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';
import { Link } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';

const STATUS_VARIANT: Record<string, any> = {
  LISTED: 'secondary', BIDDING: 'default', AUDIT_REQUIRED: 'destructive',
  PENDING_REVIEW: 'warning', COMPLETED: 'success', REJECTED: 'destructive',
};

export default function ReviewerListings() {
  const { currentUser, listings, commodities, farmers } = useApp();
  const myListings = listings
    .filter((l) => l.reviewerId === currentUser?.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <DashboardLayout role="REVIEWER">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold">My Listings</h1>
          <p className="text-muted-foreground mt-1">All produce lots you've submitted.</p>
        </div>
        <Link to="/reviewer/new-listing">
          <Button><UserPlus className="w-4 h-4 mr-2" /> New Listing</Button>
        </Link>
      </div>

      <div className="space-y-3">
        {myListings.map((l) => {
          const commodity = commodities.find((c) => c.id === l.commodityId);
          const farmer = farmers.find((f) => f.id === l.farmerId);
          return (
            <Card key={l.id}>
              <CardContent className="p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-semibold">{commodity?.name} · {l.lotNumber}</p>
                  <p className="text-sm text-muted-foreground">{l.quantityKg} kg · {farmer?.name} · Floor ₹{l.floorPrice}/kg</p>
                </div>
                <div className="flex items-center gap-3">
                  {l.quality.auditRequired && <Badge variant="destructive">Mismatch</Badge>}
                  <Badge variant={STATUS_VARIANT[l.status] || 'outline'}>{l.status.replace(/_/g, ' ')}</Badge>
                  {l.currentHighestBid && <span className="text-sm font-semibold text-primary">₹{l.currentHighestBid}/kg</span>}
                </div>
              </CardContent>
            </Card>
          );
        })}
        {myListings.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-16">No listings yet.</p>
        )}
      </div>
    </DashboardLayout>
  );
}
