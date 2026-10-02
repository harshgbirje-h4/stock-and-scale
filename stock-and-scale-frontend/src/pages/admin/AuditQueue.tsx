import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';
import { AlertTriangle, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';

export default function AuditQueue() {
  const { listings, commodities, farmers, reviewers, resolveAudit } = useApp();
  const [notesById, setNotesById] = useState<Record<string, string>>({});
  const [expanded, setExpanded] = useState<string | null>(null);

  const pending = listings.filter((l) => l.status === 'AUDIT_REQUIRED');
  const resolved = listings.filter((l) => l.auditStatus === 'RESOLVED' || l.auditStatus === 'REGRADE_REQUESTED');

  const handleResolve = (id: string, action: 'APPROVE' | 'REJECT' | 'REGRADE') => {
    resolveAudit(id, action, notesById[id] || '');
    setExpanded(null);
  };

  return (
    <DashboardLayout role="ADMIN">
      <h1 className="text-3xl font-bold mb-1">Audit Queue</h1>
      <p className="text-muted-foreground mb-8">Listings flagged for AI/Reviewer grade mismatch.</p>

      <div className="space-y-4 mb-10">
        {pending.length === 0 && (
          <Card><CardContent className="p-8 text-center text-muted-foreground">No listings currently require audit.</CardContent></Card>
        )}
        {pending.map((l) => {
          const commodity = commodities.find((c) => c.id === l.commodityId);
          const farmer = farmers.find((f) => f.id === l.farmerId);
          const reviewer = reviewers.find((r) => r.id === l.reviewerId);
          const isOpen = expanded === l.id;
          return (
            <Card key={l.id} className="border-red-200">
              <CardContent className="p-6">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-bold text-lg">{commodity?.name} · {l.lotNumber}</p>
                      <Badge variant="destructive"><AlertTriangle className="w-3 h-3 mr-1" /> {l.quality.mismatchSeverity}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Farmer: {farmer?.name} · Reviewer: {reviewer?.name} · {l.quantityKg} kg · {new Date(l.createdAt).toLocaleDateString('en-IN')}</p>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setExpanded(isOpen ? null : l.id)}>{isOpen ? 'Collapse' : 'Review'}</Button>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-slate-50 rounded-lg p-4 text-center border">
                    <p className="text-xs text-muted-foreground uppercase">AI Grade</p>
                    <p className="text-2xl font-bold">{l.quality.aiGrade}</p>
                    <p className="text-xs text-muted-foreground">{(l.quality.aiConfidence * 100).toFixed(0)}% confidence</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-4 text-center border">
                    <p className="text-xs text-muted-foreground uppercase">Reviewer Grade</p>
                    <p className="text-2xl font-bold">{l.quality.reviewerGrade}</p>
                  </div>
                </div>

                {isOpen && (
                  <div className="space-y-4 border-t pt-4">
                    <div>
                      <p className="text-sm font-medium mb-2">AI-detected characteristics</p>
                      <ul className="text-sm text-muted-foreground list-disc pl-5">
                        {l.quality.aiDefects.map((d) => <li key={d}>{d}</li>)}
                      </ul>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium">Audit Notes</label>
                      <textarea
                        className="w-full border rounded-md p-3 text-sm min-h-[80px]"
                        placeholder="Add notes about this resolution..."
                        value={notesById[l.id] || ''}
                        onChange={(e) => setNotesById({ ...notesById, [l.id]: e.target.value })}
                      />
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Button className="bg-green-600 hover:bg-green-700" onClick={() => handleResolve(l.id, 'APPROVE')}>
                        <CheckCircle2 className="w-4 h-4 mr-2" /> Approve Listing
                      </Button>
                      <Button variant="outline" onClick={() => handleResolve(l.id, 'REGRADE')}>
                        <RotateCcw className="w-4 h-4 mr-2" /> Flag for Re-check
                      </Button>
                      <Button variant="destructive" onClick={() => handleResolve(l.id, 'REJECT')}>
                        <XCircle className="w-4 h-4 mr-2" /> Reject Listing
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <h2 className="text-xl font-bold mb-4">Resolved / Re-check History</h2>
      <div className="space-y-3">
        {resolved.map((l) => {
          const commodity = commodities.find((c) => c.id === l.commodityId);
          return (
            <Card key={l.id}>
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">{commodity?.name} · {l.lotNumber}</p>
                  {l.auditNotes && <p className="text-xs text-muted-foreground">{l.auditNotes}</p>}
                </div>
                <Badge variant={l.auditStatus === 'REGRADE_REQUESTED' ? 'warning' : l.status === 'REJECTED' ? 'destructive' : 'success'}>
                  {l.auditStatus === 'REGRADE_REQUESTED' ? 'Pending Re-grading' : l.status === 'REJECTED' ? 'Rejected' : 'Approved'}
                </Badge>
              </CardContent>
            </Card>
          );
        })}
        {resolved.length === 0 && <p className="text-sm text-muted-foreground">No resolved audits yet.</p>}
      </div>
    </DashboardLayout>
  );
}
