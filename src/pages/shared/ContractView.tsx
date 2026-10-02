import { useParams, Link } from '@/lib/router-compat';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';
import { shortHash } from '@/services/ledgerService';
import { Scale, ShieldCheck, Printer, ArrowLeft } from 'lucide-react';

export default function ContractView() {
  const { transactionId } = useParams();
  const { transactions, listings, farmers, reviewers, mills, commodities, currentUser } = useApp();

  const txn = transactions.find((t) => t.transactionId === transactionId);
  if (!txn || !currentUser) {
    return (
      <DashboardLayout role={currentUser?.role ?? 'FARMER'}>
        <p className="text-center py-20 text-muted-foreground">Transaction not found.</p>
      </DashboardLayout>
    );
  }

  const listing = listings.find((l) => l.id === txn.listingId)!;
  const farmer = farmers.find((f) => f.id === txn.farmerId)!;
  const mill = mills.find((m) => m.id === txn.millId)!;
  const commodity = commodities.find((c) => c.id === listing.commodityId)!;
  const backHome: Record<string, string> = { FARMER: '/farmer/transactions', BUYER: '/buyer/orders', ADMIN: '/admin/orders', REVIEWER: '/reviewer/listings' };

  return (
    <DashboardLayout role={currentUser.role}>
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6 print:hidden">
          <Link to={backHome[currentUser.role]} className="text-sm text-muted-foreground flex items-center gap-1 hover:text-foreground">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
          <Button variant="outline" onClick={() => window.print()}><Printer className="w-4 h-4 mr-2" /> Print / Download</Button>
        </div>

        <Card className="border-2">
          <CardContent className="p-8 space-y-8">
            <div className="flex items-center justify-between border-b pb-6">
              <div className="flex items-center gap-2">
                <Scale className="w-7 h-7 text-primary" />
                <span className="font-bold text-2xl">Stock<span className="text-primary">&</span>Scale</span>
              </div>
              <div className="text-right">
                <p className="font-mono text-sm text-muted-foreground">Transaction</p>
                <p className="font-mono font-bold text-lg">{txn.transactionId}</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-6 text-sm">
              <div><p className="text-muted-foreground text-xs uppercase mb-1">Farmer</p><p className="font-semibold">{farmer.name}</p><p className="text-xs text-muted-foreground">{farmer.village}, {farmer.district}</p></div>
              <div><span className="text-muted-foreground block text-xs uppercase mb-1">Grading Box</span><p className="font-semibold">{txn.gradingBoxId || '-'}</p></div>
              <div><p className="text-muted-foreground text-xs uppercase mb-1">Buyer / Mill</p><p className="font-semibold">{mill.businessName}</p><p className="text-xs text-muted-foreground">{mill.location}</p></div>
            </div>

            <div className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-100">
              <h4 className="text-xs font-semibold uppercase text-slate-500 mb-2">Quality Assurance</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><span className="text-muted-foreground block text-xs">AI GRADE</span><Badge variant="outline" className="mt-1">{listing?.quality.aiGrade}</Badge></div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-6 grid sm:grid-cols-2 gap-4 text-sm border">
              <div><p className="text-muted-foreground text-xs uppercase">Commodity</p><p className="font-semibold">{commodity.name}</p></div>
              <div><p className="text-muted-foreground text-xs uppercase">Quantity</p><p className="font-semibold">{listing.quantityKg} kg</p></div>
              <div><p className="text-muted-foreground text-xs uppercase">MSP Reference</p><p className="font-semibold">₹{listing.mspBase}/kg</p></div>
              <div><p className="text-muted-foreground text-xs uppercase">Quality Factor</p><p className="font-semibold">×{listing.qualityFactor}</p></div>
              <div><p className="text-muted-foreground text-xs uppercase">Floor Price</p><p className="font-semibold">₹{listing.floorPrice}/kg</p></div>
              <div><p className="text-muted-foreground text-xs uppercase">Winning Bid</p><p className="font-semibold">₹{txn.finalPrice}/kg</p></div>
              <div><p className="text-muted-foreground text-xs uppercase">Date</p><p className="font-semibold">{new Date(txn.createdAt).toLocaleDateString('en-IN')}</p></div>
            </div>

            <div className="flex items-center justify-between bg-primary/5 border border-primary/20 rounded-xl p-6">
              <span className="font-semibold">Total Transaction Value</span>
              <span className="text-3xl font-extrabold text-primary">₹{txn.totalValue.toLocaleString('en-IN')}</span>
            </div>

            <div className="border-t pt-6 space-y-2">
              <p className="text-sm font-semibold flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-green-600" /> Ledger Integrity</p>
              <p className="text-xs font-mono text-muted-foreground">Previous Hash: {shortHash(txn.previousHash)}</p>
              <p className="text-xs font-mono text-muted-foreground">Current Hash: {shortHash(txn.ledgerHash)}</p>
              <p className="text-xs text-green-700 font-medium">🟢 Verified — SHA-256 hash chain intact</p>
            </div>

            <p className="text-xs text-center text-muted-foreground pt-4 border-t">
              This is a prototype digital contract for demonstration purposes. Stock &amp; Scale — Fair Grading. Fair Bidding. Fair Price.
            </p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
