import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { motion } from 'motion/react';
import { TrendingUp, TrendingDown, DollarSign, Target, Sparkles, ShieldCheck, Zap, Check, X, AlertTriangle, ArrowRight } from 'lucide-react';

interface MetricPoint {
  month: string;
  revenue: number;
  leads: number;
  closeRate: number;
}

const INDUSTRY_DATA: Record<string, {
  label: string;
  niche: string;
  roi: string;
  ticketSize: number;
  benchmarkLeadCost: number;
  withoutVantyx: MetricPoint[];
  withVantyx: MetricPoint[];
}> = {
  ai_automation: {
    label: 'AI Agencies',
    niche: 'Voice agents & automation systems',
    roi: '12.5x ROI',
    ticketSize: 8500,
    benchmarkLeadCost: 80,
    withoutVantyx: [
      { month: 'Month 1', revenue: 15000, leads: 20, closeRate: 1.5 },
      { month: 'Month 2', revenue: 16500, leads: 22, closeRate: 1.5 },
      { month: 'Month 3', revenue: 16000, leads: 18, closeRate: 1.6 },
      { month: 'Month 4', revenue: 18500, leads: 25, closeRate: 1.4 },
      { month: 'Month 5', revenue: 19000, leads: 24, closeRate: 1.5 },
      { month: 'Month 6', revenue: 22000, leads: 28, closeRate: 1.6 },
    ],
    withVantyx: [
      { month: 'Month 1', revenue: 25000, leads: 40, closeRate: 4.5 },
      { month: 'Month 2', revenue: 48000, leads: 70, closeRate: 6.0 },
      { month: 'Month 3', revenue: 82000, leads: 110, closeRate: 7.5 },
      { month: 'Month 4', revenue: 125000, leads: 150, closeRate: 8.5 },
      { month: 'Month 5', revenue: 180000, leads: 190, closeRate: 9.0 },
      { month: 'Month 6', revenue: 255000, leads: 240, closeRate: 9.5 },
    ]
  },
  home_improvement: {
    label: 'Home Improvement',
    niche: 'High-ticket solar & remodels',
    roi: '11.2x ROI',
    ticketSize: 15000,
    benchmarkLeadCost: 100,
    withoutVantyx: [
      { month: 'Month 1', revenue: 40000, leads: 30, closeRate: 2.0 },
      { month: 'Month 2', revenue: 45000, leads: 35, closeRate: 1.8 },
      { month: 'Month 3', revenue: 42000, leads: 28, closeRate: 2.1 },
      { month: 'Month 4', revenue: 50000, leads: 40, closeRate: 1.9 },
      { month: 'Month 5', revenue: 48000, leads: 38, closeRate: 2.0 },
      { month: 'Month 6', revenue: 55000, leads: 42, closeRate: 2.2 },
    ],
    withVantyx: [
      { month: 'Month 1', revenue: 65000, leads: 50, closeRate: 5.0 },
      { month: 'Month 2', revenue: 120000, leads: 90, closeRate: 6.5 },
      { month: 'Month 3', revenue: 195000, leads: 140, closeRate: 7.5 },
      { month: 'Month 4', revenue: 290000, leads: 190, closeRate: 8.0 },
      { month: 'Month 5', revenue: 410000, leads: 240, closeRate: 8.5 },
      { month: 'Month 6', revenue: 540000, leads: 300, closeRate: 9.0 },
    ]
  },
  software_dev: {
    label: 'Software Dev',
    niche: 'Enterprise custom platforms',
    roi: '15.4x ROI',
    ticketSize: 45000,
    benchmarkLeadCost: 200,
    withoutVantyx: [
      { month: 'Month 1', revenue: 60000, leads: 10, closeRate: 1.0 },
      { month: 'Month 2', revenue: 75000, leads: 12, closeRate: 1.2 },
      { month: 'Month 3', revenue: 65000, leads: 9, closeRate: 1.1 },
      { month: 'Month 4', revenue: 90000, leads: 14, closeRate: 1.0 },
      { month: 'Month 5', revenue: 80000, leads: 11, closeRate: 1.2 },
      { month: 'Month 6', revenue: 95000, leads: 13, closeRate: 1.3 },
    ],
    withVantyx: [
      { month: 'Month 1', revenue: 90000, leads: 20, closeRate: 4.0 },
      { month: 'Month 2', revenue: 180000, leads: 35, closeRate: 5.5 },
      { month: 'Month 3', revenue: 310000, leads: 55, closeRate: 6.5 },
      { month: 'Month 4', revenue: 480000, leads: 80, closeRate: 7.5 },
      { month: 'Month 5', revenue: 690000, leads: 110, closeRate: 8.0 },
      { month: 'Month 6', revenue: 945000, leads: 140, closeRate: 8.5 },
    ]
  }
};

const CustomTooltip = ({ active, payload, label, prefix = '€' }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#09090b] border border-zinc-800 p-3 rounded-xl shadow-2xl font-mono text-left">
        <p className="text-[10px] text-zinc-500 font-bold mb-1 uppercase tracking-wider">{label}</p>
        <p className="text-xs font-black text-white">
          Revenue: <span className="text-vx-yellow">{prefix}{Number(payload[0].value).toLocaleString()}</span>
        </p>
        <p className="text-[10px] text-zinc-400 mt-1">
          Leads: <span className="font-bold text-zinc-200">{payload[0].payload.leads}</span> • Conv: <span className="font-bold text-zinc-200">{payload[0].payload.closeRate}%</span>
        </p>
      </div>
    );
  }
  return null;
};

export default function MetricsDashboard() {
  const [activeIndustry, setActiveIndustry] = useState<string>('ai_automation');

  const selectedData = INDUSTRY_DATA[activeIndustry];
  const finalWithoutRev = selectedData.withoutVantyx[selectedData.withoutVantyx.length - 1].revenue;
  const finalWithRev = selectedData.withVantyx[selectedData.withVantyx.length - 1].revenue;
  const growthMultiplier = (finalWithRev / finalWithoutRev).toFixed(1);

  return (
    <div id="metrics-dashboard" className="bg-[#0b0b0d] border border-zinc-900 rounded-[32px] p-6 md:p-10 lg:p-12 overflow-hidden relative shadow-2xl">
      {/* Background ambient gold aura */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#ffd500]/[0.02] rounded-full blur-[120px] pointer-events-none"></div>

      <div className="space-y-12">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-zinc-900">
          <div className="space-y-4 max-w-2xl text-left">
            <div className="inline-flex items-center gap-1.5 bg-vx-yellow/10 border border-vx-yellow/20 px-2.5 py-1 rounded-full text-[9px] font-mono text-vx-yellow uppercase tracking-widest font-black">
              <Zap className="w-3 h-3 animate-pulse" />
              <span>Revenue Compounding Analysis</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black font-display text-white tracking-tight leading-none uppercase">
              ROI & Growth Estimator
            </h2>
            <p className="text-xs md:text-sm text-zinc-400 font-sans leading-relaxed">
              Compare the growth limitations of standard outbound/retainer agency models against the compounding leverage of Vantyx's private Performance Pipeline.
            </p>
          </div>

          {/* Interactive Sector Selector */}
          <div className="flex flex-wrap gap-2 bg-black/40 border border-zinc-900 p-1.5 rounded-2xl shrink-0 self-start lg:self-auto">
            {Object.entries(INDUSTRY_DATA).map(([key, data]) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveIndustry(key)}
                className={`px-4 py-2.5 rounded-xl transition-all font-display text-xs font-bold cursor-pointer flex items-center gap-2 ${
                  activeIndustry === key
                    ? 'bg-vx-yellow text-vx-black shadow-lg shadow-vx-yellow/10 font-black scale-[1.01]'
                    : 'text-zinc-500 hover:text-white hover:bg-zinc-900/40'
                }`}
              >
                <span>{data.label}</span>
                <span className={`text-[8px] font-mono uppercase px-1.5 py-0.5 rounded ${
                  activeIndustry === key ? 'bg-black/10 text-vx-black font-black' : 'bg-zinc-900 text-zinc-500'
                }`}>
                  {data.roi}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Side-by-Side Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* LEFT: WITHOUT VANTYX */}
          <div className="bg-[#0c0c0e] border border-zinc-900/80 rounded-[2rem] p-6 md:p-8 flex flex-col justify-between space-y-6 relative group overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/[0.01] rounded-full blur-[80px] pointer-events-none" />
            
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
                <div className="flex items-center gap-2">
                  <TrendingDown className="w-4 h-4 text-zinc-500" />
                  <span className="text-xs font-mono font-black uppercase tracking-wider text-zinc-400">
                    Traditional Retainers & Outbound
                  </span>
                </div>
                <span className="text-[9px] font-mono bg-zinc-900 px-2.5 py-1 rounded text-zinc-500 font-bold uppercase tracking-widest">
                  Unsecured
                </span>
              </div>

              {/* Headline & Big Stat */}
              <div className="space-y-1.5 text-left">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block font-bold">
                  MONTH 6 ESTIMATED REVENUE
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-mono font-black text-zinc-300">
                    €{finalWithoutRev.toLocaleString()}
                  </span>
                  <span className="text-xs text-zinc-500 font-mono">/month</span>
                </div>
                <p className="text-xs text-zinc-500 font-sans leading-relaxed">
                  Linear, unpredictable curves throttled by unverified leads, dry channels, and locked monthly retainers.
                </p>
              </div>

              {/* Recharts Area Chart for Slow Growth */}
              <div className="h-64 relative pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={selectedData.withoutVantyx} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorWithout" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#71717a" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#71717a" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" opacity={0.1} />
                    <XAxis dataKey="month" stroke="#52525b" fontSize={9} fontClassName="font-mono" tickLine={false} />
                    <YAxis
                      stroke="#52525b"
                      fontSize={9}
                      fontClassName="font-mono"
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(val) => `€${(val / 1000).toFixed(0)}k`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="revenue" stroke="#71717a" strokeWidth={1.5} fillOpacity={1} fill="url(#colorWithout)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Micro Bottlenecks List */}
            <div className="border-t border-zinc-900 pt-6 space-y-3.5 text-left text-xs text-zinc-500">
              <div className="flex items-start gap-3">
                <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>Locked into monthly retainer fees regardless of delivered performance.</span>
              </div>
              <div className="flex items-start gap-3">
                <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>Leads contain low-intent details, fake phone numbers, and bad budget fit.</span>
              </div>
              <div className="flex items-start gap-3">
                <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>Sales team must manually prospect, dial cold lists, and face endless no-shows.</span>
              </div>
            </div>
          </div>

          {/* RIGHT: WITH VANTYX */}
          <div className="bg-[#0e0e11] border-2 border-vx-yellow p-6 md:p-8 rounded-[2rem] flex flex-col justify-between space-y-6 relative shadow-2xl shadow-vx-yellow/[0.03] overflow-hidden">
            {/* Ambient Gold glow backing chart */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-vx-yellow/[0.02] rounded-full blur-[100px] pointer-events-none" />
            
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4 relative z-10">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-vx-yellow" />
                  <span className="text-xs font-mono font-black uppercase tracking-wider text-vx-yellow">
                    Vantyx Performance Infrastructure
                  </span>
                </div>
                <span className="text-[9px] font-mono bg-vx-yellow/10 border border-vx-yellow/20 px-2.5 py-1 rounded text-vx-yellow font-black uppercase tracking-widest animate-pulse">
                  SLA Secured
                </span>
              </div>

              {/* Headline & Big Stat */}
              <div className="space-y-1.5 text-left relative z-10">
                <span className="text-[10px] font-mono text-vx-yellow uppercase tracking-widest block font-black">
                  MONTH 6 ESTIMATED REVENUE
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl md:text-5xl font-mono font-black text-white">
                    €{finalWithRev.toLocaleString()}
                  </span>
                  <span className="text-xs text-vx-yellow font-mono font-bold">/month</span>
                  <span className="text-[10px] font-mono bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded-full font-bold ml-auto animate-bounce">
                    {growthMultiplier}X Faster Scale
                  </span>
                </div>
                <p className="text-xs text-zinc-300 font-sans leading-relaxed">
                  Compounding exponential expansion fueled by automated 4-Engine target mapping, immediate Speed2Lead response, and embedded staff.
                </p>
              </div>

              {/* Recharts Area Chart for Fast Growth */}
              <div className="h-64 relative pt-4 z-10">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={selectedData.withVantyx} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorWith" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FFD500" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#FFD500" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" opacity={0.15} />
                    <XAxis dataKey="month" stroke="#71717a" fontSize={9} fontClassName="font-mono" tickLine={false} />
                    <YAxis
                      stroke="#71717a"
                      fontSize={9}
                      fontClassName="font-mono"
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(val) => `€${(val / 1000).toFixed(0)}k`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="revenue" stroke="#FFD500" strokeWidth={3} fillOpacity={1} fill="url(#colorWith)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Micro Enablers List */}
            <div className="border-t border-zinc-800 pt-6 space-y-3.5 text-left text-xs text-zinc-100 relative z-10">
              <div className="flex items-start gap-3">
                <Check className="w-4 h-4 text-vx-yellow shrink-0 mt-0.5 stroke-[3] bg-vx-yellow/10 rounded p-0.5" />
                <span>Pay only for pre-screened leads or shown calendar bookings delivered (PPL / PPSA).</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-4 h-4 text-vx-yellow shrink-0 mt-0.5 stroke-[3] bg-vx-yellow/10 rounded p-0.5" />
                <span>Explicit Intent Qualification filters prospects based on active budgets and timelines.</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-4 h-4 text-vx-yellow shrink-0 mt-0.5 stroke-[3] bg-vx-yellow/10 rounded p-0.5" />
                <span>Embedded setters & closers respond within seconds to convert inbound interest instantly.</span>
              </div>
            </div>
          </div>

        </div>

        {/* SLA Performance Projections Summary Card */}
        <div className="border-t border-zinc-900 pt-8 mt-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-left font-mono text-[10px] text-zinc-500">
          <p className="flex items-center gap-1.5 max-w-xl">
            <Sparkles className="w-4 h-4 text-vx-yellow shrink-0" />
            <span>Projections based on actual campaign outcomes for {selectedData.label} with €{selectedData.ticketSize.toLocaleString()} Contract LTV values. Hover graphs for detail.</span>
          </p>
          <p className="font-bold uppercase tracking-wider text-zinc-400 text-right shrink-0">
            COMPARING: <span className="text-vx-yellow font-black text-xs font-display">STAGNANT OUTBOUND VS VANTYX Compounding</span>
          </p>
        </div>
      </div>
    </div>
  );
}

