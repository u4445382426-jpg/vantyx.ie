import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SectorWrapper from './SectorWrapper';
import MobileMockup from './MobileMockup';
import ClientTestimonials from './ClientTestimonials';
import BookingQuiz from './BookingQuiz';
import TrustIndicators from './TrustIndicators';
import PipelineWorkflow from './PipelineWorkflow';
import PricingSection from './PricingSection';
import AnimatedBanner from './AnimatedBanner';
import { ScrollReveal } from '../hooks/useIntersectionObserver';
import { FAQS } from '../data';
import ScrollProgressBar from './ScrollProgressBar';
import {
  ArrowRight, Play, Check, X, ShieldCheck, Sparkles, Zap, Award, Star, TrendingUp, Users, CheckSquare, Plus, Minus, Info, Search, Globe, Mail,
  CreditCard, Cpu, Megaphone, UserCheck, Database, DollarSign, Terminal, Settings, Server, Calendar, Target, Lock, Bell, Smartphone, Send, MapPin,
  Handshake, Filter, FileSignature, LayoutDashboard, Euro
} from 'lucide-react';

interface HomeTabProps {
  onNavigateToBooking: () => void;
  onNavigateToServices: (service: 'speed2lead' | 'seo-google-ads' | 'meta-ads' | 'email-marketing') => void;
}

// Reusable Animated Underline Component for thick headers (with a beautiful gold underline restored)
function AnimatedUnderline({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block px-1">
      <span className="relative z-10 flashy-gold-text font-extrabold">{children}</span>
      <span className="absolute bottom-1 left-0 w-full h-2 bg-gradient-to-r from-vx-yellow/0 via-vx-yellow/25 to-vx-yellow/0 rounded-full z-0 blur-[1px] animate-pulse" />
    </span>
  );
}

export default function HomeTab({ onNavigateToBooking, onNavigateToServices }: HomeTabProps) {
  // Sector 14 FAQs state
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  // Sector 3 Video interactive toggle
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const toggleFaq = (idx: number) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  return (
    <div className="w-full text-white bg-vx-black overflow-x-hidden relative">
      {/* SECTOR 1 — HERO */}
      <SectorWrapper
        id="hero"
        bgType="black"
        className="py-32 md:py-48"
        videoUrl="https://res.cloudinary.com/diwxs2xe8/video/upload/v1783355546/3672379895-preview_vfqdqg.mp4"
      >
        {/* Sub-glowing lights behind hero copy */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-4xl h-80 bg-vx-yellow/[0.04] rounded-full blur-[160px] pointer-events-none"></div>

        <div className="text-center max-w-4xl mx-auto space-y-10 py-16">
          {/* Centered Hero Logo with adjustable size */}
          <div className="flex justify-center mb-2">
            <img
              src="https://res.cloudinary.com/diwxs2xe8/image/upload/v1781975346/erasebg-transformed_ies8rk.png"
              alt="Vantyx"
              className="h-20 sm:h-28 md:h-36 lg:h-44 w-auto object-contain transition-all duration-500 hover:scale-105 filter drop-shadow-[0_0_20px_rgba(255,213,0,0.15)]"
              referrerPolicy="no-referrer"
            />
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold font-display leading-[1.1] text-white tracking-tight">
            Stop Paying Retainers.<br className="hidden md:inline" /> Pay Only for <AnimatedUnderline>Results.</AnimatedUnderline>
          </h1>

          <p className="text-lg md:text-2xl text-zinc-300 max-w-2xl mx-auto leading-relaxed font-sans font-medium">
            Consistent, qualified buyers delivered directly to your CRM. No monthly retainers. Pay only on delivery.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
            <button
              onClick={onNavigateToBooking}
              className="w-full sm:w-auto bg-vx-yellow text-vx-black hover:bg-white hover:text-vx-black font-black text-xs tracking-widest uppercase py-5 px-10 rounded-2xl hover:scale-105 active:scale-95 hover:-translate-y-0.5 shadow-xl hover:shadow-[0_12px_40px_rgba(255,255,255,0.2)] border-2 border-vx-yellow hover:border-white transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Get Qualified Leads Now</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>
            <a
              href="#what-we-do"
              className="w-full sm:w-auto bg-vx-black-soft hover:bg-vx-black border border-zinc-800 hover:border-vx-yellow text-white font-bold text-xs tracking-widest uppercase py-5 px-10 rounded-2xl transition-all text-center flex items-center justify-center gap-2"
            >
              <span>See How It Works</span>
            </a>
          </div>
        </div>
      </SectorWrapper>

      {/* SECTOR 2 — TRUST INDICATORS */}
      <TrustIndicators />

      {/* SECTOR 4 — PARTNER PRINCIPLES (6 COLUMNS) */}
      <SectorWrapper id="what-we-do" bgType="black" showDivider={true}>
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4 max-w-4xl mx-auto mb-12">
            <ScrollProgressBar />
            <span className="text-xs font-mono uppercase text-vx-yellow tracking-widest bg-vx-yellow/10 px-4 py-1.5 rounded-full border border-vx-yellow/20 inline-block font-black">
              🤝 THE VANTYX PARTNERSHIP DIFFERENCE
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold font-display text-white tracking-tight leading-tight">
              Exclusive Marketing Partnership
            </h1>
            <h2 className="text-lg md:text-xl text-white font-sans max-w-2xl mx-auto leading-relaxed">
              Why we are not just another lead generation company. We only win when you win.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto items-stretch">
            {/* Card 1: WE'RE NOT A LEAD GENERATION COMPANY. WE'RE YOUR MARKETING PARTNER. */}
            <ScrollReveal className="h-full flex flex-col">
              <motion.div 
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                className="bg-[#0f0f11] text-white rounded-[2rem] p-6 border border-zinc-900 shadow-xl relative overflow-hidden group h-full flex flex-col justify-between text-left"
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-vx-yellow to-transparent opacity-60 group-hover:opacity-100 transition-opacity"></div>
                <div className="space-y-4 flex flex-col h-full justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-zinc-900/60 pb-3">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-vx-yellow font-black">
                        Partner Principle 01
                      </span>
                      <Handshake className="w-5 h-5 text-vx-yellow" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-black font-display uppercase tracking-tight text-white leading-tight">
                        We're Your Marketing Partner
                      </h3>
                      <p className="text-xs text-white leading-relaxed font-sans">
                        Unlike agencies selling shared, cold clicks, Vantyx builds dedicated pipelines so every lead is a direct, exclusive response to your business alone.
                      </p>
                    </div>
                  </div>
                  <div className="text-[10px] font-mono text-white uppercase tracking-wider border-t border-zinc-900/60 pt-3 mt-4">
                    Direct Exclusive Response
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>

            {/* Card 2: YOU ONLY PAY FOR REAL LEADS. */}
            <ScrollReveal className="h-full flex flex-col">
              <motion.div 
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                className="bg-[#0f0f11] text-white rounded-[2rem] p-6 border border-zinc-900 shadow-xl relative overflow-hidden group h-full flex flex-col justify-between text-left"
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-vx-yellow to-transparent opacity-60 group-hover:opacity-100 transition-opacity"></div>
                <div className="space-y-4 flex flex-col h-full justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-zinc-900/60 pb-3">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-vx-yellow font-black">
                        Partner Principle 02
                      </span>
                      <Euro className="w-5 h-5 text-vx-yellow" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-black font-display uppercase tracking-tight text-white leading-tight">
                        You Only Pay For Real Leads
                      </h3>
                      <p className="text-xs text-white leading-relaxed font-sans">
                        No setup fees or retainer costs. You pay only for the validated, pre-screened leads delivered. Better quality drives real conversion.
                      </p>
                    </div>
                  </div>
                  <div className="text-[10px] font-mono text-white uppercase tracking-wider border-t border-zinc-900/60 pt-3 mt-4">
                    Zero Setup/Consulting Fees
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>

            {/* Card 3: A PARTNERSHIP, NOT A SUBSCRIPTION. */}
            <ScrollReveal className="h-full flex flex-col">
              <motion.div 
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                className="bg-[#0f0f11] text-white rounded-[2rem] p-6 border border-zinc-900 shadow-xl relative overflow-hidden group h-full flex flex-col justify-between text-left"
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-vx-yellow to-transparent opacity-60 group-hover:opacity-100 transition-opacity"></div>
                <div className="space-y-4 flex flex-col h-full justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-zinc-900/60 pb-3">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-vx-yellow font-black">
                        Partner Principle 03
                      </span>
                      <Users className="w-5 h-5 text-vx-yellow" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-black font-display uppercase tracking-tight text-white leading-tight">
                        A Partnership, Not Subscription
                      </h3>
                      <p className="text-xs text-white leading-relaxed font-sans">
                        We strictly cap our clients per sector to guard market volume. Your campaign data and strategic gains remain fully exclusive.
                      </p>
                    </div>
                  </div>
                  <div className="text-[10px] font-mono text-white uppercase tracking-wider border-t border-zinc-900/60 pt-3 mt-4">
                    Strict Market Exclusivity
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>

            {/* Card 4: EVERY LEAD, TRACKED IN ONE DASHBOARD. */}
            <ScrollReveal className="h-full flex flex-col">
              <motion.div 
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                className="bg-[#0f0f11] text-white rounded-[2rem] p-6 border border-zinc-900 shadow-xl relative overflow-hidden group h-full flex flex-col justify-between text-left"
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-vx-yellow to-transparent opacity-60 group-hover:opacity-100 transition-opacity"></div>
                <div className="space-y-4 flex flex-col h-full justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-zinc-900/60 pb-3">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-vx-yellow font-black">
                        Partner Principle 04
                      </span>
                      <LayoutDashboard className="w-5 h-5 text-vx-yellow" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-black font-display uppercase tracking-tight text-white leading-tight">
                        Tracked In One Dashboard
                      </h3>
                      <p className="text-xs text-white leading-relaxed font-sans">
                        Access a dedicated, real-time tracking portal. Get instant notifications, add customized notes, and monitor pipeline values on the fly.
                      </p>
                    </div>
                  </div>
                  <div className="text-[10px] font-mono text-white uppercase tracking-wider border-t border-zinc-900/60 pt-3 mt-4">
                    Real-time Live Verification
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>

            {/* Card 5: A MODEL BUILT FOR FAST ROI. */}
            <ScrollReveal className="h-full flex flex-col">
              <motion.div 
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                className="bg-[#0f0f11] text-white rounded-[2rem] p-6 border border-zinc-900 shadow-xl relative overflow-hidden group h-full flex flex-col justify-between text-left"
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-vx-yellow to-transparent opacity-60 group-hover:opacity-100 transition-opacity"></div>
                <div className="space-y-4 flex flex-col h-full justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-zinc-900/60 pb-3">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-vx-yellow font-black">
                        Partner Principle 05
                      </span>
                      <TrendingUp className="w-5 h-5 text-vx-yellow" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-black font-display uppercase tracking-tight text-white leading-tight">
                        A Model Built For Fast ROI
                      </h3>
                      <p className="text-xs text-white leading-relaxed font-sans">
                        Predictable pricing models make estimating return simple. Establish your closing ratios and scale up your volume with complete certainty.
                      </p>
                    </div>
                  </div>
                  <div className="text-[10px] font-mono text-white uppercase tracking-wider border-t border-zinc-900/60 pt-3 mt-4">
                    Predictable Scale Curves
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>

            {/* Card 6: START WITH A NO-CONTRACT TRIAL. */}
            <ScrollReveal className="h-full flex flex-col">
              <motion.div 
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                className="bg-[#0f0f11] text-white rounded-[2rem] p-6 border border-zinc-900 shadow-xl relative overflow-hidden group h-full flex flex-col justify-between text-left"
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-vx-yellow to-transparent opacity-60 group-hover:opacity-100 transition-opacity"></div>
                <div className="space-y-4 flex flex-col h-full justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-zinc-900/60 pb-3">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-vx-yellow font-black">
                        Partner Principle 06
                      </span>
                      <FileSignature className="w-5 h-5 text-vx-yellow" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-black font-display uppercase tracking-tight text-white leading-tight">
                        Start With A No-Contract Trial
                      </h3>
                      <p className="text-xs text-white leading-relaxed font-sans">
                        Begin with a flexible, commitment-free trial. After validating lead quality and close rates over 30 days, choose your scale.
                      </p>
                    </div>
                  </div>
                  <div className="text-[10px] font-mono text-white uppercase tracking-wider border-t border-zinc-900/60 pt-3 mt-4">
                    Flexible Performance Testing
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </SectorWrapper>

      <AnimatedBanner />

      {/* SECTOR 5 — THE VANTYX IQ FUNNEL™ */}
      <SectorWrapper id="systems-breakdown" bgType="black">
        <div className="space-y-24">
          <div className="text-center space-y-4 max-w-4xl mx-auto">
            <ScrollProgressBar />
            <span className="text-xs font-mono uppercase text-vx-yellow tracking-widest bg-vx-yellow/10 px-4 py-1.5 rounded-full border border-vx-yellow/20 inline-block font-black">
              ⚡ Our Unique Mechanism — How We Deliver High-Intent Leads
            </span>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold font-display text-white tracking-tight leading-tight">
              The <AnimatedUnderline>Vantyx IQ Funnel™</AnimatedUnderline>
            </h2>
            <p className="text-sm md:text-base text-white font-sans max-w-2xl mx-auto leading-relaxed font-semibold">
              We build custom 5-stage customer acquisition systems that filter out casual browsers and deliver verified decision-makers directly to your CRM.
            </p>
          </div>

          {/* Stage 1 — Precision Traffic */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 lg:order-2">
              <div className="inline-flex items-center gap-2 bg-[#121214] border border-zinc-800 py-1.5 px-3.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-vx-yellow animate-pulse"></span>
                <span className="text-[10px] font-mono text-vx-yellow uppercase tracking-wider font-bold">
                  STAGE 1 — PRECISION TRAFFIC
                </span>
              </div>
              <h3 className="text-2xl md:text-4xl font-black font-display text-white tracking-tight leading-snug uppercase">
                We Don't Chase Traffic. We Target Buyers.
              </h3>
              <p className="text-base md:text-lg text-white leading-relaxed font-sans font-medium">
                Stop paying for empty impressions. We launch hyper-targeted search and social campaigns focused exclusively on active, high-intent buyers in your exact sectors.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-white pt-2 font-mono">
                <li className="flex items-center gap-2 bg-[#0d0d0f] border border-zinc-900/60 p-3 rounded-xl hover:border-vx-yellow/40 hover:-translate-y-1 hover:rotate-1 hover:scale-[1.03] transition-all duration-300 cursor-pointer shadow-md">
                  <Check className="w-4 h-4 text-vx-yellow shrink-0 stroke-[3]" />
                  <span>Buyer intent keyword maps</span>
                </li>
                <li className="flex items-center gap-2 bg-[#0d0d0f] border border-zinc-900/60 p-3 rounded-xl hover:border-vx-yellow/40 hover:-translate-y-1 hover:-rotate-1 hover:scale-[1.03] transition-all duration-300 cursor-pointer shadow-md">
                  <Check className="w-4 h-4 text-vx-yellow shrink-0 stroke-[3]" />
                  <span>Negative keyword exclusion</span>
                </li>
                <li className="flex items-center gap-2 bg-[#0d0d0f] border border-zinc-900/60 p-3 rounded-xl hover:border-vx-yellow/40 hover:-translate-y-1 hover:-rotate-1 hover:scale-[1.03] transition-all duration-300 cursor-pointer shadow-md">
                  <Check className="w-4 h-4 text-vx-yellow shrink-0 stroke-[3]" />
                  <span>High-impact visual creatives</span>
                </li>
                <li className="flex items-center gap-2 bg-[#0d0d0f] border border-zinc-900/60 p-3 rounded-xl hover:border-vx-yellow/40 hover:-translate-y-1 hover:rotate-1 hover:scale-[1.03] transition-all duration-300 cursor-pointer shadow-md">
                  <Check className="w-4 h-4 text-vx-yellow shrink-0 stroke-[3]" />
                  <span>Direct persona match locking</span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-5 lg:order-1 hover:scale-[1.02] transition-transform duration-300">
              <MobileMockup type="stage1_traffic" instanceId="home-stage1" />
            </div>
          </div>

          {/* Divider line */}
          <div className="flashy-gold-divider" />

          {/* Stage 2 — Qualification */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-[#121214] border border-zinc-800 py-1.5 px-3.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-vx-yellow animate-pulse"></span>
                <span className="text-[10px] font-mono text-vx-yellow uppercase tracking-wider font-bold">
                  STAGE 2 — THE QUALIFICATION FUNNEL
                </span>
              </div>
              <h3 className="text-2xl md:text-4xl font-black font-display text-white tracking-tight leading-snug uppercase">
                We Ask Before We Send.
              </h3>
              <p className="text-base md:text-lg text-white leading-relaxed font-sans font-medium">
                A random name and number is not a lead. We design smart interactive quizzes that filter out unqualified enquiries based on budget, timeline, and exact needs.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-white pt-2 font-mono">
                <li className="flex items-center gap-2 bg-[#0d0d0f] border border-zinc-900/60 p-3 rounded-xl hover:border-vx-yellow/40 hover:-translate-y-1 hover:rotate-1 hover:scale-[1.03] transition-all duration-300 cursor-pointer shadow-md">
                  <Check className="w-4 h-4 text-vx-yellow shrink-0 stroke-[3]" />
                  <span>Custom brand quiz pages</span>
                </li>
                <li className="flex items-center gap-2 bg-[#0d0d0f] border border-zinc-900/60 p-3 rounded-xl hover:border-vx-yellow/40 hover:-translate-y-1 hover:-rotate-1 hover:scale-[1.03] transition-all duration-300 cursor-pointer shadow-md">
                  <Check className="w-4 h-4 text-vx-yellow shrink-0 stroke-[3]" />
                  <span>Budget & timeline screening</span>
                </li>
                <li className="flex items-center gap-2 bg-[#0d0d0f] border border-zinc-900/60 p-3 rounded-xl hover:border-vx-yellow/40 hover:-translate-y-1 hover:-rotate-1 hover:scale-[1.03] transition-all duration-300 cursor-pointer shadow-md">
                  <Check className="w-4 h-4 text-vx-yellow shrink-0 stroke-[3]" />
                  <span>Cell number OTP validation</span>
                </li>
                <li className="flex items-center gap-2 bg-[#0d0d0f] border border-zinc-900/60 p-3 rounded-xl hover:border-vx-yellow/40 hover:-translate-y-1 hover:rotate-1 hover:scale-[1.03] transition-all duration-300 cursor-pointer shadow-md">
                  <Check className="w-4 h-4 text-vx-yellow shrink-0 stroke-[3]" />
                  <span>Strict qualification routing</span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-5 hover:scale-[1.02] transition-transform duration-300">
              <MobileMockup type="stage2_qualification" instanceId="home-stage2" />
            </div>
          </div>

          {/* Divider line */}
          <div className="flashy-gold-divider" />

          {/* Stage 3 — Intent Scoring */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 lg:order-2">
              <div className="inline-flex items-center gap-2 bg-[#121214] border border-zinc-800 py-1.5 px-3.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-vx-yellow animate-pulse"></span>
                <span className="text-[10px] font-mono text-vx-yellow uppercase tracking-wider font-bold">
                  STAGE 3 — THE AI INTENT SCORING ENGINE
                </span>
              </div>
              <h3 className="text-2xl md:text-4xl font-black font-display text-white tracking-tight leading-snug uppercase">
                Every Lead Gets a Score Out of 100.
              </h3>
              <p className="text-base md:text-lg text-white leading-relaxed font-sans font-medium">
                Not all leads are created equal. Our proprietary intent engine calculates a dynamic quality score checking decision authority and engagement depth before routing.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-white pt-2 font-mono">
                <li className="flex items-center gap-2 bg-[#0d0d0f] border border-zinc-900/60 p-3 rounded-xl hover:border-vx-yellow/40 hover:-translate-y-1 hover:rotate-1 hover:scale-[1.03] transition-all duration-300 cursor-pointer shadow-md">
                  <Check className="w-4 h-4 text-vx-yellow shrink-0 stroke-[3]" />
                  <span>Multi-point data enrichment</span>
                </li>
                <li className="flex items-center gap-2 bg-[#0d0d0f] border border-zinc-900/60 p-3 rounded-xl hover:border-vx-yellow/40 hover:-translate-y-1 hover:-rotate-1 hover:scale-[1.03] transition-all duration-300 cursor-pointer shadow-md">
                  <Check className="w-4 h-4 text-vx-yellow shrink-0 stroke-[3]" />
                  <span>Authority & decision checks</span>
                </li>
                <li className="flex items-center gap-2 bg-[#0d0d0f] border border-zinc-900/60 p-3 rounded-xl hover:border-vx-yellow/40 hover:-translate-y-1 hover:-rotate-1 hover:scale-[1.03] transition-all duration-300 cursor-pointer shadow-md">
                  <Check className="w-4 h-4 text-vx-yellow shrink-0 stroke-[3]" />
                  <span>High-intent threshold filter</span>
                </li>
                <li className="flex items-center gap-2 bg-[#0d0d0f] border border-zinc-900/60 p-3 rounded-xl hover:border-vx-yellow/40 hover:-translate-y-1 hover:rotate-1 hover:scale-[1.03] transition-all duration-300 cursor-pointer shadow-md">
                  <Check className="w-4 h-4 text-vx-yellow shrink-0 stroke-[3]" />
                  <span>Automatic leads tiering</span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-5 lg:order-1 hover:scale-[1.02] transition-transform duration-300">
              <MobileMockup type="stage3_scoring" instanceId="home-stage3" />
            </div>
          </div>

          {/* Divider line */}
          <div className="flashy-gold-divider" />

          {/* Stage 4 — Instant Routing */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-[#121214] border border-zinc-800 py-1.5 px-3.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-vx-yellow animate-pulse"></span>
                <span className="text-[10px] font-mono text-vx-yellow uppercase tracking-wider font-bold">
                  STAGE 4 — INSTANT ROUTING & DISTRIBUTION
                </span>
              </div>
              <h3 className="text-2xl md:text-4xl font-black font-display text-white tracking-tight leading-snug uppercase">
                Delivered in Seconds, Not Days.
              </h3>
              <p className="text-base md:text-lg text-white leading-relaxed font-sans font-medium">
                Speed is your ultimate competitive edge. The moment a prospect scores as high-intent, we route them instantly to your CRM using sub-second webhooks.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-white pt-2 font-mono">
                <li className="flex items-center gap-2 bg-[#0d0d0f] border border-zinc-900/60 p-3 rounded-xl hover:border-vx-yellow/40 hover:-translate-y-1 hover:rotate-1 hover:scale-[1.03] transition-all duration-300 cursor-pointer shadow-md">
                  <Check className="w-4 h-4 text-vx-yellow shrink-0 stroke-[3]" />
                  <span>8-second lead delivery flat</span>
                </li>
                <li className="flex items-center gap-2 bg-[#0d0d0f] border border-zinc-900/60 p-3 rounded-xl hover:border-vx-yellow/40 hover:-translate-y-1 hover:-rotate-1 hover:scale-[1.03] transition-all duration-300 cursor-pointer shadow-md">
                  <Check className="w-4 h-4 text-vx-yellow shrink-0 stroke-[3]" />
                  <span>Instant SMS & email sequences</span>
                </li>
                <li className="flex items-center gap-2 bg-[#0d0d0f] border border-zinc-900/60 p-3 rounded-xl hover:border-vx-yellow/40 hover:-translate-y-1 hover:-rotate-1 hover:scale-[1.03] transition-all duration-300 cursor-pointer shadow-md">
                  <Check className="w-4 h-4 text-vx-yellow shrink-0 stroke-[3]" />
                  <span>Round-robin team allocation</span>
                </li>
                <li className="flex items-center gap-2 bg-[#0d0d0f] border border-zinc-900/60 p-3 rounded-xl hover:border-vx-yellow/40 hover:-translate-y-1 hover:rotate-1 hover:scale-[1.03] transition-all duration-300 cursor-pointer shadow-md">
                  <Check className="w-4 h-4 text-vx-yellow shrink-0 stroke-[3]" />
                  <span>Direct CRM pipeline injection</span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-5 hover:scale-[1.02] transition-transform duration-300">
              <MobileMockup type="stage4_routing" instanceId="home-stage4" />
            </div>
          </div>

          {/* Divider line */}
          <div className="flashy-gold-divider" />

          {/* Stage 5 — Delivered */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 lg:order-2">
              <div className="inline-flex items-center gap-2 bg-[#121214] border border-zinc-800 py-1.5 px-3.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-vx-yellow animate-pulse"></span>
                <span className="text-[10px] font-mono text-vx-yellow uppercase tracking-wider font-bold">
                  STAGE 5 — DELIVERED & READY TO CLOSE
                </span>
              </div>
              <h3 className="text-2xl md:text-4xl font-black font-display text-white tracking-tight leading-snug uppercase">
                You Talk to People Ready to Say Yes.
              </h3>
              <p className="text-base md:text-lg text-white leading-relaxed font-sans font-medium">
                No cold outreach. Your sales reps receive highly detailed, exclusive buyer profiles containing active budgets, validated timelines, and intent keys before dialing.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-white pt-2 font-mono">
                <li className="flex items-center gap-2 bg-[#0d0d0f] border border-zinc-900/60 p-3 rounded-xl hover:border-vx-yellow/40 hover:-translate-y-1 hover:rotate-1 hover:scale-[1.03] transition-all duration-300 cursor-pointer shadow-md">
                  <Check className="w-4 h-4 text-vx-yellow shrink-0 stroke-[3]" />
                  <span>100% exclusive direct leads</span>
                </li>
                <li className="flex items-center gap-2 bg-[#0d0d0f] border border-zinc-900/60 p-3 rounded-xl hover:border-vx-yellow/40 hover:-translate-y-1 hover:-rotate-1 hover:scale-[1.03] transition-all duration-300 cursor-pointer shadow-md">
                  <Check className="w-4 h-4 text-vx-yellow shrink-0 stroke-[3]" />
                  <span>Enriched profiles in CRM</span>
                </li>
                <li className="flex items-center gap-2 bg-[#0d0d0f] border border-zinc-900/60 p-3 rounded-xl hover:border-vx-yellow/40 hover:-translate-y-1 hover:-rotate-1 hover:scale-[1.03] transition-all duration-300 cursor-pointer shadow-md">
                  <Check className="w-4 h-4 text-vx-yellow shrink-0 stroke-[3]" />
                  <span>Verified buyer contact keys</span>
                </li>
                <li className="flex items-center gap-2 bg-[#0d0d0f] border border-zinc-900/60 p-3 rounded-xl hover:border-vx-yellow/40 hover:-translate-y-1 hover:rotate-1 hover:scale-[1.03] transition-all duration-300 cursor-pointer shadow-md">
                  <Check className="w-4 h-4 text-vx-yellow shrink-0 stroke-[3]" />
                  <span>Direct booking confirmation</span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-5 lg:order-1 hover:scale-[1.02] transition-transform duration-300">
              <MobileMockup type="stage5_delivered" instanceId="home-stage5" />
            </div>
          </div>
        </div>
      </SectorWrapper>

      {/* SECTOR 6 — WHAT TO EXPECT WHEN WORKING WITH US */}
      <SectorWrapper id="timeline" bgType="black">
        <div className="space-y-24 max-w-6xl mx-auto">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <ScrollProgressBar />
            <span className="text-xs font-mono uppercase text-vx-yellow bg-[#0d0d0f] border border-zinc-800 px-3 py-1 rounded-full font-black">
              ⏰ PARTNERSHIP FLOW
            </span>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold font-display text-white tracking-tight leading-tight">
              What to Expect <AnimatedUnderline>When Working With Us</AnimatedUnderline>
            </h2>
            <p className="text-sm md:text-base text-white max-w-2xl mx-auto font-sans leading-relaxed font-semibold">
              We move with absolute speed and technical precision. Here is exactly how we align, configure, and launch your private performance pipeline.
            </p>
          </div>

          <div className="relative py-4 px-2">
            {/* Horizontal Timeline Connector Line for Desktop */}
            <div className="hidden md:block absolute top-[43px] left-12 right-12 h-0.5 bg-zinc-800">
              <div className="h-full bg-vx-yellow w-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
              {/* Step 1 */}
              <div className="bg-[#0f0f11] border border-zinc-900 p-6 rounded-3xl shadow-sm hover:border-vx-yellow hover:shadow-lg hover:scale-[1.03] transition-all duration-300 flex flex-col space-y-5 relative z-10 group">
                <div className="w-14 h-14 rounded-2xl bg-black text-vx-yellow font-bold text-xs font-mono flex flex-col items-center justify-center shadow-md relative z-10 uppercase tracking-wider shrink-0 border border-zinc-800">
                  <span className="text-[11px] text-vx-yellow font-black leading-none mb-1">01</span>
                  <span className="leading-none text-[8px] text-zinc-400">DAYS 1-2</span>
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-white uppercase tracking-wider font-display">1. Profile & Align</h4>
                  <p className="text-xs text-white mt-2 leading-relaxed font-sans font-semibold opacity-95">
                    We map out target buyer personas, select key markets, and build specialized inbound landing channels tailored to your exact offer.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="bg-[#0f0f11] border border-zinc-900 p-6 rounded-3xl shadow-sm hover:border-vx-yellow hover:shadow-lg hover:scale-[1.03] transition-all duration-300 flex flex-col space-y-5 relative z-10 group">
                <div className="w-14 h-14 rounded-2xl bg-black text-vx-yellow font-bold text-xs font-mono flex flex-col items-center justify-center shadow-md relative z-10 uppercase tracking-wider shrink-0 border border-zinc-800">
                  <span className="text-[11px] text-vx-yellow font-black leading-none mb-1">02</span>
                  <span className="leading-none text-[8px] text-zinc-400">DAYS 3-7</span>
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-white uppercase tracking-wider font-display">2. Deploy Systems</h4>
                  <p className="text-xs text-white mt-2 leading-relaxed font-sans font-semibold opacity-95">
                    We fund and launch high-intent search and meta ad pipelines alongside responsive verification screening widgets.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="bg-[#0f0f11] border border-zinc-900 p-6 rounded-3xl shadow-sm hover:border-vx-yellow hover:shadow-lg hover:scale-[1.03] transition-all duration-300 flex flex-col space-y-5 relative z-10 group">
                <div className="w-14 h-14 rounded-2xl bg-black text-vx-yellow font-bold text-xs font-mono flex flex-col items-center justify-center shadow-md relative z-10 uppercase tracking-wider shrink-0 border border-zinc-800">
                  <span className="text-[11px] text-vx-yellow font-black leading-none mb-1">03</span>
                  <span className="leading-none text-[8px] text-zinc-400">DAYS 8-10</span>
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-white uppercase tracking-wider font-display">3. Embed Staffing</h4>
                  <p className="text-xs text-white mt-2 leading-relaxed font-sans font-semibold opacity-95">
                    We train and embed dedicated, live qualification agents into the platform to monitor and schedule incoming leads in real-time.
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="bg-[#0f0f11] border border-zinc-900 p-6 rounded-3xl shadow-sm hover:border-vx-yellow hover:shadow-lg hover:scale-[1.03] transition-all duration-300 flex flex-col space-y-5 relative z-10 group">
                <div className="w-14 h-14 rounded-2xl bg-black text-vx-yellow font-bold text-xs font-mono flex flex-col items-center justify-center shadow-md relative z-10 uppercase tracking-wider shrink-0 border border-zinc-800">
                  <span className="text-[11px] text-vx-yellow font-black leading-none mb-1">04</span>
                  <span className="leading-none text-[8px] text-zinc-400">DAY 10+</span>
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-white uppercase tracking-wider font-display">4. Stream Bookings</h4>
                  <p className="text-xs text-white mt-2 leading-relaxed font-sans font-semibold opacity-95">
                    Fully pre-screened, sales-ready appointments route directly onto your calendar. No retainer costs or management fees.
                  </p>
                </div>
              </div>

              {/* Step 5 */}
              <div className="bg-[#0f0f11] border border-zinc-900 p-6 rounded-3xl shadow-sm hover:border-vx-yellow hover:shadow-lg hover:scale-[1.03] transition-all duration-300 flex flex-col space-y-5 relative z-10 group">
                <div className="w-14 h-14 rounded-2xl bg-black text-vx-yellow font-bold text-xs font-mono flex flex-col items-center justify-center shadow-md relative z-10 uppercase tracking-wider shrink-0 border border-zinc-800">
                  <span className="text-[11px] text-vx-yellow font-black leading-none mb-1">05</span>
                  <span className="leading-none text-[8px] text-zinc-400">ONGOING</span>
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-white uppercase tracking-wider font-display">5. Scale Pipelines</h4>
                  <p className="text-xs text-white mt-2 leading-relaxed font-sans font-semibold opacity-95">
                    Ramp your target qualified volume up or down with zero friction. We shoulder the full marketing overhead and operations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectorWrapper>

      {/* SECTOR 7 — RETAINER VS PAY-PER-LEAD COMPARISON */}
      <SectorWrapper id="comparison" bgType="black">
        <div className="space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <ScrollProgressBar />
            <span className="text-xs font-mono uppercase text-vx-yellow bg-vx-yellow/10 px-3 py-1 rounded-full border border-vx-yellow/20 inline-block font-black">
              🛡️ COMPLETE RISK TRANSFER
            </span>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold font-display text-white tracking-tight leading-tight">
              Retainer Agencies vs Vantyx — <AnimatedUnderline>See the Difference</AnimatedUnderline>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto px-4">
            {/* Retainer Card */}
            <div className="bg-[#111113] border border-zinc-900 p-8 md:p-10 rounded-3xl opacity-80 hover:opacity-100 transition-all duration-300 relative flex flex-col justify-between group">
              <div className="absolute top-6 right-6 w-8 h-8 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center font-bold text-sm border border-red-500/20">
                ✕
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-vx-yellow block mb-2 font-bold">LEGACY AGENCY MODEL</span>
                <h3 className="font-extrabold text-2xl text-white uppercase tracking-tight mb-8 font-display">
                  Retainer Agencies
                </h3>
                <ul className="space-y-5 text-xs md:text-sm text-white font-sans">
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 font-extrabold shrink-0 mt-0.5">✕</span>
                    <span className="leading-relaxed font-medium">Pay flat monthly fees regardless of performance or qualified lead volume.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 font-extrabold shrink-0 mt-0.5">✕</span>
                    <span className="leading-relaxed font-medium">Locked into complex, restrictive 6 to 12 month retainer contracts.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 font-extrabold shrink-0 mt-0.5">✕</span>
                    <span className="leading-relaxed font-medium">Vague impression or click reports with zero pipeline responsibility.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 font-extrabold shrink-0 mt-0.5">✕</span>
                    <span className="leading-relaxed font-medium">Your business bears 100% of the financial and ad-spend risk.</span>
                  </li>
                </ul>
              </div>
              <div className="mt-8 pt-6 border-t border-zinc-900 text-xs text-white font-mono">
                Outcome: High overhead, aligned to agency hours rather than your sales pipeline.
              </div>
            </div>

            {/* Vantyx Card */}
            <div className="bg-[#121214] border-2 border-vx-yellow p-8 md:p-10 rounded-3xl shadow-2xl shadow-vx-yellow/5 relative hover:scale-[1.01] transition-transform duration-300 flex flex-col justify-between overflow-hidden">
              <div className="absolute top-0 right-0 bg-vx-yellow text-vx-black text-[9px] font-mono font-black px-4 py-1.5 rounded-bl-2xl uppercase tracking-wider shadow-sm">
                RECOMMENDED MODEL
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-vx-yellow block mb-2 font-bold">PERFORMANCE PIPELINE MODEL</span>
                <h3 className="font-extrabold text-2xl text-white uppercase tracking-tight mb-8 font-display flex items-center gap-2">
                  <Zap className="w-6 h-6 text-vx-yellow fill-vx-yellow/10" />
                  <span>Vantyx Lead Systems</span>
                </h3>
                <ul className="space-y-5 text-xs md:text-sm text-white font-sans">
                  <li className="flex items-start gap-3">
                    <Check className="text-vx-yellow shrink-0 mt-0.5 w-5 h-5 stroke-[3] bg-vx-yellow/10 rounded p-0.5" />
                    <span className="leading-relaxed font-medium">Pay only for pre-screened, validated leads or shown appointments.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="text-vx-yellow shrink-0 mt-0.5 w-5 h-5 stroke-[3] bg-vx-yellow/10 rounded p-0.5" />
                    <span className="leading-relaxed font-medium">Zero contract locks — backed by our 1-month evaluation guarantee.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="text-vx-yellow shrink-0 mt-0.5 w-5 h-5 stroke-[3] bg-vx-yellow/10 rounded p-0.5" />
                    <span className="leading-relaxed font-medium">Every single prospect verified against AI Intent Qualification rules.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="text-vx-yellow shrink-0 mt-0.5 w-5 h-5 stroke-[3] bg-vx-yellow/10 rounded p-0.5" />
                    <span className="leading-relaxed font-medium">We fund the entire platform risk — if we don't deliver, you don't pay.</span>
                  </li>
                </ul>
              </div>
              <div className="mt-8 pt-6 border-t border-zinc-900 text-xs text-vx-yellow font-mono">
                Outcome: Immediate sales opportunities, directly aligned to cash-flow growth.
              </div>
            </div>
          </div>

          <div className="text-center pt-4">
            <p className="text-sm md:text-base font-bold text-white max-w-xl mx-auto leading-relaxed">
              Retainer agencies profit whether you win or not. <span className="text-vx-yellow">Vantyx only wins when your pipeline wins.</span>
            </p>
          </div>
        </div>
      </SectorWrapper>

      <AnimatedBanner />

      {/* SECTOR 8 — WHO WE TAKE ON AND WHO WE DON'T */}
      <SectorWrapper id="criteria" bgType="black">
        <div className="space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <ScrollProgressBar />
            <span className="text-xs font-mono uppercase text-vx-yellow bg-vx-yellow/10 px-3 py-1 rounded-full border border-vx-yellow/20 inline-block font-black">
              📊 TARGET CRITERIA
            </span>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold font-display text-white tracking-tight leading-tight">
              Who We Take On — <AnimatedUnderline>And Who We Don't</AnimatedUnderline>
            </h2>
            <p className="text-sm md:text-lg text-white max-w-2xl mx-auto font-sans leading-relaxed font-medium">
              To back campaigns with upfront financial risk, we select partners strictly to guarantee conversion alignment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto px-4">
            {/* We Work With */}
            <div className="bg-[#0f0f11] border border-zinc-900 p-8 md:p-10 rounded-3xl hover:border-emerald-500/30 hover:shadow-[0_20px_50px_rgba(16,185,129,0.05)] transition-all duration-300">
              <h3 className="font-extrabold text-lg text-emerald-500 uppercase tracking-wider mb-6 font-display flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
                <span>We Partner With:</span>
              </h3>
              <ul className="space-y-5 text-xs md:text-sm text-white font-sans">
                <li className="flex items-start gap-3">
                  <span className="text-emerald-500 font-extrabold text-base leading-none bg-emerald-950 text-emerald-400 rounded px-1.5 py-0.5 shrink-0 mt-0.5">✓</span>
                  <span className="leading-relaxed font-medium">Mid-to-large market providers with realistic growth objectives and expansion plans.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-500 font-extrabold text-base leading-none bg-emerald-950 text-emerald-400 rounded px-1.5 py-0.5 shrink-0 mt-0.5">✓</span>
                  <span className="leading-relaxed font-medium">AI agencies, high-ticket contractors, or custom software firms.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-500 font-extrabold text-base leading-none bg-emerald-950 text-emerald-400 rounded px-1.5 py-0.5 shrink-0 mt-0.5">✓</span>
                  <span className="leading-relaxed font-medium">Established sales rooms or agents ready to call warm incoming prospects immediately.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-500 font-extrabold text-base leading-none bg-emerald-950 text-emerald-400 rounded px-1.5 py-0.5 shrink-0 mt-0.5">✓</span>
                  <span className="leading-relaxed font-medium">Operations expanding across the UK, USA, Ireland, Germany, and Canada.</span>
                </li>
              </ul>
            </div>

            {/* We Don't Work With */}
            <div className="bg-[#0f0f11] border border-zinc-900 p-8 md:p-10 rounded-3xl hover:border-red-500/30 hover:shadow-[0_20px_50px_rgba(239,68,68,0.03)] transition-all duration-300">
              <h3 className="font-extrabold text-lg text-red-500 uppercase tracking-wider mb-6 font-display flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 shrink-0"></span>
                <span>We Decline:</span>
              </h3>
              <ul className="space-y-5 text-xs md:text-sm text-white font-sans">
                <li className="flex items-start gap-3">
                  <span className="text-red-400 font-extrabold text-base leading-none bg-red-950 text-red-400 rounded px-1.5 py-0.5 shrink-0 mt-0.5">✕</span>
                  <span className="leading-relaxed font-medium">Micro-local service businesses confined to single, low-density zip/postal areas.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-400 font-extrabold text-base leading-none bg-red-950 text-red-400 rounded px-1.5 py-0.5 shrink-0 mt-0.5">✕</span>
                  <span className="leading-relaxed font-medium">Low ticket-value commodities unable to support search marketing campaigns.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-400 font-extrabold text-base leading-none bg-red-950 text-red-400 rounded px-1.5 py-0.5 shrink-0 mt-0.5">✕</span>
                  <span className="leading-relaxed font-medium">Firms with zero lead follow-up, or unable to dial hot pipeline opportunities under 2 hours.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-400 font-extrabold text-base leading-none bg-red-950 text-red-400 rounded px-1.5 py-0.5 shrink-0 mt-0.5">✕</span>
                  <span className="leading-relaxed font-medium">Firms looking for overnight miracles rather than structured systematic scale.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </SectorWrapper>

      {/* SECTOR 10 — OUR PROCESS */}
      <SectorWrapper id="process" bgType="black">
        <ScrollReveal className="space-y-16 max-w-6xl mx-auto">
          <div className="text-center space-y-4 max-w-4xl mx-auto">
            <ScrollProgressBar />
            <span className="text-xs font-mono uppercase text-vx-yellow bg-vx-yellow/10 px-3 py-1 rounded-full border border-vx-yellow/20 inline-block font-black">
              🛠️ SYSTEM INTEGRATION PATHWAY
            </span>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold font-display text-white tracking-tight leading-tight">
              Our Process — <AnimatedUnderline>Simple, Direct, Effective</AnimatedUnderline>
            </h2>
            <p className="text-sm md:text-base text-white font-sans leading-relaxed font-semibold max-w-3xl mx-auto">
              We eliminate complex agencies, lengthy meetings, and bloated retainer locks. Here is our direct roadmap to launching your exclusive pipeline.
            </p>
          </div>

          {/* Horizontal interactive timeline component */}
          <div className="relative w-full px-4 lg:py-4">
            {/* Horizontal line behind elements on desktop */}
            <div className="absolute top-[80px] left-[12%] right-[12%] h-[2px] bg-zinc-900 hidden lg:block z-0 pointer-events-none">
              <div className="w-full h-full bg-gradient-to-r from-vx-yellow via-vx-yellow-dark to-vx-yellow/20" />
            </div>

            {/* Desktop Horizontal row with flex-grow on hover */}
            <div className="hidden lg:flex lg:flex-row lg:items-stretch lg:gap-5 min-h-[380px] relative z-10">
              {[
                {
                  num: "01",
                  badge: "START",
                  title: "1. Define Target",
                  desc: "Specify your precise target criteria, desired monthly lead volume, and geographic geofencing boundaries.",
                  icon: Target,
                  time: "Day 1 — Hour 0",
                  details: [
                    "Choose target B2B sector filters",
                    "Configure localized map boundaries",
                    "Establish initial lead capacity rules"
                  ]
                },
                {
                  num: "02",
                  badge: "ALIGN",
                  title: "2. Lock Exclusivity",
                  desc: "We lock exclusive territory protections so zero competing campaigns run in your category.",
                  icon: ShieldCheck,
                  time: "Day 1 — Hour 2",
                  details: [
                    "100% exclusive territory claim",
                    "No overlapping ad campaigns",
                    "Risk-free pay-per-lead agreement"
                  ]
                },
                {
                  num: "03",
                  badge: "BUILD",
                  title: "3. CRM & Funnel Setup",
                  desc: "We program custom multi-step screening pages and link direct real-time webhooks.",
                  icon: Cpu,
                  time: "Day 1 — Hour 12",
                  details: [
                    "Design custom qualification questions",
                    "Establish instant CRM webhook sync",
                    "Configure direct Slack/Email alert systems"
                  ]
                },
                {
                  num: "04",
                  badge: "LAUNCH",
                  title: "4. Live Lead Delivery",
                  desc: "Pre-screened leads and direct booked appointments stream instantly to your sales reps.",
                  icon: Calendar,
                  time: "Day 1 — Hour 18+",
                  details: [
                    "Automated appointment setting active",
                    "Full qualification transcript sync",
                    "Live inbound pipeline acceleration"
                  ]
                }
              ].map((step, idx) => {
                const IconComp = step.icon;
                return (
                  <div
                    key={`proc-desc-${idx}`}
                    className="flex-1 hover:flex-[1.6] bg-[#0f0f11] border border-zinc-900 p-7 rounded-[2.5rem] relative flex flex-col justify-between group transition-all duration-500 ease-out shadow-sm hover:shadow-xl hover:border-vx-yellow/80 hover:-translate-y-1 overflow-hidden"
                  >
                    {/* Glowing Accent Ring on Hover */}
                    <div className="absolute -inset-1 bg-gradient-to-br from-vx-yellow/0 to-vx-yellow/[0.04] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                    <div className="space-y-5 relative z-10">
                      {/* Top Header Row with Icon and Number */}
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 rounded-2xl bg-black text-vx-yellow flex items-center justify-center font-bold text-xs font-mono shadow-md border border-zinc-800 group-hover:bg-vx-yellow group-hover:text-vx-black group-hover:border-vx-yellow transition-all duration-300">
                          <IconComp className="w-5 h-5 stroke-[2.5]" />
                        </div>
                        <span className="text-4xl font-black font-display text-zinc-800 group-hover:text-vx-yellow/20 transition-colors duration-500 font-mono select-none">
                          {step.num}
                        </span>
                      </div>

                      {/* Content Area */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] font-mono font-bold bg-zinc-900 text-white px-2 py-0.5 rounded-full uppercase tracking-wider group-hover:bg-vx-yellow/10 group-hover:text-vx-yellow transition-all duration-300">
                            {step.badge}
                          </span>
                          <span className="text-[9px] font-mono text-white font-bold uppercase tracking-wide">
                            {step.time}
                          </span>
                        </div>
                        <h4 className="font-extrabold text-base text-white uppercase tracking-wider font-display group-hover:text-vx-yellow transition-colors duration-300">
                          {step.title}
                        </h4>
                        <p className="text-xs text-white leading-relaxed font-sans font-semibold opacity-95">
                          {step.desc}
                        </p>
                      </div>
                    </div>

                    {/* Expand on Hover specific integration details */}
                    <div className="mt-4 pt-4 border-t border-zinc-900 opacity-0 max-h-0 pointer-events-none group-hover:opacity-100 group-hover:max-h-[150px] group-hover:pointer-events-auto transition-all duration-500 ease-out overflow-hidden relative z-10">
                      <div className="space-y-2 text-left">
                        <span className="text-[9px] font-mono uppercase tracking-widest text-vx-yellow font-extrabold block">
                          SYSTEM INTEGRATION LAYER:
                        </span>
                        <div className="space-y-1.5">
                          {step.details.map((detail, dIdx) => (
                            <div key={`proc-desc-detail-${idx}-${dIdx}`} className="flex items-center gap-2 text-[11px] font-sans font-bold text-white">
                              <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                              <span>{detail}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile/Tablet Fallback Layout (No row flex hover, clean expanded state) */}
            <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
              {[
                {
                  num: "01",
                  badge: "START",
                  title: "1. Define Target",
                  desc: "Specify your precise target criteria, desired monthly lead volume, and geographic geofencing boundaries.",
                  icon: Target,
                  time: "Day 1 — Hour 0",
                  details: [
                    "Choose target B2B sector filters",
                    "Configure localized map boundaries",
                    "Establish initial lead capacity rules"
                  ]
                },
                {
                  num: "02",
                  badge: "ALIGN",
                  title: "2. Lock Exclusivity",
                  desc: "We lock exclusive territory protections so zero competing campaigns run in your category.",
                  icon: ShieldCheck,
                  time: "Day 1 — Hour 2",
                  details: [
                    "100% exclusive territory claim",
                    "No overlapping ad campaigns",
                    "Risk-free pay-per-lead agreement"
                  ]
                },
                {
                  num: "03",
                  badge: "BUILD",
                  title: "3. CRM & Funnel Setup",
                  desc: "We program custom multi-step screening pages and link direct real-time webhooks.",
                  icon: Cpu,
                  time: "Day 1 — Hour 12",
                  details: [
                    "Design custom qualification questions",
                    "Establish instant CRM webhook sync",
                    "Configure direct Slack/Email alert systems"
                  ]
                },
                {
                  num: "04",
                  badge: "LAUNCH",
                  title: "4. Live Lead Delivery",
                  desc: "Pre-screened leads and direct booked appointments stream instantly to your sales reps.",
                  icon: Calendar,
                  time: "Day 1 — Hour 18+",
                  details: [
                    "Automated appointment setting active",
                    "Full qualification transcript sync",
                    "Live inbound pipeline acceleration"
                  ]
                }
              ].map((step, idx) => {
                const IconComp = step.icon;
                return (
                  <div
                    key={`proc-mob-${idx}`}
                    className="bg-[#0f0f11] border border-zinc-900 p-6 rounded-3xl relative flex flex-col justify-between space-y-4 shadow-sm hover:border-vx-yellow/50"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-xl bg-black text-vx-yellow flex items-center justify-center font-bold text-xs font-mono border border-zinc-800">
                          <IconComp className="w-4 h-4 stroke-[2]" />
                        </div>
                        <span className="text-2xl font-black font-display text-zinc-800 font-mono">
                          {step.num}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[8px] font-mono font-bold bg-zinc-900 text-white px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                            {step.badge}
                          </span>
                          <span className="text-[8px] font-mono text-white font-bold uppercase tracking-wide">
                            {step.time}
                          </span>
                        </div>
                        <h4 className="font-extrabold text-sm text-white uppercase tracking-wider font-display">
                          {step.title}
                        </h4>
                        <p className="text-xs text-white leading-relaxed font-sans font-semibold opacity-95">
                          {step.desc}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-zinc-900">
                      <div className="space-y-1.5">
                        {step.details.map((detail, dIdx) => (
                          <div key={`proc-mob-detail-${idx}-${dIdx}`} className="flex items-center gap-1.5 text-[10px] font-sans font-bold text-white">
                            <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            <span>{detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </SectorWrapper>

      {/* SECTOR 11 — PRICING (DYNAMIC INTERACTIVE MODEL) */}
      <SectorWrapper id="pricing" bgType="black">
        <ScrollReveal className="space-y-16">
          <div className="text-center space-y-4 max-w-4xl mx-auto">
            <ScrollProgressBar />
            <span className="text-xs font-mono uppercase text-vx-yellow bg-vx-yellow/10 px-3 py-1 rounded-full border border-vx-yellow/20 inline-block font-black">
              💰 EXCLUSIVE PERFORMANCE PLANS
            </span>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black font-display text-white tracking-tight leading-tight uppercase">
              Simple Pricing. <AnimatedUnderline>Pay Only for Results.</AnimatedUnderline>
            </h2>
            <p className="text-xl md:text-2xl text-zinc-300 font-sans leading-relaxed max-w-3xl mx-auto font-semibold">
              Both performance plans deliver our full 4-Engine acquisition framework. Choose the structure that matches your sales workflow.
            </p>
          </div>

          <PricingSection onNavigateToBooking={onNavigateToBooking} />

          <p className="text-center text-xs text-zinc-500 font-mono max-w-xl mx-auto leading-relaxed pt-4">
            Specific rates vary depending on your industry sector, geographic coverage, and target volume parameters. Submit a partnership request below to get an instant custom quote.
          </p>
        </ScrollReveal>
      </SectorWrapper>

      {/* SECTOR 13 — WHAT OUR CLIENTS SAY */}
      <SectorWrapper id="testimonials" bgType="black">
        <div className="space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <ScrollProgressBar />
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold font-display text-white tracking-tight leading-tight">
              What Our Clients Say <AnimatedUnderline>About Us</AnimatedUnderline>
            </h2>
            <p className="text-sm md:text-lg text-white font-sans leading-relaxed">
              Real results from corporate contracting, solar, and insurance providers running Vantyx systems.
            </p>
          </div>

          <ClientTestimonials />
        </div>
      </SectorWrapper>

      {/* SECTOR 14 — FAQ */}
      <SectorWrapper id="faq" bgType="black">
        <div className="space-y-16 max-w-4xl mx-auto">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <ScrollProgressBar />
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold font-display text-white tracking-tight leading-tight">
              Frequently Asked <AnimatedUnderline>Questions</AnimatedUnderline>
            </h2>
            <p className="text-sm md:text-lg text-white font-sans leading-relaxed">
              Transparent, straightforward answers on our pay-per-lead system mechanics, territory locks, and quality controls.
            </p>
          </div>

          <div className="space-y-4 pt-6">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={`faq-${idx}-${faq.question.slice(0, 15).replace(/\s+/g, '-').toLowerCase()}`}
                  className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? 'bg-[#111113] border-vx-yellow shadow-[0_12px_30px_rgba(255,213,0,0.06)] border-l-4 border-l-vx-yellow translate-x-1'
                      : 'bg-[#0f0f11] border-zinc-900 hover:bg-[#111113] hover:border-zinc-800'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full text-left p-6 flex justify-between items-center text-sm md:text-base font-black text-white hover:text-vx-yellow transition-colors focus:outline-none cursor-pointer"
                  >
                    <span className="pr-4 leading-snug">{faq.question}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 90 : 0 }}
                      transition={{ duration: 0.2 }}
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ml-4 shadow-sm border transition-colors ${
                        isOpen ? 'bg-vx-yellow text-vx-black border-vx-yellow' : 'bg-black text-white border-zinc-900'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4 stroke-[3]" />
                      ) : (
                        <Plus className="w-4 h-4 stroke-[3]" />
                      )}
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial="collapsed"
                        animate="open"
                        exit="collapsed"
                        variants={{
                          open: { opacity: 1, height: "auto" },
                          collapsed: { opacity: 0, height: 0 }
                        }}
                        transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-2 text-xs md:text-sm text-white leading-relaxed font-sans border-t border-zinc-900 bg-zinc-950/40">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </SectorWrapper>

      {/* SECTOR 15 — BOOKING SECTOR */}
      <SectorWrapper id="booking-section" bgType="black" hasYellowStreak={true}>
        <div className="space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <ScrollProgressBar />
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold font-display text-white tracking-tight leading-tight">
              Let's See If We're <AnimatedUnderline>A Good Fit</AnimatedUnderline>
            </h2>
            <p className="text-sm md:text-lg text-white font-sans leading-relaxed">
              Answer a few quick questions—takes under 60 seconds—to check reservation availability if you qualify.
            </p>
          </div>

          <BookingQuiz />
        </div>
      </SectorWrapper>
    </div>
  );
}
