import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sword, RotateCw, Sparkles, Volume2, VolumeX } from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServerStatus from './components/ServerStatus';
import About from './components/About';
import Features from './components/Features';
import Donate from './components/Donate';
import Tutorial from './components/Tutorial';
import Vote from './components/Vote';
import Staff from './components/Staff';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Wiki from './components/Wiki';
import Teams from './components/Teams';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('Memuat CeresSMP...');

  // Fun Minecraft loading splash text phrases
  const loadingTexts = [
    'Menghubungkan ke server...',
    'Menyusun balok-balok dunia...',
    'Memuat custom enchantment...',
    'Membangun Dungeon eksklusif...',
    'Mempersiapkan boss battle...',
    'Menyinkronkan status pemain...',
    'CeresSMP siap dimainkan!'
  ];

  useEffect(() => {
    // Progress bar speed simulation
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setLoading(false);
          }, 400);
          return 100;
        }
        
        // Dynamic loading text depending on progress
        const textIndex = Math.floor((prev / 100) * loadingTexts.length);
        if (loadingTexts[textIndex]) {
          setLoadingText(loadingTexts[textIndex]);
        }

        return prev + Math.floor(Math.random() * 15 + 8);
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  const [activePage, setActivePage] = useState<'home' | 'wiki' | 'teams'>('home');

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Navbar height offset
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleNavAction = (id: string) => {
    if (id === 'wiki') {
      setActivePage('wiki');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (id === 'teams') {
      setActivePage('teams');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (id === 'home') {
      setActivePage('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setActivePage('home');
      // If we are currently on a different page, wait a tiny bit for render before scrolling
      if (activePage !== 'home') {
        setTimeout(() => {
          handleScrollTo(id);
        }, 150);
      } else {
        handleScrollTo(id);
      }
    }
  };

  return (
    <div className="relative min-h-screen bg-brand-dark selection:bg-neon-blue/30 selection:text-white">
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[9999] bg-brand-dark flex flex-col items-center justify-center p-6"
          >
            {/* Minecraft Background Matrix Pattern */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#1f1f2e_1px,transparent_1px)] [background-size:16px_16px]" />
            
            {/* Animated Loading Badge */}
            <div className="relative mb-8 flex flex-col items-center">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-neon-blue to-neon-purple p-[2px] animate-bounce shadow-[0_0_40px_rgba(0,210,255,0.2)]">
                <div className="w-full h-full bg-brand-dark rounded-xl flex items-center justify-center">
                  <Sword className="w-10 h-10 text-white animate-pulse" />
                </div>
              </div>
              <div className="absolute -bottom-2 px-3 py-0.5 rounded bg-neon-purple text-[10px] font-mono font-bold tracking-widest text-white uppercase shadow-md">
                LOADING
              </div>
            </div>

            {/* Branding */}
            <h1 className="text-3xl font-display font-black tracking-wider text-white mb-2">
              Ceres<span className="text-neon-purple">SMP</span>
            </h1>
            <p className="text-xs font-mono text-gray-500 uppercase tracking-[0.25em] mb-10 text-center">
              Survival Economy & Semi RPG Server
            </p>

            {/* Minecraft Loading Bar */}
            <div className="w-full max-w-sm">
              <div className="flex justify-between items-center text-xs font-mono text-gray-400 mb-2">
                <span className="animate-pulse">{loadingText}</span>
                <span className="text-neon-blue font-bold">{Math.min(progress, 100)}%</span>
              </div>
              <div className="w-full h-2.5 bg-white/[0.04] border border-white/10 rounded-full overflow-hidden p-[2px]">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-neon-blue via-indigo-500 to-neon-purple"
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(progress, 100)}%` }}
                  transition={{ ease: 'easeOut' }}
                />
              </div>
            </div>

            {/* Quick splash tip */}
            <p className="text-[10px] font-mono text-gray-600 mt-8 absolute bottom-8 text-center max-w-xs">
              Tips: Voting server CeresSMP harian memberikan Anda Key Crates gratis untuk ditukarkan in-game!
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* High density theme background glows and overlays */}
            <div className="high-density-blobs" />

            {/* Audio Ambient Trigger (for immersive play if needed, subtle aesthetic button) */}
            <div className="fixed bottom-6 right-6 z-40">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-card/80 border border-white/10 backdrop-blur-md shadow-lg">
                <span className="w-2 h-2 rounded-full bg-neon-blue animate-pulse" />
                <span className="text-[10px] font-mono text-gray-300 font-bold uppercase tracking-wider">
                  ceressmp.fun
                </span>
              </div>
            </div>

            {/* Standard Modules Section List */}
            <Navbar activePage={activePage} onNavAction={handleNavAction} />

            <AnimatePresence mode="wait">
              {activePage === 'home' && (
                <motion.div
                  key="home-page"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  <Hero onScrollTo={handleNavAction} />
                  <ServerStatus />
                  <About />
                  <Features />
                  <Donate />
                  <Tutorial />
                  <Vote />
                  <Staff />
                  <FAQ />
                  <CTA onScrollTo={handleNavAction} />
                </motion.div>
              )}

              {activePage === 'wiki' && (
                <motion.div
                  key="wiki-page"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  <Wiki onScrollTo={handleNavAction} onGoToTeams={() => handleNavAction('teams')} />
                </motion.div>
              )}

              {activePage === 'teams' && (
                <motion.div
                  key="teams-page"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  <Teams onScrollTo={handleNavAction} onGoToWiki={() => handleNavAction('wiki')} />
                </motion.div>
              )}
            </AnimatePresence>

            <Footer onScrollTo={handleNavAction} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
