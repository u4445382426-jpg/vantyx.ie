import React from 'react';
import { motion } from 'motion/react';
import { Zap, ShieldCheck, Target, Sparkles, Coins } from 'lucide-react';

interface AnimatedBannerProps {
  speed?: number;
}

export default function AnimatedBanner({ speed = 25 }: AnimatedBannerProps) {
  const items = [
    { text: "No Monthly Retainers", icon: Coins },
    { text: "Pay Only For Qualified Results", icon: ShieldCheck },
    { text: "100% Exclusive Buyer Pipelines", icon: Target },
    { text: "Zero Upfront Financial Risk", icon: Zap },
    { text: "Fully Integrated HubSpot & CRM Sync", icon: Sparkles },
  ];

  // Repeat items to make marquee continuous
  const doubledItems = [...items, ...items, ...items, ...items];

  return (
    <div className="w-full bg-[#0a0a0c] border-y border-vx-yellow/20 py-5 overflow-hidden relative z-10 select-none">
      {/* Golden gradient overlays on sides for a premium depth effect */}
      <div className="absolute left-0 top-0 bottom-0 w-1/12 bg-gradient-to-r from-[#0a0a0c] to-transparent z-20 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-1/12 bg-gradient-to-l from-[#0a0a0c] to-transparent z-20 pointer-events-none" />

      <div className="flex whitespace-nowrap overflow-hidden">
        <motion.div
          className="flex gap-16 items-center"
          animate={{ x: [0, -1000] }}
          transition={{
            repeat: Infinity,
            duration: speed,
            ease: "linear",
          }}
        >
          {doubledItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-center gap-3 text-white">
                <Icon className="w-4 h-4 text-vx-yellow stroke-[2] shrink-0" />
                <span className="text-xs font-mono font-bold tracking-wider uppercase">
                  {item.text}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
