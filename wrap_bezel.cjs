const fs = require('fs');

let text = fs.readFileSync('src/pages/reviewer/NewListingWizard.tsx', 'utf8');

// The block to replace:
const startRegex = /<div className="dark min-h-screen bg-zinc-950 text-white overflow-x-hidden flex flex-col font-sans">[\s\S]*?<main className="flex-1 flex flex-col justify-center p-4 sm:p-8">/;

const newStart = `<div className="min-h-screen w-full bg-zinc-950 flex flex-col items-center justify-center p-4 sm:p-8 overflow-hidden font-sans">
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
          
          {/* Actual Screen UI (Dark Mode) */}
          <div className="dark h-full w-full bg-zinc-950 text-white overflow-y-auto flex flex-col font-sans custom-scrollbar relative z-10">
            <header className="flex-none flex items-center justify-between border-b border-zinc-800 bg-zinc-950 px-4 sm:px-6 py-4 shadow-sm z-50">
              <div className="flex items-center gap-3">
                <div className="bg-primary/20 p-2 rounded-xl border border-primary/30"><Cpu className="h-5 w-5 sm:h-6 sm:w-6 text-primary" /></div>
                <span className="font-display text-xl sm:text-2xl font-bold tracking-tight">{gradingBox.name}</span>
              </div>
              <div className="hidden lg:flex items-center gap-4 text-xs font-mono font-bold text-zinc-400 bg-zinc-900 px-4 py-2 rounded-full border border-zinc-800 shadow-inner">
                <div className="flex items-center gap-1.5"><Camera className="h-4 w-4 text-emerald-400" /> CAM</div>
                <div className="w-1 h-1 rounded-full bg-zinc-700" />
                <div className="flex items-center gap-1.5"><Weight className="h-4 w-4 text-emerald-400" /> SCALE</div>
                <div className="w-1 h-1 rounded-full bg-zinc-700" />
                <div className="flex items-center gap-1.5"><Droplets className="h-4 w-4 text-emerald-400" /> SENSORS</div>
                <div className="w-1 h-1 rounded-full bg-zinc-700" />
                <div className="flex items-center gap-1.5"><Sparkles className="h-4 w-4 text-blue-400" /> AI</div>
                <div className="w-1 h-1 rounded-full bg-zinc-700" />
                <div className="flex items-center gap-1.5"><RadioTower className="h-4 w-4 text-emerald-400 animate-pulse" /> 5G</div>
              </div>
            </header>
            
            <main className="flex-1 overflow-y-auto p-4 sm:p-8 relative flex flex-col justify-center">
              {/* Scanline overlay for screen effect */}
              <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(255,255,255,0),rgba(255,255,255,0)_50%,rgba(0,0,0,0.05)_50%,rgba(0,0,0,0.05))] bg-[length:100%_4px] opacity-30 z-50"></div>`;

text = text.replace(startRegex, newStart);

const endRegex = /<\/main>\s*<\/div>\s*\)\s*;\s*}/;
const newEnd = `</main>
          </div>
        </div>
      </div>
    </div>
  );
}`;

text = text.replace(endRegex, newEnd);

fs.writeFileSync('src/pages/reviewer/NewListingWizard.tsx', text);
