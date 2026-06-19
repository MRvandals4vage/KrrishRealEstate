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
  const [contactMethod, setContactMethod] = useState<'email' | 'whatsapp'>('email');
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
    
    // Validation based on selected contact method
    if (!contactForm.fullName || !contactForm.message || contactForm.inquiryType === 'Inquiry Type') {
      setContactError('Please complete all required fields and select an inquiry type.');
      return;
    }

    if (contactMethod === 'email' && !contactForm.email) {
      setContactError('Please provide your email address.');
      return;
    }

    setContactError('');

    // Save to local inquiries log
    handleCreateInquiry({
      fullName: contactForm.fullName,
      email: contactMethod === 'email' ? contactForm.email : 'contact@whatsapp.direct',
      inquiryType: `${contactForm.inquiryType} (${contactMethod.toUpperCase()})`,
      message: contactForm.message
    });

    setContactSubmitted(true);

    // Open connection client directly
    if (contactMethod === 'whatsapp') {
      const text = `Hello Krrish Real Estate, my name is ${contactForm.fullName}.\n\nInquiry Type: ${contactForm.inquiryType}\n\nMessage: ${contactForm.message}`;
      const whatsappUrl = `https://wa.me/971545692402?text=${encodeURIComponent(text)}`;
      window.open(whatsappUrl, '_blank');
    } else {
      const subject = `Krrish Estate Inquiry: ${contactForm.inquiryType}`;
      const body = `Hello Krrish Real Estate,\n\nMy name is ${contactForm.fullName}.\nMy email: ${contactForm.email}\nInquiry Type: ${contactForm.inquiryType}\n\nMessage:\n${contactForm.message}`;
      const mailtoUrl = `mailto:info.krrishrealestate@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
    }

    // Reset Form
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
              Establish certified communication lines with our Wealth Management Syndicate. Choose your preferred connection channel below.
            </p>
          </div>

          {contactSubmitted ? (
            <div className="bg-white/10 border border-white/20 p-8 rounded text-center space-y-4 shadow-xl max-w-2xl mx-auto">
              <CheckCircle className="w-12 h-12 text-premium-gold mx-auto animate-pulse" />
              <div>
                <h4 className="text-lg font-bold uppercase tracking-wider text-premium-gold">Direct Connection Initiated</h4>
                <p className="text-xs text-white/90 leading-relaxed mt-2">
                  Your details have been saved locally. We are opening your chosen communication client ({contactMethod.toUpperCase()}) to connect directly.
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
            <div className="max-w-2xl mx-auto space-y-6">
              {/* Communication Channel Toggle */}
              <div className="flex justify-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setContactMethod('email');
                    setContactError('');
                  }}
                  className={`flex-1 py-4 rounded border transition-all text-xs font-mono uppercase tracking-wider cursor-pointer ${
                    contactMethod === 'email'
                      ? 'bg-white text-primary border-white font-bold'
                      : 'bg-transparent text-white/75 border-white/20 hover:border-white/50'
                  }`}
                >
                  Connect via Email
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setContactMethod('whatsapp');
                    setContactError('');
                  }}
                  className={`flex-1 py-4 rounded border transition-all text-xs font-mono uppercase tracking-wider cursor-pointer ${
                    contactMethod === 'whatsapp'
                      ? 'bg-emerald-600 text-white border-emerald-600 font-bold shadow-md'
                      : 'bg-transparent text-white/75 border-white/20 hover:border-white/50'
                  }`}
                >
                  Connect via WhatsApp
                </button>
              </div>

              <form onSubmit={handleContactSubmit} className="space-y-6">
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

                {contactMethod === 'email' && (
                  <div>
                    <input 
                      type="email" 
                      placeholder="Your Email Address"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full bg-transparent border-0 border-b border-white/30 py-4 focus:ring-0 focus:border-white transition-colors text-sm text-white placeholder:text-white/50"
                    />
                  </div>
                )}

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
                    Connect Directly
                  </button>
                </div>
              </form>
            </div>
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
