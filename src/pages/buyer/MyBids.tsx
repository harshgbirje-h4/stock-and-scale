import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';
import { Link } from '@/lib/router-compat';

const VARIANT: Record<string, any> = { PENDING: 'default', OUTBID: 'secondary', ACCEPTED: 'success', REJECTED: 'destructive' };

export default function MyBids() {
  const { currentUser, bids, listings, commodities } = useApp();
  const myBids = bids.filter((b) => b.millId === currentUser?.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <DashboardLayout role="BUYER">
      <h1 className="font-display text-3xl font-extrabold mb-1 animate-fade-up">My Bids</h1>
      <p className="text-muted-foreground mb-8">Every bid you've placed across all lots.</p>

      <div className="space-y-3">
        {myBids.map((b) => {
          const listing = listings.find((l) => l.id === b.listingId);
          const commodity = commodities.find((c) => c.id === listing?.commodityId);
          return (
            <Card key={b.id}>
              <CardContent className="p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-semibold">{commodity?.name} · {listing?.lotNumber}</p>
                  <p className="text-sm text-muted-foreground">Your bid: ₹{b.amount}/kg · Current highest: ₹{listing?.currentHighestBid ?? '—'}/kg</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={VARIANT[b.status]}>{b.status}</Badge>
                  <Link to={`/listing/${listing?.id}`}><Button size="sm" variant="outline">View Lot</Button></Link>
                </div>
              </CardContent>
            </Card>
          );
        })}
        {myBids.length === 0 && <p className="text-sm text-muted-foreground text-center py-16">No bids placed yet.</p>}
      </div>
    </DashboardLayout>
  );
}
