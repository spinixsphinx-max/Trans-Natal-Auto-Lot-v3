import React, { useEffect } from 'react';
import { BUSINESS_INFO, getWhatsAppUrl } from '../config/businessInfo.js';

/**
 * WhatsAppModal - Allows visitors to select which of the 2 official
 * Trans Natal Autolot lines they want to chat with.
 */
export const WhatsAppModal = ({ isOpen, onClose, prefilledMessage = "" }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const defaultMsg = prefilledMessage || "Hello Trans Natal Autolot, I would like to enquire about your automotive products.";

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-md bg-[#11151f] border border-slate-700/60 rounded-2xl p-6 shadow-2xl text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
          aria-label="Close modal"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.765.82 2.796.821 3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.585-5.768-5.768-5.768zm0 10.375c-.887 0-1.68-.242-2.428-.687l-.174-.103-1.803.473.481-1.758-.114-.181c-.488-.776-.746-1.57-.746-2.551 0-2.544 2.07-4.613 4.614-4.613 2.543 0 4.613 2.069 4.614 4.613 0 2.544-2.071 4.614-4.614 4.614zm9.969-4.516c0 5.523-4.477 10-10 10-1.815 0-3.518-.485-4.992-1.328l-5.008 1.328 1.353-4.938c-.902-1.527-1.422-3.308-1.422-5.062 0-5.523 4.477-10 10-10s10 4.477 10 10z"/>
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-bold tracking-tight text-white font-heading">Connect on WhatsApp</h3>
            <p className="text-xs text-slate-400">Select your preferred Trans Natal contact line:</p>
          </div>
        </div>

        {prefilledMessage && (
          <div className="mb-4 p-3 bg-black/40 border border-yellow-500/20 rounded-xl text-xs text-slate-300">
            <span className="text-yellow-400 font-semibold block mb-1 uppercase tracking-wider text-[10px]">Your Enquiry Topic:</span>
            "{prefilledMessage}"
          </div>
        )}

        {/* Contact Options */}
        <div className="space-y-3">
          {BUSINESS_INFO.contact.phones.map((phone, idx) => (
            <a
              key={phone.id}
              href={getWhatsAppUrl(phone.whatsappRaw, defaultMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-4 bg-slate-800/50 hover:bg-slate-800 border border-slate-700/80 hover:border-emerald-500/50 rounded-xl transition-all duration-200"
              onClick={onClose}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-sm group-hover:scale-105 transition-transform">
                  #{idx + 1}
                </div>
                <div>
                  <div className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {phone.display}
                  </div>
                  <div className="text-xs text-slate-400">
                    {phone.preferredFor}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg group-hover:bg-emerald-500 group-hover:text-black transition-all">
                <span>Chat</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </a>
          ))}
        </div>

        {/* Operating Hours Note */}
        <div className="mt-5 pt-4 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
          <span>Mon - Fri: 08:30 - 13:00, 14:00 - 17:00</span>
          <span className="text-yellow-400 font-medium">Stanger, KZN</span>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppModal;
