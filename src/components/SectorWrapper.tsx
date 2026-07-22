import React, { ReactNode } from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

interface SectorWrapperProps {
  id?: string;
  children: ReactNode;
  bgType?: 'black' | 'soft';
  hasYellowStreak?: boolean;
  showDivider?: boolean;
  className?: string;
  videoUrl?: string;
}

export default function SectorWrapper({
  id,
  children,
  bgType = 'black',
  hasYellowStreak = false,
  showDivider = true,
  className = '',
  videoUrl,
}: SectorWrapperProps) {
  const isWhiteBg = bgType === 'soft';

  return (
    <section
      id={id}
      className={`relative w-full py-14 md:py-32 lg:py-40 overflow-hidden transition-all duration-500 ${
        isWhiteBg ? 'bg-white text-vx-black' : 'bg-vx-black text-white'
      } ${className}`}
    >
      {/* Background video overlay if videoUrl is provided */}
      {videoUrl && (
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto object-cover -translate-x-1/2 -translate-y-1/2 opacity-35"
            referrerPolicy="no-referrer"
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
          {/* Subtle dark gradient overlay to ensure text remains perfectly legible */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-vx-black z-10" />
        </div>
      )}

      {/* Absolute light flare behind the sector (only for dark bg) */}
      {hasYellowStreak && !isWhiteBg && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-vx-yellow/5 rounded-full blur-[140px] pointer-events-none"></div>
      )}

      {/* Main Inner Content Constraint */}
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {children}
        </motion.div>
      </div>

      {/* Flashy gold divider design dividing each sector */}
      {showDivider && (
        <div className="absolute bottom-0 left-0 right-0 w-full pointer-events-none z-20">
          <div className="flashy-gold-divider" />
        </div>
      )}
    </section>
  );
}

