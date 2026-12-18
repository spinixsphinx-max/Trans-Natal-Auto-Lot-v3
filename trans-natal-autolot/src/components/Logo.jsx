import React from 'react';
import { TNA_LOGO_BASE64 } from '../assets/logoBase64.js';

/**
 * Trans Natal Autolot - Automotive Logo Component (Black & Yellow Theme)
 * 
 * Features the official Trans Natal Autolot logo with 3 bakkies, 
 * metallic chrome & golden-yellow TNA monogram, and the authentic
 * "SPECIALIZING IN ALL MAKES AND MODELS OF BINS, CANOPIES, TAILGATES, REPAIRS AND ACCESSORIES" badge.
 */
export const Logo = ({ 
  variant = "horizontal", // "horizontal" | "stacked" | "mark" | "badge" | "image"
  theme = "dark",         // "dark" (for charcoal/black bg) | "light" (for white/light bg)
  size = "md",            // "sm" | "md" | "lg" | "xl"
  className = "" 
}) => {
  const isLight = theme === "light";
  
  // Text colors based on theme
  const primaryTextColor = isLight ? "#0f172a" : "#ffffff";
  const secondaryTextColor = isLight ? "#475569" : "#94a3b8";
  const accentYellow = "#ffb800";
  const logoSrc = "./images/tna-logo.jpg";

  // Fallback to Base64 if image load encounters path resolution issues
  const handleImgError = (e) => {
    if (e.target.src !== TNA_LOGO_BASE64) {
      e.target.src = TNA_LOGO_BASE64;
    }
  };

  // 1. Direct Image Variant (Full official emblem)
  if (variant === "image" || variant === "full") {
    const heightClass = 
      size === "sm" ? "h-20" :
      size === "md" ? "h-36 sm:h-44" :
      size === "lg" ? "h-48 sm:h-60 md:h-72" : "h-64 sm:h-80 md:h-96";

    return (
      <div className={`relative inline-block ${className}`}>
        <img 
          src={logoSrc} 
          onError={handleImgError}
          alt="Trans Natal Autolot - TNA Logo" 
          className={`${heightClass} w-auto object-contain rounded-xl drop-shadow-[0_10px_30px_rgba(0,0,0,0.85)] filter contrast-[1.05]`}
        />
      </div>
    );
  }

  // 2. Mark / Emblem Icon Variant
  if (variant === "mark") {
    const dim = size === "sm" ? 38 : size === "lg" ? 64 : size === "xl" ? 80 : 48;
    return (
      <div className={`inline-flex items-center justify-center shrink-0 ${className}`}>
        <div 
          className="rounded-xl overflow-hidden border border-yellow-500/40 bg-black shadow-lg shadow-black/80 flex items-center justify-center p-0.5"
          style={{ width: dim, height: dim }}
        >
          <img 
            src={logoSrc} 
            onError={handleImgError}
            alt="TNA Emblem" 
            className="w-full h-full object-cover object-center rounded-lg"
          />
        </div>
      </div>
    );
  }

  // 3. Stacked Badge Variant (Hero / Showcase)
  if (variant === "stacked" || variant === "badge") {
    const imgHeight = size === "sm" ? "h-28" : size === "lg" ? "h-56 sm:h-64" : size === "xl" ? "h-72 sm:h-80" : "h-40 sm:h-48";
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        <div className="relative group cursor-pointer transition-transform duration-300 hover:scale-[1.02]">
          <img 
            src={logoSrc} 
            onError={handleImgError}
            alt="Trans Natal Autolot Crest" 
            className={`${imgHeight} w-auto object-contain rounded-2xl drop-shadow-[0_15px_35px_rgba(255,184,0,0.2)]`}
          />
        </div>
      </div>
    );
  }

  // 4. Default: Horizontal Lockup (perfect for Header & Footer)
  const badgeSize = size === "sm" ? 38 : size === "lg" ? 52 : size === "xl" ? 60 : 44;

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* TNA Logo Badge Icon */}
      <div 
        className="rounded-xl overflow-hidden border border-yellow-500/50 bg-black shadow-md shadow-black/80 shrink-0 p-0.5"
        style={{ width: badgeSize, height: badgeSize }}
      >
        <img 
          src={logoSrc} 
          onError={handleImgError}
          alt="TNA Logo" 
          className="w-full h-full object-cover object-center rounded-lg"
        />
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col justify-center leading-none">
        <div className="flex items-baseline gap-1.5">
          <span 
            className="font-black uppercase text-lg sm:text-xl tracking-wider font-heading"
            style={{ 
              color: primaryTextColor,
              letterSpacing: "0.05em"
            }}
          >
            TRANS NATAL
          </span>
        </div>

        <div className="flex items-center gap-2 mt-1">
          <span 
            className="text-xs sm:text-sm font-black uppercase tracking-[0.28em] font-heading"
            style={{ color: accentYellow }}
          >
            AUTOLOT
          </span>
          <span className="h-[2px] w-3.5 bg-yellow-500 rounded-full"></span>
          <span 
            className="hidden sm:inline-block text-[10px] tracking-[0.16em] uppercase font-semibold"
            style={{ color: secondaryTextColor }}
          >
            STANGER | KZN
          </span>
        </div>
      </div>
    </div>
  );
};

export default Logo;
