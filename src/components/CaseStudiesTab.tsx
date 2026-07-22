import React, { useState } from 'react';
import { CASE_STUDIES } from '../data';
import SectorWrapper from './SectorWrapper';
import { Sparkles, Trophy, Check, ArrowRight, Building, MapPin, Zap } from 'lucide-react';

interface CaseStudiesTabProps {
  onNavigateToBooking: () => void;
}

export default function CaseStudiesTab({ onNavigateToBooking }: CaseStudiesTabProps) {
  const [expandedId, setExpandedId] = useState<string | null>('1');

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="w-full text-white bg-vx-black">
      {/* Intro Header */}
      <SectorWrapper id="cases-intro" bgType="black">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 bg-vx-yellow/15 border border-vx-yellow/30 px-3 py-1 rounded-full text-[10px] font-bold font-mono tracking-widest text-vx-yellow uppercase">
            <Trophy className="w-3.5 h-3.5 animate-pulse" />
            <span>Performance Verification Hub</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold font-display text-white">
            Real Systems. <span className="text-vx-yellow">Real Results.</span>
          </h1>
          <p className="text-xs md:text-sm text-vx-grey-100 font-sans leading-relaxed">
            See how Vantyx generates qualified leads for corporate, construction, insurance and hospitality companies. Explore exact performance figures, acquisition channels, and client feedback.
          </p>
        </div>
      </SectorWrapper>

      {/* Interactive Case Grid */}
      <SectorWrapper id="cases-grid" bgType="soft">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="text-[10px] font-mono text-vx-grey-300 uppercase tracking-widest block text-center mb-4">
            Select a Case Study to Expand Breakdown
          </span>

          {CASE_STUDIES.map((study) => {
            const isExpanded = expandedId === study.id;
            return (
              <div
                key={study.id}
                className={`bg-vx-black border transition-all duration-300 rounded-3xl overflow-hidden ${
                  isExpanded ? 'border-vx-yellow ring-1 ring-vx-yellow/30' : 'border-vx-grey-300/10 hover:border-vx-yellow/40'
                }`}
              >
                {/* Header card block */}
                <button
                  type="button"
                  onClick={() => toggleExpand(study.id)}
                  className="w-full text-left p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 focus:outline-none"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <Building className="w-4 h-4 text-vx-yellow" />
                      <span className="text-sm font-bold text-white font-display">
                        {study.clientName}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-[10px] text-vx-grey-100 font-mono">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-vx-yellow" /> {study.location}
                      </span>
                      <span>•</span>
                      <span>{study.industry}</span>
                    </div>
                  </div>

                  {/* Highlighting stats on the header */}
                  <div className="flex items-center gap-3 self-stretch md:self-auto justify-between md:justify-start border-t border-vx-grey-300/10 md:border-none pt-3 md:pt-0">
                    <div className="text-right">
                      <span className="text-lg md:text-2xl font-extrabold text-vx-yellow font-display block leading-none">
                        {study.result.stat}
                      </span>
                      <span className="text-[9px] uppercase tracking-wider text-vx-grey-100 font-mono">
                        {study.result.label.split(' ')[0]} {study.result.label.split(' ')[1] || ''}
                      </span>
                    </div>
                    <span className="text-[10px] bg-vx-yellow/10 border border-vx-yellow/20 text-vx-yellow px-3 py-1 rounded-xl font-bold font-mono">
                      {isExpanded ? 'Collapse' : 'Expand Case'}
                    </span>
                  </div>
                </button>

                {/* Expanded Detailed Breakdown */}
                {isExpanded && (
                  <div className="px-6 pb-8 pt-2 border-t border-vx-grey-300/10 space-y-6 bg-vx-black-soft/35">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                      {/* Left: Challenge & Specs */}
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <h4 className="text-[10px] font-mono text-vx-yellow uppercase tracking-wider">
                            The Challenge
                          </h4>
                          <p className="text-xs text-vx-grey-100 leading-relaxed font-sans">
                            {study.challenge}
                          </p>
                        </div>

                        <div className="space-y-2">
                          <h4 className="text-[10px] font-mono text-vx-yellow uppercase tracking-wider">
                            Integrated Systems Used
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {study.systemUsed.map((sys) => (
                              <span
                                key={sys}
                                className="text-[9px] font-mono bg-vx-black border border-vx-grey-300/10 text-white px-2.5 py-1 rounded-lg flex items-center gap-1"
                              >
                                <Zap className="w-2.5 h-2.5 text-vx-yellow" />
                                {sys}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Right: Detailed Outcome & Quote */}
                      <div className="bg-vx-black border border-vx-grey-300/15 p-4 rounded-2xl space-y-4">
                        <div>
                          <span className="text-[10px] font-mono text-vx-yellow uppercase tracking-widest block mb-1">
                            Verified Result
                          </span>
                          <p className="text-sm font-extrabold text-white font-display">
                            {study.result.stat} {study.result.label}
                          </p>
                        </div>
                        <p className="text-xs text-vx-grey-100 leading-relaxed italic font-sans border-l-2 border-vx-yellow pl-3">
                          "{study.result.quote}"
                        </p>
                      </div>
                    </div>

                    {/* Shared separator */}
                    <div className="border-t border-vx-grey-300/10 pt-4 flex flex-col sm:flex-row justify-between items-center gap-4">
                      <span className="text-[10px] font-mono text-vx-grey-100">
                        Results verified and logged on performance dashboards.
                      </span>
                      <button
                        onClick={onNavigateToBooking}
                        className="bg-vx-yellow text-vx-black font-bold py-2 px-4 rounded-xl text-[11px] hover:bg-vx-yellow-dark transition-all flex items-center gap-1 shadow-md shadow-vx-yellow/5"
                      >
                        <span>Request Similar System Rate</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </SectorWrapper>
    </div>
  );
}
