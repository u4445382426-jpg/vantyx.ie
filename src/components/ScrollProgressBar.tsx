import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export default function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);
  
  // Track scroll position of the indicator element itself to know exactly
  // when it enters and progresses through the viewport
  const { scrollYProgress } = useScroll({
    target: barRef,
    offset: ["start end", "start 25%"] // Fills up smoothly as the element reaches the upper 25% of viewport
  });

  // Use a spring with custom physics settings for a highly fluid responsive feel
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 22,
    restDelta: 0.001
  });

  return (
    <div ref={barRef} className="w-20 h-[3px] bg-zinc-900 rounded-full mx-auto overflow-hidden relative mb-4">
      <motion.div 
        className="absolute inset-y-0 left-0 bg-gradient-to-r from-vx-yellow/50 via-vx-yellow to-white h-full w-full origin-left"
        style={{ scaleX }}
      />
    </div>
  );
}
