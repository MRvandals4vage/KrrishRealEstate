import React from 'react';

export default function About() {
  return (
    <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto" id="about">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        <div className="lg:col-span-6 space-y-6">
          <span className="font-mono text-xs text-primary uppercase tracking-[0.3em] block">SINCE 1998</span>
          <h2 className="text-4xl font-extrabold tracking-tight text-primary">Our Legacy</h2>
          <p className="text-base text-on-surface-variant leading-relaxed">
            Krrish Real Estate stands as a pillar of unwavering trust and architectural brilliance in the Middle Eastern luxury market. For over two decades, we have redefined the skylines of major metropolises—delivering hyper-exclusive properties that are not just homes, but generational legacies.
          </p>
          <p className="text-sm text-on-surface-variant/90 leading-relaxed">
            Our governing philosophy commitment to "Modern Authority" ensures that every single acquisition, capital investment, and portfolio management project is handled with meticulous precision. We cater exclusively to global high-net-worth individuals who demand more than metrics—they demand a peerless standard of living.
          </p>

          {/* Micro timelines info */}
          <div className="grid grid-cols-2 gap-4 border-t border-outline-variant/30 pt-6">
            <div>
              <span className="text-2xl font-extrabold text-primary font-mono">$12B+</span>
              <p className="text-xs text-neutral-500 uppercase tracking-wide font-mono mt-0.5">Asset Transactions</p>
            </div>
            <div>
              <span className="text-2xl font-extrabold text-primary font-mono">98%</span>
              <p className="text-xs text-neutral-500 uppercase tracking-wide font-mono mt-0.5">Retained Client base</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 relative h-[500px]">
          <div 
            className="w-full h-full bg-cover bg-center rounded shadow-inner border border-outline-variant/30"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBBtRr21FG125BLoCoSAbTnrXChP50-c9f6VE_DlDydTO1whov5p5kPmtUR8EMUGNx70nBFvtXavVscR1FY6HV6tOH9d9vN9Mn4qO44Wx92cmd-PXS-s35FDjN5jBC1VwXRzcMjBUxHlXhzlOIejCFSSo5YmnVdFkKNPz_XLor2w464C7wC_hvtJjuq8sz_tC_noPAfN9tn1s24SEeLNdpUrvxhotUFHtAZPAfV8Hr4sLdH2LCi1CWWmF2bOcBBUl0WaC4-9cekimlO')`
            }}
            referrerPolicy="no-referrer"
          />
          {/* Interactive Badge Layer */}
          <div className="absolute -bottom-6 -left-6 bg-premium-gold text-white p-6 rounded shadow-xl max-w-xs border border-white/10 hover:scale-105 transition-transform duration-300">
            <p className="text-3xl font-extrabold font-mono mb-1 text-white">25+</p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/90">Years of Peerless Excellence</p>
            <p className="text-[11px] text-white/85 mt-2 leading-relaxed">
              Empowering international investors to conquer Dubai's luxury prime sectors securely.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
