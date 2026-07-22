import React, { useState } from 'react';
import { ActiveTab, ServiceSubTab } from '../types';
import { ArrowRight, Menu, X, Sparkles, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  serviceSubTab: ServiceSubTab;
  setServiceSubTab: (subTab: ServiceSubTab) => void;
  onNavigateToBooking: () => void;
}

const tabs: { id: ActiveTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'web-design', label: 'Web Design' },
  { id: 'digital-marketing', label: 'Digital Marketing' },
  { id: 'blog', label: 'Blog' },
];

export default function Header({
  activeTab,
  setActiveTab,
  onNavigateToBooking,
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleTabClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMobileCta = () => {
    setIsOpen(false);
    onNavigateToBooking();
  };

  return (
    <>
      {/* HEADER COMPONENT */}
      <header className="absolute top-0 left-0 right-0 z-50 bg-transparent py-4 md:py-8 px-4 md:px-12 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
          {/* LOGO */}
          <button
            type="button"
            onClick={() => handleTabClick('home')}
            className="flex items-center gap-2 group cursor-pointer text-left focus:outline-none"
            id="nav-logo"
          >
            <img
              src="https://res.cloudinary.com/diwxs2xe8/image/upload/v1781975346/erasebg-transformed_ies8rk.png"
              alt="Vantyx"
              className="h-12 sm:h-16 md:h-24 w-auto object-contain transition-transform duration-300 group-hover:scale-102"
              referrerPolicy="no-referrer"
            />
          </button>

          {/* DESKTOP NAVIGATION PILL (hidden on mobile/tablet, shown on desktop) */}
          <div className="hidden lg:flex items-center max-w-full py-1">
            <div className="flex items-center gap-1 bg-[#121214]/65 backdrop-blur-md border border-zinc-850 p-1.5 rounded-full shadow-lg">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabClick(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-widest transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-vx-yellow text-vx-black shadow-md'
                      : 'text-zinc-300 hover:text-white hover:bg-white/5'
                  }`}
                  id={`nav-link-${tab.id}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* DESKTOP CTA BUTTON */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              type="button"
              onClick={onNavigateToBooking}
              className="bg-vx-yellow text-vx-black hover:bg-white hover:text-vx-black py-3 px-8 rounded-2xl text-xs md:text-sm font-black uppercase tracking-wider hover:scale-105 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 flex items-center gap-2 shadow-[0_4px_20px_rgba(255,215,0,0.15)] hover:shadow-[0_8px_30px_rgba(255,255,255,0.2)] cursor-pointer border-2 border-vx-yellow hover:border-white"
              id="desktop-cta"
            >
              <span>Get Qualified Leads</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>

          {/* MOBILE TOGGLE BUTTON (shown only on screens smaller than lg) */}
          <div className="flex lg:hidden items-center gap-2.5">
            {/* Quick Micro CTA on mobile for fast access */}
            <button
              type="button"
              onClick={onNavigateToBooking}
              className="bg-vx-yellow text-vx-black font-black text-[9px] sm:text-xs uppercase tracking-wider py-2.5 px-4 rounded-xl shadow-md cursor-pointer border border-vx-yellow active:scale-95 transition-all whitespace-nowrap"
              id="mobile-quick-cta"
            >
              Apply
            </button>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl bg-[#121214]/80 backdrop-blur-md border border-zinc-850 text-white hover:text-vx-yellow active:scale-95 transition-all cursor-pointer"
              aria-label="Toggle menu"
              id="mobile-menu-toggle"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE DRAWER OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: 'spring', duration: 0.4, bounce: 0 }}
            className="fixed inset-0 bg-[#060608] z-40 flex flex-col pt-24 pb-8 px-6 text-white overflow-y-auto"
            id="mobile-drawer"
          >
            {/* Ambient Background Glows */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-72 h-72 bg-vx-yellow/[0.04] rounded-full blur-[100px] pointer-events-none" />

            <div className="flex-1 flex flex-col justify-center space-y-6 max-w-md mx-auto w-full relative z-10">
              <div className="text-center space-y-1.5 mb-2">
                <span className="text-[9px] font-mono uppercase text-vx-yellow tracking-widest font-extrabold bg-vx-yellow/10 px-2.5 py-1 rounded-md border border-vx-yellow/10 inline-flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-vx-yellow" />
                  Vantyx Lead Systems Ltd
                </span>
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">
                  Performance-Only Partnership
                </p>
              </div>

              {/* NAV LINKS GRID */}
              <div className="grid grid-cols-1 gap-2">
                {tabs.map((tab, idx) => {
                  const isSelected = activeTab === tab.id;
                  return (
                    <motion.button
                      key={tab.id}
                      type="button"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => handleTabClick(tab.id)}
                      className={`w-full py-3.5 px-6 rounded-2xl text-sm font-extrabold uppercase tracking-widest transition-all cursor-pointer flex items-center justify-between border ${
                        isSelected
                          ? 'bg-vx-yellow text-vx-black border-vx-yellow shadow-md'
                          : 'bg-zinc-900/30 border-zinc-900/80 hover:border-zinc-800 text-zinc-300'
                      }`}
                      id={`drawer-link-${tab.id}`}
                    >
                      <span>{tab.label}</span>
                      <ArrowRight className={`w-4 h-4 transition-transform ${isSelected ? 'stroke-[3]' : 'opacity-40 group-hover:opacity-100'}`} />
                    </motion.button>
                  );
                })}
              </div>

              {/* ACTION BUTTON */}
              <div className="pt-4 space-y-3">
                <button
                  type="button"
                  onClick={handleMobileCta}
                  className="w-full bg-vx-yellow text-vx-black hover:bg-white hover:text-vx-black py-4 rounded-2xl text-xs sm:text-sm font-black uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-vx-yellow/10 border border-vx-yellow"
                  id="drawer-cta"
                >
                  <span>Apply For Partnership</span>
                  <ArrowRight className="w-4 h-4 stroke-[3]" />
                </button>

                <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-900 flex items-center justify-center gap-2 text-[9px] text-zinc-500 font-mono">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>ISO 27001 Secured Pipeline Platform</span>
                </div>
              </div>
            </div>

            {/* Footer inside mobile menu */}
            <div className="mt-auto text-center relative z-10 pt-4 border-t border-zinc-900/40">
              <p className="text-[10px] text-zinc-500 font-mono">
                © 2026 Vantyx Lead Systems Ltd. Tipperary, IE.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

