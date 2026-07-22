import React from 'react';
import { Award } from 'lucide-react';

const LOGOS = [
  "https://res.cloudinary.com/diwxs2xe8/image/upload/v1783451895/Image_13-Photoroom_mlzrz2.png",
  "https://res.cloudinary.com/diwxs2xe8/image/upload/v1783451895/Image_12-Photoroom_rshg2h.png",
  "https://res.cloudinary.com/diwxs2xe8/image/upload/v1783451894/Image_10-Photoroom_dxykpn.png",
  "https://res.cloudinary.com/diwxs2xe8/image/upload/v1783451894/Image_9-Photoroom_ivy6za.png",
  "https://res.cloudinary.com/diwxs2xe8/image/upload/v1783451894/Image_11-Photoroom_tqe9zb.png",
  "https://res.cloudinary.com/diwxs2xe8/image/upload/v1783451894/Image_14-Photoroom_s6keiw.png",
  "https://res.cloudinary.com/diwxs2xe8/image/upload/v1783451894/Image_15-Photoroom_mcuyhj.png",
  "https://res.cloudinary.com/diwxs2xe8/image/upload/v1783451893/Image_16-Photoroom_jjxcta.png"
];

// Repeat logos multiple times to ensure seamless infinite looping on ultra-wide screens
const MARQUEE_ITEMS = [...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS];

export default function TrustIndicators() {
  return (
    <div className="w-full bg-[#070708] border-y border-zinc-900 py-12 md:py-16 overflow-hidden relative">
      {/* Dynamic gradient edge masks */}
      <div className="absolute inset-y-0 left-0 w-16 md:w-40 bg-gradient-to-r from-black via-black/40 to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-16 md:w-40 bg-gradient-to-l from-black via-black/40 to-transparent z-10 pointer-events-none"></div>

      <div className="marquee-container">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-8 py-2">
          {MARQUEE_ITEMS.map((logoUrl, idx) => (
            <div
              key={`trust-logo-${idx}`}
              className="inline-flex items-center justify-center bg-[#0d0d0f]/80 hover:bg-zinc-900/90 border border-zinc-850 hover:border-vx-yellow/30 px-8 py-6 rounded-3xl shadow-md hover:shadow-lg transition-all duration-300 select-none group w-52 md:w-64 h-28 md:h-32 shrink-0"
            >
              <img
                src={logoUrl}
                alt="Client partner logo"
                className="h-14 md:h-16 max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                style={{ filter: 'invert(1) hue-rotate(180deg) brightness(1.2) contrast(1.1)' }}
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

