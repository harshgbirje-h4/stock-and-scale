import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';
import { Link } from 'react-router-dom';
import { Users, ClipboardList, AlertTriangle, Gavel, UserPlus, Star } from 'lucide-react';

const STATUS_VARIANT: Record<string, any> = {
  LISTED: 'secondary', BIDDING: 'default', AUDIT_REQUIRED: 'destructive',
  PENDING_REVIEW: 'warning', COMPLETED: 'success', REJECTED: 'destructive',
};

export default function ReviewerDashboard() {
  const { currentUser, farmers, listings, commodities, reviewers } = useApp();
  const reviewer = reviewers.find((r) => r.id === currentUser?.id);

  const myFarmers = farmers.filter((f) => f.registeredBy === currentUser?.id);
  const myListings = listings.filter((l) => l.reviewerId === currentUser?.id);
  const pendingGrading = myListings.filter((l) => l.status === 'PENDING_REVIEW');
  const activeAuctions = myListings.filter((l) => l.status === 'BIDDING' || l.status === 'LISTED');
  const flagged = myListings.filter((l) => l.status === 'AUDIT_REQUIRED');
  const completed = myListings.filter((l) => l.status === 'COMPLETED');

  const commodityName = (id: string) => commodities.find((c) => c.id === id)?.name || id;

  return (
    <DashboardLayout role="REVIEWER">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {currentUser?.name.split(' ')[0]}</h1>
          <p className="text-muted-foreground mt-1">Region: {reviewer?.region} · Rating {reviewer?.rating.toFixed(1)} <Star className="inline w-3.5 h-3.5 text-amber-500 -mt-0.5" /></p>
        </div>
        <Link to="/reviewer/new-listing">
          <Button size="lg"><UserPlus className="w-4 h-4 mr-2" /> Start New Listing</Button>
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card><CardContent className="p-5">
          <Users className="w-5 h-5 text-primary mb-2" />
          <p className="text-2xl font-bold">{myFarmers.length}</p>
          <p className="text-xs text-muted-foreground">Assigned Farmers</p>
        </CardContent></Card>
        <Card><CardContent className="p-5">
          <ClipboardList className="w-5 h-5 text-primary mb-2" />
          <p className="text-2xl font-bold">{activeAuctions.length}</p>
          <p className="text-xs text-muted-foreground">Active Auctions</p>
        </CardContent></Card>
        <Card><CardContent className="p-5">
          <AlertTriangle className="w-5 h-5 text-red-500 mb-2" />
          <p className="text-2xl font-bold">{flagged.length}</p>
          <p className="text-xs text-muted-foreground">Flagged Mismatches</p>
        </CardContent></Card>
        <Card><CardContent className="p-5">
          <Gavel className="w-5 h-5 text-primary mb-2" />
          <p className="text-2xl font-bold">{completed.length}</p>
          <p className="text-xs text-muted-foreground">Completed Transactions</p>
        </CardContent></Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle className="text-lg">Recent Listings</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {myListings.length === 0 && <p className="text-sm text-muted-foreground">No listings yet. Create your first one.</p>}
            {myListings.slice(0, 6).map((l) => (
              <div key={l.id} className="flex items-center justify-between border-b last:border-0 pb-3 last:pb-0">
                <div>
                  <p className="font-medium text-sm">{commodityName(l.commodityId)} · {l.lotNumber}</p>
                  <p className="text-xs text-muted-foreground">{l.quantityKg} kg · {farmers.find(f=>f.id===l.farmerId)?.name}</p>
                </div>
                <Badge variant={STATUS_VARIANT[l.status] || 'outline'}>{l.status.replace(/_/g, ' ')}</Badge>
              </div>
            ))}
            <Link to="/reviewer/listings" className="block pt-2">
              <Button variant="outline" size="sm" className="w-full">View All Listings</Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-lg flex items-center gap-2 text-red-600"><AlertTriangle className="w-4 h-4" /> Flagged for Audit</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {flagged.length === 0 && <p className="text-sm text-muted-foreground">No mismatches currently flagged. Good standing.</p>}
            {flagged.map((l) => (
              <div key={l.id} className="flex items-center justify-between border-b last:border-0 pb-3 last:pb-0">
                <div>
                  <p className="font-medium text-sm">{commodityName(l.commodityId)} · {l.lotNumber}</p>
                  <p className="text-xs text-muted-foreground">AI: Grade {l.quality.aiGrade} vs You: Grade {l.quality.reviewerGrade}</p>
                </div>
                <Badge variant="destructive">Audit Pending</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
