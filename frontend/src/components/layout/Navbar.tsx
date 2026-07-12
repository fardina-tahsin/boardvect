'use client';

import { Menu, X } from 'lucide-react';
import { useUiStore } from '@/store/ui-store';

export default function Navbar() {
  const sidebarOpen = useUiStore(s => s.sidebarOpen);
  const toggleSidebar = useUiStore(s => s.toggleSidebar);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-15 items-center justify-between bg-sapphire-deep px-6 border border-b-solar-flare">
      <div className="flex items-center gap-2.5">
        <button onClick={toggleSidebar} className="lg:hidden text-solar-flare hover:text-solar-flare/80 transition-all cursor-pointer mr-2" aria-label="Toggle menu">
          {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <span className="font-mono text-[15px] text-solar-flare">&gt;_</span>
        
        <span className="font-sora text-[15px] font-extrabold tracking-wide text-canvas">
          BOARD<span className="text-solar-flare">VECT</span>
        </span>
      </div>

      <div className="flex items-center gap-2.5 rounded-full border border-solar-flare/50 bg-glaucous-blue/25 px-3.5 py-0.4 font-mono text-[10px] text-glaucous-light">
        <span className="h-1.5 w-1.5 rounded-full bg-solar-flare shadow-[0_0_6px_1px_rgba(255,247,133,0.7)]" />
        Active
      </div>
    </header>
  );
}