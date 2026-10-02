import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';

const VARIANT: Record<string, any> = {
  LISTED: 'secondary', BIDDING: 'default', AUDIT_REQUIRED: 'destructive',
  PENDING_REVIEW: 'warning', COMPLETED: 'success', REJECTED: 'destructive',
};

export default function AdminTrades() {
  const { listings, commodities, farmers, reviewers } = useApp();
  const sorted = [...listings].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <DashboardLayout role="ADMIN">
      <h1 className="text-3xl font-bold mb-1">All Listings</h1>
      <p className="text-muted-foreground mb-8">Every produce lot across the platform.</p>

      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b text-left text-xs text-muted-foreground uppercase">
              <tr>
                <th className="p-4">Lot</th><th className="p-4">Commodity</th><th className="p-4">Farmer</th>
                <th className="p-4">Reviewer</th><th className="p-4">Grade</th><th className="p-4">Floor</th>
                <th className="p-4">Highest Bid</th><th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((l) => {
                const commodity = commodities.find((c) => c.id === l.commodityId);
                const farmer = farmers.find((f) => f.id === l.farmerId);
                const reviewer = reviewers.find((r) => r.id === l.reviewerId);
                return (
                  <tr key={l.id} className="border-b last:border-0 hover:bg-slate-50/50">
                    <td className="p-4 font-mono text-xs">{l.lotNumber}</td>
                    <td className="p-4">{commodity?.name}</td>
                    <td className="p-4">{farmer?.name}</td>
                    <td className="p-4">{reviewer?.name}</td>
                    <td className="p-4">{l.quality.reviewerGrade}</td>
                    <td className="p-4">₹{l.floorPrice}</td>
                    <td className="p-4">{l.currentHighestBid ? `₹${l.currentHighestBid}` : '—'}</td>
                    <td className="p-4"><Badge variant={VARIANT[l.status] || 'outline'}>{l.status.replace(/_/g, ' ')}</Badge></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
