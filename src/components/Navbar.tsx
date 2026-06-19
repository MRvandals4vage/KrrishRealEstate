import React from 'react';
import { Gem, Compass } from 'lucide-react';

interface NavbarProps {
  setIsPortalOpen: (open: boolean) => void;
  setIsVipModalOpen: (open: boolean) => void;
}

export default function Navbar({ setIsPortalOpen, setIsVipModalOpen }: NavbarProps) {
  return (
    <nav className="fixed top-0 w-full z-40 bg-white/80 backdrop-blur-md border-b border-outline-variant/30 h-20 flex justify-between items-center px-6 md:px-16 transition-all duration-300">
      <div className="flex items-center gap-2">
        <span className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white shrink-0">
          <Gem className="w-4 h-4" />
        </span>
        <span className="font-sans text-xl font-bold text-primary tracking-wider">KRRISH ESTATE</span>
      </div>

      <div className="hidden md:flex items-center space-x-10 text-xs font-mono tracking-widest uppercase font-medium">
        <a className="text-on-surface-variant hover:text-primary transition-colors" href="#contact">Contact</a>
        <a className="text-on-surface-variant hover:text-primary transition-colors" href="#explore">Explore</a>
        <a className="text-on-surface-variant hover:text-primary transition-colors" href="#about">About</a>
        <a className="text-on-surface-variant hover:text-primary transition-colors" href="#expertise">Services</a>
        <a className="text-on-surface-variant hover:text-primary transition-colors" href="#collections">Collections</a>

        <button
          onClick={() => setIsPortalOpen(true)}
          className="text-premium-gold hover:text-primary transition-colors cursor-pointer flex items-center gap-1 font-bold"
        >
          <Compass className="w-3.5 h-3.5 animate-spin-slow" />
          Investor Portal
        </button>
      </div>

      <button
        onClick={() => setIsVipModalOpen(true)}
        className="bg-primary hover:bg-primary/95 text-white px-6 py-3 font-mono text-xs uppercase tracking-widest rounded transition-all active:scale-95 font-semibold cursor-pointer"
      >
        Inquire
      </button>
    </nav>
  );
}
