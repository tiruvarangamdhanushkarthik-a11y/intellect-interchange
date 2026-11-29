import React from 'react';
import { ArrowUp, Users, ExternalLink } from 'lucide-react';
import { OFFICIAL_WHATSAPP_COMMUNITY_URL } from '../../data/communitiesData';
import { SecondCollegeLogo } from './Logo';

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const OFFICIAL_INSTAGRAM_URL = "https://www.instagram.com/2nd_college.co/";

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
              An independent creative company exploring ideas, minds, and meaningful conversations.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-xs font-mono font-medium">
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

            {/* Official Instagram Link */}
            <a
              href={OFFICIAL_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass-pill inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border-white/70 hover:border-[#D66A36] text-[#202124] transition-all cursor-pointer shadow-xs"
              title="Official 2ND COLLEGE Instagram"
            >
              <InstagramIcon className="w-3.5 h-3.5 text-pink-500" />
              <span>@2nd_college.co</span>
              <ExternalLink className="w-2.5 h-2.5 opacity-60" />
            </a>

            {/* WhatsApp Community Link */}
            <button
              onClick={handleOpenCommunity}
              className="liquid-glass-pill inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border-white/70 hover:border-[#D66A36] text-[#202124] transition-all cursor-pointer shadow-xs"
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
            IDEAS. MINDS. MEANINGFUL CONVERSATIONS.
          </div>
        </div>
      </div>
    </footer>
  );
};
