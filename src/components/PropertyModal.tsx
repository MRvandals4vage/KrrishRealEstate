import React, { useState } from 'react';
import { Property, Inquiry } from '../types';
import { X, Calculator, TrendingUp, Check, Phone, DollarSign, Calendar, ChevronLeft, ChevronRight, Send, AlertCircle } from 'lucide-react';

interface PropertyModalProps {
  property: Property;
  onClose: () => void;
  onInquire: (propertyName: string) => void;
  onSubmitInquiry: (inquiry: Omit<Inquiry, 'id' | 'date' | 'status'>) => void;
}

export default function PropertyModal({
  property,
  onClose,
  onSubmitInquiry
}: PropertyModalProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState<'details' | 'calculator'>('details');
  
  // Interactive Mortgage Calculator State
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(4.5);
  const [loanTermYrs, setLoanTermYrs] = useState(25);
  const [customPrice, setCustomPrice] = useState(property.price);

  // Quick inquiry state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(`I am interested in acquiring ${property.name}. Please contact me to schedule a private viewing.`);
  const [inquiryType, setInquiryType] = useState('Acquisition');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Math equations for Mortgage
  const principal = customPrice * (1 - downPaymentPct / 100);
  const monthlyRate = (interestRate / 100) / 12;
  const totalMonths = loanTermYrs * 12;
  
  let monthlyPayment = 0;
  if (monthlyRate > 0) {
    monthlyPayment = (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / 
                     (Math.pow(1 + monthlyRate, totalMonths) - 1);
  } else {
    monthlyPayment = principal / totalMonths;
  }

  const yearlyPayment = monthlyPayment * 12;
  const totalCost = monthlyPayment * totalMonths;
  const totalInterest = totalCost - principal;
  
  // High-end ROI calculation based on custom yield variables
  const yearlyRentalIncome = customPrice * (property.roi.rentalYield / 100);
  const projectedAppreciation5Yrs = customPrice * Math.pow(1 + (property.roi.appreciationRate / 100), 5) - customPrice;

  const handlePrevImage = () => {
    setActiveImage((prev) => (prev > 0 ? prev - 1 : property.images.length - 1));
  };

  const handleNextImage = () => {
    setActiveImage((prev) => (prev < property.images.length - 1 ? prev + 1 : 0));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      setErrorMsg('Please enter your name and email address so our concierge can reach you.');
      return;
    }
    setErrorMsg('');
    onSubmitInquiry({
      fullName,
      email,
      inquiryType,
      message,
      propertyName: property.name
    });
    setFormSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-alabaster rounded-DEFAULT w-full max-w-5xl shadow-2xl overflow-hidden relative border border-outline-variant">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white/10 hover:bg-white/20 text-white rounded-full p-2 backdrop-blur-md transition-all cursor-pointer"
          id="close-modal-btn"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Column: Image Gallery & Dynamic specs */}
          <div className="lg:col-span-7 bg-premium-dark flex flex-col justify-between relative min-h-[400px]">
            {/* Gallery Image */}
            <div className="w-full relative flex-1 min-h-[300px]">
              <img 
                src={property.images[activeImage]} 
                alt={`${property.name} angle`} 
                className="w-full h-full object-cover absolute inset-0"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-premium-dark via-transparent to-black/30" />
              
              {/* Navigation Arrows */}
              <button 
                onClick={handlePrevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={handleNextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full cursor-pointer transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Angle Dots Indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                {property.images.map((_, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`w-2 h-2 rounded-full transition-all ${idx === activeImage ? 'bg-premium-gold w-4' : 'bg-white/50'}`}
                  />
                ))}
              </div>
            </div>

            {/* Quick Specs & High Quality ROI metrics */}
            <div className="p-6 bg-premium-dark text-white border-t border-outline-variant/20">
              <span className="font-mono text-label-sm text-premium-gold uppercase tracking-widest">{property.category}</span>
              <h2 className="text-3xl font-bold tracking-tight mb-4">{property.name}</h2>
              
              <div className="grid grid-cols-3 gap-4 border-t border-b border-outline-variant/10 py-4 mb-4">
                {property.specs.beds && (
                  <div>
                    <span className="text-neutral-400 font-mono text-xs block">Beds</span>
                    <span className="font-sans font-bold text-lg">{property.specs.beds}</span>
                  </div>
                )}
                {property.specs.baths && (
                  <div className="border-l border-outline-variant/10 pl-4">
                    <span className="text-neutral-400 font-mono text-xs block">Baths</span>
                    <span className="font-sans font-bold text-lg">{property.specs.baths}</span>
                  </div>
                )}
                {property.specs.units && (
                  <div>
                    <span className="text-neutral-400 font-mono text-xs block">Units</span>
                    <span className="font-sans font-bold text-lg">{property.specs.units}</span>
                  </div>
                )}
                {property.specs.type && (
                  <div className="border-l border-outline-variant/10 pl-4">
                    <span className="text-neutral-400 font-mono text-xs block">Type</span>
                    <span className="font-sans font-bold text-lg">{property.specs.type}</span>
                  </div>
                )}
                <div className="border-l border-outline-variant/10 pl-4">
                  <span className="text-neutral-400 font-mono text-xs block">Area</span>
                  <span className="font-sans font-bold text-lg">{property.specs.area}</span>
                </div>
              </div>

              {/* High precision ROI projection display */}
              <div className="flex justify-between items-center bg-white/5 rounded p-3">
                <div>
                  <span className="text-neutral-400 text-xs font-mono block">Estimated Net Yield</span>
                  <span className="text-premium-gold font-sans font-bold text-lg">{property.roi.rentalYield}% <span className="text-xs text-neutral-400">p.a.</span></span>
                </div>
                <div className="text-right">
                  <span className="text-neutral-400 text-xs font-mono block">5-Year Capital Growth</span>
                  <span className="text-emerald-400 font-sans font-bold text-lg">+{property.roi.appreciationRate}% <span className="text-xs text-neutral-400">proj.</span></span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Tabbed Content (Specs vs Calculator vs Direct Purchase Application) */}
          <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between max-h-[90vh] overflow-y-auto">
            
            {/* Tabs Selector */}
            <div className="flex border-b border-slate-200 mb-6">
              <button
                onClick={() => setActiveTab('details')}
                className={`pb-3 pr-6 font-semibold transition-all relative cursor-pointer ${activeTab === 'details' ? 'text-primary' : 'text-neutral-400'}`}
              >
                Key Specifications
                {activeTab === 'details' && <div className="absolute bottom-0 left-0 right-6 h-0.5 bg-primary" />}
              </button>
              <button
                onClick={() => setActiveTab('calculator')}
                className={`pb-3 px-6 font-semibold transition-all relative cursor-pointer flex items-center gap-1.5 ${activeTab === 'calculator' ? 'text-primary' : 'text-neutral-400'}`}
              >
                <Calculator className="w-4 h-4" />
                Yield & Purchase Planner
                {activeTab === 'calculator' && <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-primary" />}
              </button>
            </div>

            {/* TAB CONTENT: DETAILS */}
            {activeTab === 'details' && (
              <div className="flex-1 space-y-6">
                <div>
                  <span className="text-neutral-400 font-mono text-xs uppercase tracking-widest block mb-1">Price Estimation</span>
                  <p className="text-3xl font-extrabold text-primary font-mono">${property.price.toLocaleString()}</p>
                  <p className="text-xs text-on-surface-variant/80 mt-1">Estimated luxury registration, concierge integration, and title transfer fees included.</p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-semibold uppercase text-neutral-700 tracking-wider">The Concept</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {property.description}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-semibold uppercase text-neutral-700 tracking-wider">Premium Inclusions</h4>
                  <div className="grid grid-cols-1 gap-2">
                    {property.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center text-sm text-neutral-700">
                        <span className="bg-primary/10 text-primary p-1 rounded-full mr-2.5">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: CALCULATOR */}
            {activeTab === 'calculator' && (
              <div className="flex-1 space-y-5">
                <div className="bg-surface-container-low p-4 rounded-lg space-y-3">
                  <h4 className="text-xs font-bold font-mono tracking-wider text-neutral-600 uppercase">Input parameters</h4>
                  
                  {/* Property Price slider/input */}
                  <div>
                    <div className="flex justify-between text-xs font-mono text-neutral-600">
                      <span>Investment Capital ($)</span>
                      <span className="font-bold">${customPrice.toLocaleString()}</span>
                    </div>
                    <input 
                      type="range" 
                      min={property.price * 0.8} 
                      max={property.price * 1.5} 
                      step={50000}
                      value={customPrice} 
                      onChange={(e) => setCustomPrice(Number(e.target.value))}
                      className="w-full accent-premium-gold"
                    />
                  </div>

                  {/* Down Payment pct */}
                  <div>
                    <div className="flex justify-between text-xs font-mono text-neutral-600">
                      <span>Equity Downpayment (%)</span>
                      <span className="font-bold">{downPaymentPct}% (${(customPrice * downPaymentPct / 100).toLocaleString()})</span>
                    </div>
                    <input 
                      type="range" 
                      min={10} 
                      max={90} 
                      value={downPaymentPct} 
                      onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                      className="w-full accent-premium-gold"
                    />
                  </div>

                  {/* Monthly Interest Rate slider */}
                  <div>
                    <div className="flex justify-between text-xs font-mono text-neutral-600">
                      <span>Annual Financing Rate (%)</span>
                      <span className="font-bold">{interestRate}%</span>
                    </div>
                    <input 
                      type="range" 
                      min={1} 
                      max={10} 
                      step={0.1}
                      value={interestRate} 
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full accent-premium-gold"
                    />
                  </div>

                  {/* Loan Term slider */}
                  <div>
                    <div className="flex justify-between text-xs font-mono text-neutral-600">
                      <span>Financing Period</span>
                      <span className="font-bold">{loanTermYrs} Years</span>
                    </div>
                    <input 
                      type="range" 
                      min={5} 
                      max={30} 
                      step={5}
                      value={loanTermYrs} 
                      onChange={(e) => setLoanTermYrs(Number(e.target.value))}
                      className="w-full accent-premium-gold"
                    />
                  </div>
                </div>

                {/* Calculation Outputs */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-primary/5 p-4 rounded-lg border border-primary/10">
                    <span className="text-[10px] text-neutral-500 font-mono block uppercase">Monthly Mortgage</span>
                    <span className="text-xl font-extrabold text-primary font-mono">${Math.round(monthlyPayment).toLocaleString()}</span>
                  </div>
                  <div className="bg-primary/5 p-4 rounded-lg border border-primary/10">
                    <span className="text-[10px] text-neutral-500 font-mono block uppercase">Principal financed</span>
                    <span className="text-xl font-semibold text-neutral-700 font-mono">${Math.round(principal).toLocaleString()}</span>
                  </div>
                  <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-100">
                    <span className="text-[10px] text-emerald-700 font-mono block uppercase">Projected Annual Yield</span>
                    <span className="text-xl font-extrabold text-emerald-800 font-mono">${Math.round(yearlyRentalIncome).toLocaleString()}</span>
                    <span className="text-[10px] text-emerald-600 block mt-0.5">Based on {property.roi.rentalYield}% yield</span>
                  </div>
                  <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-100">
                    <span className="text-[10px] text-emerald-700 font-mono block uppercase">Est. 5Y Capital Growth</span>
                    <span className="text-xl font-extrabold text-emerald-800 font-mono">+${Math.round(projectedAppreciation5Yrs).toLocaleString()}</span>
                    <span className="text-[10px] text-emerald-600 block mt-0.5">{property.roi.appreciationRate}% compounded p.a.</span>
                  </div>
                </div>
              </div>
            )}

            {/* Quick Contact Form (Static footer of right column) */}
            <div className="mt-8 pt-6 border-t border-slate-200">
              {formSubmitted ? (
                <div className="bg-emerald-50 text-emerald-800 p-4 rounded border border-emerald-100 text-center animate-fade-in">
                  <Check className="w-8 h-8 mx-auto text-emerald-600 mb-2" />
                  <h4 className="font-bold text-sm">Inquiry Submitted To Counsel</h4>
                  <p className="text-xs mt-1 text-emerald-700">A dedicated private portfolio manager will reach out to you within the hour via email.</p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <h4 className="text-sm font-bold text-neutral-800 uppercase tracking-wider flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-premium-gold" />
                    Secure Private Viewing
                  </h4>
                  
                  {errorMsg && (
                    <div className="p-3 bg-red-50 text-red-800 text-xs rounded flex items-center gap-1.5 border border-red-100">
                      <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    <input 
                      type="text" 
                      placeholder="Your Full Name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="text-xs p-3 bg-white border border-slate-300 rounded focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary w-full"
                    />
                    <input 
                      type="email" 
                      placeholder="Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="text-xs p-3 bg-white border border-slate-300 rounded focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary w-full"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 items-center">
                    <select
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="text-xs p-3 bg-white border border-slate-300 rounded focus:outline-none focus:border-primary w-full"
                    >
                      <option value="Acquisition">Acquisition</option>
                      <option value="Investment">Investment</option>
                      <option value="Schedule Viewing">Schedule Viewing</option>
                      <option value="Inquire Specs">Inquire Specs</option>
                    </select>

                    <button 
                      type="submit"
                      className="bg-primary hover:bg-primary/95 text-white py-3 px-4 font-mono text-xs uppercase tracking-wider rounded transition-all flex items-center justify-center gap-1 w-full font-semibold cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Inquire Option
                    </button>
                  </div>
                </form>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
