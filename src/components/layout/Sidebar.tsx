import { Link, useLocation } from "@/lib/router-compat";
import { cn } from "@/lib/utils";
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
  MapPinned,
  Cpu,
} from "lucide-react";

interface SidebarProps {
  role: "FARMER" | "GRADING_BOX" | "BUYER" | "ADMIN";
}

const MENUS = {
  FARMER: {
    label: "Farmer Menu",
    links: [
      { name: "My Dashboard", href: "/farmer/dashboard", icon: LayoutDashboard },
      { name: "Find Grading Box", href: "/farmer/find-box", icon: MapPinned },
      { name: "My Produce", href: "/farmer/produce", icon: Package },
      { name: "Transactions", href: "/farmer/transactions", icon: Receipt },
    ],
  },
  GRADING_BOX: {
    label: "Grading Box Menu",
    links: [
      { name: "Dashboard", href: "/reviewer/dashboard", icon: LayoutDashboard },
      { name: "Start Grading", href: "/reviewer/new-listing", icon: UserPlus },
      { name: "Published Lots", href: "/reviewer/listings", icon: ClipboardList },
    ],
  },
  BUYER: {
    label: "Mill Menu",
    links: [
      { name: "Dashboard", href: "/buyer/dashboard", icon: LayoutDashboard },
      { name: "Marketplace", href: "/marketplace", icon: Package },
      { name: "My Bids", href: "/buyer/my-bids", icon: Gavel },
      { name: "Orders & Contracts", href: "/buyer/orders", icon: Receipt },
    ],
  },
  ADMIN: {
    label: "Admin Console",
    links: [
      { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
      { name: "Audit Queue", href: "/admin/audit-queue", icon: ShieldAlert },
      { name: "Listings", href: "/admin/trades", icon: ClipboardList },
      { name: "Grading Boxes", href: "/admin/grading-boxes", icon: Cpu },
      { name: "Transactions", href: "/admin/orders", icon: Receipt },
      { name: "Ledger Verification", href: "/admin/ledger", icon: Link2 },
      { name: "Users", href: "/admin/users", icon: ShieldCheck },
    ],
  },
} as const;

import { useI18n } from '@/context/I18nContext';

export function SidebarNav({ role, onNavigate }: SidebarProps & { onNavigate?: () => void }) {
  const location = useLocation();
  const { t } = useI18n();
  const menu = MENUS[role];

  return (
    <nav className="space-y-1.5">
      <h2 className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
        {role === 'FARMER' ? t('farmer_menu') : menu.label}
      </h2>
      {menu.links.map((link) => {
        const active = location.pathname === link.href;
        
        // Match specific known links for translation, otherwise fallback to link.name
        let linkLabel: React.ReactNode = link.name;
        if (link.name === 'My Dashboard') linkLabel = t('my_dashboard');
        if (link.name === 'Find Grading Box') linkLabel = t('find_box');
        if (link.name === 'My Produce') linkLabel = t('my_produce');
        if (link.name === 'Transactions') linkLabel = t('transactions');

        return (
          <Link
            key={link.name}
            to={link.href}
            onClick={onNavigate}
            className={cn(
              "group relative flex items-center gap-3 overflow-hidden rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all duration-300",
              active
                ? "bg-field text-primary-foreground shadow-soft"
                : "text-muted-foreground hover:translate-x-1 hover:bg-primary-soft/60 hover:text-primary",
            )}
          >
            <span
              className={cn(
                "absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-harvest transition-all duration-300",
                active ? "opacity-100" : "opacity-0",
              )}
            />
            <link.icon
              className={cn(
                "h-4 w-4 transition-transform duration-300",
                active ? "" : "group-hover:scale-110",
              )}
            />
            {linkLabel}
          </Link>
        );
      })}
    </nav>
  );
}

export default function Sidebar({ role }: SidebarProps) {
  return (
    <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 flex-shrink-0 overflow-y-auto border-r border-border/70 bg-sidebar/60 py-6 pr-4 md:block">
      <SidebarNav role={role} />
    </aside>
  );
}
