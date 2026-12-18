import React, { useState, useEffect } from 'react';
import { Logo } from './Logo.jsx';

const HERO_SLIDES = [
  {
    eyebrow: "HIGH PERFORMANCE COMMERCIAL BODIES & HARDWARE",
    titleTop: "COMMERCIAL BAKKIE",
    titleBottomPrefix: "CANOPIES, LOAD BINS &",
    titleHighlight: "TAILGATES",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=2000&q=85"
  },
  {
    eyebrow: "CUSTOM STEEL & ALUMINIUM TRANSPORT PLATFORMS",
    titleTop: "HEAVY-DUTY UTILITY",
    titleBottomPrefix: "FLATDECKS &",
    titleHighlight: "DROPSIDE BODIES",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=2000&q=85"
  },
  {
    eyebrow: "STANGER WORKSHOP FITMENT, REPAIRS & HARDWARE",
    titleTop: "CERTIFIED BAKKIE",
    titleBottomPrefix: "REPAIRS, BULLBARS &",
    titleHighlight: "ACCESSORIES",
    image: "https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&w=2000&q=85"
  }
];

export const Hero = ({ onOpenWhatsApp, onSelectCategoryFilter }) => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[slideIndex];

  const sidebarCategories = [
    { title: "Bakkie Canopies", subtitle: "Single, Extra & Double Cab", href: "#products", filterId: "canopies" },
    { title: "Replacement Load Bins", subtitle: "Factory & Heavy-Duty Tubs", href: "#products", filterId: "bins-bodies" },
    { title: "Commercial Tailgates", subtitle: "Direct-Fit & Reinforced Latches", href: "#products", filterId: "truck-hardware" },
    { title: "Flatdeck Bodies", subtitle: "Custom Steel Platforms", href: "#products", filterId: "bins-bodies" },
    { title: "Dropside Cargo Bodies", subtitle: "Fold-Down Utility Systems", href: "#products", filterId: "bins-bodies" },
    { title: "Vehicle Body Repairs", subtitle: "Reconditioning & Alignment", href: "#enquiry", filterId: "accessories" },
    { title: "Bullbars & Nudge Bars", subtitle: "Frontal Impact Protection", href: "#products", filterId: "accessories" },
    { title: "Towbars & Step Bumpers", subtitle: "Commercial Utility Hardware", href: "#products", filterId: "accessories" },
    { title: "Sugarcane & Farm Utility", subtitle: "Heavy Coastal Conversions", href: "#about", filterId: "all" },
    { title: "Fleet Maintenance", subtitle: "Commercial Transport Solutions", href: "#contact", filterId: "all" }
  ];

  return (
    <div id="hero" className="bg-[#07080b] text-white">
      {/* 1. Main Hero Carousel Section (Black & Yellow High-Performance Theme) */}
      <section
        className="relative min-h-[84vh] flex items-center justify-center overflow-hidden pt-10 pb-16"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Background Automotive Visual with Crossfade & Gentle Zoom */}
        <div className="absolute inset-0 z-0">
          {HERO_SLIDES.map((slide, idx) => (
            <img
              key={slide.eyebrow}
              src={slide.image}
              alt={slide.titleTop + " " + slide.titleHighlight}
              className={`absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.24] contrast-[1.18] transition-opacity duration-1000 ease-in-out ${
                idx === slideIndex ? 'opacity-100 animate-ken-burns' : 'opacity-0'
              }`}
            />
          ))}
          {/* Layered cinematic gradients & subtle depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#07080b] via-[#07080b]/70 to-black/50"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#07080b] via-[#07080b]/55 to-[#07080b]"></div>
          <div className="absolute inset-0 grid-overlay opacity-40"></div>
          <div className="absolute inset-0 carbon-pattern opacity-40"></div>
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-[#ffb800]/10 blur-[130px] animate-float-orb pointer-events-none"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-4 animate-fade-up">
          
          {/* Location Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/80 border border-yellow-500/35 mb-6 backdrop-blur-md shadow-lg">
            <span className="w-2 h-2 rounded-full bg-yellow-400 animate-ping"></span>
            <span className="text-xs font-black tracking-widest text-yellow-400 uppercase font-heading">
              60 CHIEF ALBERT LUTHULI ST, STANGER | KWAZULU-NATAL
            </span>
          </div>

          {/* Official TNA Logo Crest */}
          <div className="flex justify-center mb-6">
            <div className="p-3 sm:p-5 rounded-3xl bg-black/80 border border-yellow-500/40 backdrop-blur-md shadow-2xl shadow-yellow-500/10 hover:border-yellow-400/70 transition-colors duration-300">
              <Logo variant="stacked" size="lg" />
            </div>
          </div>

          {/* Subheading / Eyebrow */}
          <div key={`eyebrow-${slideIndex}`} className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.25em] text-yellow-400 mb-3 font-heading animate-fade-in">
            {currentSlide.eyebrow}
          </div>

          {/* Primary Bold Headline */}
          <h1 key={`title-${slideIndex}`} className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight text-white max-w-5xl mx-auto leading-none mb-4 font-heading animate-fade-in">
            <span className="text-metallic-silver block">{currentSlide.titleTop}</span>
            <span className="text-white block mt-1">
              {currentSlide.titleBottomPrefix}{' '}
              <span className="text-yellow-400 drop-shadow-[0_0_30px_rgba(255,184,0,0.4)]">{currentSlide.titleHighlight}</span>
            </span>
          </h1>

          {/* Official Slogan (Matching Logo) */}
          <p className="max-w-3xl mx-auto text-xs sm:text-sm md:text-base text-yellow-400/90 font-bold tracking-wider uppercase leading-relaxed mb-8 font-heading">
            Specializing In All Makes And Models Of Bins, Canopies, Tailgates, Repairs And Accessories
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-10">
            <a
              href="#products"
              className="btn-sheen w-full sm:w-auto px-8 py-3.5 rounded-full text-xs font-black uppercase tracking-wider text-slate-900 bg-white hover:bg-slate-100 shadow-xl transition-all duration-200 transform hover:scale-105 text-center flex items-center justify-center gap-2 font-heading"
            >
              <span>Explore Products</span>
              <svg className="w-4 h-4 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
              </svg>
            </a>

            <button
              onClick={() => onOpenWhatsApp("Hello Trans Natal Autolot, I would like to request a quote.")}
              className="btn-sheen w-full sm:w-auto px-8 py-3.5 rounded-full text-xs font-black uppercase tracking-wider text-black bg-[#ffb800] hover:bg-[#e5a700] shadow-xl shadow-yellow-500/30 border border-yellow-300 transition-all duration-200 transform hover:scale-105 text-center flex items-center justify-center gap-2 font-heading"
            >
              <span>Get A Quote</span>
              <svg className="w-4 h-4 fill-current text-black" viewBox="0 0 24 24">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.765.82 2.796.821 3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.585-5.768-5.768-5.768zm0 10.375c-.887 0-1.68-.242-2.428-.687l-.174-.103-1.803.473.481-1.758-.114-.181c-.488-.776-.746-1.57-.746-2.551 0-2.544 2.07-4.613 4.614-4.613 2.543 0 4.613 2.069 4.614 4.613 0 2.544-2.071 4.614-4.614 4.614zm9.969-4.516c0 5.523-4.477 10-10 10-1.815 0-3.518-.485-4.992-1.328l-5.008 1.328 1.353-4.938c-.902-1.527-1.422-3.308-1.422-5.062 0-5.523 4.477-10 10-10s10 4.477 10 10z"/>
              </svg>
            </button>
          </div>

          {/* Interactive Slider Pagination Dots */}
          <div className="flex items-center justify-center gap-2.5 pt-2">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.titleHighlight}
                type="button"
                onClick={() => setSlideIndex(idx)}
                aria-label={`View slide ${idx + 1}: ${s.titleHighlight}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  idx === slideIndex
                    ? 'w-8 bg-yellow-400 ring-2 ring-yellow-400/40'
                    : 'w-2.5 bg-slate-600 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 2. Three Circular Feature Cards */}
      <section className="border-y border-white/10 bg-[#0a0d14] py-10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            
            {/* Feature 1 */}
            <div className="tna-card-lift flex items-center gap-4 p-5 rounded-2xl bg-black/50 border border-white/10 hover:border-yellow-500/40">
              <div className="w-14 h-14 rounded-full bg-[#ffb800] text-black flex items-center justify-center shrink-0 shadow-lg shadow-yellow-500/30">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-black uppercase text-white font-heading tracking-wide">
                  COMMERCIAL SOURCING &amp; FITMENT
                </h3>
                <p className="text-xs text-slate-400 mt-1 leading-normal">
                  Supplying Stanger, the North Coast &amp; KwaZulu-Natal bakkie owners and commercial fleets.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="tna-card-lift flex items-center gap-4 p-5 rounded-2xl bg-black/50 border border-white/10 hover:border-yellow-500/40">
              <div className="w-14 h-14 rounded-full bg-[#ffb800] text-black flex items-center justify-center shrink-0 shadow-lg shadow-yellow-500/30">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-black uppercase text-white font-heading tracking-wide">
                  AUTHENTIC AUTOMOTIVE QUALITY
                </h3>
                <p className="text-xs text-slate-400 mt-1 leading-normal">
                  Established supplier of verified replacement bins, fibreglass canopies &amp; tailgates.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="tna-card-lift flex items-center gap-4 p-5 rounded-2xl bg-black/50 border border-white/10 hover:border-yellow-500/40">
              <div className="w-14 h-14 rounded-full bg-[#ffb800] text-black flex items-center justify-center shrink-0 shadow-lg shadow-yellow-500/30">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-black uppercase text-white font-heading tracking-wide">
                  HEAVY-DUTY COMMERCIAL GRADE
                </h3>
                <p className="text-xs text-slate-400 mt-1 leading-normal">
                  Components built tough to endure farming, coastal weather &amp; daily commercial transport.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Browse Collection Sidebar + Workshop Services Showcase */}
      <section id="collections" className="py-16 bg-[#07080b] reveal-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left Column: BROWSE ALL CATEGORIES Sidebar */}
            <div className="lg:col-span-4 bg-[#0d1017] rounded-2xl border border-white/10 overflow-hidden shadow-2xl flex flex-col">
              <div className="p-4 bg-black border-b border-white/10 flex items-center gap-3">
                <div className="p-2 rounded-lg bg-yellow-400 text-black">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-black uppercase text-white font-heading tracking-wider">
                    BROWSE ALL CATEGORIES
                  </h3>
                  <span className="text-[10px] text-yellow-400 uppercase font-semibold">TNA Product Catalog</span>
                </div>
              </div>

              <div className="divide-y divide-white/5 flex-1">
                {sidebarCategories.map((cat, idx) => {
                  const isActive = activeCategoryIndex === idx;
                  return (
                    <a
                      key={cat.title}
                      href={cat.href}
                      onClick={() => {
                        setActiveCategoryIndex(idx);
                        if (onSelectCategoryFilter && cat.href === "#products" && cat.filterId) {
                          onSelectCategoryFilter(cat.filterId);
                        }
                      }}
                      className={`group flex items-center justify-between p-3.5 px-4 transition-all duration-200 text-xs font-bold uppercase tracking-wider font-heading ${
                        isActive 
                          ? 'bg-yellow-400 text-black shadow-md font-black' 
                          : 'text-slate-300 hover:text-white hover:bg-slate-900/70'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={`w-1.5 h-1.5 rounded-full transition-transform group-hover:scale-125 ${isActive ? 'bg-black' : 'bg-yellow-400'}`}></span>
                        <span>{cat.title}</span>
                      </div>
                      <svg 
                        className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 ${isActive ? 'text-black' : 'text-slate-500'}`} 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Featured Body Services Banner */}
            <div className="group lg:col-span-8 relative rounded-3xl overflow-hidden border border-white/10 hover:border-yellow-500/35 shadow-2xl min-h-[460px] flex items-center transition-colors duration-300">
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img 
                  src="./images/stock/canopies-yard-aisle.jpg" 
                  alt="Trans Natal Autolot stocked canopies and fitment yard"
                  className="w-full h-full object-cover object-center filter brightness-[0.38] contrast-[1.15] transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
                <div className="absolute inset-0 carbon-pattern opacity-30"></div>
              </div>

              <div className="relative z-10 p-8 sm:p-12 max-w-xl">
                <span className="inline-block px-3 py-1 rounded-md bg-yellow-400/20 border border-yellow-400/40 text-yellow-400 text-[11px] font-black uppercase tracking-widest mb-4 font-heading">
                  SPECIALIZED VEHICLE SERVICES
                </span>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase text-white font-heading leading-tight mb-4">
                  COMMERCIAL BAKKIE <span className="text-yellow-400">FITMENT &amp; REPAIR</span> SERVICES
                </h2>

                <p className="text-sm text-slate-300 leading-relaxed mb-8">
                  From replacement loading bins to canopy installations, tailgate latches, and custom dropside conversions, Trans Natal Autolot delivers certified solutions for all vehicle makes in Stanger.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => onOpenWhatsApp("Hello Trans Natal Autolot, I would like to enquire about your bakkie canopy and repair services.")}
                    className="btn-sheen px-8 py-3.5 rounded-full text-xs font-black uppercase tracking-wider text-black bg-[#ffb800] hover:bg-[#e5a700] shadow-xl shadow-yellow-500/20 transition-all duration-200 transform hover:scale-105 flex items-center gap-2 font-heading"
                  >
                    <span>Learn More &amp; Enquire</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>

                  <a
                    href="#contact"
                    className="px-6 py-3.5 rounded-full text-xs font-extrabold uppercase tracking-wider text-white bg-slate-900/80 hover:bg-slate-800 border border-slate-700 hover:border-yellow-500/40 transition-all font-heading"
                  >
                    View Workshop Location
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
