import React from 'react';
import { Gem } from 'lucide-react';

interface FooterProps {
  setIsPortalOpen: (open: boolean) => void;
}

export default function Footer({ setIsPortalOpen }: FooterProps) {
  return (
    <footer className="bg-primary border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-12 flex flex-col md:flex-row justify-between items-center gap-8 text-white/80">
        <div className="flex items-center gap-2">
          <Gem className="w-5 h-5 text-premium-gold" />
          <span className="font-sans text-lg font-bold text-white tracking-widest">KRRISH ESTATE</span>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm font-mono uppercase tracking-widest">
          <button onClick={() => setIsPortalOpen(true)} className="hover:text-premium-gold transition-colors text-xs font-bold cursor-pointer">Investment Portal</button>
          <a className="hover:text-premium-gold transition-colors text-xs" href="#">Privacy Policy</a>
          <a className="hover:text-premium-gold transition-colors text-xs" href="#">Terms of Service</a>
        </div>

        <p className="text-xs text-white/60 font-mono">
          © {new Date().getFullYear()} KRRISH REAL ESTATE. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}
