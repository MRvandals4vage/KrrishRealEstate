import React from 'react';
import { MapPin, Phone, Mail, Compass } from 'lucide-react';

export default function Explore() {
  return (
    <section className="py-24 px-6 md:px-16 bg-surface-bg border-b border-outline-variant/30" id="explore">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="font-mono text-xs text-primary uppercase tracking-[0.3em] block mb-2">OUR LOCATION</span>
              <h2 className="text-4xl font-extrabold tracking-tight text-primary">Explore</h2>
              <p className="text-base text-on-surface-variant leading-relaxed mt-4">
                Strategically positioned in Dubai's premier financial hub, Krrish Real Estate resides at the epicentre of global capital flows and sovereign wealth infrastructure.
              </p>
            </div>

            <div className="space-y-6 pt-6 border-t border-outline-variant/30">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-neutral-400 font-bold mb-1">Headquarters</h4>
                  <p className="text-on-surface-variant leading-relaxed text-sm font-medium">
                    Level 42, Burj Daman, DIFC, Dubai, UAE
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-neutral-400 font-bold mb-1">Direct Line</h4>
                  <p className="text-on-surface-variant leading-relaxed text-sm font-medium">
                    +971 4 000 0000
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-neutral-400 font-bold mb-1">Concierge Email</h4>
                  <p className="text-on-surface-variant leading-relaxed text-sm font-medium">
                    concierge@krrish.com
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Side */}
          <div className="lg:col-span-7">
            <div className="relative h-[450px] w-full rounded overflow-hidden shadow-2xl border border-outline-variant/30 group">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrd3LE3kDe1Es9IEkRUgqZWcl_PbYo04Q7Gs9WZDwDZ6lDfqiCy8BOzunh4i92t6tqq6mnfeXMDbpP88cBmUF_EjVHhIgZ-8KlnofDgUgHDTWGaa5F0qaPEyaHKtJs0ca5kfqyQ_9QwPrf2B1QXNRTgghxNr2uvGFb7os5Cc83G0odCwjqzZh8e-tmxnYfqDpf9kCUBP8PRGIRewjP0vO3JlQHtMoJixO8lEJiRLqw8th7gFhw4fEG5oSSEm2ZzqQA_LWWVUwmaGZH" 
                alt="Dubai Blueprint Vector Luxury Map"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 flex items-center gap-2">
                <Compass className="w-6 h-6 text-premium-gold animate-spin-slow" />
                <span className="text-xs font-mono text-white/95 uppercase tracking-widest font-semibold bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded">
                  HQ: DIFC Corporate District
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
