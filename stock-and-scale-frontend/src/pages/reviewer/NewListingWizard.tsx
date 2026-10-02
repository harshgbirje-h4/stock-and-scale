import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';
import { Grade } from '@/lib/types';
import { runAIGrading, AIGradeResult } from '@/services/aiGradingService';
import { verifyGrades, VerificationResult } from '@/services/verificationService';
import { getPricingBreakdown } from '@/services/pricingEngine';
import {
  ArrowLeft, ArrowRight, Check, Camera, Weight, ScanEye,
  AlertTriangle, CheckCircle2, Landmark
} from 'lucide-react';

const STEPS = ['Select Farmer', 'Produce Details', 'Weight', 'Photos', 'AI Analysis', 'Manual Grade', 'Publish'];

export default function NewListingWizard() {
  const navigate = useNavigate();
  const { currentUser, farmers, commodities, createListing } = useApp();
  const [step, setStep] = useState(0);

  const [farmerId, setFarmerId] = useState('');
  const [commodityId, setCommodityId] = useState('');
  const [location, setLocation] = useState('');
  const [quantityKg, setQuantityKg] = useState('');
  const [weightConfirmed, setWeightConfirmed] = useState(false);
  const [photosTaken, setPhotosTaken] = useState(0);
  const [aiResult, setAiResult] = useState<AIGradeResult | null>(null);
  const [reviewerGrade, setReviewerGrade] = useState<Grade | null>(null);
  const [verification, setVerification] = useState<VerificationResult | null>(null);
  const [published, setPublished] = useState(false);

  const myFarmers = farmers.filter((f) => f.registeredBy === currentUser?.id);
  const commodity = commodities.find((c) => c.id === commodityId);

  useEffect(() => {
    if (step === 4 && !aiResult && commodityId && quantityKg) {
      const seed = `${farmerId}-${commodityId}-${quantityKg}-${Date.now()}`;
      setAiResult(runAIGrading(seed));
    }
  }, [step]);

  useEffect(() => {
    if (aiResult && reviewerGrade) {
      setVerification(verifyGrades(aiResult.grade, reviewerGrade));
    }
  }, [aiResult, reviewerGrade]);

  const canProceed = () => {
    switch (step) {
      case 0: return !!farmerId;
      case 1: return !!commodityId && !!quantityKg && !!location;
      case 2: return weightConfirmed;
      case 3: return photosTaken >= 2;
      case 4: return !!aiResult;
      case 5: return !!reviewerGrade;
      default: return true;
    }
  };

  const pricing = commodity && reviewerGrade ? getPricingBreakdown(commodity.mspBase, reviewerGrade) : null;

  const handlePublish = () => {
    if (!commodity || !reviewerGrade || !currentUser) return;
    const listing = createListing({
      farmerId, reviewerId: currentUser.id, commodityId, quantityKg: Number(quantityKg),
      location, reviewerGrade, photos: [commodity.imageQuery],
    });
    setPublished(true);
    setTimeout(() => navigate('/reviewer/listings'), 2200);
  };

  const farmer = farmers.find((f) => f.id === farmerId);

  return (
    <DashboardLayout role="REVIEWER">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-1">New Produce Listing</h1>
        <p className="text-muted-foreground mb-8">Guided intake — weigh, photograph, grade, and publish.</p>

        <div className="mb-8">
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 top-1/2 w-full h-1 bg-muted -z-10 -translate-y-1/2"></div>
            <div className="absolute left-0 top-1/2 h-1 bg-primary -z-10 -translate-y-1/2 transition-all duration-300" style={{ width: `${(step / (STEPS.length - 1)) * 100}%` }}></div>
            {STEPS.map((s, i) => (
              <div key={s} className="flex flex-col items-center gap-2 bg-background px-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border-2 ${
                  i < step ? 'bg-primary border-primary text-primary-foreground' :
                  i === step ? 'border-primary text-primary bg-background' : 'border-muted bg-background text-muted-foreground'
                }`}>
                  {i < step ? <Check className="w-3.5 h-3.5" /> : i + 1}
                </div>
                <span className={`text-[10px] hidden md:block text-center ${i === step ? 'font-bold text-primary' : 'text-muted-foreground'}`}>{s}</span>
              </div>
            ))}
          </div>
        </div>

        <Card>
          <CardHeader><CardTitle>{STEPS[step]}</CardTitle></CardHeader>
          <CardContent className="min-h-[320px]">

            {step === 0 && (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground mb-4">Which farmer is this produce from?</p>
                {myFarmers.length === 0 && <p className="text-sm">No farmers registered yet. Register one from the Farmers page first.</p>}
                <div className="grid sm:grid-cols-2 gap-3">
                  {myFarmers.map((f) => (
                    <div key={f.id}
                      className={`border rounded-lg p-4 cursor-pointer ${farmerId === f.id ? 'border-primary bg-primary/5' : 'hover:bg-accent'}`}
                      onClick={() => setFarmerId(f.id)}>
                      <p className="font-semibold">{f.name}</p>
                      <p className="text-xs text-muted-foreground">{f.village}, {f.district} · {f.mobile}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Commodity</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {commodities.map((c) => (
                      <div key={c.id}
                        className={`border rounded-lg p-3 text-center cursor-pointer text-sm ${commodityId === c.id ? 'border-primary bg-primary/5 font-semibold' : 'hover:bg-accent'}`}
                        onClick={() => setCommodityId(c.id)}>
                        {c.name}
                        <div className="text-xs text-muted-foreground mt-1">MSP ₹{c.mspBase}/kg</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium">Quantity (kg)</label>
                    <Input type="number" value={quantityKg} onChange={(e) => setQuantityKg(e.target.value)} placeholder="e.g. 1000" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium">Pickup Location</label>
                    <Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Village, District" />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="flex flex-col items-center justify-center min-h-[260px] gap-5 text-center">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                  <Weight className="w-10 h-10 text-primary" />
                </div>
                <p className="text-muted-foreground max-w-sm">Place the produce on the scale and confirm the reading with the farmer present.</p>
                <p className="text-3xl font-bold">{quantityKg || '0'} kg</p>
                <Button size="lg" variant={weightConfirmed ? 'secondary' : 'default'} onClick={() => setWeightConfirmed(true)}>
                  {weightConfirmed ? <><Check className="w-4 h-4 mr-2" /> Weight Confirmed</> : 'Confirm Weight'}
                </Button>
              </div>
            )}

            {step === 3 && (
              <div className="flex flex-col items-center justify-center min-h-[260px] gap-5 text-center">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                  <Camera className="w-10 h-10 text-primary" />
                </div>
                <p className="text-muted-foreground max-w-sm">Capture at least 2 clear photos of the produce for AI grading.</p>
                <div className="flex gap-3">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className={`w-16 h-16 rounded-lg border-2 flex items-center justify-center ${i < photosTaken ? 'border-primary bg-primary/10' : 'border-dashed border-muted-foreground/30'}`}>
                      {i < photosTaken ? <Check className="w-6 h-6 text-primary" /> : <Camera className="w-5 h-5 text-muted-foreground/40" />}
                    </div>
                  ))}
                </div>
                <Button onClick={() => setPhotosTaken((p) => Math.min(3, p + 1))} disabled={photosTaken >= 3}>
                  <Camera className="w-4 h-4 mr-2" /> Capture Photo ({photosTaken}/3)
                </Button>
                <p className="text-xs text-muted-foreground">Prototype Simulation — no real camera hardware is used.</p>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-5">
                {!aiResult ? (
                  <div className="flex flex-col items-center justify-center min-h-[260px] gap-4">
                    <ScanEye className="w-10 h-10 text-primary animate-pulse" />
                    <p className="text-muted-foreground">Running AI quality analysis...</p>
                  </div>
                ) : (
                  <>
                    <div className="bg-slate-50 border rounded-xl p-6 text-center space-y-2">
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">AI Grade</p>
                      <p className="text-5xl font-extrabold text-primary">{aiResult.grade}</p>
                      <div className="flex justify-center gap-6 pt-2 text-sm">
                        <div><span className="font-semibold">{(aiResult.confidence * 100).toFixed(0)}%</span> Confidence</div>
                        <div><span className="font-semibold">{aiResult.qualityScore}/100</span> Quality Score</div>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium mb-2">Detected Characteristics</p>
                      <ul className="text-sm text-muted-foreground space-y-1 list-disc pl-5">
                        {aiResult.defects.map((d) => <li key={d}>{d}</li>)}
                      </ul>
                    </div>
                    <p className="text-xs text-muted-foreground">Prototype ML service — CNN/transfer-learning grading model simulated for demo.</p>
                  </>
                )}
              </div>
            )}

            {step === 5 && aiResult && (
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-medium mb-3">Enter your manual grade based on physical inspection:</p>
                  <div className="grid grid-cols-3 gap-3">
                    {(['A', 'B', 'C'] as Grade[]).map((g) => (
                      <div key={g}
                        className={`border rounded-lg py-6 text-center cursor-pointer text-2xl font-bold ${reviewerGrade === g ? 'border-primary bg-primary/5 text-primary' : 'hover:bg-accent'}`}
                        onClick={() => setReviewerGrade(g)}>
                        {g}
                      </div>
                    ))}
                  </div>
                </div>

                {verification && (
                  <div className={`rounded-xl p-5 border ${verification.match ? 'bg-green-50 border-green-200' : verification.severity === 'MAJOR' ? 'bg-red-50 border-red-200' : 'bg-amber-50 border-amber-200'}`}>
                    <div className="flex items-center gap-3 mb-2">
                      {verification.match ? <CheckCircle2 className="w-5 h-5 text-green-600" /> : <AlertTriangle className="w-5 h-5 text-red-600" />}
                      <p className="font-bold">
                        {verification.match ? 'MATCH' : verification.severity === 'MAJOR' ? 'MISMATCH DETECTED — Admin Audit Required' : 'Minor Difference'}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground">AI Grade: <strong>{aiResult.grade}</strong> · Reviewer Grade: <strong>{reviewerGrade}</strong></p>
                    <p className="text-sm text-muted-foreground mt-1">{verification.reason}</p>
                  </div>
                )}
              </div>
            )}

            {step === 6 && commodity && reviewerGrade && pricing && (
              <div className="space-y-6">
                {published ? (
                  <div className="flex flex-col items-center justify-center min-h-[260px] gap-4 text-center">
                    <CheckCircle2 className="w-14 h-14 text-green-600" />
                    <p className="text-xl font-bold">Listing Published!</p>
                    <p className="text-muted-foreground text-sm">Redirecting to your listings...</p>
                  </div>
                ) : (
                  <>
                    <div className="grid sm:grid-cols-2 gap-4 text-sm">
                      <div className="bg-slate-50 rounded-lg p-4 border">
                        <p className="text-muted-foreground text-xs uppercase mb-1">Farmer</p>
                        <p className="font-semibold">{farmer?.name}</p>
                      </div>
                      <div className="bg-slate-50 rounded-lg p-4 border">
                        <p className="text-muted-foreground text-xs uppercase mb-1">Produce</p>
                        <p className="font-semibold">{commodity.name} · {quantityKg} kg</p>
                      </div>
                    </div>

                    <div className="bg-primary/5 border border-primary/20 rounded-xl p-6">
                      <p className="font-semibold flex items-center gap-2 mb-4"><Landmark className="w-4 h-4 text-primary" /> Quality-Adjusted MSP Floor</p>
                      <div className="grid grid-cols-3 gap-3 text-center">
                        <div><p className="text-xs text-muted-foreground">MSP Base</p><p className="font-bold text-lg">₹{pricing.mspBase}/kg</p></div>
                        <div><p className="text-xs text-muted-foreground">Grade {pricing.grade} Factor</p><p className="font-bold text-lg">×{pricing.qualityFactor}</p></div>
                        <div><p className="text-xs text-muted-foreground">Floor Price</p><p className="font-bold text-lg text-primary">₹{pricing.floorPrice}/kg</p></div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-3">Demo pricing configuration — not official government MSP multipliers.</p>
                    </div>

                    {verification?.auditRequired && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-800 flex gap-2">
                        <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                        This listing will publish in <strong>Audit Required</strong> status due to the grade mismatch and will not be visible to mills until Admin resolves it.
                      </div>
                    )}

                    <Button size="lg" className="w-full" onClick={handlePublish}>
                      <Check className="w-4 h-4 mr-2" /> Publish Listing
                    </Button>
                  </>
                )}
              </div>
            )}
          </CardContent>

          {!published && (
            <CardFooter className="flex justify-between border-t p-6">
              <Button variant="outline" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
                <ArrowLeft className="w-4 h-4 mr-2" /> Previous
              </Button>
              {step < STEPS.length - 1 && (
                <Button onClick={() => setStep((s) => s + 1)} disabled={!canProceed()}>
                  Next <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </CardFooter>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
}
