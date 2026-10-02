import { useEffect, useState } from "react";
import { Link, useNavigate } from "@/lib/router-compat";
import { Scale, LogOut, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import NotificationCenter from "./NotificationCenter";
import { useApp } from "@/context/AppContext";
import { LanguageCode, useI18n } from "@/context/I18nContext";
import { cn } from "@/lib/utils";

const ROLE_HOME: Record<string, string> = {
  FARMER: "/farmer/dashboard",
  GRADING_BOX: "/reviewer/dashboard",
  BUYER: "/buyer/dashboard",
  ADMIN: "/admin/dashboard",
};

export default function Navbar() {
  const { currentUser, logout } = useApp();
  const { language, setLanguage, t } = useI18n();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled ? "glass border-b border-border/70 shadow-soft" : "border-b border-transparent",
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        <Link
          to={currentUser ? ROLE_HOME[currentUser.role] : "/"}
          className="group flex items-center gap-2.5"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-field text-primary-foreground shadow-soft transition-transform duration-300 group-hover:rotate-6">
            <Scale className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-extrabold tracking-tight">
            Stock<span className="text-primary">&amp;</span>Scale
          </span>
        </Link>

        <div className="hidden items-center gap-3 sm:flex">
          <select
            aria-label={t("language")}
            className="h-9 rounded-lg border border-border bg-card px-2 text-xs font-semibold"
            value={language}
            onChange={(e) => setLanguage(e.target.value as LanguageCode)}
          >
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
            <option value="mr">मराठी</option>
          </select>
          {currentUser ? (
            <>
              <NotificationCenter />
              <div className="hidden flex-col items-end leading-tight sm:flex">
                <span className="text-sm font-semibold">{currentUser.name}</span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                  {currentUser.role}
                </span>
              </div>
              <Button variant="outline" size="icon" onClick={handleLogout} title="Log out">
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <>
              <Link to="/marketplace">
                <Button variant="ghost">{t("marketplace")}</Button>
              </Link>
              <Link to="/login">
                <Button variant="hero">{t("login")}</Button>
              </Link>
            </>
          )}
        </div>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border sm:hidden"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="glass animate-fade-in border-t border-border/70 sm:hidden">
          <div className="container flex flex-col gap-2 py-4">
            {currentUser ? (
              <>
                <select
                  aria-label={t("language")}
                  className="h-10 rounded-lg border border-border bg-card px-3 text-sm font-semibold"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                >
                  <option value="en">English</option>
                  <option value="hi">हिंदी</option>
                  <option value="mr">मराठी</option>
                </select>
                <div className="px-1 pb-2">
                  <p className="text-sm font-semibold">{currentUser.name}</p>
                  <p className="text-xs uppercase tracking-wider text-primary">
                    {currentUser.role}
                  </p>
                </div>
                <Button variant="outline" onClick={handleLogout}>
                  <LogOut className="h-4 w-4" /> {t("logout")}
                </Button>
              </>
            ) : (
              <>
                <select
                  aria-label={t("language")}
                  className="h-10 rounded-lg border border-border bg-card px-3 text-sm font-semibold"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                >
                  <option value="en">English</option>
                  <option value="hi">हिंदी</option>
                  <option value="mr">मराठी</option>
                </select>
                <Link to="/marketplace" onClick={() => setMenuOpen(false)}>
                  <Button variant="outline" className="w-full">
                    {t("marketplace")}
                  </Button>
                </Link>
                <Link to="/login" onClick={() => setMenuOpen(false)}>
                  <Button variant="hero" className="w-full">
                    {t("login")}
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
