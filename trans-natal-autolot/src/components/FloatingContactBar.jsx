import React from 'react';
import { BUSINESS_INFO, getWhatsAppUrl } from '../config/businessInfo.js';

export const FloatingContactBar = ({ onOpenWhatsApp }) => {
  return (
    <>
      {/* Floating WhatsApp Speed Dial (Desktop & Tablet) */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:flex flex-col items-end gap-2">
        <button
          onClick={() => onOpenWhatsApp("Hello Trans Natal Autolot, I would like to enquire about your automotive products.")}
          className="group flex items-center gap-3 pl-4 pr-5 py-3 rounded-full bg-[#ffb800] hover:bg-[#e5a700] text-black shadow-2xl shadow-yellow-500/30 border border-yellow-300 transition-all duration-300 transform hover:scale-105"
          aria-label="Chat on WhatsApp"
        >
          <div className="relative">
            <svg className="w-6 h-6 fill-current text-black" viewBox="0 0 24 24">
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.765.82 2.796.821 3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.585-5.768-5.768-5.768zm0 10.375c-.887 0-1.68-.242-2.428-.687l-.174-.103-1.803.473.481-1.758-.114-.181c-.488-.776-.746-1.57-.746-2.551 0-2.544 2.07-4.613 4.614-4.613 2.543 0 4.613 2.069 4.614 4.613 0 2.544-2.071 4.614-4.614 4.614zm9.969-4.516c0 5.523-4.477 10-10 10-1.815 0-3.518-.485-4.992-1.328l-5.008 1.328 1.353-4.938c-.902-1.527-1.422-3.308-1.422-5.062 0-5.523 4.477-10 10-10s10 4.477 10 10z"/>
            </svg>
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-black animate-ping"></span>
          </div>
          <div className="text-left">
            <span className="text-[10px] font-bold uppercase tracking-wider block leading-tight text-slate-900 font-heading">
              Need Assistance?
            </span>
            <span className="text-xs font-black tracking-wide block leading-tight text-black font-heading">
              Chat on WhatsApp
            </span>
          </div>
        </button>
      </div>

      {/* Sticky Bottom Bar on Mobile Devices */}
      <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-black/95 backdrop-blur-md border-t border-yellow-500/30 p-2.5 px-3 flex items-center justify-between gap-2 shadow-2xl">
        {/* Call Line 1 */}
        <a
          href="tel:0832335420"
          className="flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-slate-900 border border-slate-800 text-white text-[10px] font-bold"
        >
          <span className="text-yellow-400">Call Line 1</span>
          <span className="text-[11px] font-extrabold truncate">083 233 5420</span>
        </a>

        {/* Call Line 2 */}
        <a
          href="tel:0817444583"
          className="flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-slate-900 border border-slate-800 text-white text-[10px] font-bold"
        >
          <span className="text-yellow-400">Call Line 2</span>
          <span className="text-[11px] font-extrabold truncate">081 7444 583</span>
        </a>

        {/* WhatsApp Button */}
        <button
          onClick={() => onOpenWhatsApp()}
          className="flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-yellow-400 text-black text-[10px] font-black shadow-lg shadow-yellow-500/20 font-heading"
        >
          <span className="text-slate-900">WhatsApp</span>
          <span className="text-[11px] font-black">Instant Chat</span>
        </button>
      </div>
    </>
  );
};

export default FloatingContactBar;
