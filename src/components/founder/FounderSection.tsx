import React from 'react';
import founderImage from '../../assets/founder.png';
import { Sparkles, Terminal, Cpu, Compass, Quote } from 'lucide-react';

export const FounderSection: React.FC = () => {
  return (
    <section
      id="founder"
      className="relative w-full py-28 px-4 sm:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Editorial Section Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-16 pb-6 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
            <span className="text-[11px] font-mono tracking-[0.25em] text-[#9CA3AF] uppercase">
              LEADERSHIP & CREATIVE DIRECTION
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display text-[#F5F5F5]">
            THE FOUNDER.
          </h2>
        </div>

        <span className="text-xs font-mono text-[#9CA3AF] tracking-wider">
          ARCHITECTING REAL SYSTEMS & DIGITAL EXPERIENCES
        </span>
      </div>

      {/* Main Asymmetric Editorial Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Authentic Founder Portrait in Frosted Glass Frame */}
        <div className="lg:col-span-5 relative group">
          <div className="studio-card rounded-2xl p-2.5 sm:p-3 relative overflow-hidden transition-all duration-500 hover:border-white/20">
            {/* Ambient Subtle Glow Behind Image */}
            <div className="absolute -inset-1 bg-gradient-to-tr from-white/10 via-transparent to-white/5 rounded-2xl blur-xl opacity-40 group-hover:opacity-70 transition-opacity" />

            <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[#12141A] border border-white/10">
              <img
                src={founderImage}
                alt="T. Dhanush Karthik - Founder of 2ND COLLEGE"
                className="w-full h-full object-cover object-center filter grayscale contrast-110 hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                loading="lazy"
              />

              {/* Frosted Identity Tag Overlay */}
              <div className="absolute bottom-3 left-3 right-3 p-3.5 rounded-lg studio-panel border border-white/15 backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold tracking-tight text-[#F5F5F5] font-display">
                      T. DHANUSH KARTHIK
                    </h3>
                    <p className="text-[10px] font-mono tracking-wider text-[#9CA3AF] uppercase">
                      FOUNDER & CREATIVE TECHNOLOGIST
                    </p>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-[#12141A] border border-white/10 flex items-center justify-center">
                    <Terminal className="w-3.5 h-3.5 text-white/80" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Credential Highlights */}
          <div className="mt-4 grid grid-cols-2 gap-3 text-left">
            <div className="studio-card p-3 rounded-xl border border-white/5">
              <span className="text-[10px] font-mono tracking-widest text-[#9CA3AF] uppercase block mb-1">
                DOMAIN FOCUS
              </span>
              <span className="text-xs font-semibold text-[#F5F5F5]">
                AI & Systems Robotics
              </span>
            </div>
            <div className="studio-card p-3 rounded-xl border border-white/5">
              <span className="text-[10px] font-mono tracking-widest text-[#9CA3AF] uppercase block mb-1">
                ORIGIN
              </span>
              <span className="text-xs font-semibold text-[#F5F5F5]">
                2ND COLLEGE
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Editorial Biography, Vision, and Mission */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Founder Punchline Card */}
          <div className="studio-panel p-6 sm:p-8 rounded-2xl relative border-l-2 border-l-white/60 overflow-hidden">
            <Quote className="w-8 h-8 text-white/20 mb-3" />
            <blockquote className="text-xl sm:text-2xl lg:text-[1.65rem] font-medium tracking-tight text-[#F5F5F5] leading-snug font-display">
              “Think beyond books. Turn knowledge into action.”
            </blockquote>
            <div className="mt-4 flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-white tracking-wider uppercase">
                T. DHANUSH KARTHIK
              </span>
              <span className="text-xs text-[#9CA3AF]">• Founder, 2ND COLLEGE</span>
            </div>
          </div>

          {/* Biography Breakdown */}
          <div className="studio-card p-6 sm:p-7 rounded-2xl space-y-4">
            <h4 className="text-sm font-mono tracking-widest uppercase text-[#9CA3AF] flex items-center gap-2">
              <Cpu className="w-4 h-4 text-white/70" />
              <span>THE CREATOR'S JOURNEY</span>
            </h4>
            <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed font-light">
              <strong className="text-[#F5F5F5] font-medium">T. Dhanush Karthik</strong> is a systems engineer, software craftsman, and creator pioneering sovereign learning technologies. Witnessing the severe intellectual bottleneck created by standardized examinations, he established <strong className="text-[#F5F5F5] font-medium">2ND COLLEGE</strong> as an independent creative company and technological sanctuary for builders who reject artificial limits.
            </p>
            <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed font-light">
              Directly orchestrating projects ranging from <span className="text-[#F5F5F5] font-mono text-xs px-2 py-0.5 rounded bg-white/5 border border-white/10">StudyMate AI</span> to the <span className="text-[#F5F5F5] font-mono text-xs px-2 py-0.5 rounded bg-white/5 border border-white/10">IIRO</span> robotics framework and the <span className="text-[#F5F5F5] font-mono text-xs px-2 py-0.5 rounded bg-white/5 border border-white/10">JARVIS Mark 53</span> autonomous system, he champions a return to first-principles creation, code execution, and peer-to-peer intellect.
            </p>
          </div>

          {/* Two-Column Vision and Mission Dual Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Vision Card */}
            <div className="studio-card p-5 rounded-2xl border border-white/10 space-y-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white/80" />
              </div>
              <h5 className="text-sm font-bold tracking-tight text-[#F5F5F5] uppercase font-mono">
                THE VISION
              </h5>
              <p className="text-xs text-[#9CA3AF] leading-relaxed font-light">
                To transform passive consumers of technology into active architects of autonomous intelligence, providing a launchpad for ideas that matter.
              </p>
            </div>

            {/* Mission Card */}
            <div className="studio-card p-5 rounded-2xl border border-white/10 space-y-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center">
                <Compass className="w-4 h-4 text-white/80" />
              </div>
              <h5 className="text-sm font-bold tracking-tight text-[#F5F5F5] uppercase font-mono">
                THE MISSION
              </h5>
              <p className="text-xs text-[#9CA3AF] leading-relaxed font-light">
                Engineering open, robust technological infrastructure that dismantles educational barriers and enables students to deploy master-grade systems.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Compact Team Subsection Placed Immediately Below Founder */}
      <div className="mt-16 sm:mt-20 pt-10 border-t border-white/[0.08]">
        {/* Subsection Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
              <span className="text-[10px] font-mono tracking-[0.25em] text-[#9CA3AF] uppercase">
                CORE COLLECTIVE
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight font-display text-[#F5F5F5]">
              THE PEOPLE BEHIND THE IDEAS
            </h3>
          </div>
          <p className="text-xs font-mono text-[#9CA3AF] tracking-wider">
            Different strengths. One shared vision.
          </p>
        </div>

        {/* Compact Team Member Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Member 1: A. Bharath Chand */}
          <div className="studio-card p-4 sm:p-5 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 group flex items-center gap-4 sm:gap-5">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden shrink-0 border border-white/15 bg-[#12141A] shadow-inner group-hover:border-white/40 transition-colors">
              <img
                src="/images/team/bharath-chand.png"
                alt="A. Bharath Chand - Co-Founder"
                className="w-full h-full object-cover object-[center_20%] filter grayscale contrast-105 group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="space-y-1 min-w-0">
              <h4 className="text-base sm:text-lg font-bold text-[#F5F5F5] font-display tracking-tight truncate">
                A. Bharath Chand
              </h4>
              <p className="text-xs font-mono text-[#9CA3AF] tracking-wider uppercase">
                Co-Founder, 2ND COLLEGE
              </p>
            </div>
          </div>

          {/* Member 2: V.B.N. Swamy */}
          <div className="studio-card p-4 sm:p-5 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 group flex items-center gap-4 sm:gap-5">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden shrink-0 border border-white/15 bg-[#12141A] shadow-inner group-hover:border-white/40 transition-colors">
              <img
                src="/images/team/vbn-swamy.png"
                alt="V.B.N. Swamy - Creative Media & Communications"
                className="w-full h-full object-cover object-[center_20%] filter grayscale contrast-105 group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="space-y-1 min-w-0">
              <h4 className="text-base sm:text-lg font-bold text-[#F5F5F5] font-display tracking-tight truncate">
                V.B.N. Swamy
              </h4>
              <p className="text-xs font-mono text-white/90 tracking-wider uppercase">
                Creative Media & Communications
              </p>
              <p className="text-[11px] font-mono text-[#9CA3AF] tracking-wider">
                2ND COLLEGE
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
