import React from 'react';
import { ActiveTab, ServiceSubTab } from '../types';
import { ArrowRight, Mail, Phone, MapPin, Linkedin, Twitter, Facebook, ExternalLink, ShieldCheck, Globe } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
  setServiceSubTab: (sub: ServiceSubTab) => void;
  onNavigateToBooking: () => void;
}

export default function Footer({
  setActiveTab,
  setServiceSubTab,
  onNavigateToBooking,
}: FooterProps) {
  const handleServiceClick = (sub: ServiceSubTab) => {
    setActiveTab('services');
    setServiceSubTab(sub);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTabClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#070709] border-t border-zinc-900/80 pt-24 pb-16 text-sm font-sans text-zinc-400 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/3 w-[600px] h-[600px] bg-vx-yellow/5 rounded-full blur-[160px] pointer-events-none -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Top section: High level trust badge and active call to action */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-16 mb-16 border-b border-zinc-900/60">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-950/80 border border-zinc-900 text-xs text-zinc-200 font-mono uppercase tracking-widest font-black">
              <span className="w-1.5 h-1.5 rounded-full bg-vx-yellow animate-ping" />
              B2B Client Acceptance Open for Q3 2026
            </div>
            <p className="text-base md:text-lg lg:text-xl text-zinc-300 leading-relaxed font-bold">
              We finance 100% of your build, ad spend, and system integrations. You only pay for qualified calendar bookings that match your precise target criteria.
            </p>
          </div>
          
          <button
            onClick={onNavigateToBooking}
            className="group flex items-center gap-3 bg-vx-yellow text-vx-black font-black uppercase text-xs md:text-sm tracking-widest px-8 md:px-10 py-4.5 md:py-5 rounded-2xl hover:bg-white hover:shadow-[0_12px_40px_rgba(229,193,88,0.18)] transition-all duration-300 shrink-0 cursor-pointer border border-vx-yellow hover:border-white"
          >
            <span>Apply For Performance Partnership</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform stroke-[2.5]" />
          </button>
        </div>

        {/* Middle section: Brand and link grids */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16 border-b border-zinc-900">
          
          {/* Column 1: Brand details (Col 4) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <img
                  src="https://res.cloudinary.com/diwxs2xe8/image/upload/v1781975346/erasebg-transformed_ies8rk.png"
                  alt="Vantyx"
                  className="h-10 w-auto object-contain brightness-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-xs md:text-sm leading-relaxed text-zinc-300 font-medium max-w-sm">
                The performance-only lead generation partner for corporate, industrial & commercial services. We don't bill you for impressions or empty promises—you only pay for verified pipeline volume.
              </p>
            </div>

            {/* Social handles */}
            <div className="flex items-center gap-2.5">
              <a href="#" aria-label="Twitter" className="w-9 h-9 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800/65 flex items-center justify-center hover:border-vx-yellow/30 text-zinc-400 hover:text-vx-yellow transition-all duration-300">
                <Twitter className="w-4.5 h-4.5" />
              </a>
              <a href="#" aria-label="Linkedin" className="w-9 h-9 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800/65 flex items-center justify-center hover:border-vx-yellow/30 text-zinc-400 hover:text-vx-yellow transition-all duration-300">
                <Linkedin className="w-4.5 h-4.5" />
              </a>
              <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800/65 flex items-center justify-center hover:border-vx-yellow/30 text-zinc-400 hover:text-vx-yellow transition-all duration-300">
                <Facebook className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links (Col 2) */}
          <div className="lg:col-span-2 space-y-4 md:pl-4">
            <h4 className="text-white font-extrabold tracking-widest uppercase text-xs md:text-[13px] font-mono text-vx-yellow flex items-center gap-1.5">
              <span>Navigation</span>
            </h4>
            <ul className="space-y-3.5 text-xs md:text-sm font-semibold">
              <li>
                <button onClick={() => handleTabClick('home')} className="text-zinc-400 hover:text-white hover:translate-x-1.5 transition-all duration-300 text-left block cursor-pointer">
                  Home Overview
                </button>
              </li>
              <li>
                <button onClick={() => handleTabClick('case-studies')} className="text-zinc-400 hover:text-white hover:translate-x-1.5 transition-all duration-300 text-left block cursor-pointer">
                  Case Studies
                </button>
              </li>
              <li>
                <button onClick={() => handleTabClick('blog')} className="text-zinc-400 hover:text-white hover:translate-x-1.5 transition-all duration-300 text-left block cursor-pointer">
                  Insights & Research
                </button>
              </li>
              <li>
                <button onClick={onNavigateToBooking} className="text-vx-yellow hover:text-white hover:translate-x-1.5 transition-all duration-300 text-left flex items-center gap-1 cursor-pointer font-bold">
                  <span>Contact & Apply</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Services (Col 2) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-extrabold tracking-widest uppercase text-xs md:text-[13px] font-mono text-vx-yellow">
              Acquisition Engines
            </h4>
            <ul className="space-y-3.5 text-xs md:text-sm font-semibold">
              <li>
                <button onClick={() => handleServiceClick('speed2lead')} className="text-zinc-400 hover:text-white hover:translate-x-1.5 transition-all duration-300 text-left block cursor-pointer">
                  Speed2Lead Dialers
                </button>
              </li>
              <li>
                <button onClick={() => handleServiceClick('seo-google-ads')} className="text-zinc-400 hover:text-white hover:translate-x-1.5 transition-all duration-300 text-left block cursor-pointer">
                  SEO & High-Intent Search
                </button>
              </li>
              <li>
                <button onClick={() => handleServiceClick('meta-ads')} className="text-zinc-400 hover:text-white hover:translate-x-1.5 transition-all duration-300 text-left block cursor-pointer">
                  Meta Disruptive Ads
                </button>
              </li>
              <li>
                <button onClick={() => handleServiceClick('email-marketing')} className="text-zinc-400 hover:text-white hover:translate-x-1.5 transition-all duration-300 text-left block cursor-pointer">
                  Email Nurture Hubs
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Markets served (Col 2) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-extrabold tracking-widest uppercase text-xs md:text-[13px] font-mono text-vx-yellow">
              Active Markets
            </h4>
            <ul className="space-y-3 text-xs md:text-sm font-mono font-bold text-zinc-400">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span>
                <span>Ireland (HQ)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span>
                <span>United Kingdom</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span>
                <span>United States</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span>
                <span>Canada</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span>
                <span>Poland</span>
              </li>
            </ul>
          </div>

          {/* Column 5: Compliance / Legal (Col 2) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-extrabold tracking-widest uppercase text-xs md:text-[13px] font-mono text-vx-yellow">
              Security & Legal
            </h4>
            <ul className="space-y-3.5 text-xs md:text-sm font-semibold">
              <li>
                <a href="#" className="text-zinc-400 hover:text-white hover:translate-x-1.5 transition-all duration-300 block">Privacy Framework</a>
              </li>
              <li>
                <a href="#" className="text-zinc-400 hover:text-white hover:translate-x-1.5 transition-all duration-300 block">Terms of Service</a>
              </li>
              <li>
                <a href="#" className="text-zinc-400 hover:text-white hover:translate-x-1.5 transition-all duration-300 block">Cookie Guidelines</a>
              </li>
              <li className="pt-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 stroke-[2.5]" /> GDPR COMPLIANT
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright and Offices */}
        <div className="pt-10 flex flex-col lg:flex-row items-center justify-between gap-6 text-xs text-zinc-400 font-medium">
          <div className="flex flex-col md:flex-row items-center gap-3 md:gap-5 text-center md:text-left">
            <span>© 2026 Vantyx Lead Systems Ltd. Registered in Tipperary, Ireland. All rights reserved.</span>
            <span className="hidden md:inline text-zinc-800">|</span>
            <span className="text-zinc-200 flex items-center gap-1.5 font-semibold">
              <MapPin className="w-4 h-4 text-vx-yellow" /> Tipperary HQ • Serving EMEA & Americas
            </span>
          </div>

          <div className="flex items-center gap-2.5 font-mono text-xs text-zinc-300 uppercase tracking-wider bg-zinc-950/80 border border-zinc-900 px-4 py-2 rounded-xl">
            <Globe className="w-4 h-4 text-zinc-400" />
            <span>Targeting Corporate B2B Value Networks</span>
            <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
          </div>
        </div>

      </div>
    </footer>
  );
}
