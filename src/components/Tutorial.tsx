import { useState } from 'react';
import { motion } from 'motion/react';
import { Laptop, Smartphone, Copy, Check, Info, ShieldAlert, ArrowRight } from 'lucide-react';
import { SERVER_CONFIG } from '../data';

export default function Tutorial() {
  const [activeTab, setActiveTab] = useState<'java' | 'bedrock'>('java');
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const javaSteps = [
    {
      num: '01',
      title: 'Buka Minecraft Launcher',
      desc: 'Jalankan Minecraft Java Edition Anda. Kami menyarankan menggunakan versi Minecraft terbaru v1.21 ke atas untuk kecocokan fitur terbaik.',
    },
    {
      num: '02',
      title: 'Masuk ke Menu Multiplayer',
      desc: 'Pada layar menu utama, klik tombol "Multiplayer" lalu klik opsi "Direct Connection" atau "Add Server" untuk mendaftarkan server baru.',
    },
    {
      num: '03',
      title: 'Isi Detail Koneksi Server',
      desc: 'Masukkan data kredensial CeresSMP berikut pada kolom konfigurasi:',
      isDetails: true,
      fields: [
        { label: 'Server Name', value: 'CeresSMP', copyable: false },
        { label: 'Server Address', value: SERVER_CONFIG.ip, copyable: true },
      ],
    },
    {
      num: '04',
      title: 'Simpan & Klik Join Server',
      desc: 'Klik tombol "Done" untuk menyimpan server CeresSMP ke dalam daftar multiplayer Anda, klik baris server lalu klik "Join Server" untuk mulai petualangan!',
    },
  ];

  const bedrockSteps = [
    {
      num: '01',
      title: 'Buka Game Minecraft PE',
      desc: 'Jalankan Minecraft Bedrock Edition di HP (Android/iOS), Tablet, Windows 10/11, atau konsol Anda.',
    },
    {
      num: '02',
      title: 'Masuk ke Tab Servers',
      desc: 'Klik "Play", geser/pilih tab "Servers" di sebelah kanan, scroll ke baris paling bawah lalu klik tombol "Add Server" (Tambah Server Eksternal).',
    },
    {
      num: '03',
      title: 'Isi Detail Server Eksternal',
      desc: 'Masukkan data konfigurasi port dan alamat CeresSMP berikut secara tepat:',
      isDetails: true,
      fields: [
        { label: 'Server Name', value: 'CeresSMP', copyable: false },
        { label: 'Server Address', value: SERVER_CONFIG.ip, copyable: true },
        { label: 'Port Address', value: SERVER_CONFIG.port.toString(), copyable: true },
      ],
    },
    {
      num: '04',
      title: 'Klik Save & Klik Join Server',
      desc: 'Klik tombol "Save" (Simpan), lalu klik baris server CeresSMP yang baru dibuat dan pilih "Join Server" untuk terhubung.',
    },
  ];

  const currentSteps = activeTab === 'java' ? javaSteps : bedrockSteps;

  return (
    <section id="tutorial" className="relative py-24 bg-brand-dark/95 border-b border-white/5">
      {/* Decorative radial lighting behind */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-neon-blue/5 blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-purple/10 border border-neon-purple/20 backdrop-blur-md mb-4">
            <span className="w-2 h-2 rounded-full bg-neon-purple" />
            <span className="text-xs font-mono font-bold tracking-wider text-neon-purple uppercase">
              Panduan Bermain
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            Cara Bergabung ke <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">CeresSMP</span>
          </h2>
          
          <p className="text-gray-400 mt-4 leading-relaxed font-light text-sm sm:text-base">
            Ikuti panduan mudah di bawah ini sesuai perangkat yang Anda gunakan. Kami sepenuhnya mendukung integrasi crossplay 
            sehingga pemain PC dan HP dapat bermain bersama di dunia yang sama.
          </p>
        </div>

        {/* Device Switcher Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-black/60 border border-white/10 p-1.5 rounded-2xl flex items-center gap-2 backdrop-blur-md">
            
            {/* Java Tab Button */}
            <button
              onClick={() => setActiveTab('java')}
              className={`flex items-center gap-2.5 px-6 py-3 rounded-xl font-display font-bold text-sm tracking-wide transition-all duration-300 ${
                activeTab === 'java'
                  ? 'bg-gradient-to-r from-neon-blue to-indigo-600 text-white shadow-lg shadow-neon-blue/15'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Laptop className="w-4 h-4" />
              <span>JAVA EDITION (PC)</span>
            </button>

            {/* Bedrock Tab Button */}
            <button
              onClick={() => setActiveTab('bedrock')}
              className={`flex items-center gap-2.5 px-6 py-3 rounded-xl font-display font-bold text-sm tracking-wide transition-all duration-300 ${
                activeTab === 'bedrock'
                  ? 'bg-gradient-to-r from-neon-purple to-pink-600 text-white shadow-lg shadow-neon-purple/15'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>BEDROCK (HP / CONSOLE)</span>
            </button>
          </div>
        </div>

        {/* Steps Timeline Layout */}
        <div className="relative border-l border-white/10 pl-6 sm:pl-10 space-y-12 ml-4 sm:ml-6">
          {currentSteps.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="relative"
            >
              {/* Floating Counter Badge on the Timeline Axis */}
              <div className={`absolute -left-[43px] sm:-left-[59px] top-1.5 w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center font-mono font-black text-xs sm:text-sm border shadow-md ${
                activeTab === 'java'
                  ? 'bg-[#050507] border-blue-500/50 text-blue-400 shadow-blue-500/5'
                  : 'bg-[#050507] border-purple-500/50 text-purple-400 shadow-purple-500/5'
              }`}>
                {step.num}
              </div>

              {/* Step Card body */}
              <div className="p-6 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md hover:border-blue-500/50 hover:bg-black/60 transition-all duration-300">
                <h3 className="text-lg sm:text-xl font-display font-bold text-white mb-2">
                  {step.title}
                </h3>
                
                <p className="text-sm text-gray-400 leading-relaxed font-light">
                  {step.desc}
                </p>

                {/* Sub configuration fields (IP/Port config box) */}
                {step.isDetails && step.fields && (
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {step.fields.map((f) => (
                      <div
                        key={f.label}
                        className="p-4 rounded-xl bg-black/50 border border-white/10 flex items-center justify-between gap-4 group hover:bg-black/70 hover:border-blue-500/30 transition-colors"
                      >
                        <div>
                          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">
                            {f.label}
                          </span>
                          <span className="text-sm font-mono font-bold text-white mt-0.5 block">
                            {f.value}
                          </span>
                        </div>
                        
                        {f.copyable && (
                          <button
                            onClick={() => handleCopy(f.value, f.label)}
                            className={`p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white transition-all active:scale-95`}
                            title="Salin Kredensial"
                          >
                            {copiedType === f.label ? (
                              <Check className="w-4 h-4 text-green-400" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tip Box bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/20 backdrop-blur-md flex items-start gap-3"
        >
          <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
          <p className="text-xs text-gray-400 leading-relaxed font-light">
            <span className="text-cyan-300 font-bold font-mono uppercase tracking-wide mr-1">TIPS KONEKSI:</span>
            Pemain Bedrock di Xbox/Nintendo Switch/PlayStation membutuhkan cara khusus untuk menambahkan server eksternal eksternal (misal menggunakan aplikasi pendukung seperti BedrockTogether atau DNS helper). Jika Anda bingung, silakan buka tiket panduan di server Discord CeresSMP.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
