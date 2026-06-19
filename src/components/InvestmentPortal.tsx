import React, { useState } from 'react';
import { Property, Inquiry } from '../types';
import { PROPERTIES } from '../data';
import { Shield, Sparkles, TrendingUp, Compass, Landmark, DollarSign, ArrowRight, TableProperties, PlaneTakeoff, Info, Check } from 'lucide-react';

interface InvestmentPortalProps {
  onClose: () => void;
  onSubmitInquiry: (inquiry: Omit<Inquiry, 'id' | 'date' | 'status'>) => void;
}

export default function InvestmentPortal({ onClose, onSubmitInquiry }: InvestmentPortalProps) {
  const [budget, setBudget] = useState(5000000);
  const [selectedDistrict, setSelectedDistrict] = useState<'all' | 'downtown' | 'palm' | 'difc'>('all');
  const [jetForm, setJetForm] = useState({
    fullName: '',
    email: '',
    arrivalDate: '',
    passengers: 2,
    hotelRequired: 'Yes'
  });
  const [jetSubmitted, setJetSubmitted] = useState(false);

  // Suggested portfolio allocations based on selected budget
  const suggestedProperties = PROPERTIES.filter(p => p.price <= budget);
  const totalPrice = suggestedProperties.reduce((sum, p) => sum + p.price, 0);
  const averageYield = suggestedProperties.length > 0 
    ? (suggestedProperties.reduce((sum, p) => sum + p.roi.rentalYield, 0) / suggestedProperties.length).toFixed(1)
    : '0.0';
  
  const averageAppreciation = suggestedProperties.length > 0
    ? (suggestedProperties.reduce((sum, p) => sum + p.roi.appreciationRate, 0) / suggestedProperties.length).toFixed(1)
    : '0.0';

  // District trend data (Bespoke SVG-ready coordinates)
  const historicalIndices = [
    { year: 2021, palm: 100, downtown: 100, difc: 100 },
    { year: 2022, palm: 114, downtown: 108, difc: 105 },
    { year: 2023, palm: 132, downtown: 119, difc: 112 },
    { year: 2024, palm: 151, downtown: 131, difc: 122 },
    { year: 2025, palm: 178, downtown: 144, difc: 135 },
    { year: 2026, palm: 210, downtown: 158, difc: 148 }
  ];

  const handleJetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jetForm.fullName || !jetForm.email || !jetForm.arrivalDate) return;
    
    onSubmitInquiry({
      fullName: jetForm.fullName,
      email: jetForm.email,
      inquiryType: 'Private Jet Site Tour',
      message: `VIP Private Site Inspection booked for ${jetForm.arrivalDate}. Passengers: ${jetForm.passengers}. Luxury Hotel Required: ${jetForm.hotelRequired}.`
    });
    setJetSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md overflow-y-auto flex items-center justify-center p-4">
      <div className="bg-premium-dark text-white rounded-lg w-full max-w-6xl shadow-2xl border border-outline-variant/20 overflow-hidden my-8">
        
        {/* Header Ribbon */}
        <div className="bg-primary px-6 py-4 flex items-center justify-between border-b border-outline-variant/30">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-white" />
            <div>
              <h2 className="text-lg font-bold tracking-tight text-white uppercase font-sans">KRRISH PRIVATE PORTAL</h2>
              <p className="text-[10px] text-white/80 font-mono">AUTHORIZED INVESTOR ACCESS</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-white hover:text-white/80 font-mono text-sm uppercase border border-white/20 px-3 py-1 bg-white/5 hover:bg-white/10 rounded cursor-pointer"
          >
            Exit Portal
          </button>
        </div>

        {/* Triple Grid Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-px bg-outline-variant/20">
          
          {/* Section 1: Dynamic Allocation & Portfolio builder */}
          <div className="lg:col-span-4 p-6 md:p-8 bg-premium-dark space-y-6">
            <div>
              <span className="text-[10px] font-mono text-premium-gold uppercase tracking-[0.2em] block mb-2">ALLOCATION PLANNER</span>
              <h3 className="text-2xl font-bold tracking-tight mb-2">Interactive Sovereign Calculator</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Map your liquidity limits to our active architectural acquisitions. View average yields and suggested estate portfolios instantly.
              </p>
            </div>

            <div className="space-y-4 bg-white/5 p-4 rounded border border-white/10">
              <div className="flex justify-between text-xs font-mono">
                <span>LIQUID CAPITAL BUDGET</span>
                <span className="text-premium-gold font-bold">${(budget / 1000000).toFixed(1)}M USD</span>
              </div>
              <input 
                type="range" 
                min={2500000} 
                max={15000000} 
                step={500000}
                value={budget} 
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full accent-premium-gold"
              />
              <div className="flex justify-between text-[10px] text-neutral-400 font-mono">
                <span>$2.5M Min</span>
                <span>$15.0M Max</span>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold font-mono text-neutral-400 uppercase tracking-widest">Matched Assets ({suggestedProperties.length})</h4>
              
              {suggestedProperties.length > 0 ? (
                <div className="space-y-2">
                  {suggestedProperties.map(p => (
                    <div key={p.id} className="flex justify-between items-center p-3 bg-white/5 border border-white/5 hover:border-premium-gold/30 rounded transition-all">
                      <div>
                        <p className="text-xs font-bold text-white leading-normal">{p.name}</p>
                        <p className="text-[10px] text-neutral-400 font-mono uppercase">{p.category}</p>
                      </div>
                      <p className="text-xs font-mono font-bold text-premium-gold">${(p.price / 1000000).toFixed(2)}M</p>
                    </div>
                  ))}

                  <div className="border-t border-outline-variant/20 pt-4 mt-2 space-y-2 text-xs font-mono">
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Total Purchase:</span>
                      <span className="text-white font-bold">${(totalPrice / 1000000).toFixed(2)}M</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Blended Net Yield:</span>
                      <span className="text-emerald-400 font-bold">{averageYield}% p.a.</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Appreciation Rate:</span>
                      <span className="text-emerald-400 font-bold">+{averageAppreciation}% avg</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-white/5 border border-white/5 rounded text-center text-xs text-neutral-400">
                  Increase capital budget to match Krrish's ultra-premium collections.
                </div>
              )}
            </div>
          </div>

          {/* Section 2: Historical Indices & District Trends */}
          <div className="lg:col-span-4 p-6 md:p-8 bg-premium-dark flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-mono text-premium-gold uppercase tracking-[0.2em] block mb-2">CAPITAL RETENTION ACCRUAL</span>
                <h3 className="text-2xl font-bold tracking-tight mb-2">District Value Benchmarks</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Refined growth tracking index of premium land values from 2021 through 2026.
                </p>
              </div>

              {/* District filters */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {(['all', 'palm', 'downtown', 'difc'] as const).map(dis => (
                  <button
                    key={dis}
                    onClick={() => setSelectedDistrict(dis)}
                    className={`text-[10px] font-mono uppercase px-2.5 py-1 rounded transition-colors cursor-pointer ${
                      selectedDistrict === dis ? 'bg-premium-gold text-white font-bold' : 'bg-white/5 text-neutral-400 hover:bg-white/10'
                    }`}
                  >
                    {dis === 'all' ? 'All Districts' : dis.toUpperCase()}
                  </button>
                ))}
              </div>

              {/* Bespoke SVG Line Chart */}
              <div className="relative pt-6 h-[200px] w-full">
                <svg className="w-full h-full" viewBox="0 0 400 180" fill="none">
                  {/* Grid Lines */}
                  <line x1="0" y1="140" x2="400" y2="140" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="0" y1="90" x2="400" y2="90" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="0" y1="40" x2="400" y2="40" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="3 3" />

                  {/* Lines for Palm Jumeirah (Golden) */}
                  {(selectedDistrict === 'all' || selectedDistrict === 'palm') && (
                    <path
                      d={`M 10 140 L 80 125 L 150 102 L 220 78 L 290 42 L 360 10`}
                      fill="none"
                      stroke="#E39720"
                      strokeWidth="2.5"
                      className="transition-all duration-700"
                    />
                  )}

                  {/* Lines for Downtown (Silver) */}
                  {(selectedDistrict === 'all' || selectedDistrict === 'downtown') && (
                    <path
                      d={`M 10 140 L 80 131 L 150 118 L 220 102 L 290 85 L 360 68`}
                      fill="none"
                      stroke="#C1C2C4"
                      strokeWidth="2"
                      className="transition-all duration-700"
                    />
                  )}

                  {/* Lines for DIFC (Blueish/Teal) */}
                  {(selectedDistrict === 'all' || selectedDistrict === 'difc') && (
                    <path
                      d={`M 10 140 L 80 135 L 150 126 L 220 114 L 290 98 L 360 82`}
                      fill="none"
                      stroke="#4F46E5"
                      strokeWidth="2"
                      className="transition-all duration-700"
                    />
                  )}

                  {/* Year labels */}
                  <text x="10" y="170" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">2021</text>
                  <text x="80" y="170" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">2022</text>
                  <text x="150" y="170" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">2023</text>
                  <text x="220" y="170" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">2024</text>
                  <text x="290" y="170" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">2025</text>
                  <text x="360" y="170" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">2026</text>
                </svg>
              </div>

              {/* Legend */}
              <div className="flex justify-between items-center bg-white/5 p-3 rounded text-[10px] font-mono">
                <span className="flex items-center gap-1.5 text-neutral-400">
                  <span className="w-2.5 h-2.5 bg-premium-gold block rounded-full" />
                  Palm Jumeirah
                </span>
                <span className="flex items-center gap-1.5 text-neutral-400">
                  <span className="w-2.5 h-2.5 bg-[#C1C2C4] block rounded-full" />
                  Downtown
                </span>
                <span className="flex items-center gap-1.5 text-neutral-400">
                  <span className="w-2.5 h-2.5 bg-indigo-600 block rounded-full" />
                  DIFC Financial
                </span>
              </div>
            </div>

            <p className="text-[10px] text-neutral-500 leading-normal mt-6 font-mono border-t border-white/5 pt-3">
              *Index normalized to base 100 starting Q1 2021. Data provided by Krrish Research Intelligence and Dubai Land Department records.
            </p>
          </div>

          {/* Section 3: Private Jet Site Inspection Booking */}
          <div className="lg:col-span-4 p-6 md:p-8 bg-premium-dark/95 border-l border-white/5">
            <span className="text-[10px] font-mono text-premium-gold uppercase tracking-[0.2em] block mb-2">SITE PRIVATE CONCIERGE</span>
            <h3 className="text-2xl font-bold tracking-tight mb-2">Book Private Jet Site Tour</h3>
            <p className="text-xs text-neutral-400 mb-6 leading-relaxed">
              We arrange exclusive Gulfstream G650 transport and Ritz-Carlton suites for clients scheduling private inspections over $5M in volume.
            </p>

            {jetSubmitted ? (
              <div className="bg-white/5 border border-premium-gold/30 p-6 rounded text-center space-y-3">
                <div className="bg-primary hover:bg-primary/95 text-white w-12 h-12 flex items-center justify-center rounded-full mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-sm font-bold uppercase text-premium-gold tracking-widest">Jet Route Proposed</h4>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Our Chief Aviation Officer and Private Wealth Counsel have received your request. A preliminary flight log will be delivered to your email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleJetSubmit} className="space-y-4">
                <div>
                  <label className="text-[10px] font-mono uppercase text-neutral-400 block mb-1">Full Legal Name</label>
                  <input
                    type="text"
                    required
                    value={jetForm.fullName}
                    onChange={(e) => setJetForm({...jetForm, fullName: e.target.value})}
                    placeholder="e.g. Arthur Pendragon"
                    className="w-full text-xs p-3 bg-white/5 border border-white/10 rounded focus:border-premium-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono uppercase text-neutral-400 block mb-1">Encrypted Secondary Email</label>
                  <input
                    type="email"
                    required
                    value={jetForm.email}
                    onChange={(e) => setJetForm({...jetForm, email: e.target.value})}
                    placeholder="e.g. arthur@royal-wealth.ch"
                    className="w-full text-xs p-3 bg-white/5 border border-white/10 rounded focus:border-premium-gold focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-mono uppercase text-neutral-400 block mb-1">Expected Arrival</label>
                    <input
                      type="date"
                      required
                      value={jetForm.arrivalDate}
                      onChange={(e) => setJetForm({...jetForm, arrivalDate: e.target.value})}
                      className="w-full text-xs p-3 bg-white/5 border border-white/10 rounded focus:border-premium-gold focus:outline-none text-white block"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono uppercase text-neutral-400 block mb-1">VIP Passengers</label>
                    <select
                      value={jetForm.passengers}
                      onChange={(e) => setJetForm({...jetForm, passengers: Number(e.target.value)})}
                      className="w-full text-xs p-3 bg-white/5 border border-white/10 rounded focus:border-premium-gold focus:outline-none block"
                    >
                      <option value={1} className="bg-premium-dark text-white">1 (Sole Principal)</option>
                      <option value={2} className="bg-premium-dark text-white">2 (Principal & Advisor)</option>
                      <option value={4} className="bg-premium-dark text-white">4 (Executive Council)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-mono uppercase text-neutral-400 block mb-1">Luxury Penthouse Booking Required?</label>
                  <select
                    value={jetForm.hotelRequired}
                    onChange={(e) => setJetForm({...jetForm, hotelRequired: e.target.value})}
                    className="w-full text-xs p-3 bg-white/5 border border-white/10 rounded focus:border-premium-gold focus:outline-none block"
                  >
                    <option value="Yes" className="bg-premium-dark text-white">Yes - Burj Al Arab Presidential</option>
                    <option value="No" className="bg-premium-dark text-white">No - Private Estate Managed Arranged</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-gold-dark text-white font-mono text-xs uppercase py-4 rounded tracking-widest font-bold border border-premium-gold/30 hover:border-premium-gold transition-all block text-center cursor-pointer"
                >
                  Propose Flight Path
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
