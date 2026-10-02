import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';
import { Link } from '@/lib/router-compat';
import { ClipboardCheck, Cpu, Gavel, MapPinned, Package, Receipt, ShieldCheck, Wallet } from 'lucide-react';

import { useI18n } from '@/context/I18nContext';

export default function FarmerDashboard() {
  const { currentUser, farmers, listings, commodities, gradingBoxes, transactions } = useApp();
  const { t } = useI18n();
  const farmer = farmers.find((f) => f.id === currentUser?.id);
  const myLots = listings.filter((l) => l.farmerId === currentUser?.id).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  const activeBids = myLots.filter((l) => l.status === 'BIDDING' || l.status === 'LISTED');
  const sales = transactions.filter((t) => t.farmerId === currentUser?.id);
  const nearestBoxes = gradingBoxes.filter((box) => box.status !== 'OFFLINE').slice(0, 3);

  return (
    <DashboardLayout role="FARMER">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="soft" className="mb-3"><ShieldCheck className="h-3.5 w-3.5" /> {t('farmer_workspace')}</Badge>
          <h1 className="font-display text-3xl font-extrabold">{t('namaste')}, {farmer?.name.split(' ')[0]}</h1>
          <p className="text-muted-foreground">{t('dashboard_subtitle')}</p>
        </div>
                <Link to="/farmer/find-box"><Button size="lg" variant="hero"><MapPinned className="h-5 w-5" /> {t('find_box')}</Button></Link>
        <Link to="/farmer/grading-box"><Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary-soft"><Cpu className="h-5 w-5 mr-2" /> Launch Kiosk Demo</Button></Link>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        <Card><CardContent className="p-5"><Package className="mb-2 h-5 w-5 text-primary" /><p className="font-display text-2xl font-bold">{myLots.length}</p><p className="text-xs text-muted-foreground">{t('produce_listings')}</p></CardContent></Card>
        <Card><CardContent className="p-5"><Gavel className="mb-2 h-5 w-5 text-primary" /><p className="font-display text-2xl font-bold">{activeBids.length}</p><p className="text-xs text-muted-foreground">{t('active_bids')}</p></CardContent></Card>
        <Card><CardContent className="p-5"><Receipt className="mb-2 h-5 w-5 text-primary" /><p className="font-display text-2xl font-bold">{sales.length}</p><p className="text-xs text-muted-foreground">{t('orders')}</p></CardContent></Card>
        <Card><CardContent className="p-5"><Wallet className="mb-2 h-5 w-5 text-primary" /><p className="font-display text-2xl font-bold">₹{(farmer?.totalEarnings ?? 0).toLocaleString('en-IN')}</p><p className="text-xs text-muted-foreground">{t('sales_history')}</p></CardContent></Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader><CardTitle>{t('recent_reports')}</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {myLots.map((lot) => {
              const commodity = commodities.find((c) => c.id === lot.commodityId);
              return (
                <Link key={lot.id} to={`/listing/${lot.id}`} className="block rounded-xl border p-4 transition hover:border-primary/40 hover:bg-primary-soft/40">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div><p className="font-bold">{commodity?.name} · {lot.lotNumber}</p><p className="text-sm text-muted-foreground">{lot.quantityKg} kg · {lot.location}</p></div>
                    <div className="flex gap-2"><Badge variant="outline">Grade {lot.quality.aiGrade}</Badge><Badge variant="success">Score {lot.quality.aiQualityScore}</Badge></div>
                  </div>
                </Link>
              );
            })}
            {myLots.length === 0 && <p className="py-8 text-center text-sm text-muted-foreground">No reports yet. Start with a nearby grading box.</p>}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><ClipboardCheck className="h-5 w-5 text-primary" /> {t('nearby_boxes')}</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {nearestBoxes.map((box) => (
              <div key={box.id} className="rounded-xl border p-4">
                <div className="flex items-start justify-between gap-3">
                  <div><p className="font-bold">{box.name}</p><p className="text-sm text-muted-foreground">{box.location}</p></div>
                  <Badge variant={box.status === 'ONLINE' ? 'success' : 'warning'}>{box.status === 'ONLINE' ? t('available') : t('busy')}</Badge>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{box.slotsAvailable} slots · Sensors {box.sensorHealth}% · Camera {box.cameraHealth}%</p>
              </div>
            ))}
            <Link to="/farmer/find-box"><Button className="w-full" variant="outline"><MapPinned className="h-4 w-4" /> {t('open_finder')}</Button></Link>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
