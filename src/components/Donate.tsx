import { motion } from 'motion/react';
import { Shield, Sparkles, Trophy, Crown, Check, MessageSquare } from 'lucide-react';
import { RANKS_DATA, SERVER_CONFIG, Rank } from '../data';

export default function Donate() {
  const getRankIcon = (name: string) => {
    switch (name) {
      case 'VETERAN':
        return <Shield className="w-8 h-8 text-blue-400" />;
      case 'KNIGHT':
        return <Trophy className="w-8 h-8 text-emerald-400" />;
      case 'HERO':
        return <Sparkles className="w-8 h-8 text-purple-400 animate-pulse" />;
      case 'LEGEND':
        return <Crown className="w-8 h-8 text-amber-400 animate-bounce" />;
      default:
        return <Shield className="w-8 h-8 text-gray-400" />;
    }
  };

  const getRankBadgeStyle = (name: string) => {
    switch (name) {
      case 'VETERAN':
        return 'bg-blue-500/10 text-blue-300 border-blue-500/20';
      case 'KNIGHT':
        return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20';
      case 'HERO':
        return 'bg-purple-500/10 text-purple-300 border-purple-500/20';
      case 'LEGEND':
        return 'bg-amber-400/10 text-amber-300 border-amber-400/20 shadow-[0_0_15px_rgba(245,158,11,0.15)]';
      default:
        return 'bg-gray-500/10 text-gray-300 border-gray-500/20';
    }
  };

  return (
    <section id="donate" className="relative py-24 bg-brand-dark overflow-hidden">
      {/* Decorative background visual or color blooms */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-neon-purple/5 blur-[150px] pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-neon-blue/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-minecraft-gold/10 border border-minecraft-gold/20 backdrop-blur-md mb-4">
            <span className="w-2 h-2 rounded-full bg-minecraft-gold animate-pulse" />
            <span className="text-xs font-mono font-bold tracking-wider text-minecraft-gold uppercase">
              VIP Shop & Donasi Rank
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            Dukung Kami & Dapatkan <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">Rank Premium</span>
          </h2>
          
          <p className="text-gray-400 mt-4 leading-relaxed font-light">
            Donasi Anda membantu kami mendanai sewa server bulanan, perlindungan DDoS, pembaruan hardware, dan pengembangan plugin kustom. 
            Dapatkan hak istimewa, perintah premium, booster EXP, serta kosmetik keren!
          </p>
        </div>

        {/* Rank Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16 items-stretch">
          {RANKS_DATA.map((rank: Rank, index: number) => (
            <motion.div
              key={rank.name}
              initial={{ opacity: 0, y: 55 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="relative rounded-2xl p-[1px] bg-gradient-to-b from-white/10 to-transparent hover:from-white/20 transition-all duration-300 flex flex-col h-full group"
              style={{
                boxShadow: `0 10px 30px -15px rgba(0,0,0,0.5)`,
              }}
            >
              {/* Radial glow background on card hover */}
              <div 
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none blur-2xl z-0" 
                style={{
                  background: `radial-gradient(circle at top, ${rank.glowColor}, transparent 60%)`
                }}
              />

              <div className="relative z-10 rounded-2xl bg-black/40 backdrop-blur-md p-6 flex flex-col h-full border border-white/10 group-hover:border-blue-500/50 transition-colors">
                
                {/* Card Top Block */}
                <div className="flex items-center justify-between mb-5 border-b border-white/5 pb-4">
                  <div className="flex flex-col">
                    <span className={`text-[10px] font-mono font-bold tracking-widest px-2 py-0.5 rounded border self-start mb-2 ${getRankBadgeStyle(rank.name)}`}>
                      {rank.name}
                    </span>
                    <h3 className="text-2xl font-display font-black text-white tracking-wide">
                      {rank.name}
                    </h3>
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {getRankIcon(rank.name)}
                  </div>
                </div>

                {/* Price Display */}
                <div className="mb-6">
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Harga Satu Kali Beli</p>
                  <p className="text-3xl font-display font-black text-white mt-1">
                    {rank.price}
                  </p>
                  <p className="text-[10px] text-emerald-400 font-medium mt-1">✓ Aktif Selamanya (Lifetime)</p>
                </div>

                {/* Perks/Benefits list */}
                <div className="space-y-3 flex-grow border-t border-white/5 pt-5 mb-8">
                  {rank.benefits.map((benefit, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-2.5">
                      <div className="mt-1 w-4 h-4 rounded bg-white/5 flex items-center justify-center border border-white/10 shrink-0 text-neon-blue group-hover:text-neon-purple transition-colors">
                        <Check className="w-3 h-3 text-cyan-400" />
                      </div>
                      <span className="text-xs text-gray-300 leading-snug font-light">
                        {benefit}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Buy Trigger (Scroll to purchasing section) */}
                <a
                  href={SERVER_CONFIG.discordUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`w-full py-3 px-4 rounded-xl text-center font-display font-bold text-xs tracking-wider uppercase text-white bg-gradient-to-r ${rank.color} hover:brightness-110 shadow-md active:scale-95 transition-all duration-300 flex items-center justify-center gap-2`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  BELI RANK
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Large Guide Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl overflow-hidden shadow-2xl"
        >
          <div className="relative z-10 p-8 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left max-w-2xl">
              <div className="w-16 h-16 rounded-2xl bg-neon-purple/10 border border-neon-purple/20 flex items-center justify-center text-neon-purple shrink-0">
                <MessageSquare className="w-8 h-8 animate-pulse" />
              </div>
              <div>
                <h4 className="text-xl sm:text-2xl font-display font-extrabold text-white">
                  Bagaimana Cara Membeli Rank?
                </h4>
                <p className="text-gray-400 text-sm mt-1 leading-relaxed font-light">
                  Semua pembelian rank dilakukan secara aman melalui Discord resmi CeresSMP. Silakan klik tombol di samping kanan, buat tiket (ticket) di channel pemesanan, dan hubungi Owner atau Management untuk proses transaksi. Pembayaran mendukung Qris, Dana, Ovo, Gopay, LinkAja, & Transfer Bank.
                </p>
              </div>
            </div>

            <a
              href={SERVER_CONFIG.discordUrl}
              target="_blank"
              rel="noreferrer"
              className="group relative px-8 py-4 rounded-xl font-display font-black text-sm tracking-widest uppercase text-white bg-gradient-to-r from-neon-purple via-indigo-600 to-neon-blue shadow-[0_0_20px_rgba(157,78,221,0.3)] hover:shadow-[0_0_35px_rgba(0,210,255,0.5)] border border-white/10 transition-all duration-300 transform hover:-translate-y-1 active:scale-95 flex items-center gap-3 shrink-0"
            >
              <MessageSquare className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              <span>BELI RANK VIA DISCORD</span>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
