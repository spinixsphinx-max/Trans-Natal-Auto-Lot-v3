import React from 'react';
import { BUSINESS_INFO, getBusinessStatus, getWhatsAppUrl } from '../config/businessInfo.js';

export const Contact = ({ onOpenWhatsApp }) => {
  const businessStatus = getBusinessStatus();

  return (
    <section id="contact" className="py-24 bg-[#07080b] relative border-t border-white/10 reveal-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-xs font-bold uppercase tracking-widest mb-3 font-heading">
            GET IN TOUCH
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight font-heading">
            Contact <span className="text-metallic-silver">Trans Natal Autolot</span>
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            Reach out directly for automotive component enquiries, canopy fitments, or visit our central premises in Stanger.
          </p>
          <div className="w-16 h-1 bg-yellow-400 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* 3 Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          
          {/* Line 1 */}
          <div className="tna-card-lift bg-[#0f131a] rounded-2xl border border-slate-800 hover:border-yellow-500/50 p-6 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-yellow-400/10 border border-yellow-400/30 flex items-center justify-center text-yellow-400">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-black border border-yellow-500/30 text-[10px] font-black uppercase text-yellow-400 font-heading">
                  Primary Line
                </span>
              </div>
              <div className="text-xs font-black uppercase tracking-wider text-yellow-400 mb-1 font-heading">
                Contact Line 1
              </div>
              <div className="text-2xl font-black text-white tracking-tight mb-2">
                083 233 5420
              </div>
              <p className="text-xs text-slate-400 mb-6">
                Direct telephonic inquiries for general automotive parts, canopy availability, and quotes.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-4 border-t border-slate-800">
              <a
                href="tel:0832335420"
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors border border-slate-700"
              >
                <svg className="w-4 h-4 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>Call Line 1</span>
              </a>
              <a
                href={getWhatsAppUrl("27832335420", "Hello Trans Natal Autolot, I am contacting you on 083 233 5420 for an enquiry.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-black text-xs font-black transition-colors shadow-md font-heading"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.765.82 2.796.821 3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.585-5.768-5.768-5.768zm0 10.375c-.887 0-1.68-.242-2.428-.687l-.174-.103-1.803.473.481-1.758-.114-.181c-.488-.776-.746-1.57-.746-2.551 0-2.544 2.07-4.613 4.614-4.613 2.543 0 4.613 2.069 4.614 4.613 0 2.544-2.071 4.614-4.614 4.614zm9.969-4.516c0 5.523-4.477 10-10 10-1.815 0-3.518-.485-4.992-1.328l-5.008 1.328 1.353-4.938c-.902-1.527-1.422-3.308-1.422-5.062 0-5.523 4.477-10 10-10s10 4.477 10 10z"/>
                </svg>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Line 2 */}
          <div className="tna-card-lift bg-[#0f131a] rounded-2xl border border-slate-800 hover:border-yellow-500/50 p-6 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-yellow-400/10 border border-yellow-400/30 flex items-center justify-center text-yellow-400">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-black border border-yellow-500/30 text-[10px] font-black uppercase text-yellow-400 font-heading">
                  Secondary Line
                </span>
              </div>
              <div className="text-xs font-black uppercase tracking-wider text-yellow-400 mb-1 font-heading">
                Contact Line 2
              </div>
              <div className="text-2xl font-black text-white tracking-tight mb-2">
                081 7444 583
              </div>
              <p className="text-xs text-slate-400 mb-6">
                Orders, fitment consultations, dropside and flatdeck custom configurations.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-4 border-t border-slate-800">
              <a
                href="tel:0817444583"
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors border border-slate-700"
              >
                <svg className="w-4 h-4 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>Call Line 2</span>
              </a>
              <a
                href={getWhatsAppUrl("27817444583", "Hello Trans Natal Autolot, I am contacting you on 081 7444 583 for an enquiry.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-black text-xs font-black transition-colors shadow-md font-heading"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.765.82 2.796.821 3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.585-5.768-5.768-5.768zm0 10.375c-.887 0-1.68-.242-2.428-.687l-.174-.103-1.803.473.481-1.758-.114-.181c-.488-.776-.746-1.57-.746-2.551 0-2.544 2.07-4.613 4.614-4.613 2.543 0 4.613 2.069 4.614 4.613 0 2.544-2.071 4.614-4.614 4.614zm9.969-4.516c0 5.523-4.477 10-10 10-1.815 0-3.518-.485-4.992-1.328l-5.008 1.328 1.353-4.938c-.902-1.527-1.422-3.308-1.422-5.062 0-5.523 4.477-10 10-10s10 4.477 10 10z"/>
                </svg>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="tna-card-lift bg-[#0f131a] rounded-2xl border border-slate-800 hover:border-yellow-500/50 p-6 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-yellow-400/10 border border-yellow-400/30 flex items-center justify-center text-yellow-400">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-black border border-yellow-500/30 text-[10px] font-black uppercase text-yellow-400 font-heading">
                  Direct Inbox
                </span>
              </div>
              <div className="text-xs font-black uppercase tracking-wider text-yellow-400 mb-1 font-heading">
                Official Email
              </div>
              <div className="text-xl sm:text-2xl font-black text-white tracking-tight mb-2 truncate">
                dezini04@gmail.com
              </div>
              <p className="text-xs text-slate-400 mb-6">
                Send formal documentation, purchase inquiries, or trade requests directly to our team.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800">
              <a
                href="mailto:dezini04@gmail.com?subject=Automotive%20Product%20Enquiry"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors border border-slate-700"
              >
                <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>Compose Email</span>
              </a>
            </div>
          </div>

        </div>

        {/* Schedule & Interactive Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Operating Hours */}
          <div className="lg:col-span-5 bg-[#0f131a] rounded-3xl border border-yellow-500/30 p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-yellow-400 font-heading">
                    OFFICIAL SCHEDULE
                  </div>
                  <h3 className="text-2xl font-black uppercase text-white font-heading">
                    Business Hours
                  </h3>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black border border-slate-800">
                  <span className={`w-2.5 h-2.5 rounded-full ${
                    businessStatus.pillColor === 'emerald' ? 'bg-emerald-400 animate-pulse' : 'bg-slate-400'
                  }`}></span>
                  <span className="text-xs font-bold text-white">
                    {businessStatus.statusText}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-black border border-slate-800">
                  <div className="flex items-center justify-between text-sm font-black text-white mb-2 font-heading">
                    <span>Monday - Friday</span>
                    <span className="text-yellow-400">08:30 - 17:00</span>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between text-slate-300">
                      <span>Morning Session:</span>
                      <span className="font-semibold text-slate-100">08:30 - 13:00</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-yellow-400/10 border border-yellow-400/20 text-yellow-400">
                      <span className="flex items-center gap-1.5 font-bold">
                        <svg className="w-3.5 h-3.5 text-yellow-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>Lunch Break:</span>
                      </span>
                      <span className="font-black">13:00 - 14:00</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-300">
                      <span>Afternoon Session:</span>
                      <span className="font-semibold text-slate-100">14:00 - 17:00</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-800">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-yellow-400/20 border border-yellow-400/30 flex items-center justify-center text-yellow-400 shrink-0 mt-0.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-black text-white uppercase tracking-wider font-heading">
                    Workshop & Yard Address
                  </div>
                  <p className="text-xs text-slate-300 mt-0.5">
                    60 Chief Albert Luthuli Street, KwaDukuza Central, Stanger, KwaZulu-Natal
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="lg:col-span-7 bg-[#0f131a] rounded-3xl border border-yellow-500/30 overflow-hidden flex flex-col justify-between shadow-2xl">
            <div className="p-6 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-yellow-400 font-heading">
                  Interactive Map
                </div>
                <h4 className="text-lg font-black text-white font-heading">
                  Find Us in KwaDukuza Central (Stanger)
                </h4>
              </div>

              <a
                href={BUSINESS_INFO.location.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-black text-xs font-black uppercase tracking-wider transition-colors w-fit font-heading shadow-md"
              >
                <span>Open in Google Maps</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>

            <div className="relative w-full h-[360px] sm:h-[420px] bg-black">
              <iframe
                title="Trans Natal Autolot Location - 60 Chief Albert Luthuli Street, KwaDukuza Central, Stanger"
                src={BUSINESS_INFO.location.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            <div className="p-4 bg-black border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>GPS: Chief Albert Luthuli St, Stanger</span>
              <span className="text-yellow-400 font-bold">Easy Truck & Bakkie Access</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
