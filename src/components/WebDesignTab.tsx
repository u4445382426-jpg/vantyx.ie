import React, { useState } from 'react';
import SectorWrapper from './SectorWrapper';
import { ArrowRight, Layout, Zap, Search, Smartphone, ShieldCheck, Check } from 'lucide-react';

interface WebDesignTabProps {
  onNavigateToBooking: () => void;
}

export default function WebDesignTab({ onNavigateToBooking }: WebDesignTabProps) {
  // Simple interactive mock wireframe builder tool state
  const [activeFrame, setActiveFrame] = useState<'home' | 'landing' | 'contact'>('home');

  return (
    <div className="w-full text-white bg-vx-black">
      {/* Hero Intro */}
      <SectorWrapper id="web-hero" bgType="black">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[10px] font-mono text-vx-yellow uppercase tracking-widest bg-vx-yellow/10 px-3 py-1 rounded-full border border-vx-yellow/20 inline-block font-bold">
              Conversion-Focused Web Design
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold font-display text-white leading-tight">
              Websites Built to Convert, <span className="text-vx-yellow">Not Just Look Good</span>
            </h1>
            <p className="text-xs md:text-sm text-vx-grey-100 font-sans leading-relaxed">
              Every Vantyx website is designed around one single goal—turning absolute strangers into qualified corporate leads, with SEO citation structures engineered in from day one.
            </p>

            <div className="flex gap-2">
              <button
                onClick={onNavigateToBooking}
                className="bg-vx-yellow text-vx-black font-bold py-3 px-6 rounded-xl text-xs hover:bg-vx-yellow-dark transition-all flex items-center gap-1.5 shadow-md shadow-vx-yellow/10"
              >
                <span>Deploy a Converting Site</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive Browser Frame Mockup Right */}
          <div className="lg:col-span-5">
            <div className="bg-vx-black-soft border border-vx-grey-300/20 rounded-2xl overflow-hidden shadow-2xl shadow-black/80 font-sans text-xs">
              {/* Browser Header Bar */}
              <div className="bg-vx-black p-3 border-b border-vx-grey-300/10 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 bg-red-500 rounded-full"></div>
                  <div className="w-2.5 h-2.5 bg-yellow-500 rounded-full"></div>
                  <div className="w-2.5 h-2.5 bg-green-500 rounded-full"></div>
                </div>
                <div className="bg-vx-black-soft px-3 py-0.5 rounded text-[9px] font-mono text-vx-grey-100 flex items-center gap-1">
                  <span>https://vantyx-client.ie/</span>
                </div>
                <div className="w-10"></div>
              </div>

              {/* Wireframe simulated client pages */}
              <div className="p-4 bg-vx-black h-56 flex flex-col justify-between text-white relative">
                {activeFrame === 'home' && (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-[10px] border-b border-vx-grey-300/10 pb-2">
                      <span className="font-bold text-vx-yellow">DORAN BUILDERS</span>
                      <span className="bg-vx-yellow text-vx-black text-[8px] px-1.5 rounded font-bold">Inquiry Hub</span>
                    </div>
                    <div className="space-y-1.5 py-2">
                      <p className="font-extrabold text-sm font-display text-white">Dublin Steel Framing & Civil Works</p>
                      <p className="text-[9px] text-vx-grey-100 leading-relaxed">Ireland’s trusted structural contractors with guaranteed performance schedules.</p>
                    </div>
                    <div className="bg-vx-yellow/10 border border-vx-yellow/30 p-2 rounded text-[9px] text-vx-yellow font-mono text-center">
                      ★ Call-to-action button perfectly centered with high contrast
                    </div>
                  </div>
                )}

                {activeFrame === 'landing' && (
                  <div className="space-y-3">
                    <div className="bg-vx-yellow/10 p-2 rounded text-center text-[10px] text-vx-yellow font-bold uppercase tracking-widest font-mono">
                      Landing Page matched to Active Meta Ads
                    </div>
                    <div className="space-y-1 text-center py-1">
                      <p className="font-bold text-xs text-white">Receive Dublin Steel Cladding Ranges</p>
                      <p className="text-[8px] text-vx-grey-100">Submit specs in seconds to verify target eligibility.</p>
                    </div>
                    <div className="bg-vx-black-soft p-1.5 rounded text-[8px] text-vx-grey-300 text-center">
                      Form Input Field • Name / Business Scope
                    </div>
                  </div>
                )}

                {activeFrame === 'contact' && (
                  <div className="space-y-2 text-center py-4">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto mb-1.5">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <p className="font-bold text-xs text-emerald-400">Conversion Event Logged!</p>
                    <p className="text-[9px] text-vx-grey-100">AI Intent Score verified 92/100. Contact triggered instantly.</p>
                  </div>
                )}

                {/* Switcher links at the footer */}
                <div className="mt-auto border-t border-vx-grey-300/10 pt-2 flex justify-center gap-2">
                  <button
                    onClick={() => setActiveFrame('home')}
                    className={`px-2 py-1 text-[8px] font-mono rounded ${activeFrame === 'home' ? 'bg-vx-yellow text-vx-black font-bold' : 'bg-vx-black-soft text-vx-grey-100'}`}
                  >
                    Homepage Layout
                  </button>
                  <button
                    onClick={() => setActiveFrame('landing')}
                    className={`px-2 py-1 text-[8px] font-mono rounded ${activeFrame === 'landing' ? 'bg-vx-yellow text-vx-black font-bold' : 'bg-vx-black-soft text-vx-grey-100'}`}
                  >
                    Matched Landing page
                  </button>
                  <button
                    onClick={() => setActiveFrame('contact')}
                    className={`px-2 py-1 text-[8px] font-mono rounded ${activeFrame === 'contact' ? 'bg-vx-yellow text-vx-black font-bold' : 'bg-vx-black-soft text-vx-grey-100'}`}
                  >
                    Conversion Event
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectorWrapper>

      {/* Structured Web Sections */}
      <SectorWrapper id="web-sections" bgType="soft">
        <div className="max-w-4xl mx-auto space-y-12">
          <h2 className="text-xl md:text-3xl font-bold font-display text-white text-center">
            Designed for Action. <span className="text-vx-yellow">Optimised for Sales.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-vx-black p-6 rounded-2xl border border-vx-grey-300/10 space-y-3">
              <Layout className="w-6 h-6 text-vx-yellow" />
              <h3 className="font-bold text-sm text-white">Conversion-First Design</h3>
              <p className="text-xs text-vx-grey-100 leading-relaxed font-sans">
                Every layout, button positioning and word spacing is crafted around one single action—moving your organic visitor toward booking an approved strategy call.
              </p>
            </div>

            <div className="bg-vx-black p-6 rounded-2xl border border-vx-grey-300/10 space-y-3">
              <Search className="w-6 h-6 text-vx-yellow" />
              <h3 className="font-bold text-sm text-white">SEO Foundations Built In</h3>
              <p className="text-xs text-vx-grey-100 leading-relaxed font-sans">
                Site structure, page load speeds and semantic keyword routing are baked directly into our code architecture from day one. No retrofitted fixes.
              </p>
            </div>

            <div className="bg-vx-black p-6 rounded-2xl border border-vx-grey-300/10 space-y-3">
              <Smartphone className="w-6 h-6 text-vx-yellow" />
              <h3 className="font-bold text-sm text-white">Mobile-First, Always</h3>
              <p className="text-xs text-vx-grey-100 leading-relaxed font-sans">
                Over 70% of high-value industrial buyers browse on their smartphones between site visits. Your platform is optimized for touch and velocity first.
              </p>
            </div>

            <div className="bg-vx-black p-6 rounded-2xl border border-vx-grey-300/10 space-y-3">
              <Zap className="w-6 h-6 text-vx-yellow" />
              <h3 className="font-bold text-sm text-white">Ad & Landing Alignment</h3>
              <p className="text-xs text-vx-grey-100 leading-relaxed font-sans">
                We prevent audience drop-off by ensuring perfect matching between what the prospect clicked on search/social and the page they land on.
              </p>
            </div>
          </div>
        </div>
      </SectorWrapper>
    </div>
  );
}
