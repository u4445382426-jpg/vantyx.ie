import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, Phone, ShieldCheck, Mail, ArrowRight, User, CheckCircle2, 
  Sparkles, Wifi, Battery, Star, Heart, MessageCircle, Send, Bookmark,
  Lock, Check, MoreHorizontal, Bell, PhoneCall, UserCheck
} from 'lucide-react';

interface MobileMockupProps {
  type: 'speed2lead' | 'seo' | 'meta' | 'email' | 'stage1_traffic' | 'stage2_qualification' | 'stage3_scoring' | 'stage4_routing' | 'stage5_delivered';
  instanceId?: string;
}

export default function MobileMockup({ type, instanceId }: MobileMockupProps) {
  const [step, setStep] = useState(0);
  const prefix = instanceId || type;

  useEffect(() => {
    let intervalTime = 2500;
    if (type === 'speed2lead' || type === 'stage4_routing') intervalTime = 2800;
    else if (type === 'seo' || type === 'stage1_traffic') intervalTime = 2400;
    else if (type === 'meta' || type === 'stage2_qualification') intervalTime = 2500;
    else if (type === 'email' || type === 'stage3_scoring' || type === 'stage5_delivered') intervalTime = 2800;

    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, intervalTime);

    return () => clearInterval(interval);
  }, [type]);

  const renderContent = () => {
    switch (type) {
      case 'speed2lead':
        return (
          <div className="h-full w-full bg-[#09090b] text-white p-4 flex flex-col justify-between text-xs font-sans relative overflow-hidden">
            {/* Top Bar / Status */}
            <div className="flex justify-between items-center text-[10px] text-zinc-500 border-b border-zinc-900 pb-2 relative z-10 pt-5 px-1">
              <span className="font-semibold">9:41</span>
              <div className="flex items-center gap-1.5 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-emerald-400 font-mono text-[8px] font-bold uppercase tracking-wider">Speed2Lead Live</span>
              </div>
            </div>

            {/* Main Content Area with dynamic step rendering */}
            <div className="flex-1 flex flex-col justify-center py-2 relative z-10">
              <AnimatePresence mode="wait">
                {step === 0 && (
                  <motion.div
                    key={`${prefix}-s2l-0`}
                    initial={{ opacity: 0, scale: 0.95, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -15 }}
                    transition={{ type: 'spring', duration: 0.5 }}
                    className="space-y-3"
                  >
                    <div className="bg-[#121214] p-3.5 rounded-2xl border border-zinc-800 shadow-xl relative overflow-hidden group">
                      {/* Decorative background accent */}
                      <div className="absolute top-0 right-0 w-16 h-16 bg-vx-yellow/[0.03] rounded-full blur-xl pointer-events-none"></div>
                      
                      <div className="flex items-center gap-1.5 text-[9px] text-vx-yellow mb-2 font-mono font-bold tracking-wider">
                        <Sparkles className="w-3.5 h-3.5 text-vx-yellow" />
                        <span>SPONSOR-MATCHED AD</span>
                      </div>
                      <h4 className="font-extrabold text-sm text-white font-display uppercase tracking-tight">Industrial Roofing</h4>
                      <p className="text-[10px] text-zinc-400 mt-1 font-sans">Need premium steel cladding in Ireland?</p>
                      
                      {/* Realistic graphic representation of a roof */}
                      <div className="mt-2.5 h-10 bg-gradient-to-r from-zinc-900 to-zinc-800 rounded-lg border border-zinc-800 flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:10px_10px]"></div>
                        <span className="text-[9px] font-mono text-zinc-500 font-bold uppercase">STEEL CLADDING CONTEXT</span>
                      </div>

                      <button className="mt-3 w-full bg-vx-yellow hover:bg-white text-vx-black py-2 rounded-xl text-center font-black text-[10px] uppercase tracking-wider flex items-center justify-center gap-1 shadow-md shadow-vx-yellow/5">
                        <span>Get Instant Estimate</span>
                        <ArrowRight className="w-3 h-3 stroke-[2.5]" />
                      </button>
                    </div>
                    <div className="text-center text-[9px] text-zinc-500 font-mono flex items-center justify-center gap-1">
                      <span className="w-1.5 h-1.5 bg-vx-yellow rounded-full animate-ping"></span>
                      <span>User taps ad card...</span>
                    </div>
                  </motion.div>
                )}

                {step === 1 && (
                  <motion.div
                    key={`${prefix}-s2l-1`}
                    initial={{ opacity: 0, scale: 0.95, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -15 }}
                    transition={{ type: 'spring', duration: 0.5 }}
                    className="space-y-3 bg-[#121214] p-3.5 rounded-2xl border border-vx-yellow/20 shadow-xl"
                  >
                    <div className="flex justify-between items-center text-[9px] font-mono">
                      <span className="text-zinc-500 font-bold uppercase">INTERACTIVE QUIZ</span>
                      <span className="text-vx-yellow font-black">STEP 2 OF 3</span>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden border border-zinc-800">
                      <div className="bg-vx-yellow h-full w-2/3 rounded-full transition-all duration-500"></div>
                    </div>
                    
                    <p className="font-bold text-xs text-white mt-1.5 leading-snug font-display">What is your estimated contract budget?</p>
                    
                    <div className="space-y-2 mt-3">
                      <div className="bg-[#09090b] p-2.5 rounded-xl border border-zinc-900 text-[10px] text-zinc-500 flex justify-between items-center">
                        <span>Under €10,000</span>
                        <div className="w-3.5 h-3.5 rounded-full border border-zinc-800"></div>
                      </div>
                      <div className="bg-vx-yellow/10 p-2.5 rounded-xl border-2 border-vx-yellow text-[10px] text-vx-yellow flex justify-between items-center font-bold">
                        <span>€15,000 - €50,000+</span>
                        <CheckCircle2 className="w-4 h-4 text-vx-yellow fill-vx-yellow/10" />
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key={`${prefix}-s2l-2`}
                    initial={{ opacity: 0, scale: 0.95, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -15 }}
                    transition={{ type: 'spring', duration: 0.5 }}
                    className="text-center space-y-4 py-4"
                  >
                    <div className="relative">
                      {/* Pulse rings */}
                      <div className="absolute inset-0 w-14 h-14 bg-vx-yellow/10 rounded-full mx-auto animate-ping opacity-70"></div>
                      <div className="relative w-14 h-14 bg-vx-yellow/10 border-2 border-vx-yellow text-vx-yellow rounded-full flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(255,213,0,0.2)]">
                        <ShieldCheck className="w-8 h-8 stroke-[2]" />
                      </div>
                    </div>
                    
                    <div className="space-y-1">
                      <p className="font-black text-sm text-vx-yellow tracking-tight uppercase font-display">VERIFICATION PASSED!</p>
                      <p className="text-[10px] text-zinc-400 font-mono">High-Intent Lead Authenticated</p>
                    </div>

                    <div className="inline-block text-[9px] bg-[#121214] border border-zinc-800 text-zinc-300 font-bold px-3 py-1.5 rounded-xl font-mono">
                      ⚡ BUDGET & TIMELINE SYNCED
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key={`${prefix}-s2l-3`}
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: -20 }}
                    transition={{ type: 'spring', stiffness: 120, damping: 14 }}
                    className="space-y-4"
                  >
                    {/* High-Fidelity Call Screen Notification */}
                    <div className="bg-vx-yellow text-vx-black p-4 rounded-2xl shadow-2xl shadow-vx-yellow/20 relative overflow-hidden border border-white/20">
                      {/* Subtle diagonal gloss lines */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none"></div>
                      
                      <div className="flex justify-between items-center text-[9px] font-mono font-extrabold uppercase tracking-widest mb-1.5">
                        <span className="flex items-center gap-1.5"><PhoneCall className="w-3.5 h-3.5 animate-bounce" /> CALL INCOMING</span>
                        <span className="bg-black text-vx-yellow px-1.5 py-0.5 rounded text-[8px] font-black">8s FLAT</span>
                      </div>
                      <h4 className="font-black text-sm tracking-tight font-display uppercase">Doran Civil Leads</h4>
                      <p className="text-[10px] font-bold opacity-80 mt-0.5">Budget €50k+ • Verified Ireland</p>
                      
                      {/* Call Connection Bar */}
                      <div className="mt-3 flex items-center gap-2 text-[8px] font-mono bg-black/10 p-1.5 rounded-lg border border-black/5">
                        <span className="w-2 h-2 rounded-full bg-vx-black animate-ping"></span>
                        <span className="font-black uppercase tracking-wider">CONNECTING THROUGH Speed2Lead...</span>
                      </div>
                    </div>
                    
                    <p className="text-center text-[9px] text-zinc-500 font-mono uppercase tracking-wide">System triggers instant bridge in 8 seconds!</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Simulated home indicator */}
            <div className="w-16 h-1 bg-zinc-800 rounded-full mx-auto mt-auto"></div>
          </div>
        );

      case 'seo':
        return (
          <div className="h-full w-full bg-[#0c0c0e] text-white p-3 flex flex-col justify-between text-xs font-sans relative overflow-hidden">
            {/* Search Header Bar (Google Style) */}
            <div className="bg-[#141417] p-2.5 rounded-2xl flex items-center gap-2 border border-zinc-800 shadow-inner mt-7">
              <Search className="w-3.5 h-3.5 text-vx-yellow shrink-0" />
              <div className="bg-zinc-950 text-white py-1 px-3 rounded-xl flex-1 overflow-hidden font-mono text-[9px] border border-zinc-900/60 text-left truncate">
                {step >= 1 ? 'commercial contractors ireland' : 'commerci...'}
              </div>
            </div>

            {/* Results body */}
            <div className="flex-1 py-3 flex flex-col gap-2.5 justify-center relative z-10">
              <div className="space-y-2 text-left">
                {/* Result 1 (Blurred out / disabled standard directory) */}
                <div className="p-2.5 rounded-xl bg-zinc-900/30 border border-zinc-900/60 opacity-20 transition-all duration-500">
                  <span className="text-[9px] text-blue-400 font-medium font-sans">Traditional Directory Ireland</span>
                  <p className="text-[7px] text-zinc-500 mt-0.5 font-sans">Find companies in Munster, Leinster, Cork...</p>
                </div>

                {/* Result 2: Our Client (Rises on step 2) */}
                <motion.div
                  animate={{
                    borderColor: step >= 2 ? '#FFD500' : 'rgba(39, 39, 42, 0.4)',
                    backgroundColor: step >= 2 ? '#121214' : 'rgba(18, 18, 20, 0.3)',
                    y: step >= 2 ? -28 : 0,
                    scale: step >= 2 ? 1.02 : 1
                  }}
                  transition={{ type: 'spring', stiffness: 90, damping: 13 }}
                  className="p-3 rounded-2xl border border-zinc-900/80 bg-[#121214]/60 flex flex-col justify-between relative shadow-lg"
                >
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="bg-vx-yellow text-vx-black text-[7px] font-mono font-black px-1.5 py-0.5 rounded uppercase tracking-wider">
                          Rank #1
                        </span>
                        <span className="text-[10px] text-vx-yellow font-bold font-sans">
                          Doran Civil Contractors
                        </span>
                      </div>
                      <p className="text-[8px] text-zinc-400 mt-1 font-sans leading-relaxed">
                        Structural concrete, paving, drainage & civil engineering Ireland.
                      </p>
                    </div>
                    {step >= 2 && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-right shrink-0"
                      >
                        <span className="text-[8px] text-emerald-400 font-mono font-black block">+120%</span>
                        <span className="text-[6px] text-zinc-500 font-mono uppercase block">Traffic</span>
                      </motion.div>
                    )}
                  </div>
                  
                  {/* Rating block */}
                  <div className="flex items-center gap-1 mt-2 border-t border-zinc-900/60 pt-1.5 text-[7px] text-zinc-500">
                    <div className="flex items-center text-vx-yellow">
                      {[1,2,3,4,5].map((s) => <Star key={`${prefix}-star-${s}`} className="w-2 h-2 fill-vx-yellow stroke-[1]" />)}
                    </div>
                    <span className="font-bold text-zinc-300">5.0</span>
                    <span>(42 reviews)</span>
                  </div>
                </motion.div>

                {/* Result 3 (Blurred out) */}
                <div className="p-2.5 rounded-xl bg-zinc-900/30 border border-zinc-900/60 opacity-20 transition-all duration-500">
                  <span className="text-[9px] text-blue-400 font-medium font-sans">Standard Construction Co</span>
                  <p className="text-[7px] text-zinc-500 mt-0.5 font-sans">Building structures since 1994 in Dublin...</p>
                </div>
              </div>
            </div>

            {/* Bottom Status ticker */}
            <div className="text-center text-[9px] text-zinc-500 font-mono py-2 border-t border-zinc-900">
              {step < 2 ? (
                <span className="animate-pulse">Analyzing keyword demand...</span>
              ) : (
                <span className="text-vx-yellow font-bold flex items-center justify-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-vx-yellow" />
                  <span>Authority Locked: Page 1, Position 1</span>
                </span>
              )}
            </div>
          </div>
        );

      case 'meta':
        return (
          <div className="h-full w-full bg-[#0a0a0c] text-white p-3 flex flex-col justify-between text-xs font-sans relative overflow-hidden">
            {/* Instagram Style Top Header */}
            <div className="flex justify-between items-center text-zinc-400 border-b border-zinc-900 pb-2 mb-1 mt-6 px-1">
              <span className="font-display font-black text-[10px] tracking-wide text-white uppercase">Instagram feed</span>
              <MoreHorizontal className="w-4 h-4 text-zinc-500" />
            </div>

            {/* Feed Interactive Block */}
            <div className="flex-1 flex flex-col justify-center relative z-10 py-1">
              <AnimatePresence mode="wait">
                {step <= 1 ? (
                  <motion.div
                    key={`${prefix}-meta-ad-feed`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="border border-zinc-800/80 rounded-2xl p-2.5 bg-[#121214] space-y-2 text-left"
                  >
                    {/* Sponsored Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-vx-yellow to-amber-500 text-vx-black flex items-center justify-center font-black text-[8px] font-display">
                          VX
                        </div>
                        <div>
                          <p className="font-extrabold text-[9px] text-white">vantyx.lead.systems</p>
                          <p className="text-[7px] text-zinc-500 font-medium">Sponsored • Active Buy Intent</p>
                        </div>
                      </div>
                      <MoreHorizontal className="w-3.5 h-3.5 text-zinc-600" />
                    </div>

                    {/* Ad Creative Image Area */}
                    <div className="h-24 bg-gradient-to-br from-zinc-900 to-zinc-950 rounded-xl overflow-hidden flex items-center justify-center relative border border-zinc-800/50">
                      <div className="absolute inset-0 bg-grid-white/[0.01] bg-[size:8px_8px]"></div>
                      <div className="absolute top-1.5 left-1.5 bg-vx-yellow/15 border border-vx-yellow/20 text-vx-yellow text-[6px] font-mono font-black px-1.5 py-0.5 rounded uppercase tracking-wider">
                        CONSTRUCTION SECTOR
                      </div>
                      
                      <div className="text-center p-2 relative z-10 space-y-0.5">
                        <p className="font-black text-[10px] text-white uppercase font-display tracking-tight">Commercial Metal Cladding</p>
                        <p className="text-[7px] text-zinc-400">Secure Direct Manufacturer Rates</p>
                      </div>
                    </div>

                    {/* Social Feed Actions */}
                    <div className="flex justify-between items-center text-zinc-400 border-b border-zinc-900 pb-2">
                      <div className="flex gap-2.5 items-center">
                        <Heart className="w-3.5 h-3.5 hover:text-red-500 transition-colors" />
                        <MessageCircle className="w-3.5 h-3.5" />
                        <Send className="w-3.5 h-3.5" />
                      </div>
                      <Bookmark className="w-3.5 h-3.5" />
                    </div>

                    {/* CTA strip */}
                    <div className="flex justify-between items-center pt-0.5">
                      <p className="text-[7px] text-zinc-400 font-medium">Get fully configured cladding pricing</p>
                      <span className="bg-vx-yellow text-vx-black px-2.5 py-1 rounded-lg text-[8px] font-black uppercase tracking-wider flex items-center gap-0.5 shadow-md shadow-vx-yellow/5">
                        <span>Learn More</span>
                        <ArrowRight className="w-2 h-2 stroke-[2.5]" />
                      </span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`${prefix}-meta-ad-landing`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="border-2 border-vx-yellow/30 rounded-2xl p-3.5 bg-[#0e0e11] space-y-3 text-left shadow-2xl shadow-vx-yellow/[0.02]"
                  >
                    <span className="text-[7px] text-vx-yellow font-mono uppercase font-black tracking-widest bg-vx-yellow/10 border border-vx-yellow/20 px-2 py-0.5 rounded">
                      CONVERSION OPTIMIZED FUNNEL
                    </span>
                    <h4 className="font-black text-xs text-white uppercase font-display mt-1 tracking-tight">Verify Cladding Requirements</h4>
                    <p className="text-[8px] text-zinc-400 leading-relaxed font-sans">
                      Complete our automated screening quiz to secure a performance-guaranteed proposal instantly.
                    </p>
                    
                    <div className="space-y-1.5 pt-1">
                      <div className="bg-[#121214] p-2 rounded-xl border border-zinc-800 text-[8px] text-zinc-300 flex justify-between items-center">
                        <span className="font-medium">Project Size:</span>
                        <span className="font-mono text-vx-yellow font-bold">1,500 sq. meters</span>
                      </div>
                      <div className="bg-vx-yellow text-vx-black p-2 rounded-xl text-center text-[9px] font-black uppercase tracking-wider shadow-md shadow-vx-yellow/10">
                        Submit & Calculate Quote
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom status */}
            <div className="text-center text-[9px] text-zinc-500 border-t border-zinc-900 pt-2 flex items-center justify-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-vx-yellow animate-ping"></span>
              <span className="font-mono uppercase tracking-wide">Syncing leads to CRM immediately</span>
            </div>
          </div>
        );

      case 'email':
        return (
          <div className="h-full w-full bg-[#08080a] text-white p-3 flex flex-col justify-between text-xs font-sans relative overflow-hidden">
            {/* Email client header */}
            <div className="flex justify-between items-center text-zinc-400 border-b border-zinc-900 pb-2 mt-6 px-1">
              <span className="font-display font-black text-[9px] text-white uppercase tracking-wider">Acquisition Inbox</span>
              <div className="bg-zinc-900 text-vx-yellow border border-zinc-850 px-2 py-0.5 rounded text-[7px] font-mono font-bold uppercase">
                Automated
              </div>
            </div>

            {/* Inbox stream area */}
            <div className="flex-1 py-3 flex flex-col gap-2 justify-center relative z-10">
              <div className="space-y-1.5 text-left">
                <AnimatePresence>
                  {step >= 0 && (
                    <motion.div
                      key={`${prefix}-em-0`}
                      initial={{ opacity: 0, x: -15, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      className="bg-[#121214] p-2.5 rounded-xl border border-zinc-900 flex gap-2 items-start shadow-md hover:border-zinc-800 transition-colors"
                    >
                      <div className="w-6 h-6 rounded-full bg-vx-yellow/10 border border-vx-yellow/20 text-vx-yellow flex items-center justify-center shrink-0 font-mono font-bold text-[8px]">
                        E1
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-[8px] text-white truncate">Email #1: Credentials Kit</span>
                          <span className="text-[7px] font-mono text-vx-yellow font-bold shrink-0">Instant</span>
                        </div>
                        <p className="text-[7px] text-zinc-500 mt-0.5 truncate font-sans">Cladding specs & certification logs sent.</p>
                      </div>
                    </motion.div>
                  )}

                  {step >= 1 && (
                    <motion.div
                      key={`${prefix}-em-1`}
                      initial={{ opacity: 0, x: -15, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      className="bg-[#121214] p-2.5 rounded-xl border border-vx-yellow/20 flex gap-2 items-start shadow-md"
                    >
                      <div className="w-6 h-6 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 font-mono font-bold text-[8px]">
                        E2
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-[8px] text-white truncate">Email #2: Doran Civil Case Study</span>
                          <span className="text-[7px] font-mono text-emerald-400 font-bold shrink-0">Day 2</span>
                        </div>
                        <p className="text-[7px] text-zinc-500 mt-0.5 truncate font-sans">Full breakdown of structural execution.</p>
                      </div>
                    </motion.div>
                  )}

                  {step >= 2 && (
                    <motion.div
                      key={`${prefix}-em-2`}
                      initial={{ opacity: 0, x: -15, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      className="bg-[#121214] p-2.5 rounded-xl border border-zinc-900 flex gap-2 items-start shadow-md hover:border-zinc-800 transition-colors"
                    >
                      <div className="w-6 h-6 rounded-full bg-vx-yellow/10 border border-vx-yellow/20 text-vx-yellow flex items-center justify-center shrink-0 font-mono font-bold text-[8px]">
                        E3
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-[8px] text-white truncate">Email #3: Calendar Trigger</span>
                          <span className="text-[7px] font-mono text-vx-yellow font-black shrink-0">Day 4</span>
                        </div>
                        <p className="text-[7px] text-zinc-500 mt-0.5 truncate font-sans">Select direct available date to speak.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Dynamic conversion flow strip */}
              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-vx-yellow/5 border border-vx-yellow/15 rounded-xl p-2 mt-1 text-[8px] text-center font-mono text-vx-yellow font-bold uppercase tracking-wider"
                >
                  Lead In → Segmented → Automated Sequences → Booked Call
                </motion.div>
              )}
            </div>

            {/* Footer */}
            <div className="text-center text-[9px] text-zinc-500 border-t border-zinc-900 pt-2 font-mono uppercase tracking-wide">
              Auto-Nurturing 24/7 • Zero Staff Overhead
            </div>
          </div>
        );

      case 'stage1_traffic':
        return (
          <div className="h-full w-full bg-[#09090b] text-white p-3.5 flex flex-col justify-between text-xs font-sans relative overflow-hidden">
            {/* Top Bar / Status */}
            <div className="flex justify-between items-center text-[10px] text-zinc-500 border-b border-zinc-900 pb-2 relative z-10 pt-5 px-1">
              <span className="font-semibold">9:41</span>
              <div className="flex items-center gap-1 bg-vx-yellow/15 px-2 py-0.5 rounded-full border border-vx-yellow/20">
                <span className="w-1 h-1 rounded-full bg-vx-yellow animate-ping"></span>
                <span className="text-vx-yellow font-mono text-[8px] font-bold uppercase tracking-wider">Live Traffic</span>
              </div>
            </div>

            {/* In-Feed Ad Mockup */}
            <div className="flex-1 flex flex-col justify-center relative z-10 py-1 space-y-2">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="bg-[#121214] p-3 rounded-2xl border border-zinc-850 shadow-xl relative overflow-hidden text-left"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[8px] font-mono font-bold text-vx-yellow tracking-widest uppercase">SPONSORED OFFER</span>
                  <Sparkles className="w-3 h-3 text-vx-yellow" />
                </div>
                <h4 className="font-black text-[11px] text-white uppercase tracking-tight">
                  {step % 2 === 0 ? "Premium Policy Cover" : "Home Renovation Quote"}
                </h4>
                <p className="text-[9px] text-zinc-400 mt-0.5">
                  Secure instant pre-screened direct rates.
                </p>
                <div className="mt-2 h-14 bg-zinc-900/80 rounded-lg border border-zinc-800 flex items-center justify-center text-[8px] font-mono text-zinc-500">
                  AD PREVIEW ACTIVE
                </div>
                <div className="mt-2.5 w-full bg-vx-yellow text-vx-black py-1.5 rounded-lg text-center font-black text-[8px] uppercase tracking-wider flex items-center justify-center gap-1">
                  <span>Verify Rates Now</span>
                  <ArrowRight className="w-2.5 h-2.5" />
                </div>
              </motion.div>

              {/* Floating tags representing target personas */}
              <div className="flex flex-wrap justify-center gap-1 pt-1.5">
                <AnimatePresence>
                  {step >= 0 && (
                    <motion.span
                      key={`${prefix}-persona-0`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-[8px] font-mono bg-zinc-900 text-zinc-300 border border-zinc-800 px-1.5 py-0.5 rounded-full"
                    >
                      🎯 Life Insurance Intent
                    </motion.span>
                  )}
                  {step >= 1 && (
                    <motion.span
                      key={`${prefix}-persona-1`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-[8px] font-mono bg-zinc-900 text-zinc-300 border border-zinc-800 px-1.5 py-0.5 rounded-full"
                    >
                      🏡 Home Improvement
                    </motion.span>
                  )}
                  {step >= 2 && (
                    <motion.span
                      key={`${prefix}-persona-2`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-[8px] font-mono bg-zinc-900 text-zinc-300 border border-zinc-800 px-1.5 py-0.5 rounded-full"
                    >
                      🔑 Mortgage Switcher
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="text-center text-[9px] text-zinc-500 border-t border-zinc-900 pt-2 font-mono uppercase tracking-wide">
              No general clicks • 100% targeted traffic
            </div>
          </div>
        );

      case 'stage2_qualification':
        return (
          <div className="h-full w-full bg-[#09090b] text-white p-3.5 flex flex-col justify-between text-xs font-sans relative overflow-hidden">
            <div className="flex justify-between items-center text-[10px] text-zinc-500 border-b border-zinc-900 pb-2 relative z-10 pt-5 px-1">
              <span className="font-semibold">9:41</span>
              <span className="text-vx-yellow font-mono text-[8px] font-black uppercase tracking-wider">Step {step + 1} of 4</span>
            </div>

            <div className="flex-1 flex flex-col justify-center py-2 relative z-10 text-left">
              <AnimatePresence mode="wait">
                {step === 0 && (
                  <motion.div
                    key={`${prefix}-sq-0`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-3"
                  >
                    <p className="font-bold text-[11px] text-white font-display uppercase tracking-tight">1. Select your target service:</p>
                    <div className="space-y-1.5">
                      <div className="bg-vx-yellow/10 p-2 rounded-xl border border-vx-yellow text-[9px] text-vx-yellow flex justify-between items-center font-bold">
                        <span>Life & Motor Policy Review</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-vx-yellow fill-vx-yellow/10" />
                      </div>
                      <div className="bg-zinc-900/60 p-2 rounded-xl border border-zinc-800 text-[9px] text-zinc-400 flex justify-between items-center">
                        <span>Home Improvement Estimate</span>
                        <div className="w-3 h-3 rounded-full border border-zinc-800"></div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 1 && (
                  <motion.div
                    key={`${prefix}-sq-1`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-3"
                  >
                    <p className="font-bold text-[11px] text-white font-display uppercase tracking-tight">2. Confirm investment timeline:</p>
                    <div className="space-y-1.5">
                      <div className="bg-zinc-900/60 p-2 rounded-xl border border-zinc-800 text-[9px] text-zinc-400 flex justify-between items-center">
                        <span>Looking for next year</span>
                        <div className="w-3 h-3 rounded-full border border-zinc-800"></div>
                      </div>
                      <div className="bg-vx-yellow/10 p-2 rounded-xl border border-vx-yellow text-[9px] text-vx-yellow flex justify-between items-center font-bold">
                        <span>Ready within 30-90 Days</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-vx-yellow fill-vx-yellow/10" />
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key={`${prefix}-sq-2`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-3"
                  >
                    <p className="font-bold text-[11px] text-white font-display uppercase tracking-tight">3. Enter contact phone number:</p>
                    <div className="bg-[#121214] p-2 rounded-xl border border-vx-yellow/40">
                      <span className="text-[10px] text-white font-mono font-bold tracking-wider">+353 (87) 429 ••••</span>
                    </div>
                    <p className="text-[8px] text-zinc-500 font-mono">*One-time PIN authentication active</p>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key={`${prefix}-sq-3`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center space-y-2 py-2"
                  >
                    <div className="w-10 h-10 bg-emerald-500/10 border-2 border-emerald-500 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <p className="font-black text-[10px] text-emerald-400 uppercase tracking-widest font-mono">Verification Passed</p>
                    <p className="text-[9px] text-zinc-400">Prospect verified as direct decision-maker.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="w-full bg-zinc-900 h-1 rounded-full overflow-hidden">
              <div 
                className="bg-vx-yellow h-full transition-all duration-500" 
                style={{ width: `${(step + 1) * 25}%` }}
              ></div>
            </div>
          </div>
        );

      case 'stage3_scoring':
        return (
          <div className="h-full w-full bg-[#08080a] text-white p-3.5 flex flex-col justify-between text-xs font-sans relative overflow-hidden">
            <div className="flex justify-between items-center text-[10px] text-zinc-500 border-b border-zinc-900 pb-2 relative z-10 pt-5 px-1">
              <span className="font-semibold">9:41</span>
              <span className="text-vx-yellow font-mono text-[8px] font-black uppercase tracking-wider">Scoring Engine</span>
            </div>

            <div className="flex-1 flex flex-col justify-center items-center py-2 relative z-10 space-y-3">
              {/* Circular Gauge */}
              <div className="relative w-20 h-20 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="rgba(255, 255, 255, 0.03)"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="#FFD500"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray="251.2"
                    initial={{ strokeDashoffset: 251.2 }}
                    animate={{ strokeDashoffset: 251.2 - (251.2 * 91) / 100 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-base font-black text-vx-yellow font-display leading-none">91%</span>
                  <span className="text-[6px] text-zinc-500 uppercase tracking-widest font-mono mt-0.5">High Intent</span>
                </div>
              </div>

              {/* Ticking Criteria checklist */}
              <div className="w-full space-y-1 text-left bg-[#121214] p-2 rounded-xl border border-zinc-850">
                <div className="flex items-center gap-1.5 text-[8px] font-mono">
                  <Check className="w-3 h-3 text-emerald-400 stroke-[3]" />
                  <span className="text-zinc-300">Budget Confirmed</span>
                </div>
                <div className="flex items-center gap-1.5 text-[8px] font-mono">
                  <Check className="w-3 h-3 text-emerald-400 stroke-[3]" />
                  <span className="text-zinc-300">Timeline Confirmed</span>
                </div>
                <div className="flex items-center gap-1.5 text-[8px] font-mono">
                  <Check className="w-3 h-3 text-emerald-400 stroke-[3]" />
                  <span className="text-zinc-300">Verified Contact Info</span>
                </div>
              </div>
            </div>

            <div className="text-center text-[9px] text-zinc-500 border-t border-zinc-900 pt-2 font-mono uppercase tracking-wide">
              Only high scoring leads are forwarded
            </div>
          </div>
        );

      case 'stage4_routing':
        return (
          <div className="h-full w-full bg-[#09090b] text-white p-3.5 flex flex-col justify-between text-xs font-sans relative overflow-hidden">
            <div className="flex justify-between items-center text-[10px] text-zinc-500 border-b border-zinc-900 pb-2 relative z-10 pt-5 px-1">
              <span className="font-semibold">9:41</span>
              <span className="text-emerald-400 font-mono text-[8px] font-black uppercase tracking-wider">Instant Route</span>
            </div>

            <div className="flex-1 flex flex-col justify-center py-2 relative z-10 space-y-2.5 text-left">
              <div className="bg-[#121214] p-2.5 rounded-xl border border-zinc-800 space-y-1.5 relative overflow-hidden">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[7px] font-mono text-zinc-500 uppercase font-black">LEAD INCOMING</span>
                    <h4 className="font-black text-[10px] text-white uppercase mt-0.5">Insurance / Broker Lead</h4>
                  </div>
                  <span className="bg-vx-yellow/15 border border-vx-yellow/20 text-vx-yellow text-[7px] font-mono font-black px-1 py-0.5 rounded">
                    Score: 94
                  </span>
                </div>
                <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: "100%" }}
                    animate={{ width: "0%" }}
                    transition={{ duration: 8, ease: "linear" }}
                    className="h-full bg-vx-yellow"
                  ></motion.div>
                </div>
                <p className="text-[7px] font-mono text-vx-yellow uppercase tracking-wider font-bold">
                  ⚡ SPEED2LEAD ACTIVE: {step + 5}s remaining
                </p>
              </div>

              {/* Notification banner */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-emerald-500 text-black p-2 rounded-xl flex items-center justify-between shadow-lg"
              >
                <div className="flex items-center gap-1.5">
                  <PhoneCall className="w-3 h-3 animate-bounce stroke-[2.5]" />
                  <div className="text-left">
                    <p className="font-black text-[8px] leading-tight uppercase">CONNECTED LIVE</p>
                    <p className="text-[6px] font-medium leading-none">Bridge completed in 8s flat.</p>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="text-center text-[9px] text-zinc-500 border-t border-zinc-900 pt-2 font-mono uppercase tracking-wide">
              No manual delays • Seconds save leads
            </div>
          </div>
        );

      case 'stage5_delivered':
        return (
          <div className="h-full w-full bg-[#08080a] text-white p-3.5 flex flex-col justify-between text-xs font-sans relative overflow-hidden">
            <div className="flex justify-between items-center text-[10px] text-zinc-500 border-b border-zinc-900 pb-2 relative z-10 pt-5 px-1">
              <span className="font-semibold">9:41</span>
              <span className="text-vx-yellow font-mono text-[8px] font-black uppercase tracking-wider">Ready to Close</span>
            </div>

            <div className="flex-1 flex flex-col justify-center items-center py-2 relative z-10 space-y-3">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 100 }}
                className="w-10 h-10 bg-vx-yellow/15 border-2 border-vx-yellow text-vx-yellow rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(255,213,0,0.15)]"
              >
                <UserCheck className="w-5 h-5" />
              </motion.div>

              <div className="space-y-1.5 text-center">
                <p className="font-black text-[10px] text-white uppercase tracking-wide font-display">Client Booked & Confirmed</p>
                <p className="text-[8px] text-zinc-400">Directly deposited into your CRM with call recordings.</p>
              </div>

              <div className="inline-flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[8px] font-black px-2.5 py-1 rounded-lg uppercase tracking-wider animate-pulse">
                <span>✓ DEAL CLOSED SUCCESSFULLY</span>
              </div>
            </div>

            <div className="text-center text-[9px] text-zinc-500 border-t border-zinc-900 pt-2 font-mono uppercase tracking-wide">
              True marketing partner performance
            </div>
          </div>
        );
    }
  };

  return (
    <div className="relative mx-auto w-[260px] select-none">
      {/* Outer tactile buttons for iPhone 15/16 Pro style mockup */}
      {/* Action Button */}
      <div className="absolute left-[-2.5px] top-[48px] w-[2.5px] h-3.5 bg-[#44444a] rounded-l-[1px] border-r border-black/30 z-10"></div>
      {/* Volume Up Button */}
      <div className="absolute left-[-2.5px] top-[74px] w-[2.5px] h-7.5 bg-[#44444a] rounded-l-[1.5px] border-r border-black/30 z-10"></div>
      {/* Volume Down Button */}
      <div className="absolute left-[-2.5px] top-[108px] w-[2.5px] h-7.5 bg-[#44444a] rounded-l-[1.5px] border-r border-black/30 z-10"></div>
      {/* Side / Power Button */}
      <div className="absolute right-[-2.5px] top-[90px] w-[2.5px] h-12 bg-[#44444a] rounded-r-[1.5px] border-l border-black/30 z-10"></div>

      {/* Main Premium Phone Chassis with Gold/Dark Titanium feel */}
      <div className="w-[260px] h-[435px] bg-[#0c0c0e] rounded-[42px] p-2 border-[5.5px] border-[#252528] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col justify-between relative ring-1 ring-white/10">
        
        {/* Subtle metallic bevel highlight */}
        <div className="absolute inset-0 rounded-[36.5px] border border-white/5 pointer-events-none z-30"></div>
        <div className="absolute inset-0 rounded-[36.5px] border border-vx-yellow/5 pointer-events-none z-30"></div>

        {/* Screen container */}
        <div className="h-[372px] w-full rounded-[30px] overflow-hidden border border-black/90 relative bg-black flex flex-col justify-between shadow-inner">
          
          {/* Symmetrical Screen-embedded iPhone Dynamic Island */}
          <motion.div 
            animate={{
              width: (step === 2 || step === 3) && type === 'speed2lead' ? 104 : 76,
              height: (step === 2 || step === 3) && type === 'speed2lead' ? 22 : 18,
            }}
            transition={{ type: "spring", stiffness: 150, damping: 15 }}
            className="absolute top-2 left-1/2 -translate-x-1/2 bg-black rounded-full z-50 flex items-center justify-between px-2.5 shadow-[0_4px_12px_rgba(0,0,0,0.8)] overflow-hidden"
          >
            {/* Micro Camera Lens Reflection */}
            <div className="w-1.5 h-1.5 rounded-full bg-[#0d0d12] flex items-center justify-center shrink-0">
              <div className="w-[3px] h-[3px] rounded-full bg-[#04041d]" />
            </div>

            {/* Dynamic content during active connecting state */}
            {(step === 2 || step === 3) && type === 'speed2lead' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-1.5 text-[6.5px] font-mono text-vx-yellow font-black uppercase tracking-tight"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Bridging...</span>
              </motion.div>
            ) : (
              /* Green Camera/Mic Sensor Indicator Dot */
              <div className="w-[3px] h-[3px] rounded-full bg-emerald-500 opacity-80 animate-pulse" />
            )}

            {/* Micro Proximity / Light Sensor */}
            <div className="w-1 h-1 rounded-full bg-[#111116] shrink-0" />
          </motion.div>

          {renderContent()}
        </div>
        
        {/* Bottom Dot indicators */}
        <div className="flex justify-center gap-1.5 py-1 z-30 relative bg-[#0c0c0e]">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={`${prefix}-dot-${i}`}
              className={`h-1 rounded-full transition-all duration-300 ${
                step === i ? 'w-4.5 bg-vx-yellow shadow-[0_0_8px_#FFD500]' : 'w-1 bg-zinc-800'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
