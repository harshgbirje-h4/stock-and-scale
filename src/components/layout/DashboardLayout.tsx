import React, { useState } from "react";
import Navbar from "./Navbar";
import Sidebar, { SidebarNav } from "./Sidebar";
import { Menu, X } from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
  role: "FARMER" | "GRADING_BOX" | "BUYER" | "ADMIN";
}

export default function DashboardLayout({ children, role }: DashboardLayoutProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-paper">
      <Navbar />

      <div className="container flex gap-0 md:gap-8">
        <Sidebar role={role} />

        <main className="min-w-0 flex-1 py-6 md:py-10">
          <div className="mb-4 md:hidden">
            <button
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-semibold shadow-soft"
            >
              <Menu className="h-4 w-4" /> Menu
            </button>
          </div>
          <div className="animate-fade-up">{children}</div>
        </main>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-foreground/40 backdrop-blur-sm animate-fade-in"
            onClick={() => setOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-72 animate-fade-in border-r border-border bg-sidebar p-5 shadow-lift">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-display text-lg font-extrabold">Navigation</span>
              <button onClick={() => setOpen(false)} aria-label="Close menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            <SidebarNav role={role} onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
