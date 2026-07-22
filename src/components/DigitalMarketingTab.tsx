import React, { useState } from 'react';
import SectorWrapper from './SectorWrapper';
import MobileMockup from './MobileMockup';
import { ArrowRight, Trophy, Check, Zap, Globe, Search, Mail, Sparkles } from 'lucide-react';

interface DigitalMarketingTabProps {
  onNavigateToBooking: () => void;
  onNavigateToServices: (service: 'speed2lead' | 'seo-google-ads' | 'meta-ads' | 'email-marketing') => void;
}

export default function DigitalMarketingTab({
  onNavigateToBooking,
  onNavigateToServices,
}: DigitalMarketingTabProps) {
  const [activeEngine, setActiveEngine] = useState<'speed2lead' | 'seo' | 'meta' | 'email'>('speed2lead');

  return (
    <div className="w-full text-white bg-vx-black">
      {/* Intro Header */}
      <SectorWrapper id="marketing-hero" bgType="black">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[10px] font-mono text-vx-yellow uppercase tracking-widest bg-vx-yellow/10 px-3 py-1 rounded-full border border-vx-yellow/20 inline-block font-bold">
              B2B Digital Marketing Framework
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold font-display text-white leading-tight">
              Digital Marketing That’s Built to <span className="text-vx-yellow">Perform, Not Just Report</span>
            </h1>
            <p className="text-xs md:text-sm text-vx-grey-100 font-sans leading-relaxed">
              We coordinate search authority, social demand capture, and smart automation sequences into a single integrated acquisition system engineered to generate pre-screened bookings, not vanity metrics.
            </p>

            <div className="space-y-2 text-xs text-vx-grey-100">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-vx-yellow shrink-0" />
                <span>Zero monthly retainer overheads trap</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-vx-yellow shrink-0" />
                <span>AI Intent Score checks screening out low-value browsers</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-vx-yellow shrink-0" />
                <span>Risk fully backed by our 1-month performance guarantee</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onNavigateToBooking}
                className="bg-vx-yellow text-vx-black font-bold py-3 px-6 rounded-xl text-xs hover:bg-vx-yellow-dark transition-all flex items-center gap-1.5 shadow-md shadow-vx-yellow/10"
              >
                <span>Request Territory Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            {/* Interactive display */}
            <div className="bg-vx-black-soft border border-vx-grey-300/15 p-4 rounded-2xl">
              <span className="text-[9px] font-mono uppercase text-vx-grey-300 tracking-wider block mb-3 text-center">
                Interactive Engine Simulator
              </span>
              <div className="flex justify-center gap-1.5 mb-4">
                <button
                  onClick={() => setActiveEngine('speed2lead')}
                  className={`px-2 py-1 text-[9px] font-mono rounded ${activeEngine === 'speed2lead' ? 'bg-vx-yellow text-vx-black font-bold' : 'bg-vx-black text-vx-grey-100'}`}
                >
                  S2L Quiz
                </button>
                <button
                  onClick={() => setActiveEngine('seo')}
                  className={`px-2 py-1 text-[9px] font-mono rounded ${activeEngine === 'seo' ? 'bg-vx-yellow text-vx-black font-bold' : 'bg-vx-black text-vx-grey-100'}`}
                >
                  SEO Page
                </button>
                <button
                  onClick={() => setActiveEngine('meta')}
                  className={`px-2 py-1 text-[9px] font-mono rounded ${activeEngine === 'meta' ? 'bg-vx-yellow text-vx-black font-bold' : 'bg-vx-black text-vx-grey-100'}`}
                >
                  Meta Social
                </button>
                <button
                  onClick={() => setActiveEngine('email')}
                  className={`px-2 py-1 text-[9px] font-mono rounded ${activeEngine === 'email' ? 'bg-vx-yellow text-vx-black font-bold' : 'bg-vx-black text-vx-grey-100'}`}
                >
                  Nurture
                </button>
              </div>

              <MobileMockup type={activeEngine} instanceId="marketing-simulator" />
            </div>
          </div>
        </div>
      </SectorWrapper>

      {/* Strategic Pillars */}
      <SectorWrapper id="marketing-pillars" bgType="soft">
        <div className="max-w-4xl mx-auto space-y-12">
          <h2 className="text-xl md:text-3xl font-bold font-display text-white text-center">
            One Unified System. <span className="text-vx-yellow">Four High-Performance Engines.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Pillar 1 */}
            <div className="bg-vx-black p-6 rounded-2xl border border-vx-grey-300/10 space-y-3 relative group hover:border-vx-yellow/40 transition-all duration-300">
              <div className="flex justify-between items-start">
                <Search className="w-8 h-8 text-vx-yellow" />
                <span className="text-[10px] font-mono text-vx-grey-300">ENGINE 01</span>
              </div>
              <h3 className="font-bold text-sm text-white">Search Visibility & Authority</h3>
              <p className="text-xs text-vx-grey-100 leading-relaxed font-sans">
                We construct semantic keywords, content silos, and fast mobile landing assets to rank your business at the pinnacle of Google organic and local map results.
              </p>
              <button
                onClick={() => onNavigateToServices('seo-google-ads')}
                className="text-[10px] font-mono text-vx-yellow flex items-center gap-1 hover:underline pt-2 cursor-pointer focus:outline-none"
              >
                <span>Explore Search Engine</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {/* Pillar 2 */}
            <div className="bg-vx-black p-6 rounded-2xl border border-vx-grey-300/10 space-y-3 relative group hover:border-vx-yellow/40 transition-all duration-300">
              <div className="flex justify-between items-start">
                <Globe className="w-8 h-8 text-vx-yellow" />
                <span className="text-[10px] font-mono text-vx-grey-300">ENGINE 02</span>
              </div>
              <h3 className="font-bold text-sm text-white">Paid Social Demand Capture</h3>
              <p className="text-xs text-vx-grey-100 leading-relaxed font-sans">
                We target buyers actively exhibiting high-value contract intent across Instagram and Facebook feeds, directing them to high-converting interactive pages.
              </p>
              <button
                onClick={() => onNavigateToServices('meta-ads')}
                className="text-[10px] font-mono text-vx-yellow flex items-center gap-1 hover:underline pt-2 cursor-pointer focus:outline-none"
              >
                <span>Explore Social Engine</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {/* Pillar 3 */}
            <div className="bg-vx-black p-6 rounded-2xl border border-vx-grey-300/10 space-y-3 relative group hover:border-vx-yellow/40 transition-all duration-300">
              <div className="flex justify-between items-start">
                <Mail className="w-8 h-8 text-vx-yellow" />
                <span className="text-[10px] font-mono text-vx-grey-300">ENGINE 03</span>
              </div>
              <h3 className="font-bold text-sm text-white">Automated Nurture & Retention</h3>
              <p className="text-xs text-vx-grey-100 leading-relaxed font-sans">
                We design smart email followup and case study educational tracks, converting silent or hesitant inquiries into active booked strategy consultations.
              </p>
              <button
                onClick={() => onNavigateToServices('email-marketing')}
                className="text-[10px] font-mono text-vx-yellow flex items-center gap-1 hover:underline pt-2 cursor-pointer focus:outline-none"
              >
                <span>Explore Automation Engine</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {/* Pillar 4 */}
            <div className="bg-vx-black p-6 rounded-2xl border border-vx-grey-300/10 space-y-3 relative group hover:border-vx-yellow/40 transition-all duration-300">
              <div className="flex justify-between items-start">
                <Zap className="w-8 h-8 text-vx-yellow" />
                <span className="text-[10px] font-mono text-vx-grey-300">ENGINE 04</span>
              </div>
              <h3 className="font-bold text-sm text-white">Instant Qualification Layer</h3>
              <p className="text-xs text-vx-grey-100 leading-relaxed font-sans">
                Our core Speed2Lead quiz filters out non-decision makers, ensuring your representatives focus strictly on qualified corporate portfolios.
              </p>
              <button
                onClick={() => onNavigateToServices('speed2lead')}
                className="text-[10px] font-mono text-vx-yellow flex items-center gap-1 hover:underline pt-2 cursor-pointer focus:outline-none"
              >
                <span>Explore Qualification Engine</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </SectorWrapper>
    </div>
  );
}
