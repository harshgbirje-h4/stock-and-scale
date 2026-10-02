import Navbar from "@/components/layout/Navbar";
import { useI18n } from '@/context/I18nContext';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/lib/router-compat";
import heroImage from "@/assets/hero-grading.jpg";
import {
  ArrowRight,
  ScanEye,
  Gavel,
  ShieldCheck,
  Link2,
  Users,
  Tractor,
  ClipboardCheck,
  Landmark,
  CheckCircle2,
  TrendingUp,
  Sparkles,
} from "lucide-react";

const WORKFLOW = [
  { label: "Farmer", icon: Tractor, desc: "Brings produce to a trusted local Reviewer." },
  {
    label: "Reviewer",
    icon: ClipboardCheck,
    desc: "Weighs, photographs & grades on the farmer's behalf.",
  },
  { label: "AI Verification", icon: ScanEye, desc: "CV model cross-checks the manual grade." },
  { label: "MSP Floor", icon: Landmark, desc: "Quality-adjusted floor price is calculated." },
  { label: "Mill Bidding", icon: Gavel, desc: "Verified mills bid, never below the floor." },
  {
    label: "Secure Transaction",
    icon: ShieldCheck,
    desc: "Tamper-evident ledger + digital contract.",
  },
];

const STATS = [
  { value: "100%", label: "Lots AI cross-verified" },
  { value: "MSP+", label: "Quality-adjusted floor price" },
  { value: "SHA-256", label: "Chained trade records" },
  { value: "4", label: "Roles, one pipeline" },
];

const TICKER = [
  "Wheat · Grade A · ₹24.80/kg",
  "Soybean · Grade B · ₹41.20/kg",
  "Paddy · Grade A · ₹22.15/kg",
  "Maize · Grade B · ₹19.60/kg",
  "Gram · Grade A · ₹58.40/kg",
  "Cotton · Grade C · ₹63.10/kg",
];

const ROLES = [
  {
    icon: Tractor,
    title: "For Farmers",
    body: "No app to learn. Your Reviewer handles listing and grading — you just track your produce, bids, and payouts.",
  },
  {
    icon: ClipboardCheck,
    title: "For Reviewers",
    body: "A guided, mobile-first intake flow: weigh, photograph, grade, and publish — with AI cross-verification at every step.",
  },
  {
    icon: Landmark,
    title: "For Mills",
    body: "Bid with confidence on verified, quality-scored lots — every bid protected by a quality-adjusted MSP floor.",
  },
];

const TRUST = [
  {
    icon: ScanEye,
    title: "AI Quality Verification",
    body: "Every manual grade is cross-checked by a CV model. Mismatches beyond tolerance are automatically flagged for audit.",
  },
  {
    icon: ShieldCheck,
    title: "Anti-Fraud by Design",
    body: "Random spot re-grading and a dedicated Admin audit queue keep grading honest and reviewers accountable.",
  },
  {
    icon: Link2,
    title: "Tamper-Evident Transactions",
    body: "Every completed sale is chained with a real SHA-256 ledger hash, with a digital contract and bill generated automatically.",
  },
];

export default function LandingPage() {
  const { t } = useI18n();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      {/* Hero */}
      <section className="grain relative overflow-hidden bg-paper pb-24 pt-16 md:pt-24">
        <div
          className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-primary/15 blur-3xl animate-float"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-40 -left-24 h-[360px] w-[360px] rounded-full bg-harvest/20 blur-3xl animate-float"
          style={{ animationDelay: "1.5s" }}
          aria-hidden
        />

        <div className="container relative z-10 flex flex-col-reverse items-center gap-14 md:flex-row">
          <div className="flex-1 space-y-7 animate-fade-up">
            <Badge variant="soft" className="px-4 py-1.5 text-sm">
              <ShieldCheck className="h-4 w-4" /> Regulated Farmer-to-Mill Marketplace
            </Badge>
            <h1 className="font-display text-5xl font-extrabold leading-[1.05] md:text-7xl">
              {t('hero_fair_grading')}
              <br />
              {t('hero_fair_bidding')}
              <br />
              <span className="text-field-gradient">{t('hero_fair_price')}</span>
            </h1>
            <p className="max-w-lg text-lg text-muted-foreground md:text-xl">
              {t('hero_subtitle')}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link to="/login">
                <Button size="lg" variant="hero" className="group">
                  {t('login')}
                  <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/marketplace">
                <Button size="lg" variant="outline">
                  {t('marketplace_title')}
                </Button>
              </Link>
            </div>

            <div className="flex items-center gap-2 pt-2 text-sm text-muted-foreground">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
              </span>
              Live auctions running now
            </div>
          </div>

          <div className="relative w-full max-w-xl flex-1 animate-scale-in">
            <div className="relative overflow-hidden rounded-[2rem] border-8 border-card shadow-lift">
              <img
                src={heroImage}
                alt="A reviewer weighing and inspecting freshly harvested grain at a collection centre"
                width={1280}
                height={960}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <Card className="absolute -bottom-6 -left-4 w-56 animate-fade-up border-primary/20 backdrop-blur md:-left-10">
              <CardContent className="flex items-center gap-3 p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <ScanEye className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold">Grade A verified</p>
                  <p className="text-xs text-muted-foreground">AI confidence 94%</p>
                </div>
              </CardContent>
            </Card>

            <Card
              className="absolute top-8 w-48 animate-fade-up border-harvest/30 right-2 md:-right-6"
              style={{ animationDelay: "0.3s" }}
            >
              <CardContent className="flex items-center gap-3 p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-harvest/20 text-harvest-foreground">
                  <TrendingUp className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold">₹24.80/kg</p>
                  <p className="text-xs text-muted-foreground">Top mill bid</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Ticker */}
      <div className="overflow-hidden border-y border-border/70 bg-field py-3 text-primary-foreground">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...TICKER, ...TICKER].map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-2 font-mono text-sm tracking-tight opacity-90"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Stats */}
      <section className="border-b border-border/70 bg-background py-14">
        <div className="container grid grid-cols-2 gap-6 stagger-children md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-3xl font-extrabold text-primary md:text-4xl">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-background py-24">
        <div className="container">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <Badge variant="soft" className="mb-4">
              The pipeline
            </Badge>
            <h2 className="font-display text-3xl font-extrabold md:text-5xl">How It Works</h2>
            <p className="mt-4 text-muted-foreground">
              Every lot moves through the same verified pipeline — from field to mill.
            </p>
          </div>

          <div className="relative grid grid-cols-2 gap-4 stagger-children md:grid-cols-6">
            <div
              className="pointer-events-none absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent md:block"
              aria-hidden
            />
            {WORKFLOW.map((step, i) => (
              <Card key={step.label} className="hover-lift h-full border-border/70">
                <CardContent className="flex flex-col items-center gap-3 p-5 text-center">
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                    <step.icon className="h-6 w-6" />
                    <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-harvest text-[10px] font-bold text-harvest-foreground">
                      {i + 1}
                    </span>
                  </div>
                  <p className="text-sm font-bold">{step.label}</p>
                  <p className="text-xs leading-snug text-muted-foreground">{step.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="bg-paper py-24">
        <div className="container grid gap-8 stagger-children md:grid-cols-3">
          {ROLES.map((role) => (
            <Card key={role.title} className="hover-lift group overflow-hidden">
              <CardContent className="space-y-3 p-8">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary transition-transform duration-300 group-hover:-rotate-6">
                  <role.icon className="h-6 w-6" />
                </span>
                <h3 className="font-display text-xl font-bold">{role.title}</h3>
                <p className="text-sm text-muted-foreground">{role.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Trust */}
      <section className="grain relative overflow-hidden bg-field py-24 text-primary-foreground">
        <div className="container relative z-10 grid gap-10 stagger-children md:grid-cols-3">
          {TRUST.map((t) => (
            <div key={t.title} className="space-y-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-foreground/15">
                <t.icon className="h-6 w-6" />
              </span>
              <h3 className="font-display text-lg font-bold">{t.title}</h3>
              <p className="text-sm text-primary-foreground/80">{t.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-background py-24">
        <div className="container">
          <Card className="mx-auto max-w-3xl border-primary/20 text-center shadow-lift">
            <CardContent className="space-y-6 p-12">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                <Users className="h-7 w-7" />
              </span>
              <h2 className="font-display text-3xl font-extrabold md:text-4xl">See it end-to-end</h2>
              <p className="mx-auto max-w-md text-muted-foreground">
                Log in as a demo Reviewer, Mill, Farmer, or Admin and walk through the full
                grading-to-transaction journey.
              </p>
              <Link to="/login">
                <Button size="lg" variant="hero">
                  <CheckCircle2 /> Explore Demo Accounts
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="border-t border-border/70 bg-paper py-10">
        <div className="container flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
          <span className="font-display text-base font-extrabold text-foreground">
            Stock<span className="text-primary">&amp;</span>Scale
          </span>
          <span>Prototype build for demonstration purposes. Not a production system.</span>
        </div>
      </footer>
    </div>
  );
}
