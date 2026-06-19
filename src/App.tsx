import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Calendar, 
  Compass, 
  ChevronRight, 
  Send, 
  User, 
  Sparkles, 
  Clock, 
  CheckCircle, 
  ShieldCheck, 
  TrendingUp, 
  Coins, 
  Gem,
  Calculator,
  Grid,
  Map,
  Layers,
  ArrowUpRight,
  Info
} from 'lucide-react';

import { Property, Inquiry } from './types';
import { PROPERTIES, SERVICE_HIGHLIGHTS } from './data';
import PropertyModal from './components/PropertyModal';
import InquiryHistory from './components/InquiryHistory';
import InvestmentPortal from './components/InvestmentPortal';
import HeroBG from '@/assets/HeroBG.JPG';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProperty, setActiveProperty] = useState<Property | null>(null);
  const [isPortalOpen, setIsPortalOpen] = useState(false);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  
  // Quick VIP Callback Form State
  const [isVipModalOpen, setIsVipModalOpen] = useState(false);
  const [vipForm, setVipForm] = useState({ fullName: '', phone: '', email: '', preferredTime: 'Morning' });
  const [vipSubmitted, setVipSubmitted] = useState(false);

  // General Main Form State
  const [contactForm, setContactForm] = useState({
    fullName: '',
    email: '',
    inquiryType: 'Inquiry Type',
    message: ''
  });
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactError, setContactError] = useState('');

  // Local storage load
  useEffect(() => {
    const saved = localStorage.getItem('krrish_inquiries');
    if (saved) {
      try {
        setInquiries(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const saveInquiries = (updated: Inquiry[]) => {
    setInquiries(updated);
    localStorage.setItem('krrish_inquiries', JSON.stringify(updated));
  };

  const handleCreateInquiry = (inqData: Omit<Inquiry, 'id' | 'date' | 'status'>) => {
    const newInquiry: Inquiry = {
      ...inqData,
      id: `inq-${Date.now()}`,
      status: 'Pending',
      date: new Date().toISOString()
    };
    const updated = [newInquiry, ...inquiries];
    saveInquiries(updated);
  };

  const handleDeleteInquiry = (id: string) => {
    const updated = inquiries.filter(i => i.id !== id);
    saveInquiries(updated);
  };

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!contactForm.fullName || !contactForm.email || !contactForm.message || contactForm.inquiryType === 'Inquiry Type') {
      setContactError('Please complete all required fields and select an inquiry type.');
      return;
    }
    setContactError('');
    handleCreateInquiry({
      fullName: contactForm.fullName,
      email: contactForm.email,
      inquiryType: contactForm.inquiryType,
      message: contactForm.message
    });
    setContactSubmitted(true);
    setContactForm({ fullName: '', email: '', inquiryType: 'Inquiry Type', message: '' });
  };

  const handleVipSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!vipForm.fullName || !vipForm.phone || !vipForm.email) return;
    handleCreateInquiry({
      fullName: vipForm.fullName,
      email: vipForm.email,
      inquiryType: 'VIP Advisor Callback',
      message: `Callback scheduled for ${vipForm.preferredTime}. Telephone: ${vipForm.phone}`
    });
    setVipSubmitted(true);
    setTimeout(() => {
      setIsVipModalOpen(false);
      setVipSubmitted(false);
      setVipForm({ fullName: '', phone: '', email: '', preferredTime: 'Morning' });
    }, 3000);
  };

  // Filter properties
  const filteredProperties = selectedCategory === 'All'
    ? PROPERTIES
    : PROPERTIES.filter(p => p.category === selectedCategory);

  return (
    <div className="bg-surface-bg text-on-surface font-sans selection:bg-premium-gold/30 selection:text-primary min-h-screen flex flex-col justify-between overflow-x-hidden">
      
      {/* Dynamic Header */}
      <nav className="fixed top-0 w-full z-40 bg-white/80 backdrop-blur-md border-b border-outline-variant/30 h-20 flex justify-between items-center px-6 md:px-16 transition-all duration-300">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white shrink-0">
            <Gem className="w-4 h-4" />
          </span>
          <span className="font-sans text-xl font-bold text-primary tracking-wider">KRRISH ESTATE</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-10 text-xs font-mono tracking-widest uppercase font-medium">
          <a className="text-on-surface-variant hover:text-primary transition-colors" href="#expertise">Services</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors" href="#collections">Collections</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors" href="#about">About</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors" href="#contact">Contact</a>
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

      {/* Hero Section */}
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

      {/* About Us: Our Legacy */}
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
                Empowering international investors to conquer Dubai\'s luxury prime sectors securely.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Strategic Expertise Section */}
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
                    {/* Maps our icons dynamically */}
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

      {/* Featured Collections */}
      <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto" id="collections">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <span className="font-mono text-xs text-primary uppercase tracking-[0.3em] block mb-2">SELECTED LANDMARKS</span>
            <h2 className="text-4xl font-bold tracking-tight text-primary mb-3">Featured Collections</h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Explore our most premium acquisitions where landmark glass curves meet uncompromised quality in Dubai\'s prestigious sovereign zones.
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

      {/* Connect with Us (Inquiry + Map Grid) */}
      <section className="py-24 px-6 md:px-16 bg-primary text-white" id="contact">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Form Left half */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <span className="font-mono text-xs text-white/70 uppercase tracking-[0.3em] block mb-2">SECURE COMMISSION DEPT</span>
                <h2 className="text-4xl font-extrabold tracking-tight text-white">Connect with Us</h2>
                <p className="text-xs text-white/80 mt-2 leading-relaxed">
                  Establish certified communication lines with our Wealth Management Syndicate. Registered inquiries will be dispatched immediately.
                </p>
              </div>

              {contactSubmitted ? (
                <div className="bg-white/10 border border-white/20 p-8 rounded text-center space-y-4 shadow-xl">
                  <CheckCircle className="w-12 h-12 text-premium-gold mx-auto animate-pulse" />
                  <div>
                    <h4 className="text-lg font-bold uppercase tracking-wider text-premium-gold">Secure Inquiry Registered</h4>
                    <p className="text-xs text-white/90 leading-relaxed mt-2">
                      An authenticated client ID and preliminary advisory outline has been compiled. Check your electronic mail address shortly.
                    </p>
                  </div>
                  <button 
                    onClick={() => setContactSubmitted(false)}
                    className="text-xs font-mono uppercase bg-white/10 hover:bg-white/20 px-4 py-2 border border-white/20 rounded cursor-pointer"
                  >
                    Submit New Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  {contactError && (
                    <div className="p-3 bg-red-900/40 text-red-200 border border-red-500/30 text-xs rounded">
                      {contactError}
                    </div>
                  )}

                  <div>
                    <input 
                      type="text" 
                      placeholder="Full Name"
                      value={contactForm.fullName}
                      onChange={(e) => setContactForm({...contactForm, fullName: e.target.value})}
                      className="w-full bg-transparent border-0 border-b border-white/30 py-4 focus:ring-0 focus:border-white transition-colors text-sm text-white placeholder:text-white/50"
                    />
                  </div>
                  <div>
                    <input 
                      type="email" 
                      placeholder="Email Address"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                      className="w-full bg-transparent border-0 border-b border-white/30 py-4 focus:ring-0 focus:border-white transition-colors text-sm text-white placeholder:text-white/50"
                    />
                  </div>
                  <div>
                    <select 
                      value={contactForm.inquiryType}
                      onChange={(e) => setContactForm({...contactForm, inquiryType: e.target.value})}
                      className="w-full bg-transparent border-0 border-b border-white/30 py-4 focus:ring-0 focus:border-white transition-colors text-sm text-white focus:text-white cursor-pointer block"
                    >
                      <option className="bg-primary text-white" value="Inquiry Type">Inquiry Type</option>
                      <option className="bg-primary text-white" value="Acquisition">Acquisition Strategy</option>
                      <option className="bg-primary text-white" value="Investment">Sovereign Investment</option>
                      <option className="bg-primary text-white" value="Management">Asset Stewardship</option>
                      <option className="bg-primary text-white" value="VIP Inspection">Private Tour Scheduling</option>
                    </select>
                  </div>
                  <div>
                    <textarea 
                      placeholder="Your Message"
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                      className="w-full bg-transparent border-0 border-b border-white/30 py-4 focus:ring-0 focus:border-white transition-colors text-sm text-white placeholder:text-white/50 resize-none block"
                    />
                  </div>
                  <button 
                    type="submit"
                    className="bg-white text-primary hover:bg-premium-gold hover:text-white px-12 py-4 font-mono text-xs uppercase tracking-widest font-bold rounded transition-all w-full md:w-auto mt-6 shadow-md cursor-pointer"
                  >
                    Send Inquiry
                  </button>
                </form>
              )}
            </div>

            {/* Address & Static Map Right half */}
            <div className="lg:col-span-6 space-y-8 flex flex-col justify-between">
              <div className="relative h-[300px] w-full rounded overflow-hidden shadow-2xl border border-white/10 group">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrd3LE3kDe1Es9IEkRUgqZWcl_PbYo04Q7Gs9WZDwDZ6lDfqiCy8BOzunh4i92t6tqq6mnfeXMDbpP88cBmUF_EjVHhIgZ-8KlnofDgUgHDTWGaa5F0qaPEyaHKtJs0ca5kfqyQ_9QwPrf2B1QXNRTgghxNr2uvGFb7os5Cc83G0odCwjqzZh8e-tmxnYfqDpf9kCUBP8PRGIRewjP0vO3JlQHtMoJixO8lEJiRLqw8th7gFhw4fEG5oSSEm2ZzqQA_LWWVUwmaGZH" 
                  alt="Dubai Blueprint Vector Luxury Map"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-premium-gold animate-bounce" />
                  <span className="text-xs font-mono text-white/90">HQ: DIFC Corporate District</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-4 border-t border-white/10 text-xs">
                <div>
                  <h4 className="font-mono text-white/70 uppercase tracking-widest mb-2 font-bold">Headquarters</h4>
                  <p className="text-white/90 leading-relaxed font-sans font-medium">
                    Level 42, Burj Daman,<br />DIFC, Dubai, UAE
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-white/70 uppercase tracking-widest mb-2 font-bold">Direct Line</h4>
                  <p className="text-white/90 leading-relaxed font-sans font-medium">
                    +971 4 000 0000<br />concierge@krrish.com
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* User's Session Inquiry Tracker Sub-Module */}
          <div className="mt-16 bg-white/5 border border-white/10 rounded p-6 md:p-8">
            <InquiryHistory inquiries={inquiries} onDeleteInquiry={handleDeleteInquiry} />
          </div>

        </div>
      </section>

      {/* Footer */}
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

      {/* VIP Callback Inquiry Modal */}
      <AnimatePresence>
        {isVipModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-alabaster rounded p-6 md:p-8 max-w-md w-full relative shadow-2xl border border-outline-variant"
            >
              <button 
                onClick={() => setIsVipModalOpen(false)}
                className="absolute top-4 right-4 text-neutral-400 hover:text-black transition-colors shrink-0 cursor-pointer"
              >
                close
              </button>

              <div className="text-center mb-6">
                <span className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-2">
                  <User className="w-5 h-5" />
                </span>
                <h3 className="text-xl font-bold text-primary uppercase">VIP Advisory Callback</h3>
                <p className="text-xs text-neutral-500 mt-1">Leave your details and a portfolio officer will contact you directly.</p>
              </div>

              {vipSubmitted ? (
                <div className="bg-emerald-50 text-emerald-800 p-6 rounded border border-emerald-100 text-center space-y-2">
                  <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h4 className="font-bold text-sm uppercase">Priority Line Scheduled</h4>
                  <p className="text-xs text-emerald-700">A lead consultant has registered your priority callback payload.</p>
                </div>
              ) : (
                <form onSubmit={handleVipSubmit} className="space-y-4">
                  <div>
                    <label className="text-[10px] font-mono uppercase tracking-wide text-neutral-500 block mb-1">Full Legal Name</label>
                    <input 
                      type="text" 
                      required
                      value={vipForm.fullName}
                      onChange={(e) => setVipForm({...vipForm, fullName: e.target.value})}
                      placeholder="e.g. Baron Sterling"
                      className="w-full text-xs p-3 bg-white border border-slate-300 rounded focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary block"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono uppercase tracking-wide text-neutral-500 block mb-1">Encrypted Secondary Email</label>
                    <input 
                      type="email" 
                      required
                      value={vipForm.email}
                      onChange={(e) => setVipForm({...vipForm, email: e.target.value})}
                      placeholder="e.g. client@dubai-wealth.ae"
                      className="w-full text-xs p-3 bg-white border border-slate-300 rounded focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary block"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono uppercase tracking-wide text-neutral-500 block mb-1">Telephone Line</label>
                    <input 
                      type="tel" 
                      required
                      value={vipForm.phone}
                      onChange={(e) => setVipForm({...vipForm, phone: e.target.value})}
                      placeholder="e.g. +971 50 123 4567"
                      className="w-full text-xs p-3 bg-white border border-slate-300 rounded focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary block"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono uppercase tracking-wide text-neutral-500 block mb-1">Preferred Dial Time</label>
                    <select
                      value={vipForm.preferredTime}
                      onChange={(e) => setVipForm({...vipForm, preferredTime: e.target.value})}
                      className="w-full text-xs p-3 bg-white border border-slate-300 rounded focus:border-primary focus:outline-none block cursor-pointer"
                    >
                      <option value="Morning">Morning (09:00 - 12:00 UTC+4)</option>
                      <option value="Afternoon">Afternoon (12:00 - 17:00 UTC+4)</option>
                      <option value="Evening">Evening (17:00 - 20:00 UTC+4)</option>
                    </select>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-primary hover:bg-gold-dark text-white py-3.5 px-4 font-mono text-xs uppercase tracking-widest rounded transition-all shadow font-extrabold cursor-pointer"
                  >
                    Confirm Callback
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Property Details Modal */}
      <AnimatePresence>
        {activeProperty && (
          <PropertyModal 
            property={activeProperty} 
            onClose={() => setActiveProperty(null)}
            onInquire={(pName) => {
              setActiveProperty(null);
              setIsVipModalOpen(true);
            }}
            onSubmitInquiry={(inq) => {
              handleCreateInquiry(inq);
            }}
          />
        )}
      </AnimatePresence>

      {/* Investment Portal Screen */}
      <AnimatePresence>
        {isPortalOpen && (
          <InvestmentPortal 
            onClose={() => setIsPortalOpen(false)}
            onSubmitInquiry={(inq) => {
              handleCreateInquiry(inq);
            }}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
