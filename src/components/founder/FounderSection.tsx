import React from 'react';
import founderImage from '../../assets/founder.png';
import { Sparkles, Terminal, Cpu, Compass, Quote, BookOpen, ChevronRight, Mic, Radio } from 'lucide-react';

export const FounderSection: React.FC = () => {
  return (
    <section
      id="founder"
      className="relative w-full py-28 px-4 sm:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Editorial Section Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-16 pb-6 border-b border-[#A9C8DA]/40">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D66A36]" />
            <span className="text-[11px] font-mono tracking-[0.25em] text-[#62666B] uppercase font-semibold">
              LEADERSHIP & CREATIVE DIRECTION
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display text-[#202124]">
            THE FOUNDER.
          </h2>
        </div>

        <span className="text-xs font-mono text-[#62666B] tracking-wider font-medium">
          ARCHITECTING REAL SYSTEMS & DIGITAL EXPERIENCES
        </span>
      </div>

      {/* Main Asymmetric Editorial Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Authentic Founder Portrait in Liquid Glass Frame */}
        <div className="lg:col-span-5 relative group">
          <div className="liquid-glass-card rounded-2xl p-2.5 sm:p-3 relative overflow-hidden transition-all duration-500 hover:border-white/90">
            {/* Ambient Ice Blue Background Accent */}
            <div className="absolute -inset-1 bg-gradient-to-tr from-[#A9C8DA]/30 via-transparent to-[#D66A36]/10 rounded-2xl blur-xl opacity-60 group-hover:opacity-90 transition-opacity" />

            <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[#F3F3F1]/80 backdrop-blur-sm border border-[#A9C8DA]/40">
              <img
                src={founderImage}
                alt="T. Dhanush Karthik - Founder of 2ND COLLEGE"
                className="w-full h-full object-cover object-center filter grayscale contrast-110 hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                loading="lazy"
              />

              {/* Identity Tag Overlay */}
              <div className="absolute bottom-3 left-3 right-3 p-3.5 rounded-lg liquid-glass-panel border-white/75 shadow-xs">
                <div className="flex items-center justify-between relative z-10">
                  <div>
                    <h3 className="text-sm font-bold tracking-tight text-[#202124] font-display">
                      T. DHANUSH KARTHIK
                    </h3>
                    <p className="text-[10px] font-mono tracking-wider text-[#D66A36] uppercase font-bold">
                      FOUNDER & CREATIVE TECHNOLOGIST
                    </p>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-[#A9C8DA]/30 border border-white/70 flex items-center justify-center">
                    <Terminal className="w-3.5 h-3.5 text-[#202124]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Credential Highlights */}
          <div className="mt-4 space-y-3 text-left">
            {/* Primary Credentials: Focused Domains & Organization */}
            <div className="grid grid-cols-2 gap-3">
              <div className="liquid-glass-pill p-3 rounded-xl border-white/70 shadow-xs transition-all">
                <span className="text-[10px] font-mono tracking-widest text-[#62666B] uppercase block mb-1 font-semibold relative z-10">
                  FOCUSED DOMAINS
                </span>
                <span className="text-xs font-semibold text-[#202124] relative z-10">
                  Artificial Intelligence
                </span>
              </div>
              <div className="liquid-glass-pill p-3 rounded-xl border-white/70 shadow-xs transition-all">
                <span className="text-[10px] font-mono tracking-widest text-[#62666B] uppercase block mb-1 font-semibold relative z-10">
                  ORGANIZATION
                </span>
                <span className="text-xs font-semibold text-[#202124] relative z-10">
                  2ND COLLEGE
                </span>
              </div>
            </div>

            {/* Professional Roles Directly Below Focused Domains */}
            <div className="grid grid-cols-2 gap-3">
              <div className="liquid-glass-pill p-3 rounded-xl border-white/70 shadow-xs transition-all">
                <span className="text-[10px] font-mono tracking-widest text-[#62666B] uppercase block mb-1 font-semibold relative z-10">
                  PROFESSIONAL ROLE
                </span>
                <span className="text-xs font-semibold text-[#202124] relative z-10 flex items-center gap-1.5">
                  <Mic className="w-3.5 h-3.5 text-[#D66A36]" />
                  Speaker
                </span>
              </div>
              <div className="liquid-glass-pill p-3 rounded-xl border-white/70 shadow-xs transition-all">
                <span className="text-[10px] font-mono tracking-widest text-[#62666B] uppercase block mb-1 font-semibold relative z-10">
                  PROFESSIONAL ROLE
                </span>
                <span className="text-xs font-semibold text-[#202124] relative z-10 flex items-center gap-1.5">
                  <Radio className="w-3.5 h-3.5 text-[#D66A36]" />
                  Host
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Editorial Biography, Vision, and Mission */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Founder Punchline Card */}
          <div className="liquid-glass-panel p-6 sm:p-8 rounded-2xl relative border-l-4 border-l-[#D66A36] border-white/70 shadow-[0_16px_44px_rgba(32,33,36,0.05)] overflow-hidden transition-all duration-300">
            <div className="relative z-10">
              <Quote className="w-8 h-8 text-[#D66A36]/30 mb-3" />
              <blockquote className="text-xl sm:text-2xl lg:text-[1.65rem] font-medium tracking-tight text-[#202124] leading-snug font-display">
                “Think beyond books. Turn knowledge into action.”
              </blockquote>
              <div className="mt-4 flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-[#D66A36] tracking-wider uppercase">
                  T. DHANUSH KARTHIK
                </span>
                <span className="text-xs text-[#62666B]">• Founder, 2ND COLLEGE</span>
              </div>
            </div>
          </div>

          {/* Biography Breakdown */}
          <div className="liquid-glass-panel p-6 sm:p-7 rounded-2xl border-white/70 shadow-[0_16px_44px_rgba(32,33,36,0.05)] space-y-4 transition-all duration-300">
            <div className="relative z-10 space-y-4">
              <h4 className="text-sm font-mono tracking-widest uppercase text-[#202124] flex items-center gap-2 font-bold">
                <Cpu className="w-4 h-4 text-[#D66A36]" />
                <span>THE CREATOR'S JOURNEY</span>
              </h4>
              <p className="text-sm sm:text-base text-[#62666B] leading-relaxed font-normal">
                <strong className="text-[#202124] font-medium">T. Dhanush Karthik</strong> is a systems engineer, software craftsman, and creator pioneering sovereign learning technologies. Witnessing the severe intellectual bottleneck created by standardized examinations, he established <strong className="text-[#202124] font-medium">2ND COLLEGE</strong> as an independent creative company and technological sanctuary for builders who reject artificial limits.
              </p>
              <p className="text-sm sm:text-base text-[#62666B] leading-relaxed font-normal">
                Directly orchestrating projects ranging from <span className="text-[#202124] font-mono text-xs px-2 py-0.5 rounded bg-white/40 border border-white/60 font-medium">StudyMate AI</span> to the <span className="text-[#202124] font-mono text-xs px-2 py-0.5 rounded bg-white/40 border border-white/60 font-medium">IIRO</span> framework and the <span className="text-[#202124] font-mono text-xs px-2 py-0.5 rounded bg-white/40 border border-white/60 font-medium">L.U.C.A.S</span> personal AI assistant, he champions a return to first-principles creation, code execution, and peer-to-peer intellect.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => {
                    const el = document.getElementById('journal');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="liquid-btn-secondary text-xs px-4 py-2 flex items-center gap-2 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#D66A36]" />
                  <span>Read Founder's Dispatches</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#D66A36]" />
                </button>
              </div>
            </div>
          </div>

          {/* Two-Column Vision and Mission Dual Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Vision Card */}
            <div className="liquid-glass-subtle p-5 rounded-2xl border-white/70 space-y-2.5 shadow-xs transition-all hover:scale-[1.01]">
              <div className="relative z-10 space-y-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#D66A36]/15 border border-[#D66A36]/30 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-[#D66A36]" />
                </div>
                <h5 className="text-sm font-bold tracking-tight text-[#202124] uppercase font-mono">
                  THE VISION
                </h5>
                <p className="text-xs text-[#62666B] leading-relaxed font-normal">
                  To transform passive consumers of technology into active architects of autonomous intelligence, providing a launchpad for ideas that matter.
                </p>
              </div>
            </div>

            {/* Mission Card */}
            <div className="liquid-glass-subtle p-5 rounded-2xl border-white/70 space-y-2.5 shadow-xs transition-all hover:scale-[1.01]">
              <div className="relative z-10 space-y-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#A9C8DA]/40 border border-white/70 flex items-center justify-center">
                  <Compass className="w-4 h-4 text-[#202124]" />
                </div>
                <h5 className="text-sm font-bold tracking-tight text-[#202124] uppercase font-mono">
                  THE MISSION
                </h5>
                <p className="text-xs text-[#62666B] leading-relaxed font-normal">
                  Engineering open, robust technological infrastructure that dismantles educational barriers and enables students to deploy master-grade systems.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Compact Team Subsection Placed Immediately Below Founder */}
      <div className="mt-16 sm:mt-20 pt-10 border-t border-[#A9C8DA]/40">
        {/* Subsection Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D66A36]" />
              <span className="text-[10px] font-mono tracking-[0.25em] text-[#62666B] uppercase font-semibold">
                CORE COLLECTIVE
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight font-display text-[#202124]">
              THE PEOPLE BEHIND THE IDEAS
            </h3>
          </div>
          <p className="text-xs font-mono text-[#62666B] tracking-wider">
            Different strengths. One shared vision.
          </p>
        </div>

        {/* Compact Team Member Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Member 1: A. Bharath Chand */}
          <div className="liquid-glass-interactive p-4 sm:p-5 rounded-2xl border-white/70 hover:border-[#D66A36]/60 transition-all duration-300 group flex items-center gap-4 sm:gap-5 shadow-[0_10px_30px_rgba(32,33,36,0.04)]">
            <div className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden shrink-0 border-2 border-white/80 bg-white/40 shadow-inner group-hover:border-[#D66A36] transition-colors">
              <img
                src="/images/team/bharath-chand.png"
                alt="A. Bharath Chand - Co-Founder"
                className="w-full h-full object-cover object-[center_20%] filter grayscale contrast-105 group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="space-y-1 min-w-0 relative z-10">
              <h4 className="text-base sm:text-lg font-bold text-[#202124] font-display tracking-tight truncate">
                A. Bharath Chand
              </h4>
              <p className="text-xs font-mono text-[#D66A36] tracking-wider uppercase font-semibold">
                Co-Founder, 2ND COLLEGE
              </p>
            </div>
          </div>

          {/* Member 2: V.B.N. Swamy */}
          <div className="liquid-glass-interactive p-4 sm:p-5 rounded-2xl border-white/70 hover:border-[#D66A36]/60 transition-all duration-300 group flex items-center gap-4 sm:gap-5 shadow-[0_10px_30px_rgba(32,33,36,0.04)]">
            <div className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden shrink-0 border-2 border-white/80 bg-white/40 shadow-inner group-hover:border-[#D66A36] transition-colors">
              <img
                src="/images/team/vbn-swamy.png"
                alt="V.B.N. Swamy - Creative Media & Communications"
                className="w-full h-full object-cover object-[center_20%] filter grayscale contrast-105 group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="space-y-1 min-w-0 relative z-10">
              <h4 className="text-base sm:text-lg font-bold text-[#202124] font-display tracking-tight truncate">
                V.B.N. Swamy
              </h4>
              <p className="text-xs font-mono text-[#D66A36] tracking-wider uppercase font-semibold">
                Creative Media & Communications
              </p>
              <p className="text-[11px] font-mono text-[#62666B] tracking-wider">
                2ND COLLEGE
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
