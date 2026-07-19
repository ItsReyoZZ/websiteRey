import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Shield, Swords, Coins, HelpCircle, Users, BookOpen, MessageSquare } from 'lucide-react';
import { SERVER_CONFIG } from '../data';

import emblemLogo from '../assets/images/ceressmp_emblem_logo_1784465377299.jpg';
import transparentLogo from '../assets/images/ceressmp_logo_transparent_1784469333212.jpg';

interface NavbarProps {
  activePage: 'home' | 'wiki' | 'teams';
  onNavAction: (id: string) => void;
}

export default function Navbar({ activePage, onNavAction }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [logoSrc, setLogoSrc] = useState('/logo.svg');
  const [logoErrorCount, setLogoErrorCount] = useState(0);

  const handleLogoError = () => {
    if (logoErrorCount === 0) {
      setLogoSrc('/logo.png');
      setLogoErrorCount(1);
    } else if (logoErrorCount === 1) {
      setLogoSrc(transparentLogo);
      setLogoErrorCount(2);
    } else if (logoErrorCount === 2) {
      setLogoSrc(emblemLogo);
      setLogoErrorCount(3);
    } else if (logoErrorCount === 3) {
      setLogoSrc("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='45' fill='none' stroke='%233b82f6' stroke-width='4'/><text x='50' y='58' font-size='28' font-family='sans-serif' font-weight='bold' fill='%233b82f6' text-anchor='middle'>C</text></svg>");
      setLogoErrorCount(4);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Home', id: 'home', icon: Swords },
    { name: 'Features', id: 'features', icon: Coins },
    { name: 'Donate Rank', id: 'donate', icon: Shield },
    { name: 'Wiki', id: 'wiki', icon: BookOpen },
    { name: 'Teams', id: 'teams', icon: Users },
  ];

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onNavAction(id);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-black/40 border-b border-white/10 backdrop-blur-md shadow-lg py-3'
            : 'bg-black/20 border-b border-white/5 backdrop-blur-sm py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div 
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-3 cursor-pointer group select-none"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-lg border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all duration-300 group-hover:scale-105 group-hover:border-blue-400/50 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] overflow-hidden">
                <img
                  src={logoSrc}
                  onError={handleLogoError}
                  alt="CeresSMP Logo"
                  className="w-full h-full object-contain filter drop-shadow-[0_2px_5px_rgba(0,0,0,0.3)]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tighter text-white">
                  CERES<span className="text-blue-400">SMP</span>
                </span>
                <span className="text-[9px] font-mono tracking-[0.25em] text-gray-400 uppercase -mt-1 font-bold">
                  SURVIVAL ECONOMY SEMI RPG
                </span>
              </div>
            </div>

            {/* Desktop Menu */}
            <nav className="hidden md:flex items-center gap-2 text-sm font-medium text-gray-400">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-blue-400 rounded-lg hover:bg-white/5 transition-all duration-200 relative group"
                  >
                    <span className="flex items-center gap-1.5">
                      <Icon className="w-3.5 h-3.5 text-gray-500 group-hover:text-blue-400 transition-colors" />
                      {item.name}
                    </span>
                    <span className="absolute bottom-1 left-4 right-4 h-[2px] bg-blue-500 origin-left transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                  </button>
                );
              })}
              <a
                href={SERVER_CONFIG.discordUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-blue-400 rounded-lg hover:bg-white/5 transition-all duration-200"
              >
                <span className="flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5" />
                  Discord
                </span>
              </a>
            </nav>

            {/* Right Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={() => handleNavClick('tutorial')}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-bold text-sm transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] border border-blue-400/30 active:scale-95 cursor-pointer"
              >
                JOIN SERVER
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={() => handleNavClick('tutorial')}
                className="px-3 py-1.5 rounded-md font-display font-bold text-[10px] tracking-wider uppercase text-white bg-gradient-to-r from-neon-blue to-neon-purple shadow-sm border border-white/10"
              >
                JOIN
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-brand-dark/95 backdrop-blur-lg flex flex-col justify-center md:hidden"
          >
            <div className="absolute top-5 right-5">
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-3 rounded-full bg-white/5 text-gray-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="px-6 py-12 flex flex-col items-center gap-6">
              {/* Logo in menu */}
              <div className="flex flex-col items-center gap-2 mb-6">
                <div className="w-16 h-16 rounded-xl border border-blue-500/40 p-[2px] shadow-lg shadow-blue-500/10 flex items-center justify-center overflow-hidden">
                  <img
                    src={logoSrc}
                    onError={handleLogoError}
                    alt="CeresSMP Logo"
                    className="w-full h-full object-contain filter drop-shadow-[0_2px_5px_rgba(0,0,0,0.3)]"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="font-display font-extrabold text-2xl tracking-wider text-white uppercase">
                  Ceres<span className="text-neon-purple">SMP</span>
                </span>
                <div className="h-0.5 w-16 bg-gradient-to-r from-neon-blue to-neon-purple" />
              </div>

              <nav className="flex flex-col items-center gap-4 w-full max-w-xs">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className="w-full py-3 px-4 rounded-xl text-center text-lg font-medium text-gray-200 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/5 transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      <Icon className="w-5 h-5 text-neon-blue" />
                      {item.name}
                    </button>
                  );
                })}
                <a
                  href={SERVER_CONFIG.discordUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 px-4 rounded-xl text-center text-lg font-medium text-gray-200 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/5 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-5 h-5 text-[#5865F2]" />
                  Discord Community
                </a>
              </nav>

              <button
                onClick={() => handleNavClick('tutorial')}
                className="mt-6 w-full max-w-xs py-4 px-6 rounded-xl font-display font-extrabold text-sm tracking-wider uppercase text-white bg-gradient-to-r from-neon-blue via-indigo-600 to-neon-purple shadow-lg shadow-neon-purple/20 border border-white/10 flex items-center justify-center gap-2"
              >
                <Swords className="w-4 h-4 animate-bounce" />
                MULAI BERMAIN
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
