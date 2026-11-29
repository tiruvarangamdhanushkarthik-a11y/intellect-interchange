import React from 'react';
import { Compass, Sparkles, Users, ArrowDown, ExternalLink, BookOpen } from 'lucide-react';
import { OFFICIAL_WHATSAPP_COMMUNITY_URL } from '../../data/communitiesData';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const handleJoinCommunity = () => {
    window.open(OFFICIAL_WHATSAPP_COMMUNITY_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex flex-col justify-between pt-28 pb-12 px-4 sm:px-8 max-w-7xl mx-auto pointer-events-none select-none"
    >
      {/* Top Editorial Eyebrow & Studio Status */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pointer-events-auto z-10 animate-in fade-in duration-700">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#D66A36] animate-pulse" />
          <span className="text-[11px] font-mono tracking-[0.28em] text-[#62666B] uppercase font-semibold">
            2ND COLLEGE • CREATIVE TECHNOLOGY STUDIO
          </span>
        </div>

        <div className="hidden md:flex items-center gap-3 text-[10px] font-mono tracking-widest text-[#62666B]">
          <span className="px-2.5 py-1 rounded-full bg-[#A9C8DA]/25 border border-[#A9C8DA]/60 text-[#202124] font-medium">
            EST. 2026
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#A9C8DA]/25 border border-[#A9C8DA]/60 text-[#202124] font-medium">
            INDEPENDENT STUDIO
          </span>
        </div>
      </div>

      {/* Center Hero Typography */}
      <div className="my-auto py-12 z-10 pointer-events-none">
        <div className="max-w-3xl space-y-6">
          <div className="inline-block">
            <span className="px-3.5 py-1 rounded-full text-[10px] sm:text-xs font-mono tracking-[0.25em] uppercase text-[#D66A36] bg-[#D66A36]/10 border border-[#D66A36]/30 font-bold backdrop-blur-md">
              2ND COLLEGE
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight font-display text-[#202124] leading-[1.06]">
            IDEAS. TECHNOLOGY. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#202124] via-[#D66A36] to-[#62666B]">
              DIGITAL EXPERIENCES.
            </span>
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-[#62666B] font-normal max-w-xl leading-relaxed">
            We are 2ND COLLEGE — an independent creative company building digital tools, autonomous software, and learning experiences. We turn ideas into reality.
          </p>

          {/* Mobile Direct Action Buttons */}
          <div className="flex sm:hidden items-center gap-3 pt-3 pointer-events-auto">
            <button
              onClick={() => onNavigate('projects')}
              className="btn-studio-primary text-xs px-4 py-2"
            >
              Our Projects
            </button>
            <button
              onClick={handleJoinCommunity}
              className="btn-studio-secondary text-xs px-4 py-2 flex items-center gap-1.5"
            >
              <span>Community</span>
              <ExternalLink className="w-3 h-3 text-[#D66A36]" />
            </button>
          </div>
        </div>
      </div>

      {/* Floating Interaction Capsule Controls */}
      <div className="pointer-events-auto z-20 flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-[#A9C8DA]/40">
        {/* Interactive Studio Pills */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => onNavigate('founder')}
            className="studio-pill px-4 sm:px-5 py-2.5 rounded-full flex items-center gap-2 group cursor-pointer border border-[#A9C8DA]/60 hover:border-[#D66A36] transition-all bg-white/90 shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D66A36] transition-transform group-hover:scale-110" />
            <span className="text-xs font-mono tracking-wider text-[#202124] group-hover:text-[#D66A36] uppercase font-semibold">
              The Founder
            </span>
          </button>

          <button
            onClick={() => onNavigate('projects')}
            className="studio-pill px-4 sm:px-5 py-2.5 rounded-full flex items-center gap-2 group cursor-pointer border border-[#A9C8DA]/60 hover:border-[#D66A36] transition-all bg-white/90 shadow-xs"
          >
            <Compass className="w-3.5 h-3.5 text-[#62666B] transition-transform group-hover:scale-110 group-hover:text-[#D66A36]" />
            <span className="text-xs font-mono tracking-wider text-[#202124] group-hover:text-[#D66A36] uppercase font-semibold">
              Our Projects
            </span>
          </button>

          <button
            onClick={() => onNavigate('journal')}
            className="studio-pill px-4 sm:px-5 py-2.5 rounded-full flex items-center gap-2 group cursor-pointer border border-[#A9C8DA]/60 hover:border-[#D66A36] transition-all bg-white/90 shadow-xs"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#D66A36] transition-transform group-hover:scale-110" />
            <span className="text-xs font-mono tracking-wider text-[#202124] group-hover:text-[#D66A36] uppercase font-semibold">
              The Journal
            </span>
          </button>

          <button
            onClick={handleJoinCommunity}
            className="studio-pill px-4 sm:px-5 py-2.5 rounded-full flex items-center gap-2 group cursor-pointer border border-[#A9C8DA]/60 hover:border-[#D66A36] transition-all bg-white/90 shadow-xs"
          >
            <Users className="w-3.5 h-3.5 text-[#D66A36] transition-transform group-hover:scale-110" />
            <span className="text-xs font-mono tracking-wider text-[#202124] group-hover:text-[#D66A36] uppercase font-semibold">
              Join Community
            </span>
            <ExternalLink className="w-3 h-3 text-[#62666B] opacity-60 group-hover:opacity-100" />
          </button>
        </div>

        {/* Minimal Scroll Down Cue */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('founder')}
            className="flex items-center gap-2 text-[#62666B] hover:text-[#202124] transition-colors group cursor-pointer py-1"
            aria-label="Scroll to Founder Section"
          >
            <span className="text-[10px] font-mono tracking-widest uppercase font-semibold">
              SCROLL TO EXPLORE
            </span>
            <ArrowDown className="w-3.5 h-3.5 text-[#D66A36] animate-bounce group-hover:text-[#BF5A28]" />
          </button>
        </div>
      </div>
    </section>
  );
};
