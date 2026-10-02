import Navbar from '@/components/layout/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useApp, DEMO_ACCOUNTS } from '@/context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Tractor, ClipboardCheck, Landmark, ShieldCheck } from 'lucide-react';

const ROLE_META: Record<string, { icon: any; blurb: string; color: string }> = {
  REVIEWER: { icon: ClipboardCheck, blurb: 'Register farmers, weigh & grade produce, publish listings.', color: 'text-blue-600 bg-blue-50' },
  BUYER: { icon: Landmark, blurb: 'Browse verified lots and bid as a mill.', color: 'text-amber-600 bg-amber-50' },
  ADMIN: { icon: ShieldCheck, blurb: 'Audit mismatches, verify the ledger, oversee the platform.', color: 'text-purple-600 bg-purple-50' },
  FARMER: { icon: Tractor, blurb: 'View your produce, bids, and transaction history.', color: 'text-green-600 bg-green-50' },
};

const ROLE_HOME: Record<string, string> = {
  FARMER: '/farmer/dashboard',
  REVIEWER: '/reviewer/dashboard',
  BUYER: '/buyer/dashboard',
  ADMIN: '/admin/dashboard',
};

export default function Login() {
  const { login } = useApp();
  const navigate = useNavigate();

  const handleLogin = (userId: string, role: string) => {
    login(userId);
    navigate(ROLE_HOME[role]);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <div className="flex-1 container mx-auto px-4 py-16 max-w-3xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Demo Login</h1>
          <p className="text-slate-600">
            This is a prototype — pick a role to explore its dashboard. No password required.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {DEMO_ACCOUNTS.map((acc) => {
            const meta = ROLE_META[acc.role];
            const Icon = meta.icon;
            return (
              <Card key={acc.id} className="hover:shadow-md transition-all border-slate-200">
                <CardContent className="p-6 space-y-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${meta.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-lg text-slate-900">{acc.name}</p>
                    <p className="text-xs font-mono text-slate-400">{acc.email}</p>
                    <p className="text-sm text-slate-600 mt-2">{meta.blurb}</p>
                  </div>
                  <Button className="w-full" onClick={() => handleLogin(acc.id, acc.role)}>
                    Continue as {acc.role === 'BUYER' ? 'Mill' : acc.role.charAt(0) + acc.role.slice(1).toLowerCase()}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
