import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, CheckCircle } from 'lucide-react';

import { Property, Inquiry } from './types';
import PropertyModal from './components/PropertyModal';
import InvestmentPortal from './components/InvestmentPortal';
import HeroBG from '@/assets/HeroBG.JPG';

// Extracted sections and components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Contact from './components/Contact';
import Explore from './components/Explore';
import About from './components/About';
import Expertise from './components/Expertise';
import Collections from './components/Collections';
import Footer from './components/Footer';

export default function App() {
  const [activeProperty, setActiveProperty] = useState<Property | null>(null);
  const [isPortalOpen, setIsPortalOpen] = useState(false);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  // Quick VIP Callback Form State
  const [isVipModalOpen, setIsVipModalOpen] = useState(false);
  const [vipForm, setVipForm] = useState({ fullName: '', phone: '', email: '', preferredTime: 'Morning' });
  const [vipSubmitted, setVipSubmitted] = useState(false);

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

  return (
    <div className="bg-surface-bg text-on-surface font-sans selection:bg-premium-gold/30 selection:text-primary min-h-screen flex flex-col justify-between overflow-x-hidden">

      {/* Navigation */}
      <Navbar setIsPortalOpen={setIsPortalOpen} setIsVipModalOpen={setIsVipModalOpen} />

      {/* Main layout in custom requested order */}
      <div className="pt-20">
        <Hero setIsPortalOpen={setIsPortalOpen} HeroBG={HeroBG} />

        <Contact
          inquiries={inquiries}
          onDeleteInquiry={handleDeleteInquiry}
          handleCreateInquiry={handleCreateInquiry}
        />

        <Explore />

        <About />

        <Expertise />

        <Collections
          setActiveProperty={setActiveProperty}
          setIsPortalOpen={setIsPortalOpen}
        />
      </div>

      {/* Footer */}
      <Footer setIsPortalOpen={setIsPortalOpen} />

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
                      onChange={(e) => setVipForm({ ...vipForm, fullName: e.target.value })}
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
                      onChange={(e) => setVipForm({ ...vipForm, email: e.target.value })}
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
                      onChange={(e) => setVipForm({ ...vipForm, phone: e.target.value })}
                      placeholder="e.g. +971 50 123 4567"
                      className="w-full text-xs p-3 bg-white border border-slate-300 rounded focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary block"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono uppercase tracking-wide text-neutral-500 block mb-1">Preferred Dial Time</label>
                    <select
                      value={vipForm.preferredTime}
                      onChange={(e) => setVipForm({ ...vipForm, preferredTime: e.target.value })}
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
