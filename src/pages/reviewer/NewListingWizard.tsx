import { useEffect, useMemo, useState } from 'react';
import { RadioTower, Droplets } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { useApp } from '@/context/AppContext';
import { useI18n } from '@/context/I18nContext';
import { Grade } from '@/lib/types';
import { useNavigate } from '@/lib/router-compat';
import { CalendarDays, Camera, CheckCircle2, Cpu, Fingerprint, Gauge, PackageCheck, ScanEye, ShieldCheck, Sparkles, Weight } from 'lucide-react';

// Removed static STEPS, built dynamically in component

// analysisSteps moved inside component

export default function NewListingWizard() {
  const { currentUser, farmers, commodities, gradingBoxes, createListing } = useApp();
  const { t } = useI18n();
  const STEPS = [t('step_welcome'), t('step_fingerprint'), t('step_details'), t('step_yield'), t('step_sample'), t('step_analysis'), t('step_report'), t('step_grade'), t('step_trade'), t('step_publish')];
  const analysisSteps = [t('an_s1'), t('an_s2'), t('an_s3'), t('an_s4'), t('an_s5'), t('an_s6'), t('an_s7')];
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [farmerId, setFarmerId] = useState(currentUser?.role === 'FARMER' ? currentUser.id : farmers[0]?.id ?? '');
  const [commodityId, setCommodityId] = useState(commodities[0]?.id ?? '');
  const [location, setLocation] = useState('');
  const [quantityKg, setQuantityKg] = useState('1000');
  const [tradeType, setTradeType] = useState<'AUCTION' | 'NEGOTIATION' | 'DIRECT'>('AUCTION');
  const [bidStartDate, setBidStartDate] = useState(new Date().toISOString().slice(0, 10));
  const [bidEndDate, setBidEndDate] = useState(new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10));
  const [fixedPrice, setFixedPrice] = useState('25');
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [createdListingId, setCreatedListingId] = useState<string | null>(null);

  const selectedBoxId = typeof window !== 'undefined' ? sessionStorage.getItem('selectedGradingBoxId') : null;
  const gradingBox = gradingBoxes.find((box) => box.id === selectedBoxId) ?? gradingBoxes[0];
  const farmer = farmers.find((f) => f.id === farmerId) ?? farmers[0];
  const commodity = commodities.find((c) => c.id === commodityId) ?? commodities[0];

  useEffect(() => {
    if (farmer && !location) setLocation(`${farmer.village}, ${farmer.district}`);
  }, [farmer, location]);

  useEffect(() => {
    if (step !== 1) return;
    const timer = window.setTimeout(() => setStep(2), 1700);
    return () => window.clearTimeout(timer);
  }, [step]);

  useEffect(() => {
    if (step !== 5) return;
    setAnalysisProgress(0);
    const timer = window.setInterval(() => {
      setAnalysisProgress((value) => {
        if (value >= 100) {
          window.clearInterval(timer);
          window.setTimeout(() => setStep(6), 450);
          return 100;
        }
        return value + 12.5;
      });
    }, 380);
    return () => window.clearInterval(timer);
  }, [step]);

  const report = useMemo(() => {
    const qty = Number(quantityKg) || 1000;
    const seed = `${commodityId}-${qty}-${farmerId}`;
    const score = 82 + (seed.length % 12);
    const grade: Grade = score >= 88 ? 'A' : score >= 76 ? 'B' : 'C';
    return {
      grade,
      score,
      sampleWeight: Math.max(2.5, Math.round(qty * 0.02 * 10) / 10),
      moisture: grade === 'A' ? 11.4 : grade === 'B' ? 13.2 : 15.8,
      size: grade === 'A' ? '55 mm' : grade === 'B' ? '46 mm' : 'Mixed',
      visualQuality: grade === 'A' ? 'Excellent' : grade === 'B' ? 'Good' : 'Fair',
      defectLevel: grade === 'A' ? 'Low' : grade === 'B' ? 'Moderate' : 'High',
      shelfLife: grade === 'A' ? '12 days' : grade === 'B' ? '8 days' : '5 days',
    };
  }, [commodityId, farmerId, quantityKg]);

  const publish = () => {
    const listing = createListing({
      farmerId: farmer.id,
      gradingBoxId: gradingBox.id,
      commodityId: commodity.id,
      quantityKg: Number(quantityKg) || 1000,
      location,
      tradeType,
      bidStartDate,
      fixedPrice: Number(fixedPrice) || undefined,
      photos: [commodity.imageQuery],
    });
    setCreatedListingId(listing.id);
    setStep(9);
  };

  const next = () => setStep((s) => Math.min(STEPS.length - 1, s + 1));

  return (
    <div className="min-h-screen w-full bg-zinc-950 flex flex-col items-center justify-center p-4 sm:p-8 overflow-hidden font-sans">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-700 via-zinc-900 to-black pointer-events-none"></div>
      
      {/* Hardware Box Outer Bezel */}
      <div className="relative w-full max-w-5xl aspect-[4/3] max-h-[90vh] rounded-3xl bg-gradient-to-b from-zinc-300 via-zinc-400 to-zinc-500 p-4 sm:p-8 shadow-[0_35px_60px_-15px_rgba(0,0,0,1),inset_0_2px_4px_rgba(255,255,255,0.8),inset_0_-4px_12px_rgba(0,0,0,0.8)] border border-zinc-400 flex flex-col z-10">
        
        {/* Hardware Screws */}
        <div className="absolute top-4 left-4 w-4 h-4 rounded-full bg-zinc-400 shadow-[inset_1px_1px_2px_rgba(255,255,255,0.5),inset_-1px_-1px_2px_rgba(0,0,0,0.5)] border border-zinc-500 hidden sm:block">
          <div className="w-full h-full rotate-45 border-t border-zinc-600 opacity-50"></div>
        </div>
        <div className="absolute top-4 right-4 w-4 h-4 rounded-full bg-zinc-400 shadow-[inset_1px_1px_2px_rgba(255,255,255,0.5),inset_-1px_-1px_2px_rgba(0,0,0,0.5)] border border-zinc-500 hidden sm:block">
          <div className="w-full h-full -rotate-12 border-t border-zinc-600 opacity-50"></div>
        </div>
        <div className="absolute bottom-4 left-4 w-4 h-4 rounded-full bg-zinc-400 shadow-[inset_1px_1px_2px_rgba(255,255,255,0.5),inset_-1px_-1px_2px_rgba(0,0,0,0.5)] border border-zinc-500 hidden sm:block">
          <div className="w-full h-full rotate-90 border-t border-zinc-600 opacity-50"></div>
        </div>
        <div className="absolute bottom-4 right-4 w-4 h-4 rounded-full bg-zinc-400 shadow-[inset_1px_1px_2px_rgba(255,255,255,0.5),inset_-1px_-1px_2px_rgba(0,0,0,0.5)] border border-zinc-500 hidden sm:block">
          <div className="w-full h-full -rotate-45 border-t border-zinc-600 opacity-50"></div>
        </div>
        
        {/* Hardware Logos/Labels */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-zinc-700 font-extrabold tracking-widest text-[10px] sm:text-xs uppercase opacity-70">Stock & Scale KIOSK v2.1</div>

        {/* Status LED */}
        <div className="absolute bottom-3 right-8 w-3 h-3 rounded-full bg-green-500 shadow-[0_0_12px_#22c55e,inset_1px_1px_2px_rgba(255,255,255,0.8)] border border-green-600 animate-pulse hidden sm:block"></div>

        {/* Screen Inner Bezel */}
        <div className="relative flex-1 w-full h-full rounded-xl bg-black shadow-[0_0_0_4px_#27272a,inset_0_0_30px_rgba(0,0,0,1)] overflow-hidden">
          
          {/* Actual Screen UI (Light Mode - Sky Blue) */}
          <div className="h-full w-full bg-sky-50 text-slate-900 overflow-y-auto flex flex-col font-sans custom-scrollbar relative z-10">
            <header className="flex-none flex items-center justify-between border-b border-slate-200 bg-white/80 backdrop-blur px-4 sm:px-6 py-4 shadow-sm z-50">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-xl border border-primary/20"><Cpu className="h-5 w-5 sm:h-6 sm:w-6 text-primary" /></div>
                <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-800">{gradingBox.name}</span>
              </div>
              <div className="hidden lg:flex items-center gap-4 text-xs font-mono font-bold text-slate-500 bg-slate-100 px-4 py-2 rounded-full border border-slate-200 shadow-inner">
                <div className="flex items-center gap-1.5"><Camera className="h-4 w-4 text-emerald-600" /> CAM</div>
                <div className="w-1 h-1 rounded-full bg-slate-300" />
                <div className="flex items-center gap-1.5"><Weight className="h-4 w-4 text-emerald-600" /> SCALE</div>
                <div className="w-1 h-1 rounded-full bg-slate-300" />
                <div className="flex items-center gap-1.5"><Droplets className="h-4 w-4 text-emerald-600" /> SENSORS</div>
                <div className="w-1 h-1 rounded-full bg-slate-300" />
                <div className="flex items-center gap-1.5"><Sparkles className="h-4 w-4 text-blue-500" /> AI</div>
                <div className="w-1 h-1 rounded-full bg-slate-300" />
                <div className="flex items-center gap-1.5"><RadioTower className="h-4 w-4 text-emerald-600 animate-pulse" /> 5G</div>
              </div>
            </header>
            
            <main className="flex-1 overflow-y-auto p-4 sm:p-8 relative flex flex-col justify-center">
              {/* Subtle scanline overlay for screen effect */}
              <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(255,255,255,0),rgba(255,255,255,0)_50%,rgba(0,0,0,0.03)_50%,rgba(0,0,0,0.03))] bg-[length:100%_4px] opacity-20 z-50"></div>
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Badge variant="soft" className="mb-3"><Cpu className="h-3.5 w-3.5" /> {gradingBox.name}</Badge>
            <h1 className="font-display text-3xl font-extrabold">{t('wizard_title')}</h1>
            <p className="text-sm text-muted-foreground">{gradingBox.location} · {t('wizard_camera')} {gradingBox.cameraHealth}% · {t('wizard_sensors')} {gradingBox.sensorHealth}%</p>
          </div>
          <div className="flex max-w-full gap-1 overflow-x-auto">
            {STEPS.map((label, index) => (
              <span key={label} className={`h-2 w-10 rounded-full ${index <= step ? 'bg-primary' : 'bg-muted'}`} title={label} />
            ))}
          </div>
        </div>

        <Card className="overflow-hidden border-primary/20 shadow-lift">
          <CardContent className="min-h-[560px] p-0">
            {step === 0 && (
              <div className="grid min-h-[560px] place-items-center bg-field p-8 text-center text-primary-foreground">
                <div className="max-w-2xl space-y-6">
                  <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-primary-foreground/15"><Sparkles className="h-10 w-10" /></span>
                  <h2 className="font-display text-5xl font-extrabold">{t('welcome_title')}</h2>
                  <p className="text-lg text-primary-foreground/80">{t('welcome_desc')}</p>
                  <Button size="lg" variant="secondary" onClick={next}><Fingerprint className="h-5 w-5" /> {t('start_grading_btn')}</Button>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="grid min-h-[560px] place-items-center p-8 text-center">
                <div className="space-y-6">
                  <div className="mx-auto grid h-36 w-36 place-items-center rounded-full border-8 border-primary/20 bg-primary-soft text-primary animate-pulse">
                    <Fingerprint className="h-20 w-20" />
                  </div>
                  <h2 className="font-display text-3xl font-extrabold">{t('fingerprint_title')}</h2>
                  <p className="text-muted-foreground">{t('fingerprint_desc')}</p>
                  <Progress value={78} />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8 p-8">
                <div><h2 className="font-display text-3xl font-extrabold">{t('details_title')}</h2><p className="text-muted-foreground">{t('details_desc')}</p></div>
                <div className="grid gap-5 md:grid-cols-2">
                  <label className="space-y-2 text-sm font-semibold">{t('farmer_fpo')}<select className="h-11 w-full rounded-lg border bg-card px-3" value={farmerId} onChange={(e) => setFarmerId(e.target.value)}>{farmers.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}</select></label>
                  <label className="space-y-2 text-sm font-semibold">{t('crop_commodity')}<select className="h-11 w-full rounded-lg border bg-card px-3" value={commodityId} onChange={(e) => setCommodityId(e.target.value)}>{commodities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
                  <label className="space-y-2 text-sm font-semibold md:col-span-2">{t('location')}<Input value={location} onChange={(e) => setLocation(e.target.value)} /></label>
                </div>
                <Button size="lg" onClick={next}>{t('confirm_details')}</Button>
              </div>
            )}

            {step === 3 && (
              <div className="grid gap-8 p-8 md:grid-cols-[0.8fr_1.2fr]">
                <div><h2 className="font-display text-3xl font-extrabold">{t('yield_title')}</h2><p className="mt-2 text-muted-foreground">{t('yield_desc')}</p></div>
                <div className="space-y-4">
                  <Input className="h-20 text-4xl font-extrabold" type="number" value={quantityKg} onChange={(e) => setQuantityKg(e.target.value)} />
                  <p className="text-sm text-muted-foreground">{t('kg_available')}</p>
                  <Button size="lg" onClick={next}>{t('continue_sample')}</Button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="grid gap-8 p-8 lg:grid-cols-[1fr_0.9fr]">
                <div className="relative min-h-[420px] rounded-2xl border bg-muted/40 p-8">
                  <div className="absolute left-1/2 top-8 h-20 w-32 -translate-x-1/2 rounded-xl border bg-card text-center text-xs font-bold leading-20"><Camera className="mx-auto mt-4 h-8 w-8 text-primary" /> Camera</div>
                  <div className="absolute bottom-12 left-1/2 grid h-48 w-72 -translate-x-1/2 place-items-center rounded-2xl border-4 border-primary/30 bg-card shadow-soft">
                    <div className="grid h-28 w-48 place-items-center rounded-xl bg-harvest/25 text-center font-bold text-harvest-foreground">{commodity.name} Sample<br /><span className="text-xs">Detected</span></div>
                  </div>
                  <div className="absolute left-8 top-1/2 rounded-lg bg-primary-soft p-3 text-primary"><Gauge className="h-8 w-8" /></div>
                  <div className="absolute right-8 top-1/2 rounded-lg bg-info/10 p-3 text-info"><Weight className="h-8 w-8" /></div>
                </div>
                <div className="space-y-5 self-center">
                  <Badge variant="success"><CheckCircle2 className="h-3.5 w-3.5" /> {t('sample_detected')}</Badge>
                  <h2 className="font-display text-3xl font-extrabold">{t('sample_title')}</h2>
                  <p className="text-muted-foreground">{t('sample_desc')}</p>
                  <Button size="lg" onClick={next}><ScanEye className="h-5 w-5" /> {t('start_analysis')}</Button>
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-8 p-8">
                <div><h2 className="font-display text-3xl font-extrabold">{t('analysis_title')}</h2><p className="text-muted-foreground">{t('analysis_desc')}</p></div>
                <Progress value={analysisProgress} />
                <div className="grid gap-3 md:grid-cols-2">
                  {analysisSteps.map((label, index) => {
                    const done = analysisProgress >= ((index + 1) / analysisSteps.length) * 100;
                    return <div key={label} className={`flex items-center gap-3 rounded-lg border p-4 ${done ? 'bg-primary-soft text-primary' : 'bg-card text-muted-foreground'}`}><CheckCircle2 className="h-5 w-5" /> <span className="font-semibold">{label}</span></div>;
                  })}
                </div>
              </div>
            )}

            {(step === 6 || step === 7) && (
              <div className="space-y-8 p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div><h2 className="font-display text-3xl font-extrabold">{t('report_title')}</h2><p className="text-muted-foreground">{t('report_desc')} {gradingBox.name}.</p></div>
                  <Badge variant="success"><ShieldCheck className="h-3.5 w-3.5" /> AI + IoT Verified</Badge>
                </div>
                <div className="grid gap-4 md:grid-cols-4">
                  <div className="rounded-xl bg-field p-6 text-primary-foreground md:col-span-1"><p className="text-sm opacity-80">{t('final_grade')}</p><p className="font-display text-7xl font-extrabold">{report.grade}</p><p className="text-sm opacity-80">{t('score')} {report.score}/100</p></div>
                  {[
                    [t('sample_weight'), `${report.sampleWeight} kg`],
                    [t('moisture'), `${report.moisture}%`],
                    [t('avg_size'), report.size],
                    [t('visual_quality'), report.visualQuality],
                    [t('defect_level'), report.defectLevel],
                    [t('shelf_life'), report.shelfLife],
                  ].map(([label, value]) => <div key={label} className="rounded-xl border bg-card p-5"><p className="text-xs uppercase text-muted-foreground">{label}</p><p className="mt-2 text-2xl font-bold">{value}</p></div>)}
                </div>
                <Button size="lg" onClick={() => setStep(8)}><PackageCheck className="h-5 w-5" /> {t('continue_trade')}</Button>
              </div>
            )}

            {step === 8 && (
              <div className="space-y-8 p-8">
                <div><h2 className="font-display text-3xl font-extrabold">{t('trade_title')}</h2><p className="text-muted-foreground">{t('trade_desc')}</p></div>
                <div className="grid gap-4 md:grid-cols-3">
                  {(['AUCTION', 'NEGOTIATION', 'DIRECT'] as const).map((type) => (
                    <button key={type} onClick={() => setTradeType(type)} className={`rounded-xl border p-5 text-left transition ${tradeType === type ? 'border-primary bg-primary-soft text-primary' : 'bg-card hover:border-primary/40'}`}>
                      <p className="font-display text-lg font-bold">{type === 'AUCTION' ? t('trade_auction') : type === 'NEGOTIATION' ? t('trade_negotiable') : t('trade_fixed')}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{type === 'AUCTION' ? t('trade_auction_desc') : type === 'NEGOTIATION' ? t('trade_negotiable_desc') : t('trade_fixed_desc')}</p>
                    </button>
                  ))}
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  <label className="space-y-2 text-sm font-semibold"><CalendarDays className="inline h-4 w-4" /> {t('bid_start')}<Input type="date" value={bidStartDate} onChange={(e) => setBidStartDate(e.target.value)} /></label>
                  <label className="space-y-2 text-sm font-semibold">{t('bid_end')}<Input type="date" value={bidEndDate} onChange={(e) => setBidEndDate(e.target.value)} /></label>
                  <label className="space-y-2 text-sm font-semibold">{t('starting_price')}<Input type="number" value={fixedPrice} onChange={(e) => setFixedPrice(e.target.value)} /></label>
                </div>
                <Button size="lg" onClick={publish}><ShieldCheck className="h-5 w-5" /> {t('publish_listing')}</Button>
              </div>
            )}

            {step === 9 && (
              <div className="grid min-h-[560px] place-items-center p-8 text-center">
                <div className="max-w-xl space-y-5">
                  <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-success text-success-foreground"><CheckCircle2 className="h-10 w-10" /></span>
                  <h2 className="font-display text-4xl font-extrabold">{t('publish_title')}</h2>
                  <p className="text-muted-foreground">{t('publish_desc')}</p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <Button onClick={() => navigate(createdListingId ? `/listing/${createdListingId}` : '/marketplace')}>{t('view_listing')}</Button>
                    <Button variant="outline" onClick={() => navigate('/marketplace')}>{t('open_marketplace')}</Button>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
          </div>
        </div>
      </div>
    </div>
  );
}
