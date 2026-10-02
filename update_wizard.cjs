const fs = require('fs');

let text = fs.readFileSync('src/pages/reviewer/NewListingWizard.tsx', 'utf8');

text = text.replace(
  "import DashboardLayout from '@/components/layout/DashboardLayout';",
  "import { RadioTower, Droplets } from 'lucide-react';"
);

text = text.replace(
  /<DashboardLayout role=\{.*?\}>/,
  `<div className="dark min-h-screen bg-zinc-950 text-white overflow-x-hidden flex flex-col font-sans">
      <header className="flex items-center justify-between border-b border-zinc-800 bg-zinc-950 px-6 py-4 shadow-sm z-50">
        <div className="flex items-center gap-3">
          <div className="bg-primary/20 p-2 rounded-xl border border-primary/30"><Cpu className="h-6 w-6 text-primary" /></div>
          <span className="font-display text-2xl font-bold tracking-tight">{gradingBox.name}</span>
        </div>
        <div className="flex items-center gap-5 text-xs font-mono font-bold text-zinc-400 bg-zinc-900 px-4 py-2 rounded-full border border-zinc-800 shadow-inner">
          <div className="flex items-center gap-1.5"><Camera className="h-4 w-4 text-emerald-400" /> CAM ACTIVE</div>
          <div className="w-1 h-1 rounded-full bg-zinc-700" />
          <div className="flex items-center gap-1.5"><Weight className="h-4 w-4 text-emerald-400" /> SCALE OK</div>
          <div className="w-1 h-1 rounded-full bg-zinc-700" />
          <div className="flex items-center gap-1.5"><Droplets className="h-4 w-4 text-emerald-400" /> SENSORS OK</div>
          <div className="w-1 h-1 rounded-full bg-zinc-700" />
          <div className="flex items-center gap-1.5"><Sparkles className="h-4 w-4 text-blue-400" /> AI ENGINE</div>
          <div className="w-1 h-1 rounded-full bg-zinc-700" />
          <div className="flex items-center gap-1.5"><RadioTower className="h-4 w-4 text-emerald-400 animate-pulse" /> 5G NET</div>
        </div>
      </header>
      <main className="flex-1 flex flex-col justify-center p-4 sm:p-8">`
);

text = text.replace(/<\/DashboardLayout>/, '</main></div>');

fs.writeFileSync('src/pages/reviewer/NewListingWizard.tsx', text);
