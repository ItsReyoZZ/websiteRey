import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield,
  Crown,
  User,
  Users,
  Copy,
  Check,
  HelpCircle,
  Gamepad2,
  Swords,
  Compass,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  MapPin,
  Flag,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { SERVER_CONFIG } from '../data';

interface TeamsProps {
  onScrollTo: (id: string) => void;
  onGoToWiki: () => void;
}

export default function Teams({ onScrollTo, onGoToWiki }: TeamsProps) {
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const teamFeatures = [
    {
      title: 'Membuat Team',
      desc: 'Buat Team dengan nama dan tag unik sesuai identitas kelompokmu.',
      icon: Shield,
      color: 'text-blue-400 border-blue-500/20 bg-blue-500/5'
    },
    {
      title: 'Mengundang Pemain',
      desc: 'Undang teman atau aliansi untuk bergabung dan memperkuat barisan Team.',
      icon: Users,
      color: 'text-purple-400 border-purple-500/20 bg-purple-500/5'
    },
    {
      title: 'Role Team',
      desc: 'Kelola hierarki internal mulai dari Leader, Co-Leader, hingga Member.',
      icon: Crown,
      color: 'text-amber-400 border-amber-500/20 bg-amber-500/5'
    },
    {
      title: 'Team Chat',
      desc: 'Gunakan saluran komunikasi rahasia khusus agar strategi tidak bocor.',
      icon: MessageSquare,
      color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5'
    },
    {
      title: 'Bangun Base Bersama',
      desc: 'Mendirikan istana, gudang rahasia, atau markas besar bersama seluruh kru.',
      icon: MapPin,
      color: 'text-rose-400 border-rose-500/20 bg-rose-500/5'
    },
    {
      title: 'Event Team',
      desc: 'Ikuti persaingan seru turnamen PvP, perang wilayah, atau event seru server.',
      icon: Swords,
      color: 'text-cyan-400 border-cyan-500/20 bg-cyan-500/5'
    },
    {
      title: 'Kerja Sama',
      desc: 'Selesaikan raid boss, quest harian, dan farming instan bersama teman.',
      icon: Flag,
      color: 'text-indigo-400 border-indigo-500/20 bg-indigo-500/5'
    }
  ];

  const teamRoles = [
    {
      title: 'Owner / Leader',
      desc: 'Pemimpin tertinggi Team yang memiliki akses penuh untuk mengelola struktur, membubarkan aliansi, dan menyetel koordinat base utama.',
      icon: Crown,
      color: 'from-amber-500/20 via-yellow-500/10 to-transparent border-amber-500/40 text-amber-300'
    },
    {
      title: 'Co-Leader',
      desc: 'Wakil ketua yang dipercaya membantu Leader mengelola anggota, merekrut petualang baru, serta memimpin aktivitas penting Team.',
      icon: Shield,
      color: 'from-blue-500/20 via-indigo-500/10 to-transparent border-blue-500/40 text-blue-300'
    },
    {
      title: 'Member',
      desc: 'Anggota andalan yang berkontribusi mengumpulkan sumber daya, mempertahankan klaim base, dan menyukseskan event bersama.',
      icon: User,
      color: 'from-gray-500/20 via-slate-500/10 to-transparent border-white/15 text-gray-300'
    }
  ];

  const teamCommands = [
    { cmd: '/team create <nama>', desc: 'Mendirikan Team baru dengan nama yang unik' },
    { cmd: '/team invite <player>', desc: 'Mengundang pemain lain untuk bergabung ke dalam Team' },
    { cmd: '/team join <team>', desc: 'Menyetujui undangan masuk dari suatu Team' },
    { cmd: '/team leave', desc: 'Keluar secara mandiri dari Team saat ini' },
    { cmd: '/team chat', desc: 'Beralih ke saluran chat rahasia khusus anggota' },
    { cmd: '/team home', desc: 'Teleportasi instan kembali ke titik markas utama' },
    { cmd: '/team sethome', desc: 'Menetapkan titik koordinat markas utama (khusus Leader/Co)' },
    { cmd: '/team info', desc: 'Melihat rincian statistik, level, dan daftar anggota' },
    { cmd: '/team list', desc: 'Melihat seluruh daftar Team aktif di dalam server' },
    { cmd: '/team promote <player>', desc: 'Menaikkan pangkat anggota menjadi Co-Leader' },
    { cmd: '/team demote <player>', desc: 'Menurunkan pangkat Co-Leader kembali menjadi Member' },
    { cmd: '/team kick <player>', desc: 'Mengeluarkan anggota dari jajaran Team secara paksa' },
    { cmd: '/team disband', desc: 'Membubarkan Team secara permanen (hanya Leader)' }
  ];

  const teamRules = [
    'Gunakan nama dan tag Team yang sopan dan pantas.',
    'Jangan menggunakan cheat atau kecurangan apa pun.',
    'Dilarang memanfaatkan bug/glitch dalam bentuk apa pun.',
    'Hormati eksistensi dan basis klan Team lain.',
    'Selalu bermain secara sportif dalam pertempuran.',
    'Patuhi seluruh hukum dan aturan utama server CeresSMP.'
  ];

  const teamFaq = [
    {
      q: 'Apakah membuat Team gratis?',
      a: 'Ya, membuat Team menggunakan plugin BetterTeams di CeresSMP sepenuhnya gratis tanpa dipungut biaya koin atau donasi nyata.'
    },
    {
      q: 'Berapa maksimal anggota?',
      a: 'Setiap Team memiliki kapasitas maksimal anggota default yang disesuaikan dengan aturan server agar persaingan tetap adil dan seimbang.'
    },
    {
      q: 'Apakah bisa keluar dari Team?',
      a: 'Tentu saja bisa. Anda dapat menggunakan perintah /team leave kapan saja untuk keluar secara mandiri.'
    },
    {
      q: 'Apakah bisa membubarkan Team?',
      a: 'Bisa, namun opsi membubarkan Team secara permanen hanya dapat dieksekusi oleh sang Owner / Leader utama menggunakan perintah /team disband.'
    },
    {
      q: 'Bagaimana mengundang teman?',
      a: 'Posisikan diri sebagai Leader atau Co-Leader, lalu ketik perintah /team invite <namaPemain> di dalam chat permainan.'
    }
  ];

  const handleCopyCmd = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(text);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  return (
    <div className="relative min-h-screen bg-[#050507] text-gray-200 pt-28 pb-16 selection:bg-purple-500/30">
      {/* Background glow animations */}
      <div className="absolute top-1/4 right-1/4 w-[450px] h-[450px] rounded-full bg-purple-500/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[450px] h-[450px] rounded-full bg-blue-500/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* HERO HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 backdrop-blur-md mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
            <span className="text-xs font-mono font-bold tracking-wider text-purple-400 uppercase">
              BetterTeams System
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5.5xl font-display font-black text-white tracking-tight leading-tight"
          >
            👥 Team System
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-gray-400 mt-4 text-base sm:text-lg font-light leading-relaxed"
          >
            Buat timmu sendiri, bangun komunitas, dan berkembang bersama teman-temanmu di CeresSMP.
          </motion.p>
        </div>

        {/* SECTION 1: APA ITU TEAM */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl bg-white/5 border border-white/10 p-8 sm:p-12 backdrop-blur-xl shadow-2xl mb-20 overflow-hidden"
        >
          {/* Accent glow bar */}
          <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-purple-500 to-blue-500" />
          
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="max-w-2xl text-center lg:text-left">
              <h2 className="text-2xl sm:text-3xl font-display font-black text-white mb-4">
                Apa itu Team?
              </h2>
              <p className="text-sm sm:text-base text-gray-400 leading-relaxed font-light">
                Team adalah fitur yang memungkinkan pemain membentuk kelompok menggunakan plugin <strong>BetterTeams</strong>. Dengan Team, kamu dapat bermain bersama teman, mengundang anggota baru, mengelola role, bekerja sama membangun markas, dan mengikuti berbagai event server.
              </p>
              <p className="text-sm sm:text-base text-gray-400 leading-relaxed font-light mt-3">
                Team memudahkan komunikasi dan kerja sama antar pemain sehingga pengalaman bermain menjadi lebih seru.
              </p>
            </div>
            {/* Elegant visual display */}
            <div className="w-full lg:w-72 aspect-square rounded-2xl bg-gradient-to-tr from-purple-500/10 to-blue-500/10 border border-white/10 flex items-center justify-center p-8 group shrink-0 shadow-inner">
              <Shield className="w-24 h-24 text-purple-400 group-hover:scale-110 transition-transform duration-500 animate-pulse" />
            </div>
          </div>
        </motion.div>

        {/* SECTION 2: FITUR TEAM */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-display font-black text-white">Fitur Eksklusif Team</h2>
            <p className="text-sm text-gray-400 mt-2 font-light">Semua kelebihan dan fungsionalitas istimewa yang bisa kamu raih bersama aliansimu.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamFeatures.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="p-6 rounded-2xl bg-black/40 border border-white/10 hover:border-purple-500/50 hover:bg-black/60 transition-all duration-300 group"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border mb-5 ${feat.color} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base sm:text-lg font-display font-bold text-white mb-2">{feat.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light">{feat.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* SECTION 3: STRUKTUR TEAM */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-display font-black text-white">Struktur & Anggota Team</h2>
            <p className="text-sm text-gray-400 mt-2 font-light">Ketahui jajaran pembagian tingkat pangkat di BetterTeams untuk kerja sama yang solid.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teamRoles.map((role, idx) => {
              const Icon = role.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`p-[1px] rounded-2xl bg-gradient-to-b from-white/10 to-transparent hover:from-purple-500/30 transition-all`}
                >
                  <div className={`h-full rounded-2xl bg-black/50 p-6 flex flex-col items-center text-center border border-white/5`}>
                    <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-4 shadow-inner">
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-lg font-display font-extrabold text-white mb-2">{role.title}</h3>
                    <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light">{role.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* SECTION 4: CARA MEMBUAT TEAM TIMELINE */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-display font-black text-white">Cara Membuat Team</h2>
            <p className="text-sm text-gray-400 mt-2 font-light">Ikuti 5 langkah ringkas di bawah ini untuk mengukuhkan kekuasaan aliansimu.</p>
          </div>
          
          <div className="relative border-l-2 border-white/10 max-w-3xl mx-auto pl-8 sm:pl-12 flex flex-col gap-10">
            {[
              { num: '1', title: 'Gunakan Command Pembuatan', text: 'Ketik perintah khusus di dalam server untuk mulai mendirikan aliansi baru.' },
              { num: '2', title: 'Tentukan Nama Team', text: 'Berikan identitas nama yang gagah, keren, serta tag pengenal klan yang kokoh.' },
              { num: '3', title: 'Undang Teman', text: 'Panggil teman bermain terhebatmu lewat sistem undangan BetterTeams di dalam game.' },
              { num: '4', title: 'Bangun Markas Besar', text: 'Bekerja sama mendirikan benteng perlindungan, chest logistik, dan titik teleport.' },
              { num: '5', title: 'Kembangkan Bersama', text: 'Selesaikan dungeon ekstrem, serang boss regional, dan jajah takhta terkaya.' }
            ].map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Timeline badge pin */}
                <div className="absolute -left-[49px] sm:-left-[65px] top-1 w-10 h-10 rounded-xl bg-[#050507] border border-purple-500/40 text-purple-400 flex items-center justify-center font-mono font-black text-sm shadow-[0_0_15px_rgba(168,85,247,0.15)]">
                  {step.num}
                </div>
                <div className="p-6 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md hover:border-purple-500/40 transition-colors">
                  <h3 className="text-base sm:text-lg font-display font-bold text-white mb-1">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed">{step.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* SECTION 5: COMMANDS */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-display font-black text-white">Daftar Perintah (Commands)</h2>
            <p className="text-sm text-gray-400 mt-2 font-light">Gunakan instruksi di bawah ini saat berada di dalam game untuk mengendalikan Team.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {teamCommands.map((cmd, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-black/40 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs sm:text-sm group hover:border-purple-500/35 transition-colors"
              >
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-purple-300 font-bold select-all">
                    <span>{cmd.cmd}</span>
                  </div>
                  <span className="text-xs text-gray-500 font-sans leading-tight">
                    {cmd.desc}
                  </span>
                </div>
                <button
                  onClick={() => handleCopyCmd(cmd.cmd)}
                  className="self-end sm:self-center p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white shrink-0 transition-colors"
                >
                  {copiedCmd === cmd.cmd ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 6: PERATURAN TEAM */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl bg-black/40 border border-white/10 p-8 sm:p-12 backdrop-blur-xl mb-20 overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-500/5 to-transparent rounded-bl-3xl pointer-events-none" />
          <h2 className="text-2xl sm:text-3xl font-display font-black text-white text-center mb-8">
            Peraturan Utama Team
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto text-sm sm:text-base">
            {teamRules.map((rule, idx) => (
              <div key={idx} className="flex items-start gap-3.5 p-4 rounded-xl bg-white/[0.01] border border-white/5 hover:border-white/10 transition-colors">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500 shrink-0 mt-2 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                <span className="text-gray-300 font-light leading-snug">{rule}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* SECTION 7: FAQ */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-display font-black text-white">Pertanyaan Umum (FAQ)</h2>
            <p className="text-sm text-gray-400 mt-2 font-light">Klarifikasi instan tentang sistem fungsional klan BetterTeams.</p>
          </div>
          
          <div className="max-w-3xl mx-auto flex flex-col gap-3">
            {teamFaq.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-xl border transition-all duration-300 ${
                    isOpen
                      ? 'bg-black/60 border-purple-500/50 shadow-[0_5px_15px_rgba(168,85,247,0.1)]'
                      : 'bg-black/40 border-white/10 hover:border-white/20'
                  }`}
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left group gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border transition-all ${
                        isOpen
                          ? 'bg-purple-500/10 border-purple-500/20 text-purple-400'
                          : 'bg-white/5 border-white/10 text-gray-500 group-hover:text-white'
                      }`}>
                        <HelpCircle className="w-4 h-4" />
                      </div>
                      <span className="text-sm sm:text-base font-display font-bold text-white group-hover:text-purple-400 transition-colors">
                        {faq.q}
                      </span>
                    </div>
                    <div className="text-gray-500 group-hover:text-white shrink-0">
                      {isOpen ? <ChevronUp className="w-5 h-5 text-purple-400" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="p-5 pt-0 text-xs sm:text-sm text-gray-400 leading-relaxed font-light border-t border-white/5">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 8: CALL TO ACTION */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative p-8 sm:p-16 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl overflow-hidden text-center max-w-5xl mx-auto"
        >
          {/* Subtle lighting overlay */}
          <div className="absolute inset-0 z-0 opacity-30">
            <div className="absolute top-1/2 left-1/4 w-80 h-80 rounded-full bg-purple-500/15 blur-[120px]" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-blue-500/15 blur-[120px]" />
          </div>

          <div className="relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-purple-400 mx-auto mb-6">
              <Gamepad2 className="w-8 h-8" />
            </div>

            <h2 className="text-2xl sm:text-4.5xl font-display font-black text-white leading-tight">
              Bentuk Team Terbaikmu!
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 font-light max-w-xl mx-auto mt-3">
              Ajak temanmu, bangun markas bersama, dan jadilah Team terkuat di CeresSMP.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              {/* Join Server Action */}
              <button
                onClick={() => onScrollTo('tutorial')}
                className="w-full sm:w-auto group relative flex items-center justify-center gap-2.5 py-3.5 px-7 rounded-xl font-display font-bold text-xs tracking-wider uppercase text-white bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg shadow-purple-500/20 hover:shadow-purple-500/35 transition-all duration-300 border border-white/10"
              >
                <Compass className="w-4.5 h-4.5 group-hover:rotate-45 transition-transform" />
                <span>🎮 Join Server</span>
              </button>

              {/* View Wiki */}
              <button
                onClick={onGoToWiki}
                className="w-full sm:w-auto group relative flex items-center justify-center gap-2.5 py-3.5 px-7 rounded-xl font-display font-bold text-xs tracking-wider uppercase text-white bg-black/40 border border-white/10 hover:border-purple-500/50 hover:bg-black/60 transition-all duration-300"
              >
                <BookOpen className="w-4.5 h-4.5 text-purple-400" />
                <span>📖 Lihat Wiki</span>
              </button>

              {/* Discord Link */}
              <a
                href={SERVER_CONFIG.discordUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto group relative flex items-center justify-center gap-2.5 py-3.5 px-7 rounded-xl font-display font-bold text-xs tracking-wider uppercase text-white bg-black/40 border border-white/10 hover:border-blue-500/50 hover:bg-black/60 transition-all duration-300"
              >
                <MessageSquare className="w-4.5 h-4.5 text-blue-400" />
                <span>💬 Discord</span>
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
