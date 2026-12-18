import React from 'react';
import { Logo } from './Logo.jsx';
import { BUSINESS_INFO } from '../config/businessInfo.js';

export const About = ({ onOpenWhatsApp }) => {
  return (
    <section id="about" className="py-24 bg-[#0a0d14] border-y border-white/10 relative reveal-section overflow-hidden">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-yellow-400/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-xs font-bold uppercase tracking-widest mb-3 font-heading">
            ABOUT OUR BUSINESS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight font-heading">
            Automotive Solutions For <span className="text-metallic-silver">KwaDukuza & KZN</span>
          </h2>
          <div className="w-16 h-1 bg-yellow-400 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Professional Imagery & Business Badges */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-yellow-500/30 shadow-2xl bg-black">
              <img 
                src="./images/stock/tna-yard-workshop.jpg" 
                alt="Trans Natal Autolot Stanger yard, fleet canopies and load bins" 
                className="w-full h-[400px] object-cover object-center filter brightness-90 hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07080b] via-transparent to-transparent"></div>

              {/* In-image highlight pill */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-black/90 backdrop-blur-md border border-yellow-500/40 shadow-xl">
                <div className="flex items-center gap-3">
                  <Logo variant="mark" size="sm" />
                  <div>
                    <div className="text-xs font-black text-white uppercase tracking-wider font-heading">
                      Trans Natal Autolot
                    </div>
                    <div className="text-[11px] text-yellow-400 font-semibold">
                      60 Chief Albert Luthuli St, Stanger
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Corner Decorative Accent */}
            <div className="hidden sm:block absolute -top-4 -left-4 w-20 h-20 border-t-2 border-l-2 border-yellow-400 pointer-events-none"></div>
            <div className="hidden sm:block absolute -bottom-4 -right-4 w-20 h-20 border-b-2 border-r-2 border-yellow-400/50 pointer-events-none"></div>
          </div>

          {/* Right: Authentic, Non-invented Professional Description */}
          <div className="lg:col-span-7 space-y-6">
            <div className="prose prose-invert max-w-none">
              <p className="text-lg text-slate-200 leading-relaxed font-medium">
                <strong className="text-white">Trans Natal Autolot</strong> is an established automotive business based in the heart of KwaDukuza Central (Stanger), KwaZulu-Natal. We specialize in supplying and sourcing essential commercial vehicle components, bakkie canopies, replacement load bins, tailgates, and custom body fitments.
              </p>
              
              <p className="text-slate-400 leading-relaxed text-sm">
                Situated on Chief Albert Luthuli Street, our business serves individual vehicle owners, tradespeople, agricultural operators, and transport fleets throughout the North Coast. We understand the demanding requirements of South African roads and commercial working vehicles, providing dependable solutions that enhance the utility, security, and lifespan of your bakkie or truck.
              </p>
            </div>

            {/* Core Commitments */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-yellow-500/30 transition-all">
                <div className="flex items-center gap-2.5 text-white font-black text-sm uppercase tracking-wide mb-1.5 font-heading">
                  <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
                  Commercial Focus
                </div>
                <p className="text-xs text-slate-400 leading-normal">
                  Dedicated solutions for single cabs, double cabs, flatdecks, dropsides, and light commercial vehicles.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-yellow-500/30 transition-all">
                <div className="flex items-center gap-2.5 text-white font-black text-sm uppercase tracking-wide mb-1.5 font-heading">
                  <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
                  Direct Telephonic Support
                </div>
                <p className="text-xs text-slate-400 leading-normal">
                  Speak directly to our team via 083 233 5420 or 081 7444 583 to confirm component fitment and availability.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-yellow-500/30 transition-all">
                <div className="flex items-center gap-2.5 text-white font-black text-sm uppercase tracking-wide mb-1.5 font-heading">
                  <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
                  Central Stanger Location
                </div>
                <p className="text-xs text-slate-400 leading-normal">
                  Conveniently positioned on 60 Chief Albert Luthuli Street for straightforward walk-in consultations.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-yellow-500/30 transition-all">
                <div className="flex items-center gap-2.5 text-white font-black text-sm uppercase tracking-wide mb-1.5 font-heading">
                  <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
                  Clear Operating Hours
                </div>
                <p className="text-xs text-slate-400 leading-normal">
                  Open Monday to Friday: 08:30 - 13:00 and 14:00 - 17:00 (Lunch break 13:00 - 14:00).
                </p>
              </div>
            </div>

            {/* Quick Action Button */}
            <div className="pt-2 flex items-center gap-4">
              <button
                onClick={() => onOpenWhatsApp("Hello Trans Natal Autolot, I would like to find out more about your business and offerings.")}
                className="btn-sheen inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#ffb800] hover:bg-[#e5a700] text-black font-black text-xs uppercase tracking-wider transition-all transform hover:scale-[1.03] shadow-lg shadow-yellow-500/20 font-heading"
              >
                <span>Message Our Team (WhatsApp)</span>
                <svg className="w-4 h-4 fill-current text-black" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.765.82 2.796.821 3.18 0 5.767-2.587 5.768-5.768zm0 10.375c-.887 0-1.68-.242-2.428-.687l-.174-.103-1.803.473.481-1.758-.114-.181c-.488-.776-.746-1.57-.746-2.551 0-2.544 2.07-4.613 4.614-4.613 2.543 0 4.613 2.069 4.614 4.613 0 2.544-2.071 4.614-4.614 4.614zm9.969-4.516c0 5.523-4.477 10-10 10-1.815 0-3.518-.485-4.992-1.328l-5.008 1.328 1.353-4.938c-.902-1.527-1.422-3.308-1.422-5.062 0-5.523 4.477-10 10-10s10 4.477 10 10z"/>
                </svg>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
