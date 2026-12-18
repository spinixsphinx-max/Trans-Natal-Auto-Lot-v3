import React, { useState } from 'react';
import { BUSINESS_INFO } from '../config/businessInfo.js';
import { ProductDetailModal } from './ProductDetailModal.jsx';

export const Products = ({ onOpenWhatsApp, activeFilter: controlledFilter, onFilterChange }) => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [internalFilter, setInternalFilter] = useState("all");

  const activeFilter = controlledFilter !== undefined ? controlledFilter : internalFilter;
  const setActiveFilter = (val) => {
    setInternalFilter(val);
    if (onFilterChange) onFilterChange(val);
  };

  const filterTabs = [
    { id: "all", label: "All Offerings" },
    { id: "canopies", label: "Canopies" },
    { id: "bins-bodies", label: "Bins & Flatdecks" },
    { id: "truck-hardware", label: "Truck & Tailgates" },
    { id: "accessories", label: "Accessories & Repairs" }
  ];

  const filteredCategories = BUSINESS_INFO.categories.filter((cat) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "canopies") return cat.id.includes("canopies");
    if (activeFilter === "bins-bodies") return cat.id.includes("bins") || cat.id.includes("flatdecks") || cat.id.includes("dropside");
    if (activeFilter === "truck-hardware") return cat.id.includes("tailgates") || cat.id.includes("truck-body");
    if (activeFilter === "accessories") return cat.id.includes("accessories") || cat.id.includes("repair");
    return true;
  });

  return (
    <section id="products" className="py-24 bg-[#07080b] relative reveal-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-xs font-bold uppercase tracking-widest mb-3 font-heading">
            TNA PRODUCT CATALOG
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight font-heading">
            Commercial Components & <span className="text-metallic-silver">Load Bodies</span>
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            Explore our core automotive solutions for light commercial vehicles, bakkies, and utility transport in KwaDukuza and surrounds.
          </p>
          <div className="w-16 h-1 bg-yellow-400 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Filter Pills (Black and Yellow) */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 font-heading ${
                activeFilter === tab.id
                  ? 'bg-[#ffb800] text-black shadow-lg shadow-yellow-500/20 border border-yellow-400'
                  : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCategories.map((category, cardIdx) => (
            <div 
              key={category.id}
              className="tna-card-lift group flex flex-col bg-[#0f131a] rounded-2xl overflow-hidden border border-slate-800 hover:border-yellow-500/50"
            >
              {/* Image Container with Badge */}
              <div className="relative h-60 w-full overflow-hidden bg-slate-950">
                <img 
                  src={category.image} 
                  alt={category.title}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "./images/stock/tna-yard-workshop.jpg";
                  }}
                  className="w-full h-full object-cover object-center filter brightness-90 group-hover:scale-105 group-hover:brightness-100 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f131a] via-transparent to-transparent"></div>

                {/* Tag & Index */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md border border-yellow-500/40 text-[10px] font-black uppercase tracking-wider text-yellow-400 font-heading">
                    0{cardIdx + 1} | Category
                  </span>
                  <span className="px-2 py-0.5 rounded bg-black/75 text-[9px] font-semibold text-slate-300 backdrop-blur-sm border border-white/10">
                    All Makes
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-black uppercase tracking-tight text-white mb-2 font-heading group-hover:text-yellow-400 transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">
                    {category.shortDesc}
                  </p>

                  {/* Feature Bullets */}
                  <ul className="space-y-1.5 mb-6">
                    {category.features.slice(0, 3).map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 shrink-0"></span>
                        <span className="truncate">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setSelectedCategory(category)}
                    className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-white hover:text-yellow-400 transition-colors py-2 px-1 font-heading"
                  >
                    <span>View Specs</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>

                  <button
                    onClick={() => onOpenWhatsApp(`Hello Trans Natal Autolot, I would like to enquire about your ${category.title}.`)}
                    className="btn-sheen inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-yellow-400 hover:bg-yellow-500 text-black text-xs font-black uppercase tracking-wider transition-all shadow-md font-heading"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.765.82 2.796.821 3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.585-5.768-5.768-5.768zm0 10.375c-.887 0-1.68-.242-2.428-.687l-.174-.103-1.803.473.481-1.758-.114-.181c-.488-.776-.746-1.57-.746-2.551 0-2.544 2.07-4.613 4.614-4.613 2.543 0 4.613 2.069 4.614 4.613 0 2.544-2.071 4.614-4.614 4.614zm9.969-4.516c0 5.523-4.477 10-10 10-1.815 0-3.518-.485-4.992-1.328l-5.008 1.328 1.353-4.938c-.902-1.527-1.422-3.308-1.422-5.062 0-5.523 4.477-10 10-10s10 4.477 10 10z"/>
                    </svg>
                    <span>Enquire</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Modal Integration */}
      <ProductDetailModal
        category={selectedCategory}
        isOpen={Boolean(selectedCategory)}
        onClose={() => setSelectedCategory(null)}
        onEnquireWhatsApp={onOpenWhatsApp}
      />
    </section>
  );
};

export default Products;
