import Navbar from '@/components/layout/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useApp, DEMO_ACCOUNTS } from '@/context/AppContext';
import { useNavigate } from '@/lib/router-compat';
import { Tractor, Landmark, ShieldCheck, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const ROLE_META: Record<
  string,
  { icon: typeof Tractor; blurb: string; tone: string; badge: string }
> = {
  BUYER: {
    icon: Landmark,
    blurb: "Browse verified lots, bid, negotiate, purchase and track orders.",
    tone: "bg-harvest/20 text-harvest-foreground",
    badge: "harvest",
  },
  ADMIN: {
    icon: ShieldCheck,
    blurb: "Monitor users, auctions, orders, analytics and Grading Box health.",
    tone: "bg-secondary text-secondary-foreground",
    badge: "secondary",
  },
  FARMER: {
    icon: Tractor,
    blurb: "Find Grading Boxes, grade produce, publish listings and track sales.",
    tone: "bg-primary-soft text-primary",
    badge: "soft",
  },
};

const ROLE_HOME: Record<string, string> = {
  FARMER: "/farmer/dashboard",
  GRADING_BOX: "/reviewer/dashboard",
  BUYER: "/buyer/dashboard",
  ADMIN: "/admin/dashboard",
};

export default function Login() {
  const { login } = useApp();
  const navigate = useNavigate();

  const handleLogin = (userId: string, role: string) => {
    login(userId);
    navigate(ROLE_HOME[role]);
  };

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Navbar />
      <div className="grain relative flex-1 py-16">
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
          aria-hidden
        />
        <div className="container relative z-10 max-w-4xl">
          <div className="mb-12 text-center animate-fade-up">
            <Badge variant="soft" className="mb-4">
              Prototype access
            </Badge>
            <h1 className="font-display text-4xl font-extrabold md:text-5xl">Choose your role</h1>
            <p className="mx-auto mt-3 max-w-md text-muted-foreground">
              Pick a demo account to explore its dashboard end-to-end. No password required.
            </p>
          </div>

          <div className="grid gap-5 stagger-children sm:grid-cols-2">
            {DEMO_ACCOUNTS.map((acc) => {
              const meta = ROLE_META[acc.role];
              const Icon = meta.icon;
              return (
                <Card key={acc.id} className="hover-lift group border-border/70">
                  <CardContent className="space-y-4 p-6">
                    <div className="flex items-start justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:-rotate-6 ${meta.tone}`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <Badge variant="outline">{acc.role === "BUYER" ? "BUYER" : acc.role}</Badge>
                    </div>
                    <div>
                      <p className="font-display text-lg font-bold">{acc.name}</p>
                      <p className="font-mono text-xs text-muted-foreground">{acc.email}</p>
                      <p className="mt-2 text-sm text-muted-foreground">{meta.blurb}</p>
                    </div>
                    <Button
                      className="w-full"
                      variant="hero"
                      onClick={() => handleLogin(acc.id, acc.role)}
                    >
                      Continue as{" "}
                      {acc.role === "BUYER"
                        ? "Buyer"
                        : acc.role.charAt(0) + acc.role.slice(1).toLowerCase()}
                      <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
