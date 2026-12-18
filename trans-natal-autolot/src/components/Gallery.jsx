import React, { useState } from 'react';
import { BUSINESS_INFO } from '../config/businessInfo.js';

export const Gallery = ({ onOpenWhatsApp }) => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeItem, setActiveItem] = useState(null);

  const filterTabs = [
    { id: "all", label: "All Items" },
    { id: "Bakkie Canopies", label: "Canopies" },
    { id: "Loading Bins", label: "Load Bins" },
    { id: "Tailgates", label: "Tailgates" },
    { id: "Flatdecks", label: "Flatdecks" },
    { id: "Dropside Bodies", label: "Dropsides" },
    { id: "Automotive Accessories", label: "Repairs & Accessories" }
  ];

  const filteredGallery = BUSINESS_INFO.gallery.filter((item) => {
    if (activeFilter === "all") return true;
    return item.category === activeFilter;
  });

  return (
    <section id="gallery" className="py-24 bg-[#0a0d14] border-t border-white/10 relative reveal-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-xs font-bold uppercase tracking-widest mb-3 font-heading">
            VISUAL PORTFOLIO
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight font-heading">
            Automotive <span className="text-metallic-silver">Product Gallery</span>
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            Browse representative automotive components, canopies, and commercial vehicle body solutions.
          </p>
          <div className="w-16 h-1 bg-yellow-400 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 font-heading ${
                activeFilter === tab.id
                  ? 'bg-[#ffb800] text-black shadow-lg shadow-yellow-500/20 border border-yellow-400'
                  : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="tna-card-lift group relative h-72 rounded-2xl overflow-hidden cursor-pointer bg-slate-950 border border-slate-800 hover:border-yellow-400/60"
            >
              <img
                src={item.image}
                alt={item.title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "./images/stock/tna-yard-workshop.jpg";
                }}
                className="w-full h-full object-cover object-center filter brightness-90 group-hover:scale-110 group-hover:brightness-100 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07080b] via-[#07080b]/30 to-transparent opacity-85 group-hover:opacity-90 transition-opacity"></div>
              
              {/* Tag */}
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md border border-yellow-500/30 text-[10px] font-bold uppercase tracking-wider text-yellow-400 font-heading">
                  {item.tag}
                </span>
              </div>

              {/* Hover Zoom Icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 rounded-full bg-yellow-400 text-black flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                  </svg>
                </div>
              </div>

              {/* Bottom Info */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="text-[11px] text-yellow-400 font-bold uppercase tracking-wider mb-0.5 font-heading">
                  {item.category}
                </div>
                <h3 className="text-sm font-black text-white leading-tight font-heading">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {activeItem && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
            onClick={() => setActiveItem(null)}
          >
            <div 
              className="relative w-full max-w-4xl bg-[#0f131a] border border-yellow-500/40 rounded-3xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-black">
                <div>
                  <span className="text-xs text-yellow-400 font-bold uppercase tracking-wider font-heading">
                    {activeItem.category}
                  </span>
                  <h4 className="text-base sm:text-lg font-black text-white font-heading">
                    {activeItem.title}
                  </h4>
                </div>
                <button
                  onClick={() => setActiveItem(null)}
                  className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="relative h-[400px] sm:h-[480px] w-full bg-black flex items-center justify-center overflow-hidden">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-4 sm:p-6 bg-[#0c0f17] border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-slate-300">
                  {activeItem.desc}
                </p>
                <button
                  onClick={() => {
                    const msg = `Hello Trans Natal Autolot, I would like to enquire about the ${activeItem.title} (${activeItem.category}) shown in your gallery.`;
                    setActiveItem(null);
                    onOpenWhatsApp(msg);
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-black font-black text-xs uppercase tracking-wider transition-colors shadow-lg font-heading"
                >
                  <svg className="w-4 h-4 fill-current text-black" viewBox="0 0 24 24">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.765.82 2.796.821 3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.585-5.768-5.768-5.768zm0 10.375c-.887 0-1.68-.242-2.428-.687l-.174-.103-1.803.473.481-1.758-.114-.181c-.488-.776-.746-1.57-.746-2.551 0-2.544 2.07-4.613 4.614-4.613 2.543 0 4.613 2.069 4.614 4.613 0 2.544-2.071 4.614-4.614 4.614zm9.969-4.516c0 5.523-4.477 10-10 10-1.815 0-3.518-.485-4.992-1.328l-5.008 1.328 1.353-4.938c-.902-1.527-1.422-3.308-1.422-5.062 0-5.523 4.477-10 10-10s10 4.477 10 10z"/>
                  </svg>
                  <span>Enquire On WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default Gallery;
