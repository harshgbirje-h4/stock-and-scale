import DashboardLayout from '@/components/layout/DashboardLayout';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useApp } from '@/context/AppContext';
import { Cpu, RadioTower } from 'lucide-react';

export default function GradingBoxManagement() {
  const { gradingBoxes } = useApp();

  return (
    <DashboardLayout role="ADMIN">
      <div className="mb-8">
        <Badge variant="soft" className="mb-3"><RadioTower className="h-3.5 w-3.5" /> IoT operations</Badge>
        <h1 className="font-display text-3xl font-extrabold">Grading Box Management</h1>
        <p className="text-muted-foreground">Availability, sensor status, camera health, and sync status for the demo network.</p>
      </div>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><Cpu className="h-5 w-5 text-primary" /> Box Network</CardTitle></CardHeader>
        <CardContent className="overflow-x-auto p-0">
          <table className="w-full min-w-[820px] text-sm">
            <thead className="border-b bg-muted/50 text-left text-xs uppercase text-muted-foreground">
              <tr><th className="p-4">Box ID</th><th className="p-4">Location</th><th className="p-4">Status</th><th className="p-4">Slots</th><th className="p-4">Camera</th><th className="p-4">Sensors</th><th className="p-4">Last Sync</th></tr>
            </thead>
            <tbody>
              {gradingBoxes.map((box) => (
                <tr key={box.id} className="border-b last:border-0 hover:bg-primary-soft/30">
                  <td className="p-4 font-bold">{box.id}</td>
                  <td className="p-4"><p className="font-semibold">{box.area}</p><p className="text-xs text-muted-foreground">{box.location}</p></td>
                  <td className="p-4"><Badge variant={box.status === 'ONLINE' ? 'success' : box.status === 'DEGRADED' ? 'warning' : 'destructive'}>{box.status === 'ONLINE' ? 'Online' : box.status === 'DEGRADED' ? 'Busy' : 'Offline'}</Badge></td>
                  <td className="p-4">{box.slotsAvailable}</td>
                  <td className="p-4">{box.cameraHealth}%</td>
                  <td className="p-4">{box.sensorHealth}%</td>
                  <td className="p-4 text-muted-foreground">{new Date(box.lastSyncedAt).toLocaleString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
