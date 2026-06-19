import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

interface HeroProps {
  setIsPortalOpen: (open: boolean) => void;
  HeroBG: string;
}

export default function Hero({ setIsPortalOpen, HeroBG }: HeroProps) {
  return (
    <header className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center scale-110"
          style={{
            backgroundImage: `url(${HeroBG})`
          }}
        />
        <div className="absolute inset-0 hero-gradient" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="font-mono text-xs text-premium-gold uppercase tracking-[0.3em] block mb-4">MIDDLE EASTERN MASTERPIECES</span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-[1.1] tracking-tight">
            Redefining Luxury Living
          </h1>
          <p className="text-sm md:text-lg text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
            Exclusive architectural landmarks curated for the world's most discerning investors. Experience the absolute pinnacle of luxury real estate and sovereign wealth management.
          </p>
        </motion.div>

        {/* Dual Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            className="bg-premium-gold hover:bg-premium-gold/90 text-white px-8 py-4 font-mono text-xs uppercase tracking-widest rounded transition-all shadow-xl font-bold flex items-center justify-center gap-1.5"
            href="#collections"
          >
            Explore Collections
            <ChevronRight className="w-4 h-4" />
          </a>
          <button
            onClick={() => setIsPortalOpen(true)}
            className="bg-white/10 hover:bg-white/15 text-white border border-white/20 px-8 py-4 font-mono text-xs uppercase tracking-widest rounded transition-all backdrop-blur-md font-bold cursor-pointer"
          >
            Analyze ROI Indicators
          </button>
        </motion.div>
      </div>

      {/* Dynamic Downward scroll indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <span className="font-mono text-[9px] tracking-widest uppercase">Scroll to Legacy</span>
        <div className="w-1 h-12 bg-white/20 rounded-full overflow-hidden relative">
          <div className="w-full h-1/2 bg-premium-gold absolute top-0 left-0 rounded-full animate-bounce" />
        </div>
      </div>
    </header>
  );
}
