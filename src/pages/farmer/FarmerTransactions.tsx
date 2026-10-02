import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';
import { Link } from '@/lib/router-compat';
import { Receipt } from 'lucide-react';

export default function FarmerTransactions() {
  const { currentUser, transactions, listings, commodities, mills } = useApp();
  const myTxns = transactions.filter((t) => t.farmerId === currentUser?.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <DashboardLayout role="FARMER">
      <h1 className="font-display text-3xl font-extrabold mb-1 animate-fade-up">My Transactions</h1>
      <p className="text-muted-foreground mb-8">Completed sales and digital bills.</p>

      <div className="space-y-3">
        {myTxns.map((t) => {
          const listing = listings.find((l) => l.id === t.listingId);
          const commodity = commodities.find((c) => c.id === listing?.commodityId);
          const mill = mills.find((m) => m.id === t.millId);
          return (
            <Card key={t.id}>
              <CardContent className="p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-semibold">{commodity?.name} · {t.transactionId}</p>
                  <p className="text-sm text-muted-foreground">Sold to {mill?.businessName} · {new Date(t.createdAt).toLocaleDateString('en-IN')}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-bold text-primary">₹{t.totalValue.toLocaleString('en-IN')}</span>
                  <Link to={`/contract/${t.transactionId}`}>
                    <Button variant="outline" size="sm"><Receipt className="w-4 h-4 mr-2" /> View Bill</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          );
        })}
        {myTxns.length === 0 && <p className="text-sm text-muted-foreground text-center py-16">No completed transactions yet.</p>}
      </div>
    </DashboardLayout>
  );
}
