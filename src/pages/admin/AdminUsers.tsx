import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useApp } from '@/context/AppContext';
import { Search } from 'lucide-react';

type Tab = 'FARMER' | 'REVIEWER' | 'BUYER';

export default function AdminUsers() {
  const { farmers, reviewers, mills } = useApp();
  const [tab, setTab] = useState<Tab>('FARMER');
  const [search, setSearch] = useState('');

  return (
    <DashboardLayout role="ADMIN">
      <h1 className="font-display text-3xl font-extrabold mb-1 animate-fade-up">User Management</h1>
      <p className="text-muted-foreground mb-8">Farmers, Reviewers, and Mills registered on the platform.</p>

      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div className="flex gap-2">
          {(['FARMER', 'REVIEWER', 'BUYER'] as Tab[]).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${tab === t ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-accent'}`}>
              {t === 'BUYER' ? 'Mills' : t + 's'}
            </button>
          ))}
        </div>
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search..." className="pl-9 w-[220px]" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      <Card>
        <CardContent className="p-0 overflow-x-auto">
          {tab === 'FARMER' && (
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b text-left text-xs text-muted-foreground uppercase">
                <tr><th className="p-4">Name</th><th className="p-4">Village / District</th><th className="p-4">Mobile</th><th className="p-4">Lots</th><th className="p-4">Earnings</th></tr>
              </thead>
              <tbody>
                {farmers.filter(f => f.name.toLowerCase().includes(search.toLowerCase())).map((f) => (
                  <tr key={f.id} className="border-b last:border-0 hover:bg-slate-50/50">
                    <td className="p-4 font-medium">{f.name}</td>
                    <td className="p-4 text-muted-foreground">{f.village}, {f.district}</td>
                    <td className="p-4 text-muted-foreground">{f.mobile}</td>
                    <td className="p-4">{f.totalLots}</td>
                    <td className="p-4 font-semibold">₹{f.totalEarnings.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {tab === 'REVIEWER' && (
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b text-left text-xs text-muted-foreground uppercase">
                <tr><th className="p-4">Name</th><th className="p-4">Region</th><th className="p-4">Rating</th><th className="p-4">Listings Created</th><th className="p-4">Mismatches</th></tr>
              </thead>
              <tbody>
                {reviewers.filter(r => r.name.toLowerCase().includes(search.toLowerCase())).map((r) => (
                  <tr key={r.id} className="border-b last:border-0 hover:bg-slate-50/50">
                    <td className="p-4 font-medium">{r.name}</td>
                    <td className="p-4 text-muted-foreground">{r.region}</td>
                    <td className="p-4">{r.rating.toFixed(1)} ★</td>
                    <td className="p-4">{r.totalListingsCreated}</td>
                    <td className="p-4">{r.totalMismatches > 3 ? <Badge variant="destructive">{r.totalMismatches}</Badge> : r.totalMismatches}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {tab === 'BUYER' && (
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b text-left text-xs text-muted-foreground uppercase">
                <tr><th className="p-4">Business</th><th className="p-4">Location</th><th className="p-4">Verification</th><th className="p-4">Bids</th><th className="p-4">Wins</th></tr>
              </thead>
              <tbody>
                {mills.filter(m => m.businessName.toLowerCase().includes(search.toLowerCase())).map((m) => (
                  <tr key={m.id} className="border-b last:border-0 hover:bg-slate-50/50">
                    <td className="p-4 font-medium">{m.businessName}</td>
                    <td className="p-4 text-muted-foreground">{m.location}</td>
                    <td className="p-4">{m.verified ? <Badge variant="success">Verified</Badge> : <Badge variant="warning">Pending</Badge>}</td>
                    <td className="p-4">{m.totalBids}</td>
                    <td className="p-4">{m.totalWins}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
