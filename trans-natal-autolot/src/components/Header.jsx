import React, { useState, useEffect } from 'react';
import { Logo } from './Logo.jsx';
import { BUSINESS_INFO, getBusinessStatus } from '../config/businessInfo.js';

export const Header = ({ onOpenWhatsApp }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [businessStatus, setBusinessStatus] = useState(getBusinessStatus());

  useEffect(() => {
    const sectionIds = ['hero', 'collections', 'about', 'products', 'gallery', 'enquiry', 'contact'];
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const scrollPos = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const interval = setInterval(() => {
      setBusinessStatus(getBusinessStatus());
    }, 60000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const navLinks = [
    { label: "Home", href: "#hero" },
    { label: "Collections", href: "#collections" },
    { label: "Products", href: "#products" },
    { label: "Gallery", href: "#gallery" },
    { label: "Fitment Enquiry", href: "#enquiry" },
    { label: "About Us", href: "#about" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <>
      {/* 1. Top Utility Bar (Black with Yellow Hotline - Reference Layout) */}
      <div className="bg-[#050608] border-b border-white/10 text-xs text-slate-300 py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Left: Social Icons & Phone Hotline in Vibrant Yellow */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-yellow-500/20 text-yellow-400 text-[11px] font-bold">
                f
              </span>
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-yellow-500/20 text-yellow-400 text-[11px] font-bold">
                t
              </span>
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-yellow-500/20 text-yellow-400 text-[11px] font-bold">
                w
              </span>
            </div>

            <span className="text-white/20">|</span>

            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-yellow-400 animate-pulse" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
              </svg>
              <span className="text-slate-300 uppercase tracking-wider font-extrabold text-[11px]">
                HOTLINE : <a href="tel:0832335420" className="text-yellow-400 hover:text-yellow-300 font-black">083 233 5420</a> / <a href="tel:0817444583" className="text-yellow-400 hover:text-yellow-300 font-black">081 7444 583</a>
              </span>
            </div>
          </div>

          {/* Right: Hours, Location & Direct Email */}
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-slate-300">
              <svg className="w-3.5 h-3.5 text-yellow-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>60 Chief Albert Luthuli St, Stanger</span>
            </span>

            <span className="text-white/20">|</span>

            {/* Live Business Status Pill */}
            <div className="flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-700">
              <span className={`w-2 h-2 rounded-full ${
                businessStatus.pillColor === 'emerald' ? 'bg-emerald-400 animate-pulse' :
                businessStatus.pillColor === 'amber' ? 'bg-amber-400' : 'bg-slate-400'
              }`}></span>
              <span className="text-[11px] font-semibold text-slate-200">
                {businessStatus.statusText}
              </span>
            </div>

            <span className="text-white/20">|</span>

            <a 
              href="mailto:dezini04@gmail.com" 
              className="text-slate-300 hover:text-white transition-colors"
            >
              dezini04@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar (Clean High-Contrast White Background - Reference Layout) */}
      <header 
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled 
            ? 'bg-white shadow-xl py-3 border-b border-slate-200' 
            : 'bg-white py-4 border-b border-slate-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo with official TNA crest */}
          <a href="#hero" className="flex items-center group">
            <Logo variant="horizontal" theme="light" size="md" />
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`text-sm font-extrabold uppercase tracking-wide transition-colors relative py-1 font-heading group ${
                    isActive ? 'text-yellow-600' : 'text-slate-800 hover:text-yellow-500'
                  }`}
                >
                  {link.label}
                  <span className={`absolute bottom-0 left-0 h-[3px] bg-yellow-500 transition-all duration-200 rounded-full ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
                </a>
              );
            })}
          </nav>

          {/* Header Right: Search & Yellow Action Badge Button */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Search Button */}
            <a
              href="#products"
              className="p-2.5 rounded-lg text-slate-700 hover:text-black hover:bg-slate-100 transition-colors"
              title="Search Products"
              aria-label="Search"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </a>

            {/* Direct Call Pill */}
            <a
              href="tel:0832335420"
              className="flex items-center gap-2 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition-all"
            >
              <svg className="w-4 h-4 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>083 233 5420</span>
            </a>

            {/* Branded Yellow Cart/Quote Button (Reference Screenshot Match) */}
            <button
              onClick={() => onOpenWhatsApp("Hello Trans Natal Autolot, I would like to enquire about your automotive products.")}
              className="btn-sheen flex items-center gap-2.5 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-black bg-[#ffb800] hover:bg-[#e5a700] rounded-lg shadow-md shadow-yellow-500/30 transition-all hover:scale-[1.03] border border-yellow-400 font-heading"
            >
              <div className="relative">
                <svg className="w-4 h-4 fill-current text-black" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.765.82 2.796.821 3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.585-5.768-5.768-5.768zm0 10.375c-.887 0-1.68-.242-2.428-.687l-.174-.103-1.803.473.481-1.758-.114-.181c-.488-.776-.746-1.57-.746-2.551 0-2.544 2.07-4.613 4.614-4.613 2.543 0 4.613 2.069 4.614 4.613 0 2.544-2.071 4.614-4.614 4.614zm9.969-4.516c0 5.523-4.477 10-10 10-1.815 0-3.518-.485-4.992-1.328l-5.008 1.328 1.353-4.938c-.902-1.527-1.422-3.308-1.422-5.062 0-5.523 4.477-10 10-10s10 4.477 10 10z"/>
                </svg>
                <span className="absolute -top-1.5 -right-2 w-3.5 h-3.5 bg-black text-yellow-400 rounded-full text-[9px] font-black flex items-center justify-center">
                  1
                </span>
              </div>
              <span>Enquire Now</span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => onOpenWhatsApp()}
              className="p-2 text-black bg-yellow-400 rounded-lg shadow-sm font-bold"
              aria-label="WhatsApp quick chat"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.765.82 2.796.821 3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.585-5.768-5.768-5.768zm0 10.375c-.887 0-1.68-.242-2.428-.687l-.174-.103-1.803.473.481-1.758-.114-.181c-.488-.776-.746-1.57-.746-2.551 0-2.544 2.07-4.613 4.614-4.613 2.543 0 4.613 2.069 4.614 4.613 0 2.544-2.071 4.614-4.614 4.614zm9.969-4.516c0 5.523-4.477 10-10 10-1.815 0-3.518-.485-4.992-1.328l-5.008 1.328 1.353-4.938c-.902-1.527-1.422-3.308-1.422-5.062 0-5.523 4.477-10 10-10s10 4.477 10 10z"/>
              </svg>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-800 hover:text-black bg-slate-100 border border-slate-300 rounded-lg"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* 3. Promotional Yellow Notice Ticker Bar (Reference Screenshot Match) */}
      <div className="bg-[#090b0e] border-b border-yellow-500/20 text-xs py-2 px-4 text-center">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
          <svg className="w-3.5 h-3.5 text-yellow-400 shrink-0 fill-current" viewBox="0 0 20 20">
            <path d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" />
          </svg>
          <span className="text-slate-200 uppercase tracking-wider text-[11px] sm:text-xs font-bold">
            SPECIALIZING IN ALL MAKES & MODELS OF BINS, CANOPIES, TAILGATES, REPAIRS AND ACCESSORIES!
          </span>
          <a 
            href="#enquiry" 
            className="text-yellow-400 hover:text-yellow-300 font-black uppercase underline ml-1 text-[11px] sm:text-xs"
          >
            ENQUIRE NOW
          </a>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div 
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          ></div>

          <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-[#0b0e14] border-l border-yellow-500/30 p-6 flex flex-col justify-between overflow-y-auto shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <Logo variant="horizontal" theme="dark" size="sm" />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Status */}
              <div className="mt-4 p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${
                    businessStatus.pillColor === 'emerald' ? 'bg-emerald-400 animate-pulse' : 'bg-slate-400'
                  }`}></span>
                  <span className="text-xs font-bold text-white">
                    {businessStatus.statusText}
                  </span>
                </div>
                <span className="text-[10px] text-yellow-400 font-semibold">Stanger, KZN</span>
              </div>

              {/* Navigation links */}
              <nav className="mt-6 space-y-1">
                {navLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 text-base font-bold uppercase tracking-wider text-slate-200 hover:text-yellow-400 hover:bg-slate-900 rounded-xl transition-colors font-heading"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              {/* Contact lines */}
              <div className="mt-6 pt-6 border-t border-slate-800">
                <div className="text-[11px] font-bold uppercase tracking-wider text-yellow-400 mb-3 font-heading">
                  Direct Contact Lines:
                </div>
                <div className="space-y-2">
                  <a 
                    href="tel:0832335420"
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 text-sm font-semibold text-white"
                  >
                    <span>083 233 5420</span>
                    <span className="text-xs text-yellow-400 font-bold">Line 1</span>
                  </a>
                  <a 
                    href="tel:0817444583"
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 text-sm font-semibold text-white"
                  >
                    <span>081 7444 583</span>
                    <span className="text-xs text-yellow-400 font-bold">Line 2</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWhatsApp();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-black font-black text-sm uppercase tracking-wider shadow-lg font-heading"
              >
                <span>WhatsApp Enquiry</span>
              </button>
              <div className="text-center text-[11px] text-slate-500 mt-3">
                60 Chief Albert Luthuli St, Stanger
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
