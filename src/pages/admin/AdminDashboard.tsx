import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';
import { Link } from '@/lib/router-compat';
import { Cpu, Gavel, Landmark, LineChart, PackageCheck, RadioTower, ShieldCheck, Users } from 'lucide-react';

export default function AdminDashboard() {
  const { farmers, mills, listings, transactions, gradingBoxes } = useApp();
  const activeListings = listings.filter((l) => l.status === 'BIDDING' || l.status === 'LISTED').length;
  const activeAuctions = listings.filter((l) => l.tradeType === 'AUCTION').length;
  const totalTradeValue = transactions.reduce((s, t) => s + t.totalValue, 0);
  const onlineBoxes = gradingBoxes.filter((box) => box.status === 'ONLINE').length;
  const avgScore = listings.length ? Math.round(listings.reduce((sum, l) => sum + l.quality.aiQualityScore, 0) / listings.length) : 0;

  const kpis = [
    { label: 'Total Users', value: farmers.length + mills.length, icon: Users },
    { label: 'Active Listings', value: activeListings, icon: PackageCheck },
    { label: 'Active Auctions', value: activeAuctions, icon: Gavel },
    { label: 'Transactions', value: transactions.length, icon: Landmark },
    { label: 'Trade Value', value: `₹${totalTradeValue.toLocaleString('en-IN')}`, icon: LineChart },
    { label: 'Box Network', value: `${onlineBoxes}/${gradingBoxes.length}`, icon: Cpu },
    { label: 'Avg AI Score', value: `${avgScore}/100`, icon: ShieldCheck },
    { label: 'Sensor Uptime', value: '96.4%', icon: RadioTower },
  ];

  return (
    <DashboardLayout role="ADMIN">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="soft" className="mb-3"><ShieldCheck className="h-3.5 w-3.5" /> Admin command center</Badge>
          <h1 className="font-display text-3xl font-extrabold">Platform Analytics</h1>
          <p className="text-muted-foreground">Marketplace activity, auctions, orders, and AI grading network health.</p>
        </div>
        <Link to="/admin/grading-boxes" className="text-sm font-semibold text-primary">Manage Grading Boxes</Link>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {kpis.map((kpi) => (
          <Card key={kpi.label}><CardContent className="p-5"><kpi.icon className="mb-2 h-5 w-5 text-primary" /><p className="font-display text-2xl font-bold">{kpi.value}</p><p className="text-xs text-muted-foreground">{kpi.label}</p></CardContent></Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader><CardTitle>Grading Box Network</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {gradingBoxes.map((box) => (
              <div key={box.id} className="grid gap-3 rounded-xl border p-4 sm:grid-cols-[1fr_auto_auto] sm:items-center">
                <div><p className="font-bold">{box.id} · {box.area}</p><p className="text-sm text-muted-foreground">{box.location}</p></div>
                <Badge variant={box.status === 'ONLINE' ? 'success' : box.status === 'DEGRADED' ? 'warning' : 'destructive'}>{box.status}</Badge>
                <p className="text-sm font-semibold">Sensors {box.sensorHealth}%</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>AI Grading Statistics</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {['A', 'B', 'C'].map((grade) => {
              const count = listings.filter((l) => l.quality.aiGrade === grade).length;
              const pct = listings.length ? Math.round((count / listings.length) * 100) : 0;
              return <div key={grade}><div className="mb-1 flex justify-between text-sm"><span>Grade {grade}</span><strong>{pct}%</strong></div><div className="h-3 overflow-hidden rounded-full bg-muted"><div className="h-full bg-primary" style={{ width: `${pct}%` }} /></div></div>;
            })}
            <div className="rounded-xl bg-primary-soft p-4 text-sm text-primary">
              AI + IoT verified reports are attached to every visible marketplace listing.
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
