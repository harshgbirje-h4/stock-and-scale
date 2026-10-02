const fs = require('fs');

let text = fs.readFileSync('src/pages/farmer/FarmerDashboard.tsx', 'utf8');

const newLink = `        <Link to="/farmer/find-box"><Button size="lg" variant="hero"><MapPinned className="h-5 w-5" /> {t('find_box')}</Button></Link>
        <Link to="/farmer/grading-box"><Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary-soft"><Cpu className="h-5 w-5 mr-2" /> Launch Kiosk Demo</Button></Link>`;

text = text.replace(
  /<Link to="\/farmer\/find-box"><Button size="lg" variant="hero"><MapPinned className="h-5 w-5" \/> \{t\('find_box'\)\}<\/Button><\/Link>/,
  newLink
);

if (!text.includes('Cpu')) {
  text = text.replace('import { ClipboardCheck, Gavel, MapPinned, Package, Receipt, ShieldCheck, Wallet } from \'lucide-react\';', 
  'import { ClipboardCheck, Cpu, Gavel, MapPinned, Package, Receipt, ShieldCheck, Wallet } from \'lucide-react\';');
}

fs.writeFileSync('src/pages/farmer/FarmerDashboard.tsx', text);
