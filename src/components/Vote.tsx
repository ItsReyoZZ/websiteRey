import { motion } from 'motion/react';
import { Award, Heart, Check, ExternalLink } from 'lucide-react';
import { SERVER_CONFIG } from '../data';

export default function Vote() {
  const voteRewards = [
    'Gratis 1x Vote Key (bisa dibuka di Spawn)',
    'Bonus Uang di dalam Game (In-Game Balance)',
    'Meningkatkan Visibilitas Server agar makin ramai',
    'Hadiah tambahan untuk Top Voters bulanan!',
  ];

  return (
    <section id="vote" className="relative py-24 bg-black/20 overflow-hidden border-t border-white/10">
      {/* Dynamic graphic lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Full Glassmorphic Callout Wrapper */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl"
        >
          <div className="relative z-10 p-8 sm:p-12 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-10">
            {/* Informational Text Side */}
            <div className="flex-grow max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-md mb-4 justify-center md:justify-start">
                <Heart className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
                <span className="text-xs font-mono font-bold tracking-wider text-emerald-400 uppercase">
                  Dukung CeresSMP harian
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight leading-tight">
                Dukung CeresSMP Setiap Hari!
              </h2>

              <p className="text-gray-400 text-sm sm:text-base mt-4 leading-relaxed font-light">
                Voting server setiap hari sangat membantu CeresSMP untuk berkembang dan meningkatkan peringkat server di daftar global 
                sehingga lebih banyak pemain baru dapat bergabung menikmati petualangan seru ini.
              </p>

              {/* Bulleted rewards panel */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {voteRewards.map((reward, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-left">
                    <div className="w-4 h-4 rounded bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                      <Check className="w-2.5 h-2.5" />
                    </div>
                    <span className="text-xs text-gray-300 font-light leading-snug">
                      {reward}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Trigger Button Side */}
            <div className="shrink-0 flex flex-col items-center gap-3">
              <div className="w-20 h-20 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-minecraft-gold shadow-inner mb-2 animate-float">
                <Award className="w-10 h-10" />
              </div>

              <a
                href={SERVER_CONFIG.voteUrl}
                target="_blank"
                rel="noreferrer"
                className="group relative px-8 py-4 rounded-xl font-display font-black text-sm tracking-widest uppercase text-white bg-gradient-to-r from-emerald-500 via-teal-600 to-neon-blue shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_35px_rgba(0,210,255,0.5)] border border-white/10 transition-all duration-300 transform hover:-translate-y-1 active:scale-95 flex items-center gap-2.5"
              >
                <span>VOTE SEKARANG</span>
                <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <p className="text-[10px] text-gray-500 font-mono">
                Link: minecraft-mp.com
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
