import React from 'react';
import { TESTIMONIALS } from '../data';
import { Quote, Star, CheckCircle2 } from 'lucide-react';

export default function ClientTestimonials() {
  return (
    <div className="w-full overflow-hidden relative py-8 select-none">
      {/* Absolute left/right shadow overlays to fade out content */}
      <div className="absolute left-0 top-0 bottom-0 w-16 md:w-36 bg-gradient-to-r from-vx-black via-vx-black/80 to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-16 md:w-36 bg-gradient-to-l from-vx-black via-vx-black/80 to-transparent z-10 pointer-events-none"></div>

      {/* Marquee Wrapper Row */}
      <div className="flex w-max overflow-x-hidden relative">
        <div className="animate-marquee flex gap-8">
          {/* Double/triple content to ensure seamless loop */}
          {[...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS].map((test, idx) => (
            <div
              key={`testimonial-${idx}-${test.author.replace(/\s+/g, '-').toLowerCase()}`}
              className="w-[310px] md:w-[460px] shrink-0 bg-vx-black-soft/90 backdrop-blur-md border border-zinc-800/65 rounded-[2rem] p-7 md:p-8 relative hover:border-vx-yellow/40 hover:shadow-[0_20px_50px_rgba(247,208,70,0.03)] transition-all duration-500 group flex flex-col justify-between overflow-hidden"
            >
              {/* Background gradient sweep */}
              <div className="absolute -inset-px bg-gradient-to-br from-vx-yellow/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div>
                {/* Header: Company Name, Stylized Mini-Logo, and Verified Badge */}
                <div className="flex items-start justify-between gap-4 mb-5 relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-zinc-900/90 border border-zinc-800 flex items-center justify-center font-mono font-black text-xs text-vx-yellow group-hover:bg-vx-yellow group-hover:text-vx-black group-hover:border-vx-yellow transition-all duration-300 shadow-md">
                      {test.initials}
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-widest font-black text-zinc-400 uppercase group-hover:text-white transition-colors block">
                        {test.logoText}
                      </span>
                      <span className="text-[9px] text-zinc-500 font-sans block truncate max-w-[120px] md:max-w-none">
                        {test.company}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end shrink-0">
                    <span className="text-[8px] font-mono uppercase text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full font-bold flex items-center gap-1 shadow-sm">
                      <CheckCircle2 className="w-2.5 h-2.5 stroke-[2.5]" /> Verified Deal
                    </span>
                    <span className="text-[10px] font-mono text-zinc-200 font-extrabold mt-1">
                      {test.verifiedValue}
                    </span>
                  </div>
                </div>

                {/* Rating Stars Row */}
                <div className="flex items-center gap-1 mb-4 relative z-10">
                  {[...Array(5)].map((_, i) => (
                    <Star key={`star-${idx}-${i}`} className="w-3.5 h-3.5 text-vx-yellow fill-vx-yellow stroke-[1]" />
                  ))}
                </div>

                {/* Testimonial Quote */}
                <p className="text-xs md:text-sm text-zinc-300 italic leading-relaxed relative z-10 mb-6 font-sans">
                  "{test.quote}"
                </p>
              </div>

              {/* Footer: User Profile Avatar & Role, and Industry Badge */}
              <div className="border-t border-zinc-900 pt-5 mt-auto flex justify-between items-center relative z-10">
                <div className="flex items-center gap-3">
                  {/* Visual Avatar with initials */}
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${test.avatarColor} border flex items-center justify-center font-black text-xs tracking-tight shrink-0 shadow-inner`}>
                    {test.initials}
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-white font-display group-hover:text-vx-yellow transition-colors">
                      {test.author}
                    </h4>
                    <p className="text-[10px] text-zinc-400 font-medium font-sans mt-0.5">
                      {test.role}
                    </p>
                  </div>
                </div>

                <span className="text-[9px] uppercase tracking-wider font-mono bg-vx-yellow/5 border border-vx-yellow/15 text-vx-yellow/90 px-3 py-1 rounded-full shrink-0 font-bold">
                  {test.industry}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center text-[10px] text-zinc-500 mt-6 font-mono flex items-center justify-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-vx-yellow animate-ping"></span>
        <span>Hover cards to pause scroll • Swipe to explore client portfolio</span>
      </div>
    </div>
  );
}
