import React from 'react';
import { ArrowUp, Users, ExternalLink } from 'lucide-react';
import { OFFICIAL_WHATSAPP_COMMUNITY_URL } from '../../data/communitiesData';
import { SecondCollegeLogo } from './Logo';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCommunity = () => {
    window.open(OFFICIAL_WHATSAPP_COMMUNITY_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <footer className="liquid-glass-panel rounded-none border-t border-b-0 border-x-0 border-t-white/80 relative z-20 pt-16 pb-12 text-[#62666B] shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-[#A9C8DA]/30">
          {/* Brand & Mission Statement */}
          <div className="space-y-3 max-w-md">
            <SecondCollegeLogo size="sm" />

            <p className="text-xs text-[#62666B] font-normal leading-relaxed pt-1">
              An independent creative company building ideas, technology, digital tools and learning systems.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center gap-5 sm:gap-7 text-xs font-mono font-medium">
            <button
              onClick={() => onNavigate('home')}
              className="text-[#62666B] hover:text-[#202124] transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              onClick={() => onNavigate('founder')}
              className="text-[#62666B] hover:text-[#202124] transition-colors cursor-pointer"
            >
              Founder
            </button>
            <button
              onClick={() => onNavigate('projects')}
              className="text-[#62666B] hover:text-[#202124] transition-colors cursor-pointer"
            >
              Projects
            </button>
            <button
              onClick={() => onNavigate('journal')}
              className="text-[#62666B] hover:text-[#202124] transition-colors cursor-pointer"
            >
              Journal
            </button>
            <button
              onClick={() => onNavigate('connect')}
              className="text-[#62666B] hover:text-[#202124] transition-colors cursor-pointer"
            >
              Connect
            </button>
            <button
              onClick={handleOpenCommunity}
              className="liquid-glass-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-white/70 hover:border-[#D66A36] text-[#202124] transition-all cursor-pointer shadow-xs"
            >
              <Users className="w-3.5 h-3.5 text-[#D66A36]" />
              <span>WhatsApp Hub</span>
              <ExternalLink className="w-2.5 h-2.5 opacity-60" />
            </button>
            <button
              onClick={scrollToTop}
              className="liquid-glass-pill p-2 rounded-full border-white/70 hover:border-[#D66A36] text-[#62666B] hover:text-[#202124] transition-all ml-auto md:ml-0 cursor-pointer shadow-xs"
              title="Return to top"
              aria-label="Return to top"
            >
              <ArrowUp className="w-3.5 h-3.5 text-[#202124]" />
            </button>
          </div>
        </div>

        {/* Bottom Credits & Tagline */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#62666B]">
          <div>
            © 2026 2ND COLLEGE • ALL RIGHTS RESERVED • FOUNDED BY <span className="text-[#202124] font-semibold">T. DHANUSH KARTHIK</span>
          </div>
          <div className="text-[#D66A36] font-bold tracking-widest uppercase">
            IDEAS. TECHNOLOGY. DIGITAL EXPERIENCES.
          </div>
        </div>
      </div>
    </footer>
  );
};
