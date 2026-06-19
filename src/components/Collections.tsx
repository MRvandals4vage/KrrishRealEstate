import React, { useState } from 'react';
import { Sparkles, ChevronRight } from 'lucide-react';
import { Property } from '../types';
import { PROPERTIES } from '../data';

interface CollectionsProps {
  setActiveProperty: (prop: Property) => void;
  setIsPortalOpen: (open: boolean) => void;
}

export default function Collections({ setActiveProperty, setIsPortalOpen }: CollectionsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredProperties = selectedCategory === 'All'
    ? PROPERTIES
    : PROPERTIES.filter(p => p.category === selectedCategory);

  return (
    <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto" id="collections">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div className="max-w-xl">
          <span className="font-mono text-xs text-primary uppercase tracking-[0.3em] block mb-2">SELECTED LANDMARKS</span>
          <h2 className="text-4xl font-bold tracking-tight text-primary mb-3">Featured Collections</h2>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Explore our most premium acquisitions where landmark glass curves meet uncompromised quality in Dubai's prestigious sovereign zones.
          </p>
        </div>

        {/* Interactive Filtering Tabs */}
        <div className="flex flex-wrap gap-2 text-xs font-mono uppercase tracking-wider">
          {['All', 'Residential', 'Beachfront', 'Mixed-Use'].map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 border transition-all rounded cursor-pointer ${
                selectedCategory === cat 
                  ? 'bg-primary text-white border-primary font-semibold' 
                  : 'bg-white border-outline-variant/30 text-neutral-500 hover:border-primary/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProperties.map((prop) => {
          return (
            <div 
              key={prop.id}
              className="group bg-white rounded border border-outline-variant/30 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image Wrap */}
              <div className="relative overflow-hidden h-[340px] bg-slate-100 cursor-pointer" onClick={() => setActiveProperty(prop)}>
                <img 
                  src={prop.image} 
                  alt={prop.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 opacity-60" />
                
                {/* Status Badge */}
                <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 text-[10px] font-mono uppercase tracking-widest font-semibold rounded-sm shadow-md">
                  {prop.specs.status}
                </div>

                <div className="absolute bottom-4 left-4 text-white text-xs font-mono bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-premium-gold animate-pulse" />
                  <span>Click to run yield calculator</span>
                </div>
              </div>

              {/* Property Detail */}
              <div className="p-6">
                <h4 
                  className="text-xl font-bold text-primary hover:text-premium-gold transition-colors mb-2 cursor-pointer"
                  onClick={() => setActiveProperty(prop)}
                >
                  {prop.name}
                </h4>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold bg-primary/15 text-primary px-2.5 py-1 rounded">
                    From ${prop.price.toLocaleString()}
                  </span>
                  <span className="text-xs text-neutral-500 font-mono italic">
                    Est. {prop.roi.rentalYield}% ROI
                  </span>
                </div>

                {/* Real spec counters */}
                <div className="grid grid-cols-3 border-t border-outline-variant/30 pt-4 text-center">
                  {prop.specs.beds && (
                    <div>
                      <p className="text-[10px] font-mono text-neutral-400 uppercase">Beds</p>
                      <p className="text-sm font-semibold text-neutral-800">{prop.specs.beds}</p>
                    </div>
                  )}
                  {prop.specs.baths && (
                    <div className="border-l border-r border-outline-variant/25">
                      <p className="text-[10px] font-mono text-neutral-400 uppercase">Baths</p>
                      <p className="text-sm font-semibold text-neutral-800">{prop.specs.baths}</p>
                    </div>
                  )}
                  {prop.specs.units && (
                    <div className="border-r border-outline-variant/25">
                      <p className="text-[10px] font-mono text-neutral-400 uppercase">Units</p>
                      <p className="text-sm font-semibold text-neutral-800">{prop.specs.units}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-[10px] font-mono text-neutral-400 uppercase">Area</p>
                    <p className="text-sm font-semibold text-neutral-800 shrink-0 truncate px-1">{prop.specs.type ? prop.specs.type : prop.specs.area}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Secondary prompt section to open main dashboard */}
      <div className="mt-16 bg-primary/5 border border-primary/10 rounded p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-1">
          <h4 className="text-base font-bold text-primary uppercase tracking-wider font-sans">Compare properties over simulated spreadsheets?</h4>
          <p className="text-xs text-on-surface-variant max-w-xl">
            Access the exclusive portal to calculate blended net dividend payments, compound quarterly appreciation indexes, and route private Gulfstream site logs.
          </p>
        </div>
        <button 
          onClick={() => setIsPortalOpen(true)}
          className="bg-primary hover:bg-primary/95 text-white px-6 py-3 font-mono text-xs uppercase tracking-widest rounded shadow-md font-semibold cursor-pointer shrink-0 transition-all active:scale-95"
        >
          Open Premium Portal
        </button>
      </div>
    </section>
  );
}
