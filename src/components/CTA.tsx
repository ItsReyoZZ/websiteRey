import { motion } from 'motion/react';
import { Gamepad2, Shield, MessageSquare, Compass } from 'lucide-react';
import { SERVER_CONFIG } from '../data';

interface CTAProps {
  onScrollTo: (id: string) => void;
}

export default function CTA({ onScrollTo }: CTAProps) {
  return (
    <section className="relative py-24 bg-black/20 overflow-hidden border-t border-white/10">
      {/* Immersive background backdrop blooms */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute top-1/2 left-1/4 w-80 h-80 rounded-full bg-blue-500/15 blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-purple-500/15 blur-[120px] animate-pulse-slow" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="p-8 sm:p-16 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl relative overflow-hidden group"
        >
          {/* Subtle animated light sweep */}
          <div className="absolute -inset-x-full top-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent group-hover:animate-[wiggle_4s_ease-in-out_infinite] pointer-events-none" />

          {/* Icon Badge */}
          <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-blue-400 mx-auto mb-6 shadow-inner animate-float">
            <Gamepad2 className="w-8 h-8" />
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight leading-tight uppercase">
            Siap Memulai Petualanganmu?
          </h2>

          {/* Description */}
          <p className="text-gray-400 text-sm sm:text-lg mt-4 max-w-2xl mx-auto leading-relaxed font-light">
            Gabung sekarang dan bangun kerajaanmu bersama komunitas CeresSMP. Dunia petualangan tanpa batas yang penuh tantangan, 
            ekonomi hidup, dan kawan bermain sedang menantimu!
          </p>

          {/* Action buttons list */}
          <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 justify-center">
            
            {/* Join server tutorial link */}
            <button
              onClick={() => onScrollTo('tutorial')}
              className="w-full sm:w-auto group relative flex items-center justify-center gap-2.5 py-4 px-8 rounded-xl font-display font-bold text-sm tracking-wider uppercase text-white bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg shadow-blue-500/20 hover:shadow-purple-500/35 transition-all duration-300 border border-white/10 hover:scale-103"
            >
              <Compass className="w-5 h-5 group-hover:rotate-45 transition-transform" />
              <span>Join Server</span>
            </button>

            {/* Discord invite link */}
            <a
              href={SERVER_CONFIG.discordUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto group relative flex items-center justify-center gap-2.5 py-4 px-8 rounded-xl font-display font-bold text-sm tracking-wider uppercase text-white bg-[#5865F2] hover:bg-[#4752C4] shadow-lg shadow-[#5865F2]/10 hover:shadow-[#5865F2]/25 transition-all duration-300 border border-white/5 hover:scale-103"
            >
              <MessageSquare className="w-5 h-5 group-hover:scale-115 transition-transform" />
              <span>Discord Community</span>
            </a>

            {/* Store/Donation Link */}
            <button
              onClick={() => onScrollTo('donate')}
              className="w-full sm:w-auto group relative flex items-center justify-center gap-2.5 py-4 px-8 rounded-xl font-display font-bold text-sm tracking-wider uppercase text-white bg-black/40 border border-white/10 hover:border-purple-500/50 hover:bg-black/60 transition-all duration-300 hover:scale-103"
            >
              <Shield className="w-5 h-5 text-purple-400 group-hover:animate-pulse" />
              <span>Beli Rank Shop</span>
            </button>
          </div>

          {/* Subtext info */}
          <p className="text-xs text-gray-500 font-mono mt-8">
            Dukung server CeresSMP agar tetap aktif: <span className="text-blue-400">ceressmp.fun</span> • Port: <span className="text-purple-400">{SERVER_CONFIG.port}</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
