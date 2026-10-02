import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';
import { Link } from 'react-router-dom';
import { Users, ClipboardList, ShieldAlert, Landmark, TrendingUp, AlertTriangle } from 'lucide-react';

export default function AdminDashboard() {
  const { farmers, reviewers, mills, listings, transactions, commodities } = useApp();

  const activeListings = listings.filter((l) => l.status === 'BIDDING' || l.status === 'LISTED').length;
  const pendingAudits = listings.filter((l) => l.status === 'AUDIT_REQUIRED').length;
  const totalTradeValue = transactions.reduce((s, t) => s + t.totalValue, 0);
  const mismatchRate = listings.length ? Math.round((listings.filter(l => l.quality.mismatch).length / listings.length) * 100) : 0;

  const kpis = [
    { label: 'Total Farmers', value: farmers.length, icon: Users },
    { label: 'Active Reviewers', value: reviewers.length, icon: ClipboardList },
    { label: 'Active Listings', value: activeListings, icon: TrendingUp },
    { label: 'Active Mills', value: mills.length, icon: Landmark },
    { label: 'Total Transactions', value: transactions.length, icon: ClipboardList },
    { label: 'Total Trade Value', value: `₹${totalTradeValue.toLocaleString('en-IN')}`, icon: TrendingUp },
    { label: 'Pending Audits', value: pendingAudits, icon: ShieldAlert, alert: pendingAudits > 0 },
    { label: 'Mismatch Rate', value: `${mismatchRate}%`, icon: AlertTriangle },
  ];

  const recentAudits = listings.filter((l) => l.status === 'AUDIT_REQUIRED').slice(0, 5);

  return (
    <DashboardLayout role="ADMIN">
      <h1 className="text-3xl font-bold mb-1">Operations Console</h1>
      <p className="text-muted-foreground mb-8">Platform-wide oversight and audit control.</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {kpis.map((k) => (
          <Card key={k.label} className={k.alert ? 'border-red-300 bg-red-50/50' : ''}>
            <CardContent className="p-5">
              <k.icon className={`w-5 h-5 mb-2 ${k.alert ? 'text-red-600' : 'text-primary'}`} />
              <p className="text-2xl font-bold">{k.value}</p>
              <p className="text-xs text-muted-foreground">{k.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2 text-red-600"><ShieldAlert className="w-5 h-5" /> Audit Queue</CardTitle>
          <Link to="/admin/audit-queue" className="text-sm text-primary font-medium">View all →</Link>
        </CardHeader>
        <CardContent className="space-y-3">
          {recentAudits.length === 0 && <p className="text-sm text-muted-foreground">No pending audits. Platform is clean.</p>}
          {recentAudits.map((l) => {
            const commodity = commodities.find((c) => c.id === l.commodityId);
            return (
              <div key={l.id} className="flex items-center justify-between border-b last:border-0 pb-3 last:pb-0">
                <div>
                  <p className="font-medium text-sm">{commodity?.name} · {l.lotNumber}</p>
                  <p className="text-xs text-muted-foreground">AI: Grade {l.quality.aiGrade} vs Reviewer: Grade {l.quality.reviewerGrade}</p>
                </div>
                <Badge variant="destructive">{l.quality.mismatchSeverity}</Badge>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
