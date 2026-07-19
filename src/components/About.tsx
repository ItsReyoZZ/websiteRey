import { motion } from 'motion/react';
import { ShieldCheck, Zap, HeartHandshake, Award } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: Zap,
      title: 'Server Tanpa Lag',
      description: 'Dihosting di server berspesifikasi tinggi (AMD Ryzen 9, NVMe SSD) untuk menjamin TPS stabil di angka 19.9+.',
      color: 'text-neon-blue bg-neon-blue/10 border-neon-blue/20',
    },
    {
      icon: ShieldCheck,
      title: 'Proteksi Anti-Cheat',
      description: 'Sistem anti-cheat canggih melindungi keadilan bermain seluruh komunitas dari kecurangan eksploitasi.',
      color: 'text-neon-purple bg-neon-purple/10 border-neon-purple/20',
    },
    {
      icon: HeartHandshake,
      title: 'Dukungan Staf Ramah',
      description: 'Tim administrator, moderator, dan helper yang responsif siap membantu Anda mengatasi kendala 24/7.',
      color: 'text-minecraft-gold bg-minecraft-gold/10 border-minecraft-gold/20',
    },
    {
      icon: Award,
      title: 'Update Berkala',
      description: 'Kami rutin menghadirkan fitur-fitur baru, event menarik, perbaikan bug, dan sistem RPG yang terus diperbarui.',
      color: 'text-minecraft-emerald bg-minecraft-emerald/10 border-minecraft-emerald/20',
    },
  ];

  return (
    <section id="about" className="relative py-24 bg-brand-dark overflow-hidden">
      {/* Decorative backdrop glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 rounded-full bg-neon-purple/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-12 w-96 h-96 rounded-full bg-neon-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Column 1: Story Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col justify-center text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-purple/10 border border-neon-purple/20 backdrop-blur-md mb-4 self-center lg:self-start">
              <span className="w-2 h-2 rounded-full bg-neon-purple" />
              <span className="text-xs font-mono font-bold tracking-wider text-neon-purple uppercase">
                Tentang Server Kami
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight leading-tight mb-6">
              Mengapa Memilih <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">CeresSMP?</span>
            </h2>
            
            <p className="text-base text-gray-300 mb-6 leading-relaxed font-light">
              CeresSMP merupakan server Minecraft Survival Economy Semi RPG yang menghadirkan pengalaman bermain terbaik 
              untuk pemain Java maupun Bedrock. Nikmati fitur-fitur modern, komunitas aktif, server stabil, minim lag, 
              dan update yang terus dikembangkan oleh tim berpengalaman kami.
            </p>
            
            <p className="text-base text-gray-400 mb-8 leading-relaxed font-light">
              Kami percaya bahwa game Minecraft paling menyenangkan ketika dimainkan bersama-sama. Oleh karena itu, kami 
              mendesain setiap fitur, dari sistem klaim tanah, ekonomi jual beli, hingga dungeon RPG, untuk mendorong 
              interaksi, persahabatan, dan kolaborasi positif di antara para pemain.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <div className="text-center sm:text-left">
                <p className="text-3xl font-display font-black text-neon-blue">100%</p>
                <p className="text-xs text-gray-400 font-mono uppercase tracking-widest mt-0.5">Gratis Selamanya</p>
              </div>
              <div className="hidden sm:block w-[1px] h-10 bg-white/10" />
              <div className="text-center sm:text-left">
                <p className="text-3xl font-display font-black text-neon-purple">24/7</p>
                <p className="text-xs text-gray-400 font-mono uppercase tracking-widest mt-0.5">Server Uptime</p>
              </div>
              <div className="hidden sm:block w-[1px] h-10 bg-white/10" />
              <div className="text-center sm:text-left">
                <p className="text-3xl font-display font-black text-minecraft-gold">1,000+</p>
                <p className="text-xs text-gray-400 font-mono uppercase tracking-widest mt-0.5">Komunitas Aktif</p>
              </div>
            </div>
          </motion.div>

          {/* Column 2: Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  className="p-6 rounded-2xl bg-black/40 border border-white/10 hover:border-blue-500/50 hover:bg-black/60 hover:-translate-y-1 transition-all duration-300 flex flex-col group"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border mb-5 ${item.color} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-display font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed font-light">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
