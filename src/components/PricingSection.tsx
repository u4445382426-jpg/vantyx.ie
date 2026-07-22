import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, ArrowRight, ShieldCheck, TrendingUp, Sparkles, 
  DollarSign, BarChart2, Coins, Target, Users, Award, Zap,
  MapPin, HelpCircle
} from 'lucide-react';

interface PricingSectionProps {
  onNavigateToBooking: () => void;
}

type SectorType = 'insurance' | 'home_improvement' | 'b2b';

interface SectorConfig {
  name: string;
  unitLabel: string;
}

const SECTOR_DATA: Record<SectorType, SectorConfig> = {
  insurance: {
    name: 'Life & Health Insurance',
    unitLabel: 'Policy Holder'
  },
  home_improvement: {
    name: 'Home Improvement & Solar',
    unitLabel: 'Contract'
  },
  b2b: {
    name: 'B2B Software & Agencies',
    unitLabel: 'Client'
  }
};

interface RegionConfig {
  code: string;
  name: string;
}

const REGIONS: RegionConfig[] = [
  { code: 'US', name: 'United States' },
  { code: 'UK', name: 'United Kingdom' },
  { code: 'IE', name: 'Ireland' },
  { code: 'DE', name: 'Germany' },
  { code: 'CA', name: 'Canada' }
];

interface CostConfig {
  ppl: number;
  ppsa: number;
  currencySymbol: string;
}

const PRICING_MAP: Record<SectorType, Record<string, CostConfig>> = {
  insurance: {
    US: { ppl: 70, ppsa: 210, currencySymbol: '€' },
    UK: { ppl: 55, ppsa: 165, currencySymbol: '€' },
    IE: { ppl: 65, ppsa: 195, currencySymbol: '€' },
    DE: { ppl: 70, ppsa: 210, currencySymbol: '€' },
    CA: { ppl: 95, ppsa: 285, currencySymbol: '€' },
  },
  home_improvement: {
    US: { ppl: 65, ppsa: 195, currencySymbol: '€' },
    UK: { ppl: 50, ppsa: 150, currencySymbol: '€' },
    IE: { ppl: 60, ppsa: 180, currencySymbol: '€' },
    DE: { ppl: 65, ppsa: 195, currencySymbol: '€' },
    CA: { ppl: 90, ppsa: 270, currencySymbol: '€' },
  },
  b2b: {
    US: { ppl: 90, ppsa: 270, currencySymbol: '€' },
    UK: { ppl: 75, ppsa: 225, currencySymbol: '€' },
    IE: { ppl: 85, ppsa: 255, currencySymbol: '€' },
    DE: { ppl: 90, ppsa: 270, currencySymbol: '€' },
    CA: { ppl: 120, ppsa: 360, currencySymbol: '€' },
  },
};

export default function PricingSection({ onNavigateToBooking }: PricingSectionProps) {
  const [selectedSector, setSelectedSector] = useState<SectorType>('insurance');
  const [selectedRegion, setSelectedRegion] = useState<string>('US');

  const sector = SECTOR_DATA[selectedSector];
  const activePricing = PRICING_MAP[selectedSector][selectedRegion] || PRICING_MAP[selectedSector]['US'];

  return (
    <div className="w-full text-white bg-vx-black relative z-15">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Interactive Selectors Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mb-12 bg-zinc-950 border border-zinc-900 p-6 rounded-3xl">
          {/* Sector Selector */}
          <div className="lg:col-span-7 space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-vx-yellow font-extrabold block">
              1. SELECT YOUR MARKET SECTOR
            </span>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(SECTOR_DATA) as SectorType[]).map((key) => {
                const isActive = selectedSector === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedSector(key)}
                    className={`py-2 px-3.5 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-vx-yellow text-vx-black shadow-[0_4px_15px_rgba(229,193,88,0.2)] font-extrabold'
                        : 'bg-zinc-900 border border-zinc-800/60 text-white hover:bg-zinc-800'
                    }`}
                  >
                    {SECTOR_DATA[key].name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Region/Area Selector */}
          <div className="lg:col-span-5 space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-vx-yellow font-extrabold block">
              2. SELECT TARGET AREA / GEOGRAPHY
            </span>
            <div className="flex flex-wrap gap-1.5">
              {REGIONS.map((region) => {
                const isActive = selectedRegion === region.code;
                return (
                  <button
                    key={region.code}
                    type="button"
                    onClick={() => setSelectedRegion(region.code)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-white text-black font-extrabold'
                        : 'bg-zinc-900 border border-zinc-800/60 text-zinc-400 hover:text-white hover:bg-zinc-800'
                    }`}
                  >
                    <MapPin className={`w-3.5 h-3.5 ${isActive ? 'text-vx-yellow' : 'text-zinc-500'}`} />
                    <span>{region.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dynamic Dual Package Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto">
          
          {/* Card 1: Pay-Per-Lead (PPL) */}
          <div className="bg-[#0b0b0d] border border-zinc-900 p-8 md:p-10 rounded-[32px] flex flex-col justify-between relative overflow-hidden group hover:border-zinc-800 transition-all duration-300">
            <div className="space-y-8 relative z-10">
              <div className="flex justify-between items-start border-b border-zinc-900 pb-5">
                <div>
                  <span className="text-[10px] font-mono text-white uppercase tracking-widest block font-bold opacity-80">
                    MODEL A • INBOUND PIPELINE
                  </span>
                  <h3 className="text-xl md:text-2xl font-black font-display uppercase tracking-tight text-white mt-1">
                    Pay-Per-Lead (PPL)
                  </h3>
                </div>
                <div className="bg-zinc-900 border border-zinc-800 px-3 py-1 rounded-full text-[9px] font-mono text-zinc-400 font-extrabold flex items-center gap-1">
                  Verified Data
                </div>
              </div>

              {/* Cost Display */}
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-vx-yellow uppercase tracking-wider font-extrabold block">
                  ESTIMATED COST PER LEAD:
                </span>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl md:text-5xl font-black text-white font-mono font-display">
                    {activePricing.currencySymbol}{activePricing.ppl}
                  </span>
                  <span className="text-xs text-zinc-400 font-mono">
                    / qualified lead
                  </span>
                </div>
                <p className="text-[10px] text-zinc-500 font-mono italic pt-1">
                  Locked for {REGIONS.find(r => r.code === selectedRegion)?.name} • {sector.name}
                </p>
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                Best for businesses with an active, fast-response in-house calling team. You receive highly detailed prospect responses directly synced to your pipeline the millisecond they are captured.
              </p>

              {/* Checklist */}
              <div className="border-t border-zinc-900 pt-6 space-y-3.5">
                <span className="text-[9px] font-mono uppercase tracking-wider text-vx-yellow font-bold block">
                  Included In This Acquisition Tier:
                </span>
                
                <div className="flex items-start gap-2.5 text-zinc-300">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0 stroke-[3] bg-emerald-950/40 rounded p-0.5 mt-0.5" />
                  <span className="text-[11px] font-medium leading-tight text-white/90">
                    100% Exclusive Ownership (No shared data)
                  </span>
                </div>

                <div className="flex items-start gap-2.5 text-zinc-300">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0 stroke-[3] bg-emerald-950/40 rounded p-0.5 mt-0.5" />
                  <span className="text-[11px] font-medium leading-tight text-white/90">
                    Pre-Screened Custom Quiz Filters
                  </span>
                </div>

                <div className="flex items-start gap-2.5 text-zinc-300">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0 stroke-[3] bg-emerald-950/40 rounded p-0.5 mt-0.5" />
                  <span className="text-[11px] font-medium leading-tight text-white/90">
                    2-Minute CRM Webhook Delivery (HubSpot/Salesforce)
                  </span>
                </div>

                <div className="flex items-start gap-2.5 text-zinc-300">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0 stroke-[3] bg-emerald-950/40 rounded p-0.5 mt-0.5" />
                  <span className="text-[11px] font-medium leading-tight text-white/90">
                    Valid Phone & Email Verification Rule
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <button
                type="button"
                onClick={onNavigateToBooking}
                className="w-full bg-zinc-900 text-white hover:bg-white hover:text-black font-black py-4 rounded-2xl text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer border border-zinc-800"
              >
                <span>Select Lead Plan</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Card 2: Pay-Per-Shown-Appointment (PPSA) */}
          <div className="bg-[#121215] border-2 border-vx-yellow p-8 md:p-10 rounded-[32px] flex flex-col justify-between relative overflow-hidden shadow-[0_15px_40px_rgba(229,193,88,0.03)] group">
            <div className="absolute top-0 right-0 bg-vx-yellow text-vx-black text-[9px] font-mono font-black px-4 py-1.5 rounded-bl-2xl uppercase tracking-wider shadow-sm">
              EXCLUSIVE MODEL
            </div>

            <div className="space-y-8 relative z-10">
              <div className="flex justify-between items-start border-b border-zinc-800/80 pb-5">
                <div>
                  <span className="text-[10px] font-mono text-vx-yellow uppercase tracking-widest block font-bold">
                    MODEL B • HANDS-FREE CALENDAR
                  </span>
                  <h3 className="text-xl md:text-2xl font-black font-display uppercase tracking-tight text-white mt-1">
                    Pay-Per-Shown (PPSA)
                  </h3>
                </div>
                <div className="bg-vx-yellow/10 border border-vx-yellow/20 px-3 py-1 rounded-full text-[9px] font-mono text-vx-yellow font-extrabold flex items-center gap-1 animate-pulse">
                  <Sparkles className="w-3 h-3" /> Guaranteed
                </div>
              </div>

              {/* Cost Display */}
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-vx-yellow uppercase tracking-wider font-extrabold block">
                  ESTIMATED COST PER SHOWN APPOINTMENT:
                </span>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl md:text-5xl font-black text-vx-yellow font-mono font-display">
                    {activePricing.currencySymbol}{activePricing.ppsa}
                  </span>
                  <span className="text-xs text-white font-mono opacity-90">
                    / shown appointment
                  </span>
                </div>
                <p className="text-[10px] text-vx-yellow font-mono italic pt-1 opacity-90">
                  Locked for {REGIONS.find(r => r.code === selectedRegion)?.name} • {sector.name}
                </p>
              </div>

              <p className="text-xs text-white/90 leading-relaxed font-sans">
                Best for high-ticket organizations demanding guaranteed sales calls. We take on the entire marketing and pre-qualification risk. If a prospect fails to attend the booked call, your cost is exactly zero.
              </p>

              {/* Checklist */}
              <div className="border-t border-zinc-800/80 pt-6 space-y-3.5">
                <span className="text-[9px] font-mono uppercase tracking-wider text-vx-yellow font-bold block">
                  Included In Performance Engine:
                </span>

                <div className="flex items-start gap-2.5 text-white">
                  <Check className="w-4 h-4 text-vx-yellow shrink-0 stroke-[3] bg-vx-yellow/10 rounded p-0.5 mt-0.5" />
                  <span className="text-[11px] font-medium leading-tight">
                    Direct Calendar Scheduling into your CRM
                  </span>
                </div>

                <div className="flex items-start gap-2.5 text-white">
                  <Check className="w-4 h-4 text-vx-yellow shrink-0 stroke-[3] bg-vx-yellow/10 rounded p-0.5 mt-0.5" />
                  <span className="text-[11px] font-medium leading-tight">
                    100% Complete Risk Transfer (Pay $0 for No-Shows)
                  </span>
                </div>

                <div className="flex items-start gap-2.5 text-white">
                  <Check className="w-4 h-4 text-vx-yellow shrink-0 stroke-[3] bg-vx-yellow/10 rounded p-0.5 mt-0.5" />
                  <span className="text-[11px] font-medium leading-tight">
                    Strict Territory Lock (1 exclusive partner per region)
                  </span>
                </div>

                <div className="flex items-start gap-2.5 text-white">
                  <Check className="w-4 h-4 text-vx-yellow shrink-0 stroke-[3] bg-vx-yellow/10 rounded p-0.5 mt-0.5" />
                  <span className="text-[11px] font-medium leading-tight">
                    Automatic Reminders Engine (Email, SMS & Call Concierge)
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <button
                type="button"
                onClick={onNavigateToBooking}
                className="w-full bg-vx-yellow text-vx-black hover:bg-white hover:text-black font-black py-4 rounded-2xl text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-vx-yellow/10 cursor-pointer"
              >
                <span>Select Appointment Plan</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          </div>

        </div>

        <p className="text-[10px] text-zinc-500 font-mono text-center mt-12 max-w-xl mx-auto">
          *Costs are calculated dynamically based on regional volume caps, ad auction dynamics, and territory exclusivity rules. Apply to lock in the verified rate for your specific location.
        </p>

      </div>
    </div>
  );
}
