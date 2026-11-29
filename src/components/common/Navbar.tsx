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
            ? 'liquid-glass-panel shadow-[0_12px_40px_rgba(32,33,36,0.08),inset_0_1.5px_1px_rgba(255,255,255,0.95)]'
            : 'liquid-glass-card shadow-[0_6px_28px_rgba(32,33,36,0.04),inset_0_1.5px_1px_rgba(255,255,255,0.95)]'
        }`}
      >
        {/* Brand Logo with Official Graduation Cap & Wordmark */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center text-left group cursor-pointer focus:outline-none relative z-10"
          aria-label="2ND COLLEGE Home"
        >
          <SecondCollegeLogo size="sm" />
        </button>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-1.5 relative z-10">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#A9C8DA]/35 text-[#202124] font-bold border border-white/80 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_2px_8px_rgba(169,200,218,0.25)]'
                    : 'text-[#62666B] hover:text-[#202124] hover:bg-white/40'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Action Icons: Audio toggle & WhatsApp CTA */}
        <div className="flex items-center gap-2.5 relative z-10">
          {/* Subtle Ambient Audio Toggle (OFF by default) */}
          <button
            onClick={handleAudioToggle}
            className={`w-8 h-8 rounded-full border transition-all cursor-pointer flex items-center justify-center ${
              !isMuted
                ? 'bg-[#A9C8DA]/35 border-white/80 text-[#202124] shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)]'
                : 'liquid-glass-pill border-white/60 text-[#62666B] hover:text-[#202124]'
            }`}
            title={isMuted ? 'Enable subtle ambient resonance' : 'Mute ambient resonance'}
            aria-label={isMuted ? 'Enable ambient audio' : 'Mute ambient audio'}
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>

          {/* 10% Burnt Orange Signature CTA — Liquid Jewel Button */}
          <button
            onClick={handleJoinCommunity}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full liquid-btn-primary text-xs font-mono font-semibold tracking-wider transition-all cursor-pointer"
          >
            <span>COMMUNITY</span>
            <ExternalLink className="w-3 h-3 text-white" />
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full liquid-glass-pill border-white/60 text-[#202124] hover:text-[#D66A36]"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu (Liquid Glass Panel) */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 max-w-sm mx-auto liquid-glass-panel p-4 shadow-xl pointer-events-auto space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-mono tracking-wider transition-colors relative z-10 ${
                activeSection === item.id
                  ? 'bg-[#A9C8DA]/35 text-[#202124] font-bold border border-white/80 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)]'
                  : 'text-[#62666B] hover:bg-white/40 hover:text-[#202124]'
              }`}
            >
              {item.label}
            </button>
          ))}

          <div className="pt-2 border-t border-[#A9C8DA]/40 relative z-10">
            <button
              onClick={() => {
                handleJoinCommunity();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl liquid-btn-primary font-mono text-xs font-bold tracking-wider"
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
