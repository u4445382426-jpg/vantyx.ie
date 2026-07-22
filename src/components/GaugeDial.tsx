import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Check, CheckCircle2, ShieldCheck, HelpCircle, Users, Activity, FileText } from 'lucide-react';

export default function GaugeDial() {
  const [budget, setBudget] = useState(true);
  const [timeline, setTimeline] = useState(true);
  const [decisionMaker, setDecisionMaker] = useState(true);
  const [geography, setGeography] = useState(false);
  const [activeTab, setActiveTab] = useState<'budget' | 'timeline' | 'dm' | 'geo'>('budget');

  // Calculate simulated score out of 100
  const baseScore = 20;
  const budgetAdd = budget ? 25 : 0;
  const timelineAdd = timeline ? 20 : 0;
  const dmAdd = decisionMaker ? 22 : 0;
  const geoAdd = geography ? 13 : 0;
  const totalScore = baseScore + budgetAdd + timelineAdd + dmAdd + geoAdd;

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-400';
    if (score >= 50) return 'text-vx-yellow';
    return 'text-amber-500';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400';
    if (score >= 50) return 'bg-vx-yellow/10 border-vx-yellow/20 text-vx-yellow';
    return 'bg-amber-500/10 border-amber-500/20 text-amber-500';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 85) return 'HIGH-CONVERTING SQL';
    if (score >= 60) return 'WARM MARKETING LEAD';
    return 'UNQUALIFIED / FILTERED OUT';
  };

  // SVG parameters for radial progress circle
  const size = 200;
  const strokeWidth = 16;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  // Arc represents only a 270 deg speedometer (leaving bottom blank)
  const arcLength = circumference * 0.75;
  const strokeDashoffset = arcLength - (totalScore / 100) * arcLength;

  // Explanations for each validation check
  const explanations = {
    budget: {
      title: "Minimum Contract Budget Check",
      weight: "+25 Points",
      desc: "Our systems query corporate registers and run landing page budget selection selectors. We actively filter out low-margin retail consumers, ensuring every lead has the necessary commercial capital to transact.",
      seoKeywords: "CRO, qualified pipeline, financial validation, corporate filters"
    },
    timeline: {
      title: "Active Contract Urgency",
      weight: "+20 Points",
      desc: "Prospects must declare an immediate contract start date (typically under 30 days) during our multi-step qualification questionnaire. This filters out passive researchers and captures active buying cycles.",
      seoKeywords: "conversion rate optimization, sales intent, active buyer signals"
    },
    dm: {
      title: "Decision-Maker Phone Verification",
      weight: "+22 Points",
      desc: "Every phone number submitted is instantly routed through our reverse lookups to check carrier authenticity and block VOIP numbers. An automated system pinpoints company registration records for direct alignment.",
      seoKeywords: "carrier verification, corporate lookup, decision maker contact"
    },
    geo: {
      title: "Target Geographic Boundaries",
      weight: "+13 Points",
      desc: "Advanced IP filtering and postcode fences match incoming traffic parameters against your specific corporate operational territories (UK, USA, Ireland, Poland, Canada).",
      seoKeywords: "geofencing, localized marketing, territory alignment, lead fencing"
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-vx-black border border-zinc-850 rounded-[32px] p-6 md:p-10 relative overflow-hidden shadow-2xl">
      {/* Background ambient light */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-vx-yellow/[0.02] rounded-full blur-[100px] -z-10 pointer-events-none"></div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Speedometer Circle Left (Col 5) */}
        <div className="md:col-span-5 flex flex-col items-center justify-center shrink-0 py-4 relative">
          <div className="relative">
            <svg width={size} height={size} className="transform -rotate-[225deg]">
              {/* Base track arc */}
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="transparent"
                stroke="rgba(110, 110, 110, 0.1)"
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={circumference * 0.25}
                strokeLinecap="round"
              />
              {/* Active colored path arc */}
              <motion.circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="transparent"
                stroke="#FFD500"
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: arcLength }}
                animate={{ strokeDashoffset: strokeDashoffset + (circumference * 0.25) }}
                transition={{ type: 'spring', stiffness: 45, damping: 14 }}
                strokeLinecap="round"
                className="filter drop-shadow-[0_0_10px_rgba(255,213,0,0.3)]"
              />
            </svg>

            {/* Floating live score centered inside circular arc */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
              <motion.span
                key={totalScore}
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={`text-5xl font-black font-display tracking-tight ${getScoreColor(totalScore)}`}
              >
                {totalScore}
              </motion.span>
              <span className="text-[10px] font-mono tracking-widest text-zinc-500 font-bold uppercase mt-1">
                INTENT SCORE
              </span>
            </div>
          </div>

          {/* Badge under speedo */}
          <div className="mt-6 text-center space-y-1.5">
            <span className={`text-[10px] font-mono tracking-widest px-3 py-1 rounded border font-black uppercase inline-block ${getScoreBg(totalScore)}`}>
              {getScoreLabel(totalScore)}
            </span>
            <p className="text-[10px] text-zinc-500 font-mono">
              Threshold for CRM Ingress is <span className="text-vx-yellow font-bold">75/100</span>
            </p>
          </div>
        </div>

        {/* Criteria Toggle Buttons Right (Col 7) */}
        <div className="md:col-span-7 space-y-5">
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-vx-yellow uppercase tracking-widest flex items-center gap-1.5 font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Simulate Lead Screening In Real-Time</span>
            </span>
            <p className="text-xs text-zinc-400 font-medium">
              Toggle the qualification gateways to simulate our multi-engine intent scoring mechanism:
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            {/* Criterion 1 */}
            <button
              type="button"
              onClick={() => { setBudget(!budget); setActiveTab('budget'); }}
              className={`p-3.5 rounded-2xl flex items-center justify-between border text-left transition-all duration-300 cursor-pointer ${
                budget
                  ? 'bg-vx-yellow/5 border-vx-yellow/30 text-white'
                  : 'bg-[#111113] border-zinc-850 text-zinc-500'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-lg flex items-center justify-center text-xs transition-colors duration-300 ${budget ? 'bg-vx-yellow text-vx-black font-black' : 'bg-black text-zinc-600'}`}>
                  {budget ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : '1'}
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-black uppercase tracking-wide">Budget Check</span>
                  <span className="text-[10px] text-zinc-400 font-normal">Is project value &gt; €15,000?</span>
                </div>
              </div>
              <span className="text-[10px] font-mono font-black text-vx-yellow bg-vx-yellow/10 px-2 py-0.5 rounded border border-vx-yellow/10">+25 Pts</span>
            </button>

            {/* Criterion 2 */}
            <button
              type="button"
              onClick={() => { setTimeline(!timeline); setActiveTab('timeline'); }}
              className={`p-3.5 rounded-2xl flex items-center justify-between border text-left transition-all duration-300 cursor-pointer ${
                timeline
                  ? 'bg-vx-yellow/5 border-vx-yellow/30 text-white'
                  : 'bg-[#111113] border-zinc-850 text-zinc-500'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-lg flex items-center justify-center text-xs transition-colors duration-300 ${timeline ? 'bg-vx-yellow text-vx-black font-black' : 'bg-black text-zinc-600'}`}>
                  {timeline ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : '2'}
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-black uppercase tracking-wide">Timeline Gate</span>
                  <span className="text-[10px] text-zinc-400 font-normal">Is contract start date &lt; 30 Days?</span>
                </div>
              </div>
              <span className="text-[10px] font-mono font-black text-vx-yellow bg-vx-yellow/10 px-2 py-0.5 rounded border border-vx-yellow/10">+20 Pts</span>
            </button>

            {/* Criterion 3 */}
            <button
              type="button"
              onClick={() => { setDecisionMaker(!decisionMaker); setActiveTab('dm'); }}
              className={`p-3.5 rounded-2xl flex items-center justify-between border text-left transition-all duration-300 cursor-pointer ${
                decisionMaker
                  ? 'bg-vx-yellow/5 border-vx-yellow/30 text-white'
                  : 'bg-[#111113] border-zinc-850 text-zinc-500'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-lg flex items-center justify-center text-xs transition-colors duration-300 ${decisionMaker ? 'bg-vx-yellow text-vx-black font-black' : 'bg-black text-zinc-600'}`}>
                  {decisionMaker ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : '3'}
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-black uppercase tracking-wide">Authority Check</span>
                  <span className="text-[10px] text-zinc-400 font-normal">Is contact a verified decision maker?</span>
                </div>
              </div>
              <span className="text-[10px] font-mono font-black text-vx-yellow bg-vx-yellow/10 px-2 py-0.5 rounded border border-vx-yellow/10">+22 Pts</span>
            </button>

            {/* Criterion 4 */}
            <button
              type="button"
              onClick={() => { setGeography(!geography); setActiveTab('geo'); }}
              className={`p-3.5 rounded-2xl flex items-center justify-between border text-left transition-all duration-300 cursor-pointer ${
                geography
                  ? 'bg-vx-yellow/5 border-vx-yellow/30 text-white'
                  : 'bg-[#111113] border-zinc-850 text-zinc-500'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-lg flex items-center justify-center text-xs transition-colors duration-300 ${geography ? 'bg-vx-yellow text-vx-black font-black' : 'bg-black text-zinc-600'}`}>
                  {geography ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : '4'}
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-black uppercase tracking-wide">Geographic Fence</span>
                  <span className="text-[10px] text-zinc-400 font-normal">Is local territory matched?</span>
                </div>
              </div>
              <span className="text-[10px] font-mono font-black text-vx-yellow bg-vx-yellow/10 px-2 py-0.5 rounded border border-vx-yellow/10">+13 Pts</span>
            </button>
          </div>
        </div>
      </div>

      {/* Deep Explanation Panel beneath */}
      <div className="border-t border-zinc-850 mt-10 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
        <div className="lg:col-span-4 space-y-2">
          <div className="flex items-center gap-2 text-vx-yellow">
            <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
            <span className="text-xs font-mono font-black uppercase tracking-wider">Security & Quality Gate</span>
          </div>
          <h4 className="text-sm font-black text-white font-display uppercase tracking-tight">How our validation works:</h4>
          <p className="text-[11px] text-zinc-500 leading-relaxed">
            Every inbound prospect generated through our performance network undergoes systematic checks. We cross-verify details before forwarding to your CRM workspace.
          </p>
        </div>

        <div className="lg:col-span-8 bg-black/40 border border-zinc-850 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <h5 className="text-xs font-black text-white uppercase tracking-wider font-display flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-vx-yellow" />
                  <span>{explanations[activeTab].title}</span>
                </h5>
                <span className="text-[9px] font-mono bg-zinc-900 border border-zinc-800 text-vx-yellow px-2 py-0.5 rounded font-bold">
                  Weight: {explanations[activeTab].weight}
                </span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                {explanations[activeTab].desc}
              </p>
              <div className="text-[8px] font-mono text-zinc-600 flex items-center gap-1 uppercase">
                <FileText className="w-3 h-3 text-zinc-600" />
                <span>SEO Index Keys: {explanations[activeTab].seoKeywords}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
