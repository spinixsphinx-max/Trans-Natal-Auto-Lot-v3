import React, { useState, useEffect, useRef } from 'react';
import { Logo } from './Logo.jsx';

const INTRO_SESSION_KEY = 'tna_intro_entered';

export const IntroScreen = ({ onEnter }) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const triggeredRef = useRef(false);

  const triggerEnter = () => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;
    setExiting(true);
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
    } catch (_) {
      // Ignore storage errors in restricted environments
    }
    setTimeout(() => {
      document.body.style.overflow = '';
      if (onEnter) onEnter();
    }, 450);
  };

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // ~2 seconds total showcase duration (1850ms fill + 150ms beat)
    const startTime = performance.now();
    const duration = 1850;
    let rafId;
    let autoTimer;

    const step = (now) => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));
      if (ratio < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        autoTimer = setTimeout(() => {
          triggerEnter();
        }, 150);
      }
    };

    rafId = requestAnimationFrame(step);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        triggerEnter();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow || '';
      cancelAnimationFrame(rafId);
      if (autoTimer) clearTimeout(autoTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const isReady = progress >= 100;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-between overflow-hidden bg-[#050608] text-white transition-all duration-500 ease-out ${
        exiting ? 'opacity-0 scale-[1.03] pointer-events-none' : 'opacity-100 scale-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Trans Natal Autolot"
    >
      {/* Full-Screen Automotive Background Image with Gentle Zoom */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=2000&q=85"
          alt="Trans Natal Autolot Commercial Bakkie Showcase"
          className="w-full h-full object-cover object-center filter brightness-[0.26] contrast-[1.18] animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/45 to-[#050608]"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80"></div>
        <div className="absolute inset-0 grid-overlay opacity-50"></div>
        <div className="absolute inset-0 carbon-pattern opacity-40"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-[#ffb800]/12 blur-[125px] animate-float-orb pointer-events-none"></div>
      </div>

      {/* Top Accent Strip */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-6 sm:pt-8 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-slate-300 font-heading">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#ffb800] animate-pulse"></span>
          <span className="font-bold text-slate-200">Stanger | KwaDukuza Central</span>
        </div>
        <div className="hidden sm:flex items-center gap-3 text-slate-400 font-semibold">
          <span>60 Chief Albert Luthuli St</span>
          <span className="text-yellow-400/50">|</span>
          <span className="text-yellow-400 font-bold">083 233 5420</span>
        </div>
      </div>

      {/* Center Welcome Content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center flex flex-col items-center my-auto animate-fade-up">
        <div className="mb-6 p-3 sm:p-4 rounded-3xl bg-black/80 border border-yellow-500/45 backdrop-blur-md shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_45px_rgba(255,184,0,0.14)]">
          <Logo variant="stacked" size="md" />
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-yellow-400/10 border border-yellow-400/35 text-yellow-400 text-[11px] sm:text-xs font-black uppercase tracking-[0.24em] mb-4 font-heading">
          Welcome to Trans Natal Auto Lot
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight leading-[0.95] font-heading mb-4">
          <span className="text-metallic-silver block">Built For The Load.</span>
          <span className="text-white block mt-1.5">
            Ready For <span className="text-[#ffb800] drop-shadow-[0_0_24px_rgba(255,184,0,0.35)]">Every Bakkie.</span>
          </span>
        </h1>

        <p className="max-w-xl mx-auto text-xs sm:text-sm text-slate-300 font-medium tracking-wide leading-relaxed mb-7">
          Specializing in all makes and models of bins, canopies, tailgates, repairs and accessories.
        </p>

        {/* Five Specialization Pillars */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.18em] text-slate-300 font-heading">
          {['Load Bins', 'Canopies', 'Tailgates', 'Repairs', 'Accessories'].map((item, idx) => (
            <React.Fragment key={item}>
              {idx > 0 && <span className="text-yellow-400/50">|</span>}
              <span className="text-slate-200">{item}</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Bottom Slim Animated Loading / Progress Bar */}
      <div className="relative z-10 w-full max-w-md mx-auto px-6 pb-10 sm:pb-12">
        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400 mb-2 font-heading">
          <span className="flex items-center gap-2">
            <span className={`w-1.5 h-1.5 rounded-full ${isReady ? 'bg-emerald-400' : 'bg-[#ffb800] animate-ping'}`}></span>
            <span>{isReady ? 'Entering Showroom' : 'Loading Showcase'}</span>
          </span>
          <span className="text-[#ffb800] tabular-nums">{progress}%</span>
        </div>
        <div className="w-full h-[3px] rounded-full bg-white/10 overflow-hidden backdrop-blur-sm">
          <div
            className="h-full bg-gradient-to-r from-amber-500 via-[#ffb800] to-yellow-200 rounded-full shadow-[0_0_12px_rgba(255,184,0,0.85)] transition-[width] duration-75 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export function shouldShowIntro() {
  try {
    return sessionStorage.getItem(INTRO_SESSION_KEY) !== 'true';
  } catch (_) {
    return false;
  }
}

export default IntroScreen;
