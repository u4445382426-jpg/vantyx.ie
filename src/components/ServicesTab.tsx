import React from 'react';
import { ServiceSubTab } from '../types';
import SectorWrapper from './SectorWrapper';
import MobileMockup from './MobileMockup';
import { Zap, Search, Globe, Mail, Check, ArrowRight, ShieldAlert, Sparkles, Award, Users } from 'lucide-react';

interface ServicesTabProps {
  subTab: ServiceSubTab;
  setSubTab: (sub: ServiceSubTab) => void;
  onNavigateToBooking: () => void;
}

export default function ServicesTab({
  subTab,
  setSubTab,
  onNavigateToBooking,
}: ServicesTabProps) {

  const handleSubTabChange = (tab: ServiceSubTab) => {
    setSubTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full text-white bg-vx-black">
      {/* Subnavigation Headers for Services */}
      <div className="bg-vx-black-soft border-b border-vx-grey-300/15 py-3 sticky top-[72px] z-40">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-wrap gap-2 justify-center">
          {[
            { id: 'speed2lead', label: 'Speed2Lead', icon: Zap },
            { id: 'seo-google-ads', label: 'SEO & Google Ads', icon: Search },
            { id: 'meta-ads', label: 'Meta Ads', icon: Globe },
            { id: 'email-marketing', label: 'Email Automation', icon: Mail },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSubTabChange(tab.id as ServiceSubTab)}
                className={`py-2 px-4 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-vx-yellow text-vx-black font-extrabold shadow-md shadow-vx-yellow/10'
                    : 'text-vx-grey-100 hover:text-white bg-vx-black/40 hover:bg-vx-black'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* RENDER ACTIVE SERVICES SUB-PAGE */}
      {subTab === 'speed2lead' && (
        <div className="animate-fade-in">
          {/* Hero sector */}
          <SectorWrapper id="s2l-hero" bgType="black">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <span className="text-[10px] font-mono text-vx-yellow uppercase tracking-widest bg-vx-yellow/10 px-3 py-1 rounded-full border border-vx-yellow/20 inline-block font-bold">
                  Speed2Lead Qualification System
                </span>
                <h1 className="text-3xl md:text-5xl font-extrabold font-display text-white leading-tight">
                  Qualify and Follow Up <span className="text-vx-yellow">Before They Forget You</span>
                </h1>
                <p className="text-xs md:text-sm text-vx-grey-100 leading-relaxed font-sans">
                  The moment a customer submits an inquiry, they are at peak intent. Within 10 minutes, that intent drops by over 80%. If you wait until the next morning to call them, they’ve likely already filled out forms for three of your competitors.
                </p>

                <div className="space-y-3 bg-vx-black-soft p-4 rounded-2xl border border-vx-grey-300/10">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-vx-yellow" /> Why speed to lead matters:
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="p-3 bg-vx-black rounded-xl">
                      <p className="text-2xl font-bold text-vx-yellow font-mono">8s flat</p>
                      <p className="text-[9px] text-vx-grey-100 uppercase tracking-wide">Average response time</p>
                    </div>
                    <div className="p-3 bg-vx-black rounded-xl">
                      <p className="text-2xl font-bold text-vx-yellow font-mono">+391%</p>
                      <p className="text-[9px] text-vx-grey-100 uppercase tracking-wide">Inbound Conversion boost</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <MobileMockup type="speed2lead" instanceId="services-s2l" />
              </div>
            </div>
          </SectorWrapper>

          {/* Deep dive details */}
          <SectorWrapper id="s2l-details" bgType="soft">
            <div className="max-w-4xl mx-auto space-y-12">
              <h2 className="text-xl md:text-3xl font-bold font-display text-white text-center">
                Three Core Layers. <span className="text-vx-yellow">Zero Waiting Time.</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-vx-black p-6 rounded-2xl border border-vx-grey-300/10 space-y-3 transition-all duration-300 hover:border-vx-yellow/50 hover:shadow-[0_0_25px_rgba(255,215,0,0.15)] hover:-translate-y-1 hover:bg-[#0a0a0c]">
                  <div className="w-8 h-8 rounded-lg bg-vx-yellow/10 text-vx-yellow flex items-center justify-center font-bold font-mono text-xs">
                    01
                  </div>
                  <h3 className="font-bold text-xs text-white uppercase">Targeted Ad Campaigns</h3>
                  <p className="text-[11px] text-vx-grey-100 leading-relaxed font-sans">
                    We trigger search and social assets only targeting qualified keywords and decision-maker B2B parameters.
                  </p>
                </div>

                <div className="bg-vx-black p-6 rounded-2xl border border-vx-grey-300/10 space-y-3 transition-all duration-300 hover:border-vx-yellow/50 hover:shadow-[0_0_25px_rgba(255,215,0,0.15)] hover:-translate-y-1 hover:bg-[#0a0a0c]">
                  <div className="w-8 h-8 rounded-lg bg-vx-yellow/10 text-vx-yellow flex items-center justify-center font-bold font-mono text-xs">
                    02
                  </div>
                  <h3 className="font-bold text-xs text-white uppercase">Quiz Funnel Qualification</h3>
                  <p className="text-[11px] text-vx-grey-100 leading-relaxed font-sans">
                    Prospects go through our interactive criteria filters, verifying budget capacity and timelines live.
                  </p>
                </div>

                <div className="bg-vx-black p-6 rounded-2xl border border-vx-yellow/10 space-y-3 relative overflow-hidden transition-all duration-300 hover:border-vx-yellow/60 hover:shadow-[0_0_25px_rgba(255,215,0,0.18)] hover:-translate-y-1 hover:bg-[#0a0a0c]">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-vx-yellow/5 rounded-full blur-xl"></div>
                  <div className="w-8 h-8 rounded-lg bg-vx-yellow text-vx-black flex items-center justify-center font-bold font-mono text-xs shadow-md shadow-vx-yellow/20">
                    03
                  </div>
                  <h3 className="font-bold text-xs text-white uppercase text-vx-yellow">8s Flat Response</h3>
                  <p className="text-[11px] text-vx-grey-100 leading-relaxed font-sans">
                    Our API instantly routes qualified users to an interactive scheduler to book straight onto your rep’s calendar.
                  </p>
                </div>
              </div>

              <div className="text-center pt-4">
                <button
                  onClick={onNavigateToBooking}
                  className="bg-vx-yellow text-vx-black font-bold py-3 px-8 rounded-xl text-xs hover:bg-vx-yellow-dark transition-all inline-flex items-center gap-1 shadow-md shadow-vx-yellow/10"
                >
                  <span>Integrate Speed2Lead for Your Niche</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </SectorWrapper>
        </div>
      )}

      {/* SEO & GOOGLE ADS */}
      {subTab === 'seo-google-ads' && (
        <div className="animate-fade-in">
          <SectorWrapper id="seo-hero" bgType="black">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <span className="text-[10px] font-mono text-vx-yellow uppercase tracking-widest bg-vx-yellow/10 px-3 py-1 rounded-full border border-vx-yellow/20 inline-block font-bold">
                  SEO & Google Ads System
                </span>
                <h1 className="text-3xl md:text-5xl font-extrabold font-display text-white leading-tight">
                  Become the Authority <span className="text-vx-yellow">Google Trusts</span>
                </h1>
                <p className="text-xs md:text-sm text-vx-grey-100 leading-relaxed font-sans">
                  We build your business into the authority search engines trust. By combining targeted organic search indexing with high-intent negative keyword filtering on paid campaigns, we ensure the right companies find you first.
                </p>

                <div className="space-y-2 text-xs text-vx-grey-100">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-vx-yellow shrink-0" />
                    <span>Keyword optimization targeting commercial B2B searches</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-vx-yellow shrink-0" />
                    <span>Clean site structure matching core crawler requirements</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-vx-yellow shrink-0" />
                    <span>Citations & quality link builds focused on geographic authority</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <MobileMockup type="seo" instanceId="services-seo" />
              </div>
            </div>
          </SectorWrapper>

          <SectorWrapper id="seo-features" bgType="soft">
            <div className="max-w-4xl mx-auto space-y-12">
              <h2 className="text-xl md:text-3xl font-bold font-display text-white text-center">
                Search Dominance. <span className="text-vx-yellow">Uncapped Inbound Traffic.</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-vx-black p-6 rounded-2xl border border-vx-grey-300/10 space-y-3 transition-all duration-300 hover:border-vx-yellow/50 hover:shadow-[0_0_25px_rgba(255,215,0,0.15)] hover:-translate-y-1 hover:bg-[#0a0a0c]">
                  <Award className="w-6 h-6 text-vx-yellow" />
                  <h3 className="font-bold text-xs text-white uppercase">Authority Building</h3>
                  <p className="text-[11px] text-vx-grey-100 leading-relaxed font-sans">
                    We construct semantic citation clusters, showing search algorithms your business is the premier local choice.
                  </p>
                </div>

                <div className="bg-vx-black p-6 rounded-2xl border border-vx-grey-300/10 space-y-3 transition-all duration-300 hover:border-vx-yellow/50 hover:shadow-[0_0_25px_rgba(255,215,0,0.15)] hover:-translate-y-1 hover:bg-[#0a0a0c]">
                  <Search className="w-6 h-6 text-vx-yellow" />
                  <h3 className="font-bold text-xs text-white uppercase">Keyword Optimisations</h3>
                  <p className="text-[11px] text-vx-grey-100 leading-relaxed font-sans">
                    Targeting commercial-intent keywords directly rather than paying for empty, informational search terms.
                  </p>
                </div>

                <div className="bg-vx-black p-6 rounded-2xl border border-vx-grey-300/10 space-y-3 transition-all duration-300 hover:border-vx-yellow/50 hover:shadow-[0_0_25px_rgba(255,215,0,0.15)] hover:-translate-y-1 hover:bg-[#0a0a0c]">
                  <Globe className="w-6 h-6 text-vx-yellow" />
                  <h3 className="font-bold text-xs text-white uppercase">Link Architecture</h3>
                  <p className="text-[11px] text-vx-grey-100 leading-relaxed font-sans">
                    Premium local backlink acquisitions across industry associations and high-authority registries.
                  </p>
                </div>
              </div>

              <div className="text-center pt-4">
                <button
                  onClick={onNavigateToBooking}
                  className="bg-vx-yellow text-vx-black font-bold py-3 px-8 rounded-xl text-xs hover:bg-vx-yellow-dark transition-all inline-flex items-center gap-1 shadow-md shadow-vx-yellow/10"
                >
                  <span>Claim Search Rankings Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </SectorWrapper>
        </div>
      )}

      {/* META ADS */}
      {subTab === 'meta-ads' && (
        <div className="animate-fade-in">
          <SectorWrapper id="meta-hero" bgType="black">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <span className="text-[10px] font-mono text-vx-yellow uppercase tracking-widest bg-vx-yellow/10 px-3 py-1 rounded-full border border-vx-yellow/20 inline-block font-bold">
                  Meta Paid Ads System
                </span>
                <h1 className="text-3xl md:text-5xl font-extrabold font-display text-white leading-tight">
                  Reach People <span className="text-vx-yellow">Ready to Buy — Today</span>
                </h1>
                <p className="text-xs md:text-sm text-vx-grey-100 leading-relaxed font-sans">
                  We target demographic and behavior profiles already showing active buying signals. By aligning highly aesthetic video assets with hyper-optimized landing pages, we capture ready-to-act buyers within minutes.
                </p>

                <div className="space-y-2 text-xs text-vx-grey-100">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-vx-yellow shrink-0" />
                    <span>Lookalike models matching high-margin historic accounts</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-vx-yellow shrink-0" />
                    <span>A/B creative testing with direct conversion-metric tracking</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-vx-yellow shrink-0" />
                    <span>Exclusion models filtering out competitor staff and employees</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <MobileMockup type="meta" instanceId="services-meta" />
              </div>
            </div>
          </SectorWrapper>

          <SectorWrapper id="meta-features" bgType="soft">
            <div className="max-w-4xl mx-auto space-y-12">
              <h2 className="text-xl md:text-3xl font-bold font-display text-white text-center">
                Social Demands Captured. <span className="text-vx-yellow">Targeted Conversions.</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-vx-black p-6 rounded-2xl border border-vx-grey-300/10 space-y-3 transition-all duration-300 hover:border-vx-yellow/50 hover:shadow-[0_0_25px_rgba(255,215,0,0.15)] hover:-translate-y-1 hover:bg-[#0a0a0c]">
                  <Users className="w-6 h-6 text-vx-yellow" />
                  <h3 className="font-bold text-xs text-white uppercase">Profile Targeting</h3>
                  <p className="text-[11px] text-vx-grey-100 leading-relaxed font-sans">
                    Reaching B2B decision makers, corporate administrators, and high-income property developers directly on their daily feeds.
                  </p>
                </div>

                <div className="bg-vx-black p-6 rounded-2xl border border-vx-grey-300/10 space-y-3 transition-all duration-300 hover:border-vx-yellow/50 hover:shadow-[0_0_25px_rgba(255,215,0,0.15)] hover:-translate-y-1 hover:bg-[#0a0a0c]">
                  <Zap className="w-6 h-6 text-vx-yellow" />
                  <h3 className="font-bold text-xs text-white uppercase">Daily Monitoring</h3>
                  <p className="text-[11px] text-vx-grey-100 leading-relaxed font-sans">
                    We optimize campaign spending daily, scaling high-performing copy while shutting down underperforming graphics.
                  </p>
                </div>

                <div className="bg-vx-black p-6 rounded-2xl border border-vx-grey-300/10 space-y-3 transition-all duration-300 hover:border-vx-yellow/50 hover:shadow-[0_0_25px_rgba(255,215,0,0.15)] hover:-translate-y-1 hover:bg-[#0a0a0c]">
                  <Award className="w-6 h-6 text-vx-yellow" />
                  <h3 className="font-bold text-xs text-white uppercase">Landing Alignment</h3>
                  <p className="text-[11px] text-vx-grey-100 leading-relaxed font-sans">
                    No generic homepages. Users land on a custom-structured, pre-screened page answering their exact ad query.
                  </p>
                </div>
              </div>

              <div className="text-center pt-4">
                <button
                  onClick={onNavigateToBooking}
                  className="bg-vx-yellow text-vx-black font-bold py-3 px-8 rounded-xl text-xs hover:bg-vx-yellow-dark transition-all inline-flex items-center gap-1 shadow-md shadow-vx-yellow/10"
                >
                  <span>Deploy Meta Paid Channels</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </SectorWrapper>
        </div>
      )}

      {/* EMAIL MARKETING */}
      {subTab === 'email-marketing' && (
        <div className="animate-fade-in">
          <SectorWrapper id="email-hero" bgType="black">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <span className="text-[10px] font-mono text-vx-yellow uppercase tracking-widest bg-vx-yellow/10 px-3 py-1 rounded-full border border-vx-yellow/20 inline-block font-bold">
                  Email Marketing System
                </span>
                <h1 className="text-3xl md:text-5xl font-extrabold font-display text-white leading-tight">
                  Nurture Every Lead — <span className="text-vx-yellow">Automatically</span>
                </h1>
                <p className="text-xs md:text-sm text-vx-grey-100 leading-relaxed font-sans">
                  Not everyone who inquiries is ready to buy today. We build automated, segmented nurturing sequences that educate prospects, build authority, and schedule appointments on autopilot—without your reps lifting a finger.
                </p>

                <div className="space-y-2 text-xs text-vx-grey-100">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-vx-yellow shrink-0" />
                    <span>Triggered follow-ups reacting to active user behaviors</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-vx-yellow shrink-0" />
                    <span>Dynamic list segmentation by company scale and territory</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-vx-yellow shrink-0" />
                    <span>Automated calendar reminders preventing meeting no-shows</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <MobileMockup type="email" instanceId="services-email" />
              </div>
            </div>
          </SectorWrapper>

          <SectorWrapper id="email-features" bgType="soft">
            <div className="max-w-4xl mx-auto space-y-12">
              <h2 className="text-xl md:text-3xl font-bold font-display text-white text-center">
                Automated Pipelines. <span className="text-vx-yellow">Maximized Conversions.</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-vx-black p-6 rounded-2xl border border-vx-grey-300/10 space-y-3 transition-all duration-300 hover:border-vx-yellow/50 hover:shadow-[0_0_25px_rgba(255,215,0,0.15)] hover:-translate-y-1 hover:bg-[#0a0a0c]">
                  <Mail className="w-6 h-6 text-vx-yellow" />
                  <h3 className="font-bold text-xs text-white uppercase">Automated Strategy</h3>
                  <p className="text-[11px] text-vx-grey-100 leading-relaxed font-sans">
                    We script professional follow-up copy explaining your B2B credentials and project case studies.
                  </p>
                </div>

                <div className="bg-vx-black p-6 rounded-2xl border border-vx-grey-300/10 space-y-3 transition-all duration-300 hover:border-vx-yellow/50 hover:shadow-[0_0_25px_rgba(255,215,0,0.15)] hover:-translate-y-1 hover:bg-[#0a0a0c]">
                  <Users className="w-6 h-6 text-vx-yellow" />
                  <h3 className="font-bold text-xs text-white uppercase">List Segmentation</h3>
                  <p className="text-[11px] text-vx-grey-100 leading-relaxed font-sans">
                    Sorting incoming queries by size so they receive the exact corporate messaging matching their scale.
                  </p>
                </div>

                <div className="bg-vx-black p-6 rounded-2xl border border-vx-grey-300/10 space-y-3 transition-all duration-300 hover:border-vx-yellow/50 hover:shadow-[0_0_25px_rgba(255,215,0,0.15)] hover:-translate-y-1 hover:bg-[#0a0a0c]">
                  <Zap className="w-6 h-6 text-vx-yellow" />
                  <h3 className="font-bold text-xs text-white uppercase">Trigger Automation</h3>
                  <p className="text-[11px] text-vx-grey-100 leading-relaxed font-sans">
                    Automated calendar invites and follow-up templates sync instantly to reduce rep admin tasks.
                  </p>
                </div>
              </div>

              <div className="text-center pt-4">
                <button
                  onClick={onNavigateToBooking}
                  className="bg-vx-yellow text-vx-black font-bold py-3 px-8 rounded-xl text-xs hover:bg-vx-yellow-dark transition-all inline-flex items-center gap-1 shadow-md shadow-vx-yellow/10"
                >
                  <span>Activate Nurturing Funnels</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </SectorWrapper>
        </div>
      )}
    </div>
  );
}
