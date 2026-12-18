import React, { useState } from 'react';
import { BUSINESS_INFO } from '../config/businessInfo.js';

export const FAQSection = ({ onOpenWhatsApp }) => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-20 bg-[#0a0d14] border-t border-white/10 relative reveal-section">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-xs font-bold uppercase tracking-widest mb-3 font-heading">
            HELPFUL INFORMATION
          </div>
          <h2 className="text-3xl sm:text-4xl font-black uppercase text-white tracking-tight font-heading">
            Frequently Asked <span className="text-metallic-silver">Questions</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm">
            Everything you need to know about purchasing, vehicle fitments, and visiting our Stanger location.
          </p>
        </div>

        {/* Interactive FAQs Accordion */}
        <div className="space-y-3.5">
          {BUSINESS_INFO.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                className={`bg-[#0f131a] rounded-2xl border transition-all duration-200 shadow-lg overflow-hidden ${
                  isOpen ? 'border-yellow-500/50 shadow-yellow-500/5' : 'border-slate-800 hover:border-yellow-500/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 transition-colors"
                >
                  <span className="text-base sm:text-lg font-black text-white font-heading flex items-center gap-2.5">
                    <span className="text-yellow-400 font-extrabold text-lg">Q:</span>
                    <span>{faq.question}</span>
                  </span>
                  <svg
                    className={`w-5 h-5 text-yellow-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 animate-fade-in">
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-6 border-l-2 border-yellow-400/40">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 p-6 rounded-2xl bg-black border border-yellow-500/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <div className="text-sm font-black uppercase text-white font-heading">
              Have a custom vehicle specification?
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              Contact our team on 083 233 5420 / 081 7444 583 for verified advice.
            </div>
          </div>
          <button
            onClick={() => onOpenWhatsApp("Hello Trans Natal Autolot, I have a question regarding vehicle fitment.")}
            className="btn-sheen px-6 py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-black font-black text-xs uppercase tracking-wider transition-all shadow-md font-heading shrink-0"
          >
            Ask On WhatsApp
          </button>
        </div>

      </div>
    </section>
  );
};

export default FAQSection;
