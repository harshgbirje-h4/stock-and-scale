import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';

export default function FarmerProduce() {
  const { currentUser, listings, commodities, mills } = useApp();
  const myLots = listings.filter((l) => l.farmerId === currentUser?.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <DashboardLayout role="FARMER">
      <h1 className="font-display text-3xl font-extrabold mb-1 animate-fade-up">My Produce</h1>
      <p className="text-muted-foreground mb-8">Every AI + IoT verified lot created through a Stock & Scale Grading Box.</p>

      <div className="space-y-4">
        {myLots.map((l) => {
          const commodity = commodities.find((c) => c.id === l.commodityId);
          const bidder = l.currentHighestBidderId ? mills.find((m) => m.id === l.currentHighestBidderId) : null;
          return (
            <Card key={l.id}>
              <CardContent className="p-6 grid sm:grid-cols-4 gap-4 items-center">
                <div>
                  <p className="font-bold text-lg">{commodity?.name}</p>
                  <p className="text-sm text-muted-foreground">{l.quantityKg} kg · Lot {l.lotNumber}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase">Grade</p>
                  <p className="font-semibold">Grade {l.quality.aiGrade}</p>
                  <p className="text-xs text-muted-foreground">Score {l.quality.aiQualityScore}/100</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase">Current / Final Bid</p>
                  <p className="font-semibold">{l.currentHighestBid ? `₹${l.currentHighestBid}/kg` : '—'}</p>
                  {bidder && <p className="text-xs text-muted-foreground">{bidder.businessName}</p>}
                </div>
                <div className="flex justify-start sm:justify-end">
                  <Badge>{l.status.replace(/_/g, ' ')}</Badge>
                </div>
              </CardContent>
            </Card>
          );
        })}
        {myLots.length === 0 && <p className="text-sm text-muted-foreground text-center py-16">No produce yet.</p>}
      </div>
    </DashboardLayout>
  );
}
