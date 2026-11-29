import React, { useState, useEffect } from 'react';
import { 
  Volume2, 
  VolumeX, 
  Menu, 
  X, 
  ExternalLink 
} from 'lucide-react';
import { ambientAudio } from '../../audio/ambientSynth';
import { OFFICIAL_WHATSAPP_COMMUNITY_URL } from '../../data/communitiesData';
import { SecondCollegeLogo } from './Logo';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
}) => {
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    setIsMuted(ambientAudio.getIsMuted());

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAudioToggle = () => {
    const active = ambientAudio.toggleAudio();
    setIsMuted(!active);
  };

  const navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'founder', label: 'FOUNDER' },
    { id: 'projects', label: 'PROJECTS' },
    { id: 'journal', label: 'JOURNAL' },
    { id: 'connect', label: 'CONNECT' },
  ];

  const handleJoinCommunity = () => {
    window.open(OFFICIAL_WHATSAPP_COMMUNITY_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-4 pointer-events-none">
      <div
        className={`max-w-6xl mx-auto rounded-full pointer-events-auto transition-all duration-300 px-4 sm:px-6 py-2.5 flex items-center justify-between ${
          scrolled
            ? 'bg-white/80 border border-[#A9C8DA]/60 shadow-[0_10px_32px_rgba(32,33,36,0.06)] backdrop-blur-2xl'
            : 'bg-white/70 border border-[#A9C8DA]/45 shadow-[0_4px_20px_rgba(32,33,36,0.03)] backdrop-blur-xl'
        }`}
      >
        {/* Brand Logo with Official Graduation Cap & Wordmark */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center text-left group cursor-pointer focus:outline-none"
          aria-label="2ND COLLEGE Home"
        >
          <SecondCollegeLogo size="sm" />
        </button>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-1.5">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#A9C8DA]/30 text-[#202124] font-bold border border-[#A9C8DA]/70 shadow-xs'
                    : 'text-[#62666B] hover:text-[#202124] hover:bg-[#A9C8DA]/15'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Action Icons: Audio toggle & WhatsApp CTA */}
        <div className="flex items-center gap-2.5">
          {/* Subtle Ambient Audio Toggle (OFF by default) */}
          <button
            onClick={handleAudioToggle}
            className={`p-2 rounded-full border transition-all cursor-pointer ${
              !isMuted
                ? 'bg-[#A9C8DA]/30 border-[#A9C8DA] text-[#202124]'
                : 'bg-white border-[#A9C8DA]/50 text-[#62666B] hover:text-[#202124]'
            }`}
            title={isMuted ? 'Enable subtle ambient resonance' : 'Mute ambient resonance'}
            aria-label={isMuted ? 'Enable ambient audio' : 'Mute ambient audio'}
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>

          {/* 10% Burnt Orange Signature CTA */}
          <button
            onClick={handleJoinCommunity}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#D66A36] text-white hover:bg-[#BF5A28] text-xs font-mono font-semibold tracking-wider transition-all cursor-pointer shadow-xs hover:shadow-[0_4px_14px_rgba(214,106,54,0.35)]"
          >
            <span>COMMUNITY</span>
            <ExternalLink className="w-3 h-3 text-white" />
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full bg-white border border-[#A9C8DA]/60 text-[#202124] hover:bg-[#A9C8DA]/20"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 max-w-sm mx-auto bg-white rounded-2xl p-4 border border-[#A9C8DA]/70 shadow-xl pointer-events-auto space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-mono tracking-wider transition-colors ${
                activeSection === item.id
                  ? 'bg-[#A9C8DA]/30 text-[#202124] font-bold border border-[#A9C8DA]/50'
                  : 'text-[#62666B] hover:bg-[#A9C8DA]/15 hover:text-[#202124]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 border-t border-[#A9C8DA]/40">
            <button
              onClick={() => {
                handleJoinCommunity();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#D66A36] text-white font-mono text-xs font-bold tracking-wider"
            >
              <span>JOIN COMMUNITY</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
