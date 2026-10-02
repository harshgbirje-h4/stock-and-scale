import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';
import { Link } from '@/lib/router-compat';
import { Receipt } from 'lucide-react';

export default function BuyerOrders() {
  const { currentUser, transactions, listings, commodities, farmers } = useApp();
  const myTxns = transactions.filter((t) => t.millId === currentUser?.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <DashboardLayout role="BUYER">
      <h1 className="font-display text-3xl font-extrabold mb-1 animate-fade-up">Orders & Contracts</h1>
      <p className="text-muted-foreground mb-8">Won auctions with digital contracts and bills.</p>

      <div className="space-y-3">
        {myTxns.map((t) => {
          const listing = listings.find((l) => l.id === t.listingId);
          const commodity = commodities.find((c) => c.id === listing?.commodityId);
          const farmer = farmers.find((f) => f.id === t.farmerId);
          return (
            <Card key={t.id}>
              <CardContent className="p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-semibold">{commodity?.name} · {t.transactionId}</p>
                  <p className="text-sm text-muted-foreground">From {farmer?.name} · {listing?.quantityKg} kg · {new Date(t.createdAt).toLocaleDateString('en-IN')}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-bold text-primary">₹{t.totalValue.toLocaleString('en-IN')}</span>
                  <Link to={`/contract/${t.transactionId}`}>
                    <Button variant="outline" size="sm"><Receipt className="w-4 h-4 mr-2" /> View Contract</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          );
        })}
        {myTxns.length === 0 && <p className="text-sm text-muted-foreground text-center py-16">No completed orders yet.</p>}
      </div>
    </DashboardLayout>
  );
}
