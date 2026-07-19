import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Copy, Check, Gamepad2, Compass, MessageSquare, ShieldCheck, Cpu, Terminal, Layers } from 'lucide-react';
import { SERVER_CONFIG } from '../data';

// Import premium background images and logos through Vite ESM imports
import heroBg from '../assets/images/ceressmp_fantasy_hero_bg_1784465361565.jpg';
import emblemLogo from '../assets/images/ceressmp_emblem_logo_1784465377299.jpg';
import transparentLogo from '../assets/images/ceressmp_logo_transparent_1784469333212.jpg';

interface HeroProps {
  onScrollTo: (id: string) => void;
}

export default function Hero({ onScrollTo }: HeroProps) {
  const [copiedType, setCopiedType] = useState<string | null>(null);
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
      // Fallback SVG data URI if all fail
      setLogoSrc("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='45' fill='none' stroke='%233b82f6' stroke-width='4'/><text x='50' y='58' font-size='28' font-family='sans-serif' font-weight='bold' fill='%233b82f6' text-anchor='middle'>C</text></svg>");
      setLogoErrorCount(4);
    }
  };

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => {
      setCopiedType(null);
    }, 2500);
  };

  // Generate some coordinates for absolute floating particles in background
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 6 + 3,
    delay: Math.random() * 5,
    duration: Math.random() * 10 + 10,
  }));

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-brand-dark">
      {/* Background Image with rich filters and overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="CeresSMP Fantasy Spawn"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover scale-105 filter brightness-[0.4] contrast-[1.1]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/60 via-transparent to-brand-dark/60" />
        {/* Neon blue and purple ambient backglows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-neon-blue/15 blur-[120px] pointer-events-none animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-neon-purple/15 blur-[120px] pointer-events-none animate-pulse-slow" />
      </div>

      {/* Floating Magic Particles */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ y: '110%', x: `${p.x}%`, opacity: 0 }}
            animate={{
              y: '-10%',
              opacity: [0, 0.7, 0.7, 0],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: 'easeInOut',
            }}
            style={{
              width: p.size,
              height: p.size,
            }}
            className={`absolute rounded-full filter blur-[1px] ${
              p.id % 3 === 0
                ? 'bg-neon-blue'
                : p.id % 3 === 1
                ? 'bg-neon-purple'
                : 'bg-minecraft-gold'
            }`}
          />
        ))}
      </div>

      {/* Main Content Area */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col items-center text-center">
        {/* Animated Ceres Emblem (Fade + Zoom Entrance, then Infinite Float and Hover Scale) */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-8 flex justify-center"
        >
          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              y: {
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              },
            }}
            whileHover={{ scale: 1.08 }}
            className="relative group cursor-pointer w-[140px] h-[140px] md:w-[180px] md:h-[180px] lg:w-[220px] lg:h-[220px]"
            onClick={() => onScrollTo('about')}
          >
            {/* Neon Blue Glow behind */}
            <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-xl opacity-80 group-hover:opacity-100 group-hover:blur-2xl transition-all duration-300" />
            
            {/* Border Glow & Image Container (no background color to respect transparent PNGs) */}
            <div className="relative w-full h-full rounded-full border border-blue-500/40 p-[3px] shadow-[0_0_20px_rgba(59,130,246,0.3)] group-hover:border-blue-400/60 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-all duration-300 flex items-center justify-center">
              <img
                src={logoSrc}
                onError={handleLogoError}
                alt="CeresSMP Logo"
                className="w-full h-full object-contain filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)] transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Animated decorative dashed ring */}
            <div className="absolute -inset-3 rounded-full border border-dashed border-blue-500/20 animate-[spin_60s_linear_infinite] pointer-events-none group-hover:border-blue-500/40 transition-colors duration-300" />
          </motion.div>
        </motion.div>

        {/* Hero Badge */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs font-mono font-bold tracking-wider text-green-300 uppercase">
            Server Aktif & Online
          </span>
        </motion.div>

        {/* Big Displays Title */}
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="text-4xl sm:text-6xl md:text-7.5xl font-display font-black tracking-tighter text-white mb-4 uppercase drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
        >
          WELCOME TO<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-amber-400 animate-glow">CERESSMP</span>
        </motion.h1>

        {/* Subtitle with colored badges */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-sm sm:text-lg md:text-xl font-medium tracking-wide text-gray-300 mb-5 max-w-2xl"
        >
          Survival Economy <span className="text-neon-purple">•</span> Semi RPG <span className="text-neon-blue">•</span> Crossplay Java & Bedrock
        </motion.p>

        {/* Description Paragraph */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-sm sm:text-base text-gray-400 max-w-3xl mb-10 leading-relaxed font-light"
        >
          Bergabunglah bersama ribuan pemain dalam petualangan Survival Economy yang penuh tantangan, 
          fitur RPG modern, Custom Enchant, Dungeon, Boss Battle, dan komunitas yang aktif.
        </motion.p>

        {/* 4 Big Buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-4xl mb-16"
        >
          {/* Join Server */}
          <button
            onClick={() => onScrollTo('tutorial')}
            className="group relative flex items-center justify-center gap-3 py-4 px-6 rounded-xl font-display font-bold text-sm tracking-wider uppercase text-white bg-gradient-to-r from-neon-blue to-indigo-600 shadow-lg shadow-neon-blue/15 hover:shadow-neon-blue/30 hover:scale-103 active:scale-98 transition-all duration-300 border border-white/10"
          >
            <Gamepad2 className="w-5 h-5 text-cyan-200 group-hover:rotate-12 transition-transform" />
            <span>Join Server</span>
            <span className="absolute inset-0 rounded-xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>

          {/* Copy IP */}
          <button
            onClick={() => handleCopy(SERVER_CONFIG.ip, 'IP')}
            className="group relative flex items-center justify-center gap-3 py-4 px-6 rounded-xl font-display font-bold text-sm tracking-wider uppercase text-white bg-brand-card/80 border border-white/10 hover:border-neon-blue/40 backdrop-blur-md shadow-lg hover:scale-103 active:scale-98 transition-all duration-300"
          >
            {copiedType === 'IP' ? (
              <Check className="w-5 h-5 text-green-400 animate-bounce" />
            ) : (
              <Copy className="w-5 h-5 text-gray-400 group-hover:text-neon-blue transition-colors" />
            )}
            <span>{copiedType === 'IP' ? 'IP Terkopil!' : 'Copy IP'}</span>
          </button>

          {/* Discord */}
          <a
            href={SERVER_CONFIG.discordUrl}
            target="_blank"
            rel="noreferrer"
            className="group relative flex items-center justify-center gap-3 py-4 px-6 rounded-xl font-display font-bold text-sm tracking-wider uppercase text-white bg-[#5865F2] hover:bg-[#4752C4] shadow-lg shadow-[#5865F2]/10 hover:shadow-[#5865F2]/25 hover:scale-103 active:scale-98 transition-all duration-300 border border-white/5"
          >
            <MessageSquare className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
            <span>Discord</span>
          </a>

          {/* Donate Rank */}
          <button
            onClick={() => onScrollTo('donate')}
            className="group relative flex items-center justify-center gap-3 py-4 px-6 rounded-xl font-display font-bold text-sm tracking-wider uppercase text-white bg-gradient-to-r from-neon-purple to-pink-600 shadow-lg shadow-neon-purple/15 hover:shadow-neon-purple/30 hover:scale-103 active:scale-98 transition-all duration-300 border border-white/10"
          >
            <ShieldCheck className="w-5 h-5 text-fuchsia-200 group-hover:animate-pulse" />
            <span>Donate Rank</span>
          </button>
        </motion.div>

        {/* Server Information Cards */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full max-w-5xl"
        >
          {/* IP address card */}
          <div className="relative group p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl hover:border-blue-500/50 hover:bg-white/10 transition-all duration-300">
            <div className="absolute top-3 right-3 text-blue-400/30 group-hover:text-blue-400 transition-colors">
              <Compass className="w-4 h-4" />
            </div>
            <p className="text-[10px] font-mono font-bold text-gray-400 tracking-widest uppercase mb-1">
              IP Address
            </p>
            <p className="text-base sm:text-lg font-mono font-bold text-blue-400 tracking-wide">
              {SERVER_CONFIG.ip}
            </p>
            <button
              onClick={() => handleCopy(SERVER_CONFIG.ip, 'IP')}
              className="mt-2 text-[10px] font-mono tracking-wider text-gray-500 hover:text-blue-400 flex items-center justify-center gap-1 mx-auto transition-colors cursor-pointer"
            >
              <Copy className="w-3 h-3" /> Klik untuk copy
            </button>
          </div>

          {/* Port card */}
          <div className="relative group p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl hover:border-purple-500/50 hover:bg-white/10 transition-all duration-300">
            <div className="absolute top-3 right-3 text-purple-400/30 group-hover:text-purple-400 transition-colors">
              <Cpu className="w-4 h-4" />
            </div>
            <p className="text-[10px] font-mono font-bold text-gray-400 tracking-widest uppercase mb-1">
              Bedrock Port
            </p>
            <p className="text-base sm:text-lg font-mono font-bold text-purple-400 tracking-wide">
              {SERVER_CONFIG.port}
            </p>
            <button
              onClick={() => handleCopy(SERVER_CONFIG.port.toString(), 'PORT')}
              className="mt-2 text-[10px] font-mono tracking-wider text-gray-500 hover:text-purple-400 flex items-center justify-center gap-1 mx-auto transition-colors cursor-pointer"
            >
              <Copy className="w-3 h-3" /> Klik untuk copy
            </button>
          </div>

          {/* Version card */}
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl hover:border-emerald-500/50 hover:bg-white/10 transition-all duration-300">
            <div className="text-[10px] font-mono font-bold text-gray-400 tracking-widest uppercase mb-1">
              Version Supported
            </div>
            <div className="text-base sm:text-lg font-mono font-bold text-emerald-400 tracking-wide">
              {SERVER_CONFIG.version}
            </div>
            <p className="text-[10px] font-mono text-gray-500 mt-2">
              Minecraft Java & Bedrock
            </p>
          </div>

          {/* Platforms card */}
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl hover:border-amber-500/50 hover:bg-white/10 transition-all duration-300">
            <div className="text-[10px] font-mono font-bold text-gray-400 tracking-widest uppercase mb-1">
              Platform Support
            </div>
            <div className="text-sm font-mono font-bold text-amber-400 flex flex-col gap-0.5 justify-center">
              <span>🟢 Java Edition (PC)</span>
              <span>🟢 Bedrock (HP/Console)</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Dynamic Toast Feedback Overlay */}
      <AnimatePresence>
        {copiedType && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 z-50 left-1/2 -translate-x-1/2 p-1.5 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple shadow-2xl"
          >
            <div className="px-5 py-3 rounded-lg bg-brand-dark/95 border border-white/10 flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-green-500/10 flex items-center justify-center text-green-400">
                <Check className="w-4 h-4" />
              </div>
              <p className="text-sm font-medium text-white">
                Berhasil menyalin <span className="text-neon-blue font-bold font-mono">{copiedType}</span> ke clipboard!
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
