import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  UserPlus,
  ClipboardList,
  Gavel,
  ShieldCheck,
  Users,
  Package,
  Receipt,
  ShieldAlert,
  Link2,
} from 'lucide-react';

interface SidebarProps {
  role: 'FARMER' | 'REVIEWER' | 'BUYER' | 'ADMIN';
}

export default function Sidebar({ role }: SidebarProps) {
  const location = useLocation();

  const farmerLinks = [
    { name: 'My Dashboard', href: `/farmer/dashboard`, icon: LayoutDashboard },
    { name: 'My Produce', href: `/farmer/produce`, icon: Package },
    { name: 'Transactions', href: `/farmer/transactions`, icon: Receipt },
  ];

  const reviewerLinks = [
    { name: 'Dashboard', href: `/reviewer/dashboard`, icon: LayoutDashboard },
    { name: 'Farmers', href: `/reviewer/farmers`, icon: Users },
    { name: 'New Listing', href: `/reviewer/new-listing`, icon: UserPlus },
    { name: 'My Listings', href: `/reviewer/listings`, icon: ClipboardList },
  ];

  const buyerLinks = [
    { name: 'Dashboard', href: `/buyer/dashboard`, icon: LayoutDashboard },
    { name: 'Marketplace', href: `/marketplace`, icon: Package },
    { name: 'My Bids', href: `/buyer/my-bids`, icon: Gavel },
    { name: 'Orders & Contracts', href: `/buyer/orders`, icon: Receipt },
  ];

  const adminLinks = [
    { name: 'Dashboard', href: `/admin/dashboard`, icon: LayoutDashboard },
    { name: 'Audit Queue', href: `/admin/audit-queue`, icon: ShieldAlert },
    { name: 'Listings', href: `/admin/trades`, icon: ClipboardList },
    { name: 'Transactions', href: `/admin/orders`, icon: Receipt },
    { name: 'Ledger Verification', href: `/admin/ledger`, icon: Link2 },
    { name: 'Users', href: `/admin/users`, icon: ShieldCheck },
  ];

  const links = role === 'FARMER' ? farmerLinks
    : role === 'REVIEWER' ? reviewerLinks
    : role === 'BUYER' ? buyerLinks
    : adminLinks;

  return (
    <div className="w-64 flex-shrink-0 hidden md:block border-r bg-card h-[calc(100vh-4rem)] sticky top-16 overflow-y-auto">
      <div className="flex flex-col gap-2 p-4">
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-xs font-semibold tracking-tight text-muted-foreground uppercase">
            {role === 'FARMER' ? 'Farmer Menu' : role === 'REVIEWER' ? 'Reviewer Menu' : role === 'BUYER' ? 'Mill Menu' : 'Admin Console'}
          </h2>
          <div className="space-y-1">
            {links.map((link) => {
              const active = location.pathname === link.href;
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors',
                    active
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  )}
                >
                  <link.icon className="h-4 w-4" />
                  {link.name}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
