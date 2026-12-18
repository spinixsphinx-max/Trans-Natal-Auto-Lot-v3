import React, { useEffect } from 'react';
import { BUSINESS_INFO, getWhatsAppUrl } from '../config/businessInfo.js';

export const ProductDetailModal = ({ category, isOpen, onClose, onEnquireWhatsApp }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen || !category) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-3xl my-8 bg-[#0f131a] border border-yellow-500/40 rounded-3xl shadow-2xl text-white overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/70 hover:bg-black text-slate-300 hover:text-white border border-white/10 transition-colors"
          aria-label="Close modal"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Modal Image Header */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-black">
          <img 
            src={category.image} 
            alt={category.title}
            className="w-full h-full object-cover object-center filter brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f131a] via-[#0f131a]/50 to-transparent"></div>
          
          <div className="absolute bottom-4 left-6 right-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#ffb800] text-black text-[11px] font-black uppercase tracking-wider mb-2 font-heading">
              TNA Product Category
            </div>
            <h3 className="text-2xl sm:text-4xl font-black uppercase text-white tracking-tight font-heading">
              {category.title}
            </h3>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Detailed Description */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-yellow-400 mb-2 font-heading">
              Category Overview
            </h4>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {category.fullDesc}
            </p>
          </div>

          {/* Key Features & Specifications */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-yellow-400 mb-3 font-heading">
              Standard Features & Engineering Options
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {category.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-black border border-slate-800 text-xs text-slate-300">
                  <svg className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Common Vehicle Suitability */}
          {category.popularVehicles && (
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-yellow-400 mb-2 font-heading">
                Common Compatible Makes & Models
              </h4>
              <div className="flex flex-wrap gap-2">
                {category.popularVehicles.map((veh, idx) => (
                  <span 
                    key={idx}
                    className="px-3 py-1 rounded-md bg-black border border-slate-800 text-xs font-medium text-slate-300"
                  >
                    {veh}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Notice */}
          <div className="p-4 rounded-xl bg-black border border-yellow-500/20 text-xs text-slate-400 flex items-start gap-3">
            <svg className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <span className="font-bold text-yellow-400 block mb-0.5">Pricing & Availability Assessment:</span>
              Trans Natal Autolot does not display fixed pricing or stock levels online as fitments vary depending on your vehicle's make, year, bed dimensions, and finish requirements. Please reach out to our team directly on 083 233 5420 / 081 7444 583.
            </div>
          </div>

          {/* CTA Footer */}
          <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-400 text-center sm:text-left">
              Speak to a fitment specialist in Stanger today.
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white text-xs font-black uppercase tracking-wider transition-colors font-heading"
              >
                Close
              </button>
              
              <button
                onClick={() => {
                  onClose();
                  onEnquireWhatsApp(`Hello Trans Natal Autolot, I would like to enquire about your ${category.title} options.`);
                }}
                className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-black text-xs font-black uppercase tracking-wider transition-all shadow-lg font-heading"
              >
                Enquire via WhatsApp
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default ProductDetailModal;
