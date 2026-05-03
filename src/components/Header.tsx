import { Sprout, Phone } from "lucide-react";

export default function Header() {
  return (
    <header className="glass-header px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="bg-accent p-1.5 rounded-lg">
          <Sprout className="w-6 h-6 text-primary-dark" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight leading-none">KisanAI</h1>
          <p className="text-[10px] text-secondary/80 uppercase tracking-widest font-medium">Pakistani Farmer Advocate</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <a 
          href="tel:1317" // Agriculture helpline in Pakistan (example)
          className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors"
          title="Zaraat Helpline"
        >
          <Phone className="w-5 h-5 text-white" />
        </a>
      </div>
    </header>
  );
}
