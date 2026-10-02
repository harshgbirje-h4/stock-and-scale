import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';
import { verifyLedgerEntry, shortHash } from '@/services/ledgerService';
import { Link2, ShieldCheck, ShieldAlert } from 'lucide-react';

export default function LedgerVerification() {
  const { transactions, listings } = useApp();
  const [results, setResults] = useState<Record<string, boolean | null>>({});

  const sorted = [...transactions].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

  useEffect(() => {
    (async () => {
      const out: Record<string, boolean | null> = {};
      for (const t of sorted) {
        const listing = listings.find((l) => l.id === t.listingId);
        if (!listing) { out[t.id] = null; continue; }
        try {
          const ok = await verifyLedgerEntry({
            transactionId: t.transactionId, listingId: t.listingId, farmerId: t.farmerId,
            millId: t.millId, finalPrice: t.finalPrice, totalValue: t.totalValue, createdAt: t.createdAt,
          }, t.previousHash, t.ledgerHash);
          out[t.id] = ok;
        } catch {
          out[t.id] = null;
        }
      }
      setResults(out);
    })();
  }, [transactions]);

  return (
    <DashboardLayout role="ADMIN">
      <h1 className="text-3xl font-bold mb-1 flex items-center gap-2"><Link2 className="w-7 h-7 text-primary" /> Transaction Integrity</h1>
      <p className="text-muted-foreground mb-8">Each transaction's hash is recomputed live from its payload and the previous entry's hash — a genuine SHA-256 chain, not a display-only value.</p>

      <div className="space-y-4">
        {sorted.map((t, i) => {
          const status = results[t.id];
          return (
            <Card key={t.id} className={status === false ? 'border-red-300' : ''}>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center justify-between">
                  <span>Transaction #{t.transactionId}</span>
                  {status === undefined ? (
                    <Badge variant="outline">Verifying...</Badge>
                  ) : status ? (
                    <Badge variant="success"><ShieldCheck className="w-3 h-3 mr-1" /> VERIFIED</Badge>
                  ) : status === false ? (
                    <Badge variant="destructive"><ShieldAlert className="w-3 h-3 mr-1" /> HASH MISMATCH</Badge>
                  ) : (
                    <Badge variant="outline">Unknown</Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1 text-sm font-mono">
                <p className="text-muted-foreground">Previous Hash: <span className="text-foreground">{shortHash(t.previousHash) || 'GENESIS'}</span></p>
                <p className="text-muted-foreground">Current Hash: <span className="text-foreground">{shortHash(t.ledgerHash)}</span></p>
                <p className="text-muted-foreground font-sans mt-2">₹{t.totalValue.toLocaleString('en-IN')} · {new Date(t.createdAt).toLocaleString('en-IN')}</p>
              </CardContent>
            </Card>
          );
        })}
        {sorted.length === 0 && <p className="text-sm text-muted-foreground text-center py-16">No transactions in the ledger yet.</p>}
      </div>
    </DashboardLayout>
  );
}
