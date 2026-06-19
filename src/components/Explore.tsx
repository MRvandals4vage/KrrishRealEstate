import React, { useState } from 'react';
import { MapPin, Gem, Building2, Compass, Sparkles, HelpCircle } from 'lucide-react';

interface MapPinItem {
  id: string;
  name: string;
  type: 'hq' | 'property' | 'landmark';
  description: string;
  stats?: string;
  x: string; // percentage left
  y: string; // percentage top
}

const MAP_PINS: MapPinItem[] = [
  {
    id: 'hq',
    name: 'Krrish Estate Headquarters',
    type: 'hq',
    description: 'Level 42, Burj Daman, DIFC Corporate District. Our primary office handling global private portfolios.',
    stats: 'Primary Wealth Desk',
    x: '48%',
    y: '42%',
  },
  {
    id: 'prop-1',
    name: 'The Royal Atlantis Penthouse',
    type: 'property',
    description: 'Sky-high ultra-luxury signature penthouse with a private infinity pool and panoramic gulf views.',
    stats: 'Est. 8.2% Rental Yield',
    x: '25%',
    y: '65%',
  },
  {
    id: 'prop-2',
    name: 'Marina Vista Mansion',
    type: 'property',
    description: 'Hyper-exclusive beachfront villa with custom marble finishings and private superyacht mooring.',
    stats: 'Est. 9.1% ROI Appreciation',
    x: '18%',
    y: '32%',
  },
  {
    id: 'prop-3',
    name: 'DIFC Signature Suite',
    type: 'property',
    description: 'Premium executive residence overlooking the Financial District, tailored for corporate leaders.',
    stats: 'Est. 7.5% Dividend Yield',
    x: '52%',
    y: '34%',
  },
  {
    id: 'landmark-1',
    name: 'Burj Khalifa Core Zone',
    type: 'landmark',
    description: 'The epicenter of Dubai business and tourism. Surrounding parcels command premium capital valuation.',
    stats: 'Global Command Sector',
    x: '62%',
    y: '55%',
  },
  {
    id: 'landmark-2',
    name: 'Palm Jumeirah Marina',
    type: 'landmark',
    description: 'Elite maritime club holding some of the highest real estate square-foot valuations in the world.',
    stats: 'Superyacht Anchorage',
    x: '15%',
    y: '50%',
  }
];

export default function Explore() {
  const [hoveredPin, setHoveredPin] = useState<MapPinItem | null>(null);

  return (
    <section className="relative w-full h-[650px] md:h-[750px] bg-[#0c1220] overflow-hidden" id="explore">
      
      {/* Blueprint Map Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-85 transition-transform duration-[10000ms] ease-out scale-105"
        style={{
          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBrd3LE3kDe1Es9IEkRUgqZWcl_PbYo04Q7Gs9WZDwDZ6lDfqiCy8BOzunh4i92t6tqq6mnfeXMDbpP88cBmUF_EjVHhIgZ-8KlnofDgUgHDTWGaa5F0qaPEyaHKtJs0ca5kfqyQ_9QwPrf2B1QXNRTgghxNr2uvGFb7os5Cc83G0odCwjqzZh8e-tmxnYfqDpf9kCUBP8PRGIRewjP0vO3JlQHtMoJixO8lEJiRLqw8th7gFhw4fEG5oSSEm2ZzqQA_LWWVUwmaGZH')`
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0c1220]/90 via-transparent to-[#0c1220]/80" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0c1220] via-transparent to-[#0c1220]/45" />

      {/* Floating HUD Header */}
      <div className="absolute top-8 left-6 md:left-12 z-20 max-w-sm bg-slate-950/80 backdrop-blur-md border border-outline-variant/30 p-6 rounded shadow-2xl">
        <span className="font-mono text-[10px] text-premium-gold uppercase tracking-[0.25em] block mb-1">INTERACTIVE HUD</span>
        <h2 className="text-2xl font-bold text-white uppercase tracking-wider">Explore Sectors</h2>
        <p className="text-xs text-slate-400 mt-2 leading-relaxed">
          Hover over geographic coordinates to analyze sovereign yields, office locations, and landmark positions.
        </p>
      </div>

      {/* Pins Render Engine */}
      <div className="absolute inset-0 z-10">
        {MAP_PINS.map((pin) => {
          const isHovered = hoveredPin?.id === pin.id;
          return (
            <div
              key={pin.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
              style={{ left: pin.x, top: pin.y }}
              onMouseEnter={() => setHoveredPin(pin)}
              onMouseLeave={() => setHoveredPin(null)}
            >
              {/* Outer Pulsing Indicator */}
              <span className={`absolute inset-[-12px] rounded-full transition-all duration-300 ${
                pin.type === 'hq' 
                  ? 'bg-premium-gold/20 animate-ping' 
                  : pin.type === 'property' 
                    ? 'bg-amber-500/20 group-hover:animate-ping' 
                    : 'bg-cyan-500/20 group-hover:animate-ping'
              }`} />
              
              {/* Main Pin button */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border shadow-lg transition-transform duration-300 scale-100 group-hover:scale-125 ${
                pin.type === 'hq' 
                  ? 'bg-premium-gold text-white border-white' 
                  : pin.type === 'property' 
                    ? 'bg-[#0f172a] text-amber-400 border-amber-400/50' 
                    : 'bg-[#0f172a] text-cyan-400 border-cyan-400/50'
              }`}>
                {pin.type === 'hq' && <Gem className="w-4 h-4" />}
                {pin.type === 'property' && <Building2 className="w-4 h-4" />}
                {pin.type === 'landmark' && <Compass className="w-4 h-4" />}
              </div>

              {/* Pin Tooltip */}
              <div className={`absolute bottom-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-mono py-1 px-2.5 rounded shadow-xl whitespace-nowrap border border-white/10 pointer-events-none transition-all duration-200 ${
                isHovered ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-2 scale-95'
              }`}>
                {pin.name}
              </div>
            </div>
          );
        })}
      </div>

      {/* Cyber HUD Details Panel (Bottom Right) */}
      <div className="absolute bottom-8 right-6 md:right-12 z-20 w-full max-w-sm px-6 sm:px-0">
        <div className="bg-slate-950/90 backdrop-blur-md border border-outline-variant/30 p-6 rounded shadow-2xl transition-all duration-300">
          {hoveredPin ? (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className={`text-[9px] font-mono uppercase tracking-widest px-2 py-0.5 rounded ${
                  hoveredPin.type === 'hq' 
                    ? 'bg-premium-gold/25 text-premium-gold' 
                    : hoveredPin.type === 'property' 
                      ? 'bg-amber-500/25 text-amber-300' 
                      : 'bg-cyan-500/25 text-cyan-300'
                }`}>
                  {hoveredPin.type === 'hq' ? 'Headquarters' : hoveredPin.type === 'property' ? 'Investment Property' : 'Landmark Sector'}
                </span>
                {hoveredPin.stats && (
                  <span className="text-[10px] font-mono text-premium-gold font-bold flex items-center gap-1">
                    <Sparkles className="w-3 h-3 animate-pulse" />
                    {hoveredPin.stats}
                  </span>
                )}
              </div>

              <h4 className="text-lg font-bold text-white tracking-wide uppercase">{hoveredPin.name}</h4>
              <p className="text-xs text-slate-300 leading-relaxed font-sans font-medium">{hoveredPin.description}</p>
              
              <div className="pt-2 flex justify-between text-[9px] font-mono text-slate-500 uppercase">
                <span>Lat: {hoveredPin.y}</span>
                <span>Long: {hoveredPin.x}</span>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-6 text-center text-slate-400 space-y-3">
              <Compass className="w-8 h-8 text-slate-500 animate-spin-slow" />
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-slate-300">Telemetry Standby</h4>
                <p className="text-[11px] text-slate-500 max-w-[240px] mx-auto mt-1">
                  Hover over coordinates on the map to initialize asset inspection.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

    </section>
  );
}
