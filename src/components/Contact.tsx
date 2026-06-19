import React, { useState } from 'react';
import { CheckCircle, Gem } from 'lucide-react';
import { Inquiry } from '../types';
import InquiryHistory from './InquiryHistory';

interface ContactProps {
  inquiries: Inquiry[];
  onDeleteInquiry: (id: string) => void;
  handleCreateInquiry: (inqData: Omit<Inquiry, 'id' | 'date' | 'status'>) => void;
}

export default function Contact({ inquiries, onDeleteInquiry, handleCreateInquiry }: ContactProps) {
  const [contactForm, setContactForm] = useState({
    fullName: '',
    email: '',
    inquiryType: 'Inquiry Type',
    message: ''
  });
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactError, setContactError] = useState('');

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

  return (
    <section className="py-24 px-6 md:px-16 bg-primary text-white" id="contact">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-8">
          <div className="text-center">
            <span className="font-mono text-xs text-white/70 uppercase tracking-[0.3em] block mb-2">SECURE COMMISSION DEPT</span>
            <h2 className="text-4xl font-extrabold tracking-tight text-white">Connect with Us</h2>
            <p className="text-xs text-white/80 mt-2 max-w-xl mx-auto leading-relaxed">
              Establish certified communication lines with our Wealth Management Syndicate. Registered inquiries will be dispatched immediately.
            </p>
          </div>

          {contactSubmitted ? (
            <div className="bg-white/10 border border-white/20 p-8 rounded text-center space-y-4 shadow-xl max-w-2xl mx-auto">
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
            <form onSubmit={handleContactSubmit} className="space-y-6 max-w-2xl mx-auto">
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
                  onChange={(e) => setContactForm({ ...contactForm, fullName: e.target.value })}
                  className="w-full bg-transparent border-0 border-b border-white/30 py-4 focus:ring-0 focus:border-white transition-colors text-sm text-white placeholder:text-white/50"
                />
              </div>
              <div>
                <input 
                  type="email" 
                  placeholder="Email Address"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full bg-transparent border-0 border-b border-white/30 py-4 focus:ring-0 focus:border-white transition-colors text-sm text-white placeholder:text-white/50"
                />
              </div>
              <div>
                <select 
                  value={contactForm.inquiryType}
                  onChange={(e) => setContactForm({ ...contactForm, inquiryType: e.target.value })}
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
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  className="w-full bg-transparent border-0 border-b border-white/30 py-4 focus:ring-0 focus:border-white transition-colors text-sm text-white placeholder:text-white/50 resize-none block"
                />
              </div>
              <div className="text-center">
                <button 
                  type="submit"
                  className="bg-white text-primary hover:bg-premium-gold hover:text-white px-12 py-4 font-mono text-xs uppercase tracking-widest font-bold rounded transition-all w-full md:w-auto mt-6 shadow-md cursor-pointer"
                >
                  Send Inquiry
                </button>
              </div>
            </form>
          )}

          {/* User's Session Inquiry Tracker Sub-Module */}
          <div className="mt-16 bg-white/5 border border-white/10 rounded p-6 md:p-8">
            <InquiryHistory inquiries={inquiries} onDeleteInquiry={onDeleteInquiry} />
          </div>
        </div>
      </div>
    </section>
  );
}
