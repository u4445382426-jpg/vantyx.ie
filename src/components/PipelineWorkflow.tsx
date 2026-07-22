import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, Target, Settings, Users, Database, UserCheck, ShieldCheck, Zap, 
  Play, Pause, CheckCircle2, ChevronRight, RefreshCw
} from 'lucide-react';

interface WorkflowStep {
  number: string;
  title: string;
  shortTitle: string;
  icon: React.ComponentType<any>;
  description: string;
  actions: string[];
  input: string;
  output: string;
}

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Discover Offer',
    shortTitle: 'Discover Offer',
    icon: Search,
    description: 'We deconstruct your core offering to isolate high-margin vectors, optimizing unit economics and structure for zero setup risk.',
    actions: [
      'Map lifetime contract value and sales cycles',
      'Optimize service packaging for high-ticket positioning',
      'Define clear unit economics and margin targets'
    ],
    input: 'Unstructured service offer',
    output: 'Optimized high-ticket offer architecture'
  },
  {
    number: '02',
    title: 'Create Target ICP',
    shortTitle: 'Create Target ICP',
    icon: Target,
    description: 'We build custom databases to zero in on decision-makers who have both the direct pain point and budget for your solution.',
    actions: [
      'Profile exact buyer personas and company roles',
      'Filter prospects by size, funding, and tech stack',
      'Isolate direct decision-maker contact details'
    ],
    input: 'Industry description',
    output: 'Validated target account contacts list'
  },
  {
    number: '03',
    title: 'Set Up Systems',
    shortTitle: 'Set Up Systems',
    icon: Settings,
    description: 'We deploy custom cold outreach channels alongside paid search campaigns to capture both active searchers and outbound targets.',
    actions: [
      'Warm up high-reputation outreach domains',
      'Configure search campaigns for active buyer intents',
      'Optimize direct conversion tunnels to your scheduler'
    ],
    input: 'Empty marketing channels',
    output: 'Synchronized inbound and outbound systems'
  },
  {
    number: '04',
    title: 'Onboard Team',
    shortTitle: 'Onboard Team',
    icon: Users,
    description: 'We recruit, screen, and embed pre-trained appointment setters, contract closers, and assistants into your CRM with zero overhead.',
    actions: [
      'Embed active appointment setters in your CRM',
      'Deploy professional closers to manage demonstrations',
      'Train backend assistants to sync calendars and tasks'
    ],
    input: 'Unstaffed sales pipelines',
    output: 'Embedded human sales infrastructure'
  },
  {
    number: '05',
    title: 'Generate Leads',
    shortTitle: 'Generate Leads',
    icon: Database,
    description: 'We stream verified leads into your pipelines, filtering out unqualified traffic and poor budget matches automatically.',
    actions: [
      'Stream verified inbound and outbound leads daily',
      'Filter prospects using strict-criteria questionnaires',
      'Deliver warm-intent leads directly to active queues'
    ],
    input: 'Raw traffic or database contacts',
    output: 'Verified, high-intent buyer leads'
  },
  {
    number: '06',
    title: 'Appointment Setter',
    shortTitle: 'Appointment Setter',
    icon: UserCheck,
    description: 'Your embedded appointment setters respond to new leads instantly, qualifying authority and securing calendar bookings.',
    actions: [
      'Deploy rapid responses to incoming inquiries',
      'Qualify prospect authority via SMS and email',
      'Book warm discovery calls directly onto your schedule'
    ],
    input: 'Pre-qualified leads queue',
    output: 'Confirmed calendar bookings'
  },
  {
    number: '07',
    title: 'Closer',
    shortTitle: 'Closer',
    icon: ShieldCheck,
    description: 'Your embedded sales closers lead demonstrations, manage contract discussions, and secure signed service agreements.',
    actions: [
      'Conduct professional high-ticket consultations',
      'Resolve pricing and contract structure objections',
      'Secure signed service agreements and initial deposits'
    ],
    input: 'Booked calendar events',
    output: 'Closed-won contracts and revenue'
  },
  {
    number: '08',
    title: 'Onboarding',
    shortTitle: 'Onboarding',
    icon: Zap,
    description: 'The operations hand-off triggers instantly, delivering a premium kickoff and seamless customer experience.',
    actions: [
      'Trigger automated kickoff and hand-off procedures',
      'Deliver client onboarding packs and intake briefs',
      'Initiate client delivery and contract execution'
    ],
    input: 'Signed contract and initial payment',
    output: 'Fully onboarded, active high-ticket client'
  }
];

export default function PipelineWorkflow() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(true);
  const stepIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isSimulating) {
      stepIntervalRef.current = setInterval(() => {
        setActiveStep((prev) => (prev + 1) % WORKFLOW_STEPS.length);
      }, 7500); // 7.5 seconds per step for snappy feel
    } else {
      if (stepIntervalRef.current) clearInterval(stepIntervalRef.current);
    }

    return () => {
      if (stepIntervalRef.current) clearInterval(stepIntervalRef.current);
    };
  }, [isSimulating]);

  const CurrentIcon = WORKFLOW_STEPS[activeStep].icon;

  return (
    <div className="bg-[#08080a] border border-zinc-900 rounded-[2.5rem] p-6 md:p-10 lg:p-12 relative overflow-hidden shadow-2xl">
      {/* Background glow */}
      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-vx-yellow/[0.01] rounded-full blur-[120px] pointer-events-none"></div>

      <div className="space-y-8">
        {/* Header Control Panel */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-900 pb-6">
          <div className="space-y-2 text-left">
            <span className="text-[10px] font-mono uppercase text-vx-yellow bg-vx-yellow/10 border border-vx-yellow/20 px-3 py-1 rounded-full font-black tracking-widest inline-block">
              ⚡ SYSTEM PROCESS PIPELINE
            </span>
            <h3 className="text-2xl md:text-3xl font-black font-display text-white uppercase tracking-tight">
              Blueprint Execution Loop
            </h3>
            <p className="text-xs text-zinc-400 font-sans max-w-xl">
              Track the exact flow of our end-to-end performance partnership from initial offer deconstruction to successful client onboarding.
            </p>
          </div>

          {/* Simulation Toggle Controls */}
          <div className="flex items-center gap-3 self-start md:self-auto">
            <button
              onClick={() => setIsSimulating(!isSimulating)}
              className={`px-4 py-2 rounded-xl text-[11px] font-mono font-bold flex items-center gap-2 border transition-all cursor-pointer ${
                isSimulating 
                  ? 'bg-vx-yellow/10 text-vx-yellow border-vx-yellow/25 hover:bg-vx-yellow/20' 
                  : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
              }`}
            >
              {isSimulating ? (
                <>
                  <Pause className="w-3.5 h-3.5 fill-vx-yellow" />
                  <span>PAUSE STREAM</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-zinc-400" />
                  <span>PLAY STREAM</span>
                </>
              )}
            </button>
            <button
              onClick={() => {
                setIsSimulating(false);
                setActiveStep((prev) => (prev + 1) % WORKFLOW_STEPS.length);
              }}
              className="p-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white rounded-xl transition-all cursor-pointer"
              title="Next Step"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 8-Step Pipeline Diagram Map */}
        <div className="relative">
          {/* Connecting Line (Desktop only) */}
          <div className="absolute top-10 left-8 right-8 h-0.5 bg-zinc-900 hidden lg:block z-0">
            <motion.div 
              className="h-full bg-vx-yellow"
              style={{ originX: 0 }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: (activeStep / (WORKFLOW_STEPS.length - 1)) }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            />
          </div>

          {/* Scrolling horizontal container */}
          <div className="overflow-x-auto pb-4 scrollbar-none relative z-10">
            <div className="flex lg:grid lg:grid-cols-8 gap-4 lg:gap-2 min-w-[950px] lg:min-w-0 px-2">
              {WORKFLOW_STEPS.map((step, idx) => {
                const isActive = activeStep === idx;
                const isPassed = idx < activeStep;
                const StepIcon = step.icon;

                return (
                  <button
                    key={step.number}
                    onClick={() => {
                      setIsSimulating(false);
                      setActiveStep(idx);
                    }}
                    className={`flex-1 flex flex-col items-center text-center p-3 rounded-2xl border transition-all cursor-pointer duration-300 relative group select-none ${
                      isActive 
                        ? 'bg-zinc-950/80 border-vx-yellow shadow-lg shadow-vx-yellow/[0.03] scale-[1.02]' 
                        : isPassed
                          ? 'bg-transparent border-zinc-800/60 hover:border-zinc-700'
                          : 'bg-transparent border-zinc-900 hover:border-zinc-800'
                    }`}
                  >
                    {/* Step circle node */}
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center border-2 mb-3.5 transition-all duration-300 relative z-10 ${
                      isActive 
                        ? 'bg-vx-yellow border-vx-yellow text-vx-black shadow-[0_0_20px_rgba(229,193,88,0.3)] scale-110' 
                        : isPassed
                          ? 'bg-vx-yellow/10 border-vx-yellow/50 text-vx-yellow'
                          : 'bg-zinc-950 border-zinc-800 text-zinc-500 group-hover:border-zinc-600 group-hover:text-zinc-300'
                    }`}>
                      <StepIcon className="w-5 h-5 stroke-[2]" />
                      
                      {/* Step index badge */}
                      <span className={`absolute -top-1 -right-1 text-[8px] font-mono font-black px-1.5 py-0.5 rounded-full ${
                        isActive ? 'bg-black text-vx-yellow' : 'bg-zinc-800 text-zinc-400'
                      }`}>
                        {step.number}
                      </span>
                    </div>

                    {/* Step Title Label */}
                    <span className={`text-[11px] font-display font-black uppercase tracking-wider block leading-tight transition-colors duration-300 ${
                      isActive ? 'text-vx-yellow' : 'text-zinc-400 group-hover:text-zinc-200'
                    }`}>
                      {step.shortTitle}
                    </span>
                    
                    {/* Micro indicators below labels */}
                    <div className="mt-2 flex items-center justify-center">
                      {isPassed ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-vx-yellow" />
                      ) : isActive ? (
                        <span className="w-1.5 h-1.5 rounded-full bg-vx-yellow animate-ping" />
                      ) : (
                        <span className="w-1 h-1 rounded-full bg-zinc-800" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Detailed Info Card Panel (Spacious, modern layout) */}
        <div className="bg-[#0c0c0f] border border-zinc-900 rounded-2xl p-6 md:p-8 text-left relative overflow-hidden">
          <div className="absolute top-0 left-0 w-44 h-44 bg-vx-yellow/[0.01] rounded-full blur-[50px] pointer-events-none"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* Column 1: Step Info & Input/Output */}
            <div className="space-y-6">
              <div className="space-y-3">
                {/* Step indicator metadata */}
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-vx-yellow bg-vx-yellow/15 border border-vx-yellow/20 px-2 py-0.5 rounded font-black">
                    STEP {WORKFLOW_STEPS[activeStep].number}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-zinc-700" />
                  <span className="text-[10px] font-mono text-zinc-500 uppercase font-black">
                    Active Stage
                  </span>
                </div>

                {/* Step Main Title & Narrative */}
                <h4 className="text-xl md:text-2xl font-black font-display text-white uppercase tracking-tight">
                  {WORKFLOW_STEPS[activeStep].title}
                </h4>
                <p className="text-xs md:text-sm text-zinc-400 leading-relaxed font-sans">
                  {WORKFLOW_STEPS[activeStep].description}
                </p>
              </div>

              {/* Stage input/output mapping */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-900/60 font-mono text-[10px]">
                <div className="bg-zinc-950/80 border border-zinc-900/60 p-3 rounded-xl">
                  <span className="text-zinc-600 block mb-1 uppercase font-bold">STAGE INPUT</span>
                  <span className="text-zinc-400 leading-tight block">{WORKFLOW_STEPS[activeStep].input}</span>
                </div>
                <div className="bg-zinc-950/80 border border-zinc-900/60 p-3 rounded-xl">
                  <span className="text-vx-yellow block mb-1 uppercase font-bold">STAGE OUTPUT</span>
                  <span className="text-white leading-tight block font-bold">{WORKFLOW_STEPS[activeStep].output}</span>
                </div>
              </div>
            </div>

            {/* Column 2: Deliverables Checklist */}
            <div className="space-y-4 md:border-l md:border-zinc-900/80 md:pl-8 h-full flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block font-bold">
                  Core Deliverables
                </span>
                <div className="space-y-3">
                  {WORKFLOW_STEPS[activeStep].actions.map((act, i) => (
                    <div key={`pipeline-action-${activeStep}-${i}`} className="flex items-start gap-3 text-xs text-zinc-300">
                      <span className="w-5 h-5 rounded bg-vx-yellow/10 border border-vx-yellow/20 text-vx-yellow flex items-center justify-center font-mono font-bold shrink-0 text-[10px] mt-0.5">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{act}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
