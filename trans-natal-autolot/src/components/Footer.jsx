import React from 'react';
import { Logo } from './Logo.jsx';
import { BUSINESS_INFO } from '../config/businessInfo.js';

export const Footer = ({ onOpenWhatsApp }) => {
  return (
    <footer className="bg-[#050608] border-t border-white/10 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Col 1: Brand & Overview */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="horizontal" theme="dark" size="md" />
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mt-4">
              Trans Natal Autolot provides quality automotive components, bakkie canopies, replacement load bins, tailgates, flatdeck bodies, and accessories in KwaDukuza Central, Stanger, KwaZulu-Natal.
            </p>
            <div className="pt-2 text-xs text-slate-400">
              <span className="text-yellow-400 font-bold">Address:</span> 60 Chief Albert Luthuli Street, KwaDukuza Central, Stanger, KZN, 4450.
            </div>
            <div className="pt-1 text-xs text-yellow-400 font-bold uppercase tracking-wider font-heading">
              Specializing in All Makes and Models
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-widest text-white font-heading">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#hero" className="hover:text-yellow-400 transition-colors">Home</a>
              </li>
              <li>
                <a href="#collections" className="hover:text-yellow-400 transition-colors">Collections</a>
              </li>
              <li>
                <a href="#about" className="hover:text-yellow-400 transition-colors">About Us</a>
              </li>
              <li>
                <a href="#products" className="hover:text-yellow-400 transition-colors">Products & Offerings</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-yellow-400 transition-colors">Visual Gallery</a>
              </li>
              <li>
                <a href="#enquiry" className="hover:text-yellow-400 transition-colors">Fitment Enquiry</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-yellow-400 transition-colors">Contact Information</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Automotive Offerings */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-widest text-white font-heading">
              Product Categories
            </h4>
            <ul className="space-y-2 text-xs">
              {BUSINESS_INFO.categories.map((c) => (
                <li key={c.id}>
                  <a href="#products" className="hover:text-yellow-400 transition-colors">
                    {c.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Hours */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-widest text-white font-heading">
              Contact & Hours
            </h4>
            <div className="space-y-2 text-xs">
              <div>
                <span className="text-slate-500 block">Phone Line 1:</span>
                <a href="tel:0832335420" className="text-white font-black hover:text-yellow-400 transition-colors">
                  083 233 5420
                </a>
              </div>
              <div>
                <span className="text-slate-500 block">Phone Line 2:</span>
                <a href="tel:0817444583" className="text-white font-black hover:text-yellow-400 transition-colors">
                  081 7444 583
                </a>
              </div>
              <div>
                <span className="text-slate-500 block">Email:</span>
                <a href="mailto:dezini04@gmail.com" className="text-slate-300 hover:text-white transition-colors">
                  dezini04@gmail.com
                </a>
              </div>
              <div className="pt-2 border-t border-slate-800">
                <span className="text-slate-500 block">Weekdays:</span>
                <span className="text-slate-300">08:30 - 13:00, 14:00 - 17:00</span>
                <span className="block text-[10px] text-yellow-400 mt-0.5 font-bold">Lunch: 13:00 - 14:00</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 text-center sm:text-left">
          <div>
            &copy; 2026 <strong className="text-white">Trans Natal Autolot</strong>. All rights reserved. KwaDukuza Central, Stanger, South Africa.
          </div>
          <div>
            <span className="text-yellow-400 font-bold uppercase tracking-wider font-heading">
              Specializing in All Makes & Models of Bins, Canopies, Tailgates, Repairs and Accessories
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
