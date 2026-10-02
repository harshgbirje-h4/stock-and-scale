import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useApp } from '@/context/AppContext';
import { UserPlus, Search, Phone, MapPin } from 'lucide-react';

export default function ReviewerFarmers() {
  const { currentUser, farmers, addFarmer } = useApp();
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', mobile: '', village: '', district: '', state: 'Maharashtra' });
  const [justAdded, setJustAdded] = useState<string | null>(null);

  const myFarmers = farmers.filter((f) => f.registeredBy === currentUser?.id &&
    (f.name.toLowerCase().includes(search.toLowerCase()) || f.village.toLowerCase().includes(search.toLowerCase())));

  const handleSubmit = () => {
    if (!form.name || !form.mobile || !form.village || !currentUser) return;
    const f = addFarmer({ ...form, registeredBy: currentUser.id });
    setForm({ name: '', mobile: '', village: '', district: '', state: 'Maharashtra' });
    setShowForm(false);
    setJustAdded(f.id);
    setTimeout(() => setJustAdded(null), 4000);
  };

  return (
    <DashboardLayout role="REVIEWER">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold">Assigned Farmers</h1>
          <p className="text-muted-foreground mt-1">Register and manage the farmers you work with.</p>
        </div>
        <Button onClick={() => setShowForm((s) => !s)}>
          <UserPlus className="w-4 h-4 mr-2" /> {showForm ? 'Cancel' : 'Register New Farmer'}
        </Button>
      </div>

      {justAdded && (
        <div className="mb-6 bg-green-50 text-green-800 border border-green-200 rounded-lg p-4 text-sm">
          Farmer registered successfully. You can now create a listing for them.
        </div>
      )}

      {showForm && (
        <Card className="mb-6 border-primary/30">
          <CardHeader><CardTitle className="text-lg">New Farmer</CardTitle></CardHeader>
          <CardContent className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Full Name</label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Ramesh Patil" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Mobile Number</label>
              <Input value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} placeholder="98xxxxxxx" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Village</label>
              <Input value={form.village} onChange={(e) => setForm({ ...form, village: e.target.value })} placeholder="e.g. Lasalgaon" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">District</label>
              <Input value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} placeholder="e.g. Nashik" />
            </div>
            <div className="sm:col-span-2 flex justify-end pt-2">
              <Button onClick={handleSubmit} disabled={!form.name || !form.mobile || !form.village}>Register Farmer</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="relative max-w-sm mb-6">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search by name or village..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {myFarmers.map((f) => (
          <Card key={f.id} className="hover:shadow-md transition-all">
            <CardContent className="p-5 space-y-2">
              <p className="font-bold text-lg">{f.name}</p>
              <p className="text-sm text-muted-foreground flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> {f.mobile}</p>
              <p className="text-sm text-muted-foreground flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {f.village}, {f.district}</p>
              <div className="flex justify-between text-sm pt-2 border-t mt-2">
                <span>{f.totalLots} lots</span>
                <span className="font-semibold text-primary">₹{f.totalEarnings.toLocaleString('en-IN')} earned</span>
              </div>
            </CardContent>
          </Card>
        ))}
        {myFarmers.length === 0 && (
          <p className="text-sm text-muted-foreground col-span-full text-center py-12">No farmers found. Register one to get started.</p>
        )}
      </div>
    </DashboardLayout>
  );
}
