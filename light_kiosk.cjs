const fs = require('fs');

let text = fs.readFileSync('src/pages/reviewer/NewListingWizard.tsx', 'utf8');

const darkRegex = /{?\/\* Actual Screen UI \(Dark Mode\) \*\/}?\s*<div className="dark h-full w-full bg-zinc-950 text-white overflow-y-auto flex flex-col font-sans custom-scrollbar relative z-10">\s*<header className="flex-none flex items-center justify-between border-b border-zinc-800 bg-zinc-950 px-4 sm:px-6 py-4 shadow-sm z-50">\s*<div className="flex items-center gap-3">\s*<div className="bg-primary\/20 p-2 rounded-xl border border-primary\/30"><Cpu className="h-5 w-5 sm:h-6 sm:w-6 text-primary" \/><\/div>\s*<span className="font-display text-xl sm:text-2xl font-bold tracking-tight">\{gradingBox\.name\}<\/span>\s*<\/div>\s*<div className="hidden lg:flex items-center gap-4 text-xs font-mono font-bold text-zinc-400 bg-zinc-900 px-4 py-2 rounded-full border border-zinc-800 shadow-inner">\s*<div className="flex items-center gap-1\.5"><Camera className="h-4 w-4 text-emerald-400" \/> CAM<\/div>\s*<div className="w-1 h-1 rounded-full bg-zinc-700" \/>\s*<div className="flex items-center gap-1\.5"><Weight className="h-4 w-4 text-emerald-400" \/> SCALE<\/div>\s*<div className="w-1 h-1 rounded-full bg-zinc-700" \/>\s*<div className="flex items-center gap-1\.5"><Droplets className="h-4 w-4 text-emerald-400" \/> SENSORS<\/div>\s*<div className="w-1 h-1 rounded-full bg-zinc-700" \/>\s*<div className="flex items-center gap-1\.5"><Sparkles className="h-4 w-4 text-blue-400" \/> AI<\/div>\s*<div className="w-1 h-1 rounded-full bg-zinc-700" \/>\s*<div className="flex items-center gap-1\.5"><RadioTower className="h-4 w-4 text-emerald-400 animate-pulse" \/> 5G<\/div>\s*<\/div>\s*<\/header>\s*<main className="flex-1 overflow-y-auto p-4 sm:p-8 relative flex flex-col justify-center">\s*{?\/\* Scanline overlay for screen effect \*\/}?\s*<div className="absolute inset-0 pointer-events-none bg-\[linear-gradient\(rgba\(255,255,255,0\),rgba\(255,255,255,0\)_50%,rgba\(0,0,0,0\.05\)_50%,rgba\(0,0,0,0\.05\)\)\] bg-\[length:100%_4px\] opacity-30 z-50"><\/div>/;

const newUI = `{/* Actual Screen UI (Light Mode - Sky Blue) */}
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
              <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(255,255,255,0),rgba(255,255,255,0)_50%,rgba(0,0,0,0.03)_50%,rgba(0,0,0,0.03))] bg-[length:100%_4px] opacity-20 z-50"></div>`;

text = text.replace(darkRegex, newUI);

fs.writeFileSync('src/pages/reviewer/NewListingWizard.tsx', text);
