import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ScanEye, Gavel, ShieldCheck, Link2, Users, Tractor,
  ClipboardCheck, Landmark, CheckCircle2
} from 'lucide-react';

const WORKFLOW = [
  { label: 'Farmer', icon: Tractor, desc: 'Brings produce to a trusted local Reviewer.' },
  { label: 'Reviewer', icon: ClipboardCheck, desc: 'Weighs, photographs & grades on the farmer\'s behalf.' },
  { label: 'AI Verification', icon: ScanEye, desc: 'CV model cross-checks the manual grade.' },
  { label: 'MSP Floor', icon: Landmark, desc: 'Quality-adjusted floor price is calculated.' },
  { label: 'Mill Bidding', icon: Gavel, desc: 'Verified mills bid, never below the floor.' },
  { label: 'Secure Transaction', icon: ShieldCheck, desc: 'Tamper-evident ledger + digital contract.' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-50 pt-20 pb-28">
        <div className="container mx-auto px-4 md:px-8 flex flex-col-reverse md:flex-row items-center gap-12">
          <div className="flex-1 space-y-7 z-10">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-4 py-1.5 text-sm font-semibold">
              <ShieldCheck className="w-4 h-4" /> Regulated Farmer-to-Mill Marketplace
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-[1.1]">
              Fair Grading.<br />Fair Bidding.<br /><span className="text-primary">Fair Price.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 max-w-lg">
              A trusted farmer-to-mill marketplace powered by verified grading, competitive bidding, and quality-adjusted MSP protection.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link to="/login">
                <Button size="lg" className="h-12 px-8 text-base shadow-lg hover:shadow-xl transition-all">
                  Try the Demo <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/marketplace">
                <Button size="lg" variant="outline" className="h-12 px-8 text-base">
                  Browse Marketplace
                </Button>
              </Link>
            </div>
          </div>

          <div className="flex-1 relative z-10 w-full max-w-xl">
            <div className="relative rounded-2xl border-[8px] border-white shadow-2xl overflow-hidden aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1200&q=80"
                alt="Agricultural produce grading"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-green-50 to-transparent skew-x-12 translate-x-1/4 -z-10"></div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How It Works</h2>
            <p className="text-slate-600">
              Every lot moves through the same verified pipeline — from field to mill.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {WORKFLOW.map((step, i) => (
              <div key={step.label} className="relative">
                <Card className="h-full border-slate-200 hover:border-primary/40 hover:shadow-md transition-all">
                  <CardContent className="p-5 text-center flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <step.icon className="w-6 h-6" />
                    </div>
                    <p className="font-semibold text-sm text-slate-900">{i + 1}. {step.label}</p>
                    <p className="text-xs text-slate-500 leading-snug">{step.desc}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For each role */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-8 grid md:grid-cols-3 gap-8">
          <Card className="border-slate-200">
            <CardContent className="p-8 space-y-3">
              <Tractor className="w-8 h-8 text-primary" />
              <h3 className="text-xl font-bold">For Farmers</h3>
              <p className="text-sm text-slate-600">
                No app to learn. Your Reviewer handles listing and grading — you just track your produce, bids, and payouts.
              </p>
            </CardContent>
          </Card>
          <Card className="border-slate-200">
            <CardContent className="p-8 space-y-3">
              <ClipboardCheck className="w-8 h-8 text-primary" />
              <h3 className="text-xl font-bold">For Reviewers</h3>
              <p className="text-sm text-slate-600">
                A guided, mobile-first intake flow: weigh, photograph, grade, and publish — with AI cross-verification at every step.
              </p>
            </CardContent>
          </Card>
          <Card className="border-slate-200">
            <CardContent className="p-8 space-y-3">
              <Landmark className="w-8 h-8 text-primary" />
              <h3 className="text-xl font-bold">For Mills</h3>
              <p className="text-sm text-slate-600">
                Bid with confidence on verified, quality-scored lots — every bid protected by a quality-adjusted MSP floor.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Trust features */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 md:px-8 grid md:grid-cols-3 gap-10">
          <div className="space-y-3">
            <ScanEye className="w-8 h-8" />
            <h3 className="text-lg font-bold">AI Quality Verification</h3>
            <p className="text-sm text-primary-foreground/80">
              Every manual grade is cross-checked by a CV model. Mismatches beyond tolerance are automatically flagged for audit.
            </p>
          </div>
          <div className="space-y-3">
            <ShieldCheck className="w-8 h-8" />
            <h3 className="text-lg font-bold">Anti-Fraud by Design</h3>
            <p className="text-sm text-primary-foreground/80">
              Random spot re-grading and a dedicated Admin audit queue keep grading honest and reviewers accountable.
            </p>
          </div>
          <div className="space-y-3">
            <Link2 className="w-8 h-8" />
            <h3 className="text-lg font-bold">Tamper-Evident Transactions</h3>
            <p className="text-sm text-primary-foreground/80">
              Every completed sale is chained with a real SHA-256 ledger hash, with a digital contract and bill generated automatically.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8 text-center max-w-xl mx-auto space-y-6">
          <Users className="w-10 h-10 text-primary mx-auto" />
          <h2 className="text-3xl font-bold text-slate-900">See it end-to-end</h2>
          <p className="text-slate-600">
            Log in as a demo Reviewer, Mill, Farmer, or Admin and walk through the full grading-to-transaction journey.
          </p>
          <Link to="/login">
            <Button size="lg" className="h-12 px-8">
              <CheckCircle2 className="mr-2 w-5 h-5" /> Explore Demo Accounts
            </Button>
          </Link>
        </div>
      </section>

      <footer className="border-t py-8 bg-slate-50 text-center text-sm text-slate-500">
        Stock &amp; Scale — Prototype build for demonstration purposes. Not a production system.
      </footer>
    </div>
  );
}
