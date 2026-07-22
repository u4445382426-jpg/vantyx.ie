import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, ArrowRight, ArrowLeft, Calendar, Mail, Phone, 
  Users, ShieldCheck, AlertTriangle, Sparkles, 
  CheckCircle2, Clock, Building, Coins, Target,
  ArrowUpRight, Building2, Flame, HelpCircle
} from 'lucide-react';

export default function BookingQuiz() {
  const [step, setStep] = useState(1);
  const [industry, setIndustry] = useState('');
  const [budget, setBudget] = useState('');
  const [leadVolume, setLeadVolume] = useState('30-50');
  const [modelType, setModelType] = useState('PPSA');
  
  // Contact details
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  
  // Interaction/Validation state
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  // Calendar scheduling
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  
  // Completion states
  const [isBooked, setIsBooked] = useState(false);
  const [isWaitlisted, setIsWaitlisted] = useState(false);
  
  // Next 5 business days list
  const [dates, setDates] = useState<{ day: string; num: string; full: string; slotsLeft: number }[]>([]);

  // Calculate real next 5 business days starting tomorrow
  useEffect(() => {
    const list = [];
    let current = new Date();
    const daysName = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const monthsName = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    let count = 0;
    while (count < 5) {
      current.setDate(current.getDate() + 1);
      const dayOfWeek = current.getDay();
      if (dayOfWeek !== 0 && dayOfWeek !== 6) { // Skip weekends
        // Generate pseudo-random available slot count between 2 and 4 for high urgency
        const slotsLeft = Math.floor(Math.random() * 3) + 2;
        list.push({
          day: daysName[dayOfWeek],
          num: current.getDate().toString(),
          full: `${daysName[dayOfWeek]}, ${monthsName[current.getMonth()]} ${current.getDate()}`,
          slotsLeft
        });
        count++;
      }
    }
    setDates(list);
  }, []);

  // Check if lead qualifies for live booking
  const isQualified = () => {
    return budget !== 'Under €1k' && industry !== 'Other';
  };

  // Form field validations
  const validateField = (name: string, value: string) => {
    let errorMsg = '';
    if (!value.trim()) {
      errorMsg = 'This field is required';
    } else if (name === 'contactEmail') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        errorMsg = 'Please enter a valid corporate email address';
      }
    } else if (name === 'contactPhone') {
      // Basic phone check
      const digits = value.replace(/\D/g, '');
      if (digits.length < 7) {
        errorMsg = 'Please enter a valid direct phone number';
      }
    }
    
    setErrors(prev => {
      const copy = { ...prev };
      if (errorMsg) {
        copy[name] = errorMsg;
      } else {
        delete copy[name];
      }
      return copy;
    });
    return !errorMsg;
  };

  const validateStep4 = () => {
    const newErrors: Record<string, string> = {};
    
    if (!companyName.trim()) {
      newErrors.companyName = 'Company name is required';
    }
    if (!contactName.trim()) {
      newErrors.contactName = 'Full name is required';
    }
    if (!contactEmail.trim()) {
      newErrors.contactEmail = 'Corporate email is required';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(contactEmail)) {
        newErrors.contactEmail = 'Please enter a valid corporate email address';
      }
    }
    if (!contactPhone.trim()) {
      newErrors.contactPhone = 'Phone number is required';
    } else {
      const digits = contactPhone.replace(/\D/g, '');
      if (digits.length < 7) {
        newErrors.contactPhone = 'Please enter a valid direct phone number';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 4) {
      if (!validateStep4()) return;
      
      if (isQualified()) {
        setStep(5);
      } else {
        // Direct routing to waitlist submission
        setIsWaitlisted(true);
      }
    } else if (step < 5) {
      setStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(prev => prev - 1);
    }
  };

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedDate && selectedTime && contactName && contactEmail && contactPhone && companyName) {
      setIsBooked(true);
    }
  };

  const times = ['09:30 AM', '11:00 AM', '02:30 PM', '04:00 PM'];
  const progressPercentage = (step / 5) * 100;

  // Industry configs with descriptions and icons
  const industries = [
    { name: 'Construction & Engineering', desc: 'Commercial contracting, solar, civil & industrial upgrades' },
    { name: 'Home Improvement & Solar', desc: 'Residential solar, roofing, HVAC, siding & windows' },
    { name: 'Life & Health Insurance', desc: 'Corporate keyperson, term life & health underwriting' },
    { name: 'Motor & Fleet Insurance', desc: 'Commercial transit, heavy cargo & fleet coverage solutions' },
    { name: 'B2B Software & Agencies', desc: 'SaaS products, premium consultancy & professional services' },
    { name: 'Hospitality & Corporate Venues', desc: 'Premium multi-site event hosting & corporate facilities' },
    { name: 'Other', desc: 'Discuss custom performance targeting with our integration team' }
  ];

  // Budget configurations with value tiers
  const budgets = [
    { label: 'Under €1k', desc: 'Seed Tier • Standard campaign deployment caps' },
    { label: '€1k – €5k', desc: 'Growth Tier • Integration of Vantyx custom pipelines' },
    { label: '€5k – €15k', desc: 'Scale Tier • Recommended for dedicated automated dialers' },
    { label: '€15k+', desc: 'Enterprise Tier • Multi-territory dominance & full API syncing' }
  ];

  // Lead volume options
  const leadVolumes = [
    { val: '10-25', desc: 'Startup Speed' },
    { val: '30-50', desc: 'Steady Scaling' },
    { val: '60-100', desc: 'High Velocity Team' },
    { val: '100+', desc: 'Market Domination' }
  ];

  // Performance models
  const models = [
    { val: 'PPSA', label: 'Pay-Per-Shown-Appointment (PPSA)', desc: 'Only pay when pre-qualified, targeted decision makers show up directly on your sales calendar.', highlight: 'Recommended • Risk Transferred' },
    { val: 'PPL', label: 'Pay-Per-Lead (PPL)', desc: 'Only pay for 100% exclusive, phone-screened prospect data synced instantly to your CRM.', highlight: 'Fast pipeline volume' }
  ];

  return (
    <div id="booking-widget" className="max-w-2xl mx-auto bg-zinc-950 border border-zinc-900 rounded-[32px] p-6 md:p-10 shadow-2xl relative overflow-hidden transition-all duration-300">
      {/* Subtle top edge highlighting */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-vx-yellow/30 to-transparent" />
      
      {/* Golden ambient background element */}
      <div className="absolute -top-12 -right-12 w-64 h-64 bg-vx-yellow/[0.03] rounded-full blur-[100px] pointer-events-none" />

      {!isBooked && !isWaitlisted ? (
        <div>
          {/* Header Progress indicator */}
          <div className="mb-8">
            <div className="flex justify-between items-center text-[10px] font-mono tracking-widest uppercase mb-3">
              <span className="text-zinc-400 flex items-center gap-1.5 font-bold">
                <Sparkles className="w-3.5 h-3.5 text-vx-yellow animate-pulse" />
                Vantyx Qualification Matrix
              </span>
              <span className="text-vx-yellow font-extrabold bg-vx-yellow/10 px-2 py-0.5 rounded-md border border-vx-yellow/15">
                Step {step} of 5
              </span>
            </div>
            <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden p-[1px]">
              <div
                className="h-full bg-gradient-to-r from-vx-yellow/70 to-vx-yellow rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <div className="flex justify-between items-center text-[10px] text-zinc-500 font-mono mt-2">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                System Validation Status: Active
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-vx-yellow" /> Est. remaining: {step === 5 ? '15s' : `${(5 - step) * 15}s`}
              </span>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                <div className="space-y-1">
                  <h3 className="text-lg md:text-xl font-extrabold text-white font-display tracking-tight uppercase">
                    1. Select Market Sector
                  </h3>
                  <p className="text-xs text-zinc-400">
                    Which segment governs your primary sales and account operations?
                  </p>
                </div>
                
                <div className="grid grid-cols-1 gap-2 pt-1 max-h-[380px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
                  {industries.map((ind) => {
                    const isSelected = industry === ind.name;
                    return (
                      <button
                        key={ind.name}
                        type="button"
                        onClick={() => setIndustry(ind.name)}
                        className={`p-3.5 rounded-2xl text-left transition-all duration-200 border flex items-center justify-between group cursor-pointer ${
                          isSelected
                            ? 'bg-vx-yellow/10 border-vx-yellow text-white shadow-[0_4px_20px_rgba(229,193,88,0.06)]'
                            : 'bg-zinc-900/40 border-zinc-900 hover:border-zinc-800 text-zinc-300 hover:bg-zinc-900/80'
                        }`}
                      >
                        <div className="space-y-0.5 pr-4">
                          <p className="text-xs md:text-sm font-bold flex items-center gap-2">
                            <Building className={`w-4 h-4 ${isSelected ? 'text-vx-yellow' : 'text-zinc-400'}`} />
                            <span className={isSelected ? 'text-vx-yellow' : 'text-white'}>{ind.name}</span>
                          </p>
                          <p className="text-[11px] leading-snug font-medium text-zinc-400">
                            {ind.desc}
                          </p>
                        </div>
                        <div className={`p-1 rounded-xl border shrink-0 transition-all ${
                          isSelected ? 'bg-vx-yellow border-vx-yellow text-black' : 'bg-zinc-950 border-zinc-850 text-zinc-600 group-hover:text-zinc-400'
                        }`}>
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    disabled={!industry}
                    onClick={handleNext}
                    className={`w-full py-3.5 rounded-xl font-bold font-display uppercase tracking-wider text-xs transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                      industry
                        ? 'bg-vx-yellow text-black hover:bg-white shadow-md shadow-vx-yellow/10'
                        : 'bg-zinc-900 text-zinc-500 border border-zinc-850 cursor-not-allowed'
                    }`}
                  >
                    <span>Proceed to Budget Allocation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                <div className="space-y-1">
                  <h3 className="text-lg md:text-xl font-extrabold text-white font-display tracking-tight uppercase">
                    2. Monthly Ad / Marketing Spend
                  </h3>
                  <p className="text-xs text-zinc-400">
                    Your current or intended spend budget dictates system pre-financing caps.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2.5 pt-1">
                  {budgets.map((bud) => {
                    const isSelected = budget === bud.label;
                    const isUnder = bud.label === 'Under €1k';
                    return (
                      <button
                        key={bud.label}
                        type="button"
                        onClick={() => setBudget(bud.label)}
                        className={`p-3.5 rounded-2xl text-left transition-all duration-200 border flex items-center justify-between group cursor-pointer ${
                          isSelected
                            ? 'bg-vx-yellow/10 border-vx-yellow text-white shadow-[0_4px_20px_rgba(229,193,88,0.06)]'
                            : 'bg-zinc-900/40 border-zinc-900 hover:border-zinc-800 text-zinc-300 hover:bg-zinc-900/80'
                        }`}
                      >
                        <div className="space-y-0.5">
                          <p className="text-xs md:text-sm font-bold flex items-center gap-2">
                            <Coins className={`w-4 h-4 ${isSelected ? 'text-vx-yellow' : 'text-zinc-400'}`} />
                            <span className={isSelected ? 'text-vx-yellow' : 'text-white'}>{bud.label}</span>
                          </p>
                          <p className="text-[11px] font-medium text-zinc-400">
                            {bud.desc}
                          </p>
                          {isUnder && (
                            <span className={`text-[9px] font-mono inline-block mt-1 uppercase tracking-wide px-1.5 py-0.5 rounded border ${
                              isSelected ? 'bg-amber-500/10 border-amber-500/20 text-amber-400 font-bold' : 'bg-zinc-950 border-zinc-850 text-zinc-500'
                            }`}>
                              ⚠️ Directs application to waitlist framework
                            </span>
                          )}
                        </div>
                        <div className={`p-1 rounded-xl border shrink-0 transition-all ${
                          isSelected ? 'bg-vx-yellow border-vx-yellow text-black' : 'bg-zinc-950 border-zinc-850 text-zinc-600 group-hover:text-zinc-400'
                        }`}>
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="w-1/3 py-3.5 rounded-xl border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/50 text-xs text-zinc-300 font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    disabled={!budget}
                    onClick={handleNext}
                    className={`w-2/3 py-3.5 rounded-xl font-bold font-display uppercase tracking-wider text-xs transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                      budget
                        ? 'bg-vx-yellow text-black hover:bg-white shadow-md shadow-vx-yellow/10'
                        : 'bg-zinc-900 text-zinc-500 border border-zinc-850 cursor-not-allowed'
                    }`}
                  >
                    <span>Proceed to Pipeline Volume</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="space-y-1">
                  <h3 className="text-lg md:text-xl font-extrabold text-white font-display tracking-tight uppercase">
                    3. Define Acquisition Goals
                  </h3>
                  <p className="text-xs text-zinc-400">
                    What capacity scale is your sales team equipped to handle monthly?
                  </p>
                </div>

                {/* Target Volume */}
                <div className="space-y-2.5">
                  <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold block">
                    Target Volume (Acquisitions / Mo)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {leadVolumes.map((vol) => {
                      const isSelected = leadVolume === vol.val;
                      return (
                        <button
                          key={vol.val}
                          type="button"
                          onClick={() => setLeadVolume(vol.val)}
                          className={`p-3 rounded-xl border text-center flex flex-col items-center justify-center transition-all duration-200 cursor-pointer ${
                            isSelected
                              ? 'bg-vx-yellow/10 border-vx-yellow text-white shadow-[0_3px_12px_rgba(229,193,88,0.06)]'
                              : 'bg-zinc-900/40 border-zinc-900 hover:border-zinc-800 text-zinc-400 hover:text-white'
                          }`}
                        >
                          <span className={`text-base font-black font-mono tracking-tight ${isSelected ? 'text-vx-yellow' : 'text-zinc-200'}`}>
                            {vol.val}
                          </span>
                          <span className="text-[9px] font-bold text-zinc-500 uppercase mt-0.5 tracking-tight">
                            {vol.desc}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Performance model */}
                <div className="space-y-2.5 pt-1">
                  <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold block">
                    Preferred Performance Model
                  </label>
                  <div className="grid grid-cols-1 gap-2.5">
                    {models.map((m) => {
                      const isSelected = modelType === m.val;
                      return (
                        <button
                          key={m.val}
                          type="button"
                          onClick={() => setModelType(m.val)}
                          className={`p-3.5 rounded-xl border text-left transition-all duration-200 flex items-start justify-between group cursor-pointer ${
                            isSelected
                              ? 'bg-vx-yellow/10 border-vx-yellow text-white shadow-[0_3px_12px_rgba(229,193,88,0.06)]'
                              : 'bg-zinc-900/40 border-zinc-900 hover:border-zinc-800 text-zinc-300 hover:bg-zinc-900/80'
                          }`}
                        >
                          <div className="space-y-1 pr-3">
                            <div className="flex items-center gap-2">
                              <span className={`text-xs font-bold ${isSelected ? 'text-vx-yellow' : 'text-white'}`}>
                                {m.label}
                              </span>
                              <span className={`text-[8px] font-mono font-bold px-1.5 py-0.5 rounded uppercase ${
                                isSelected ? 'bg-vx-yellow/20 text-vx-yellow border border-vx-yellow/20' : 'bg-zinc-950 text-zinc-500'
                              }`}>
                                {m.highlight}
                              </span>
                            </div>
                            <p className="text-[11px] leading-relaxed text-zinc-400">
                              {m.desc}
                            </p>
                          </div>
                          <div className={`p-1 rounded-lg border shrink-0 mt-0.5 ${
                            isSelected ? 'bg-vx-yellow border-vx-yellow text-black' : 'bg-zinc-950 border-zinc-850 text-zinc-700'
                          }`}>
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="w-1/3 py-3.5 rounded-xl border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/50 text-xs text-zinc-300 font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-2/3 py-3.5 rounded-xl bg-vx-yellow text-black hover:bg-white font-bold font-display uppercase tracking-wider text-xs transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-vx-yellow/10"
                  >
                    <span>Proceed to Contact Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-5 text-left"
              >
                <div className="space-y-1">
                  <h3 className="text-lg md:text-xl font-extrabold text-white font-display tracking-tight uppercase">
                    4. Secure Integration Credentials
                  </h3>
                  <p className="text-xs text-zinc-400">
                    Identify your corporate contact to link campaign resources and pricing grids.
                  </p>
                </div>

                <div className="space-y-3.5 pt-1">
                  {/* Company Name */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold block">
                      Company Name
                    </label>
                    <div className="relative">
                      <span className={`absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors duration-200 ${focusedField === 'companyName' ? 'text-vx-yellow' : 'text-zinc-500'}`}>
                        <Building2 className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        placeholder="e.g. Vantyx Systems Ltd"
                        value={companyName}
                        onFocus={() => setFocusedField('companyName')}
                        onBlur={() => { setFocusedField(null); validateField('companyName', companyName); }}
                        onChange={(e) => { setCompanyName(e.target.value); if (errors.companyName) validateField('companyName', e.target.value); }}
                        className={`w-full bg-zinc-900/65 border rounded-xl pl-10 pr-4 py-3.5 text-xs text-white placeholder-zinc-550 focus:outline-none transition-all duration-300 ${
                          focusedField === 'companyName' 
                            ? 'border-vx-yellow ring-2 ring-vx-yellow/15' 
                            : errors.companyName 
                              ? 'border-red-500 bg-red-500/5' 
                              : 'border-zinc-800 hover:border-zinc-700'
                        }`}
                      />
                    </div>
                    {errors.companyName && (
                      <p className="text-[10px] text-red-400 font-mono flex items-center gap-1 mt-1">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" /> {errors.companyName}
                      </p>
                    )}
                  </div>

                  {/* Contact Name & Email in grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold block">
                        Your Full Name
                      </label>
                      <div className="relative">
                        <span className={`absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors duration-200 ${focusedField === 'contactName' ? 'text-vx-yellow' : 'text-zinc-500'}`}>
                          <Users className="w-4 h-4" />
                        </span>
                        <input
                          type="text"
                          placeholder="e.g. Liam O'Connor"
                          value={contactName}
                          onFocus={() => setFocusedField('contactName')}
                          onBlur={() => { setFocusedField(null); validateField('contactName', contactName); }}
                          onChange={(e) => { setContactName(e.target.value); if (errors.contactName) validateField('contactName', e.target.value); }}
                          className={`w-full bg-zinc-900/65 border rounded-xl pl-10 pr-4 py-3.5 text-xs text-white placeholder-zinc-550 focus:outline-none transition-all duration-300 ${
                            focusedField === 'contactName' 
                              ? 'border-vx-yellow ring-2 ring-vx-yellow/15' 
                              : errors.contactName 
                                ? 'border-red-500 bg-red-500/5' 
                                : 'border-zinc-800 hover:border-zinc-700'
                          }`}
                        />
                      </div>
                      {errors.contactName && (
                        <p className="text-[10px] text-red-400 font-mono flex items-center gap-1 mt-1">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" /> {errors.contactName}
                        </p>
                      )}
                    </div>

                    {/* Business Email */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold block">
                        Corporate Email
                      </label>
                      <div className="relative">
                        <span className={`absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors duration-200 ${focusedField === 'contactEmail' ? 'text-vx-yellow' : 'text-zinc-500'}`}>
                          <Mail className="w-4 h-4" />
                        </span>
                        <input
                          type="email"
                          placeholder="e.g. liam@corporate.ie"
                          value={contactEmail}
                          onFocus={() => setFocusedField('contactEmail')}
                          onBlur={() => { setFocusedField(null); validateField('contactEmail', contactEmail); }}
                          onChange={(e) => { setContactEmail(e.target.value); if (errors.contactEmail) validateField('contactEmail', e.target.value); }}
                          className={`w-full bg-zinc-900/65 border rounded-xl pl-10 pr-4 py-3.5 text-xs text-white placeholder-zinc-550 focus:outline-none transition-all duration-300 ${
                            focusedField === 'contactEmail' 
                              ? 'border-vx-yellow ring-2 ring-vx-yellow/15' 
                              : errors.contactEmail 
                                ? 'border-red-500 bg-red-500/5' 
                                : 'border-zinc-800 hover:border-zinc-700'
                          }`}
                        />
                      </div>
                      {errors.contactEmail && (
                        <p className="text-[10px] text-red-400 font-mono flex items-center gap-1 mt-1">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" /> {errors.contactEmail}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Phone number */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold block">
                      Direct Mobile (For SMS Alerts & Verification)
                    </label>
                    <div className="relative">
                      <span className={`absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors duration-200 ${focusedField === 'contactPhone' ? 'text-vx-yellow' : 'text-zinc-500'}`}>
                        <Phone className="w-4 h-4" />
                      </span>
                      <input
                        type="tel"
                        placeholder="e.g. +353 87 123 4567"
                        value={contactPhone}
                        onFocus={() => setFocusedField('contactPhone')}
                        onBlur={() => { setFocusedField(null); validateField('contactPhone', contactPhone); }}
                        onChange={(e) => { setContactPhone(e.target.value); if (errors.contactPhone) validateField('contactPhone', e.target.value); }}
                        className={`w-full bg-zinc-900/65 border rounded-xl pl-10 pr-4 py-3.5 text-xs text-white placeholder-zinc-550 focus:outline-none transition-all duration-300 ${
                          focusedField === 'contactPhone' 
                            ? 'border-vx-yellow ring-2 ring-vx-yellow/15' 
                            : errors.contactPhone 
                              ? 'border-red-500 bg-red-500/5' 
                              : 'border-zinc-800 hover:border-zinc-700'
                        }`}
                      />
                    </div>
                    {errors.contactPhone && (
                      <p className="text-[10px] text-red-400 font-mono flex items-center gap-1 mt-1">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" /> {errors.contactPhone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Micro Qualification Badge */}
                <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-900 flex items-center gap-2 text-[10px] text-zinc-500 font-mono">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>256-Bit Corporate SSL Connection Secured • GDPR Compliant Frame</span>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="w-1/3 py-3.5 rounded-xl border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/50 text-xs text-zinc-300 font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className={`w-2/3 py-3.5 rounded-xl font-bold font-display uppercase tracking-wider text-xs transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                      isQualified()
                        ? 'bg-vx-yellow text-black hover:bg-white shadow-md shadow-vx-yellow/10'
                        : 'bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-750'
                    }`}
                  >
                    {isQualified() ? (
                      <>
                        <span>Select Date & Time</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        <span>Submit to Priority Waitlist</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                {/* Instant qualification banner */}
                <div className="bg-emerald-500/5 border border-emerald-500/20 p-3.5 rounded-2xl flex items-start gap-3 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/[0.02] rounded-full blur-xl" />
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                    <CheckCircle2 className="w-4.5 h-4.5" />
                  </div>
                  <div className="space-y-0.5 text-left">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[9px] font-mono uppercase tracking-widest text-emerald-400 font-black">
                        PRE-QUALIFICATION SUCCESSFUL
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    </div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-tight">
                      Performance Financing Allocation Confirmed
                    </h4>
                    <p className="text-[10px] text-zinc-400 leading-normal">
                      Based on {companyName}'s target of {leadVolume} client acquisitions/mo in {industry}, we will sponsor 100% of the build cost. Choose your kickoff session.
                    </p>
                  </div>
                </div>

                <div className="space-y-1 text-left">
                  <h3 className="text-lg md:text-xl font-extrabold text-white font-display tracking-tight uppercase">
                    5. Select Kickoff Session
                  </h3>
                  <p className="text-xs text-zinc-400">
                    Schedules fill automatically. Claim your exclusive market sector slot.
                  </p>
                </div>

                <form onSubmit={handleBook} className="space-y-5 text-left">
                  {/* Date Grid */}
                  <div className="space-y-2">
                    <span className="block text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-bold">
                      Select Date (Available next 5 business days)
                    </span>
                    <div className="flex overflow-x-auto sm:grid sm:grid-cols-5 gap-2 pb-1.5 scrollbar-thin snap-x snap-mandatory">
                      {dates.map((d) => {
                        const isSel = selectedDate === d.full;
                        return (
                          <button
                            key={d.num}
                            type="button"
                            onClick={() => setSelectedDate(d.full)}
                            className={`p-2.5 rounded-xl text-center border flex flex-col items-center justify-center transition-all duration-200 cursor-pointer min-w-[72px] sm:min-w-0 snap-center flex-shrink-0 ${
                              isSel
                                ? 'bg-vx-yellow text-black border-vx-yellow font-bold shadow-[0_3px_12px_rgba(229,193,88,0.15)]'
                                : 'bg-zinc-900/40 border-zinc-900 text-zinc-400 hover:border-zinc-850 hover:text-white'
                            }`}
                          >
                            <span className="text-[8px] uppercase tracking-wider font-bold opacity-85 block">{d.day}</span>
                            <span className="text-sm font-display font-black leading-none mt-1 block">{d.num}</span>
                            <span className={`text-[7px] font-mono block mt-1 ${isSel ? 'text-black/80 font-bold' : 'text-zinc-500'}`}>
                              {d.slotsLeft} slots
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time slots */}
                  <div className="space-y-2">
                    <span className="block text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-bold">
                      Select Hour (GMT Timezone)
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {times.map((t) => {
                        const isSel = selectedTime === t;
                        return (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setSelectedTime(t)}
                            className={`py-2 px-1 text-center rounded-xl border text-[10px] font-mono font-bold transition-all duration-200 cursor-pointer ${
                              isSel
                                ? 'bg-vx-yellow text-black border-vx-yellow font-black shadow-[0_3px_12px_rgba(229,193,88,0.15)]'
                                : 'bg-zinc-900/40 border-zinc-900 text-zinc-400 hover:border-zinc-850 hover:text-white'
                            }`}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Quick summary check */}
                  <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl space-y-1.5 text-xs text-zinc-400">
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="font-mono text-zinc-500">PARTNER:</span>
                      <span className="text-zinc-300 font-bold">{companyName} ({contactName})</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="font-mono text-zinc-500">ALLOCATION MODEL:</span>
                      <span className="text-zinc-300 font-bold">{modelType === 'PPSA' ? 'Pay-Per-Shown-Appointment' : 'Pay-Per-Lead'}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="w-1/3 py-3.5 rounded-xl border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/50 text-xs text-zinc-300 font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back</span>
                    </button>
                    <button
                      type="submit"
                      disabled={!selectedDate || !selectedTime}
                      className={`w-2/3 py-3.5 rounded-xl font-bold font-display uppercase tracking-widest text-xs transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                        selectedDate && selectedTime
                          ? 'bg-vx-yellow text-black hover:bg-white shadow-lg shadow-vx-yellow/10'
                          : 'bg-zinc-900 text-zinc-500 border border-zinc-850 cursor-not-allowed'
                      }`}
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Lock Strategy Call</span>
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : isWaitlisted ? (
        /* Majestic Priority Waitlist Success screen */
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8 space-y-5"
        >
          <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/30 text-amber-500 rounded-2xl flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(245,158,11,0.05)]">
            <AlertTriangle className="w-5 h-5 animate-pulse" />
          </div>

          <div className="space-y-1">
            <h3 className="text-lg md:text-xl font-extrabold text-white font-display uppercase tracking-tight">
              Application Queued
            </h3>
            <p className="text-xs text-amber-400 font-bold tracking-wide uppercase font-mono">
              Waitlist Routing Approved • Code: V-X26
            </p>
          </div>

          <p className="text-xs text-zinc-300 leading-relaxed max-w-md mx-auto">
            Thank you for applying, <strong className="text-white">{contactName}</strong> from <strong className="text-white">{companyName}</strong>. Based on current constraints, we restrict capital-financing programs to sectors and scales with historical match ratios.
          </p>

          <div className="bg-zinc-900/60 border border-zinc-850 rounded-2xl p-4.5 text-xs text-left text-zinc-400 max-w-md mx-auto space-y-2">
            <p className="font-bold text-white text-[10px] uppercase tracking-wider flex items-center gap-1.5">
              <ArrowUpRight className="w-3.5 h-3.5 text-vx-yellow animate-pulse" />
              <span>Next Steps to Accelerated Review:</span>
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-[11px] leading-relaxed">
              <li>Our underwriting team will review <span className="text-white">{contactEmail}</span> within 48 business hours.</li>
              <li>A digital audit blueprint of performance campaigns in {industry} will be generated and dispatched automatically.</li>
              <li>Should campaign capacity expand for your sector, you will receive an SMS alert to schedule a direct integration call.</li>
            </ul>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setIsWaitlisted(false);
                setStep(1);
                setIndustry('');
                setBudget('');
                setCompanyName('');
                setContactName('');
                setContactEmail('');
                setContactPhone('');
              }}
              className="inline-flex items-center gap-1.5 text-xs text-vx-yellow hover:text-white transition-colors duration-200 hover:underline cursor-pointer font-bold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Restart qualification matrix</span>
            </button>
          </div>
        </motion.div>
      ) : (
        /* Successfully booked calendar block */
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8 space-y-5"
        >
          <div className="w-14 h-14 bg-vx-yellow/10 border border-vx-yellow/30 text-vx-yellow rounded-2xl flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(229,193,88,0.08)]">
            <CheckCircle2 className="w-7 h-7 stroke-[2.5]" />
          </div>

          <div className="space-y-1">
            <h3 className="text-lg md:text-xl font-black text-white font-display uppercase tracking-tight">
              Strategy Session Locked!
            </h3>
            <p className="text-xs text-vx-yellow font-bold tracking-wide uppercase font-mono">
              Premium Performance Sponsoring Reserved
            </p>
          </div>

          <div className="bg-zinc-900/60 border border-zinc-850 rounded-2xl p-4.5 text-xs max-w-md mx-auto space-y-2.5 text-zinc-400 text-left">
            <div className="flex justify-between border-b border-zinc-850/60 pb-1.5">
              <span className="text-zinc-500 font-mono">COMPANY PARTNER:</span>
              <span className="font-extrabold text-white">{companyName}</span>
            </div>
            <div className="flex justify-between border-b border-zinc-850/60 pb-1.5">
              <span className="text-zinc-500 font-mono">STRATEGY HOST:</span>
              <span className="font-semibold text-zinc-200">{contactName}</span>
            </div>
            <div className="flex justify-between border-b border-zinc-850/60 pb-1.5">
              <span className="text-zinc-500 font-mono">KICKOFF SESSION:</span>
              <span className="font-mono text-vx-yellow font-bold">{selectedDate} @ {selectedTime} GMT</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500 font-mono">STATUS:</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1 text-[10px] uppercase font-mono tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" /> APPROVED
              </span>
            </div>
          </div>

          <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
            We have dispatched a personalized calendar link and verification package to <strong className="text-white font-mono">{contactEmail}</strong>. Please ensure your technical lead is available for screen-sharing during the call.
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setIsBooked(false);
                setStep(1);
                setIndustry('');
                setBudget('');
                setCompanyName('');
                setSelectedDate('');
                setSelectedTime('');
                setContactName('');
                setContactEmail('');
                setContactPhone('');
              }}
              className="text-xs text-zinc-500 hover:text-white underline cursor-pointer transition-colors"
            >
              Restart qualification checklist or register new branch
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
