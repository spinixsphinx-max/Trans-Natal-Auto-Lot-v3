import React, { useState } from 'react';
import { BUSINESS_INFO } from '../config/businessInfo.js';

export const EnquiryBuilder = ({ onOpenWhatsApp }) => {
  const [vehicleMake, setVehicleMake] = useState("Toyota (Hilux / Land Cruiser / Dyna)");
  const [vehicleModel, setVehicleModel] = useState("");
  const [cabStyle, setCabStyle] = useState("Single Cab (Workhorse / Long Bed)");
  const [category, setCategory] = useState("Bakkie Canopies");
  const [notes, setNotes] = useState("");

  const vehicleMakes = [
    "Toyota (Hilux / Land Cruiser / Dyna)",
    "Isuzu (D-Max / KB / N-Series)",
    "Ford (Ranger)",
    "Nissan (NP200 / Navara / Hardbody)",
    "Mahindra (Pik Up / Bolero)",
    "Hyundai (H100 Bakkie)",
    "Kia (K2700 / K2500)",
    "Mitsubishi (Triton / Colt)",
    "Volkswagen (Amarok)",
    "GWM / Haval (Steed / P-Series)",
    "Commercial Light Truck (Tata, FUSO, Hino)",
    "Other Vehicle Make"
  ];

  const cabStyles = [
    "Single Cab (Workhorse / Long Bed)",
    "Double Cab",
    "Extra / Extended / Club Cab",
    "Flatdeck Chassis Cab",
    "Light Truck / Dropside Base",
    "Other Configuration"
  ];

  const categories = [
    "Bakkie Canopies",
    "Tailgates",
    "Loading Bins",
    "Flatdecks",
    "Dropside Bodies",
    "Truck Body Components",
    "Vehicle Body Repairs",
    "Automotive Accessories",
    "General Automotive Enquiry"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `Hello Trans Natal Autolot, I would like to request vehicle fitment and availability information:
- Vehicle Make: ${vehicleMake}
- Model / Year: ${vehicleModel || "Not specified"}
- Body / Cab: ${cabStyle}
- Component Required: ${category}
${notes ? `- Additional Notes: ${notes}` : ""}
Please let me know options and availability. Thank you!`;

    onOpenWhatsApp(message);
  };

  const handleEmailEnquiry = () => {
    const message = `Hello Trans Natal Autolot, I would like to request vehicle fitment and availability information:
- Vehicle Make: ${vehicleMake}
- Model / Year: ${vehicleModel || "Not specified"}
- Body / Cab: ${cabStyle}
- Component Required: ${category}
${notes ? `- Additional Notes: ${notes}` : ""}
Please let me know options and availability. Thank you!`;

    const subject = encodeURIComponent(`Vehicle Fitment Enquiry: ${category} - ${vehicleMake}`);
    const body = encodeURIComponent(message);
    window.location.href = `mailto:${BUSINESS_INFO.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="enquiry" className="py-24 bg-[#07080b] relative reveal-section overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-yellow-400/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-xs font-bold uppercase tracking-widest mb-3 font-heading">
            FAST FITMENT QUOTE
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight font-heading">
            Vehicle Component <span className="text-metallic-silver">Enquiry Tool</span>
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base">
            Select your vehicle make, body type, and required automotive component to generate an instant enquiry for our Stanger team.
          </p>
          <div className="w-16 h-1 bg-yellow-400 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Builder Container */}
        <div className="bg-[#0f131a] rounded-3xl border border-yellow-500/30 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Make */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-yellow-400 mb-2 font-heading">
                  Vehicle Manufacturer / Make
                </label>
                <select
                  value={vehicleMake}
                  onChange={(e) => setVehicleMake(e.target.value)}
                  className="w-full bg-[#07080b] border border-slate-700 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-yellow-400 transition-colors"
                >
                  {vehicleMakes.map((m) => (
                    <option key={m} value={m} className="bg-slate-900 text-white">
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              {/* Model */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-yellow-400 mb-2 font-heading">
                  Model & Model Year (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Hilux 2.4 GD-6 (2021) or Ranger XL"
                  value={vehicleModel}
                  onChange={(e) => setVehicleModel(e.target.value)}
                  className="w-full bg-[#07080b] border border-slate-700 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-400 transition-colors"
                />
              </div>

              {/* Cab / Body Configuration */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-yellow-400 mb-2 font-heading">
                  Cab Configuration / Body Type
                </label>
                <select
                  value={cabStyle}
                  onChange={(e) => setCabStyle(e.target.value)}
                  className="w-full bg-[#07080b] border border-slate-700 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-yellow-400 transition-colors"
                >
                  {cabStyles.map((c) => (
                    <option key={c} value={c} className="bg-slate-900 text-white">
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-yellow-400 mb-2 font-heading">
                  Product / Component Required
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-[#07080b] border border-slate-700 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-yellow-400 transition-colors"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat} className="bg-slate-900 text-white">
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            {/* Custom Notes */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-yellow-400 mb-2 font-heading">
                Specific Fitment Questions or Notes
              </label>
              <textarea
                rows="3"
                placeholder="Let us know if you need blank or window canopies, drop-down side boards, lock mechanisms, or delivery/collection in Stanger."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-[#07080b] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-400 transition-colors"
              ></textarea>
            </div>

            {/* Note */}
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-400">
              <strong className="text-yellow-400">Direct Dispatch: </strong>
              Submitting this enquiry does not trigger any online checkout or payment. It sends your exact vehicle configuration straight to our WhatsApp line for prompt confirmation.
            </div>

            {/* Submit CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={handleEmailEnquiry}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white font-black text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 font-heading"
              >
                <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>Send via Email</span>
              </button>

              <button
                type="submit"
                className="btn-sheen w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#ffb800] hover:bg-[#e5a700] text-black font-black text-xs uppercase tracking-wider transition-all transform hover:scale-[1.02] shadow-xl shadow-yellow-500/20 flex items-center justify-center gap-2.5 font-heading"
              >
                <svg className="w-4 h-4 fill-current text-black" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.765.82 2.796.821 3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.585-5.768-5.768-5.768zm0 10.375c-.887 0-1.68-.242-2.428-.687l-.174-.103-1.803.473.481-1.758-.114-.181c-.488-.776-.746-1.57-.746-2.551 0-2.544 2.07-4.613 4.614-4.613 2.543 0 4.613 2.069 4.614 4.613 0 2.544-2.071 4.614-4.614 4.614zm9.969-4.516c0 5.523-4.477 10-10 10-1.815 0-3.518-.485-4.992-1.328l-5.008 1.328 1.353-4.938c-.902-1.527-1.422-3.308-1.422-5.062 0-5.523 4.477-10 10-10s10 4.477 10 10z"/>
                </svg>
                <span>Generate WhatsApp Enquiry</span>
              </button>
            </div>
          </form>

        </div>

      </div>
    </section>
  );
};

export default EnquiryBuilder;
