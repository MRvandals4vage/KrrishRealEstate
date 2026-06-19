import React from 'react';
import { Building2, Coins, TrendingUp, ArrowUpRight } from 'lucide-react';
import { SERVICE_HIGHLIGHTS } from '../data';

export default function Expertise() {
  return (
    <section className="bg-surface-container-low py-24 px-6 md:px-16" id="expertise">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-primary uppercase tracking-[0.3em] block mb-2">OUR ELITE SERVICES</span>
          <h2 className="text-4xl font-extrabold tracking-tight text-primary">Strategic Expertise</h2>
          <p className="text-xs text-neutral-500 max-w-md mx-auto mt-2 leading-relaxed">
            A comprehensive three-prong architectural wealth loop engineered to protect and grow global capital.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICE_HIGHLIGHTS.map((srv, idx) => {
            return (
              <div 
                key={idx}
                className="bg-white p-8 border border-outline-variant/30 hover:border-premium-gold rounded transition-all duration-300 hover:shadow-lg group"
              >
                <div className="w-14 h-14 flex items-center justify-center bg-primary/10 text-primary mb-6 rounded-full group-hover:bg-primary group-hover:text-white transition-all">
                  {srv.icon === 'domain' && <Building2 className="w-6 h-6" />}
                  {srv.icon === 'account_balance' && <Coins className="w-6 h-6" />}
                  {srv.icon === 'monitoring' && <TrendingUp className="w-6 h-6" />}
                </div>
                <h3 className="text-xl font-bold text-primary mb-4">{srv.title}</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {srv.description}
                </p>

                <div className="mt-6 flex items-center gap-1.5 text-xs font-mono text-premium-gold font-bold uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Enter Wealth Desk</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
