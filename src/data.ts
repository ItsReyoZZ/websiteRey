export interface ServerConfig {
  ip: string;
  port: number;
  javaPort: number;
  version: string;
  discordUrl: string;
  voteUrl: string;
}

export const SERVER_CONFIG: ServerConfig = {
  ip: 'ceressmp.fun',
  port: 30031,
  javaPort: 25565,
  version: '1.21+',
  discordUrl: 'https://discord.gg/9ferkbFc9f',
  voteUrl: 'https://minecraft-mp.com/server/355878/vote/'
};

export interface Feature {
  id: string;
  title: string;
  description: string;
  iconName: string;
  color: string; // Tailwind color accent
}

export const FEATURES_DATA: Feature[] = [
  {
    id: 'survival',
    title: 'Survival Economy',
    description: 'Bangun kerajaanmu sendiri dengan sistem ekonomi berimbang, jual-beli barang, dan klaim wilayah aman.',
    iconName: 'Coins',
    color: 'emerald'
  },
  {
    id: 'crossplay',
    title: 'Crossplay Support',
    description: 'Pemain Java Edition dan Bedrock Edition (HP/Console) dapat bermain bersama secara lancar tanpa hambatan.',
    iconName: 'Layers',
    color: 'neon-blue'
  },
  {
    id: 'custom-enchant',
    title: 'Custom Enchant',
    description: 'Ratusan kombinasi enchant unik yang memberikan kekuatan khusus untuk mempermudah petualangan ekstremmu.',
    iconName: 'Sparkles',
    color: 'neon-purple'
  },
  {
    id: 'boss-battle',
    title: 'Boss Battle',
    description: 'Lawan bos monster epik dengan mekanik bertarung menantang untuk mendapatkan jarahan langka legendaris.',
    iconName: 'Swords',
    color: 'minecraft-gold'
  },
  {
    id: 'dungeon',
    title: 'Dungeon Eksklusif',
    description: 'Telusuri ruang bawah tanah misterius penuh perangkap, teka-teki, dan monster penjaga harta karun.',
    iconName: 'ShieldAlert',
    color: 'red'
  },
  {
    id: 'auction-house',
    title: 'Auction House',
    description: 'Pasar lelang global tempat kamu menjual item berhargamu kepada pemain lain dengan harga terbaik.',
    iconName: 'ShoppingBag',
    color: 'neon-blue'
  },
  {
    id: 'player-warps',
    title: 'Player Warps',
    description: 'Buat titik teleportasi sendiri untuk mengundang pemain lain mengunjungi toko, kastil, atau kotamu.',
    iconName: 'MapPin',
    color: 'emerald'
  },
  {
    id: 'skills',
    title: 'Skills System',
    description: 'Tingkatkan level kemampuan bertarung, memanah, menambang, dan bertani untuk membuka bonus pasif yang kuat.',
    iconName: 'Activity',
    color: 'neon-purple'
  },
  {
    id: 'jobs',
    title: 'Jobs System',
    description: 'Pilih berbagai profesi seperti Penambang, Penebang, atau Pemburu untuk mengumpulkan pundi-pundi uang.',
    iconName: 'Briefcase',
    color: 'minecraft-gold'
  },
  {
    id: 'daily-rewards',
    title: 'Daily Rewards',
    description: 'Masuk ke dalam server setiap hari dan klaim hadiah menarik yang meningkat seiring keaktifan bermainmu.',
    iconName: 'Gift',
    color: 'emerald'
  },
  {
    id: 'crates',
    title: 'Crates System',
    description: 'Gunakan kunci peti dari petualangan atau vote untuk membuka peti hadiah mistis dengan drop item eksklusif.',
    iconName: 'Box',
    color: 'neon-blue'
  },
  {
    id: 'community',
    title: 'Friendly Community',
    description: 'Nikmati suasana bermain yang ramah dengan pemain yang aktif, suportif, serta bantuan dari para staf.',
    iconName: 'Users',
    color: 'neon-purple'
  }
];

export interface Rank {
  name: string;
  price: string;
  color: string;
  glowColor: string;
  benefits: string[];
}

export const RANKS_DATA: Rank[] = [
  {
    name: 'VETERAN',
    price: 'Rp25.000',
    color: 'from-blue-500 to-indigo-600',
    glowColor: 'rgba(59, 130, 246, 0.4)',
    benefits: [
      'Akses perintah /ec (Enderchest)',
      'Akses perintah /nick (Ganti Nama)',
      'Kapasitas Backpack +1 Baris',
      'SetHome Maksimal +6 Lokasi',
      'Kit Veteran Eksklusif',
      'Player Warp Maksimal +2 Slot',
      'Auction Slot Maksimal +5 Item',
      'Bonus Claim Block +1000 Block'
    ]
  },
  {
    name: 'KNIGHT',
    price: 'Rp45.000',
    color: 'from-emerald-500 to-teal-600',
    glowColor: 'rgba(16, 185, 129, 0.4)',
    benefits: [
      'Semua keuntungan Rank VETERAN',
      'Akses perintah /feed (Kenyang Instan)',
      'Akses perintah /hat (Gunakan Item di Kepala)',
      'Akses perintah /recipe (Lihat Resep Pembuatan)',
      'Akses perintah /stonecutter portabel',
      'Kapasitas Backpack +2 Baris',
      'SetHome Maksimal +8 Lokasi',
      'Player Warp Maksimal +3 Slot',
      'Auction Slot Maksimal +15 Item',
      'Bonus Claim Block +2000 Block'
    ]
  },
  {
    name: 'HERO',
    price: 'Rp120.000',
    color: 'from-purple-500 to-fuchsia-600',
    glowColor: 'rgba(168, 85, 247, 0.4)',
    benefits: [
      'Semua keuntungan Rank KNIGHT',
      'Akses perintah /wb (Workbench portabel)',
      'Akses perintah /fly (Terbang di Area Klaim)',
      'Gunakan RGB Nickname Berwarna-warni',
      'Akses perintah /ptime (Atur Waktu Pribadi)',
      'Akses perintah /repair (Perbaiki Item)',
      'Akses perintah /cartographytable portabel',
      'Akses perintah /tp (Teleportasi Langsung)',
      'Kapasitas Backpack +4 Baris',
      'SetHome Maksimal +12 Lokasi',
      'Player Warp Maksimal +4 Slot',
      'Auction Slot Maksimal +10 Item Tambahan',
      'Dapatkan Bonus Skill EXP +50%',
      'Bonus Claim Block +5000 Block'
    ]
  },
  {
    name: 'LEGEND',
    price: 'Rp300.000',
    color: 'from-amber-400 via-orange-500 to-yellow-600',
    glowColor: 'rgba(245, 158, 11, 0.5)',
    benefits: [
      'Semua keuntungan Rank HERO',
      'Akses perintah /god (Mode Kebal)',
      'Gunakan Magic Nick (Teks Bergerak)',
      'Kapasitas Backpack +15 Baris',
      'SetHome Maksimal +15 Lokasi',
      'Player Warp Maksimal +5 Slot',
      'Auction Slot Maksimal +15 Item Tambahan',
      'Dapatkan Bonus Skill EXP +100%',
      'Dapatkan Bonus Jual Barang +25%',
      'Bonus Claim Block +15000 Block'
    ]
  }
];

export interface Staff {
  name: string;
  role: string;
  skinUrl: string; // Minecraft head/avatar or placeholder
  color: string;
  glow: string;
}

export const STAFF_DATA: Staff[] = [
  // OWNER
  {
    name: 'T4ma',
    role: 'OWNER',
    skinUrl: 'https://minotar.net/helm/T4ma/100',
    color: 'text-amber-400 border-amber-400/30 bg-amber-950/20',
    glow: 'shadow-amber-500/10'
  },
  {
    name: 'Panca',
    role: 'OWNER',
    skinUrl: 'https://minotar.net/helm/Panca/100',
    color: 'text-amber-400 border-amber-400/30 bg-amber-950/20',
    glow: 'shadow-amber-500/10'
  },
  {
    name: 'Xeis',
    role: 'OWNER',
    skinUrl: 'https://minotar.net/helm/Xeis/100',
    color: 'text-amber-400 border-amber-400/30 bg-amber-950/20',
    glow: 'shadow-amber-500/10'
  },
  // MANAGEMENT
  {
    name: 'Noajang',
    role: 'MANAGEMENT',
    skinUrl: 'https://minotar.net/helm/Noajang/100',
    color: 'text-blue-400 border-blue-400/30 bg-blue-950/20',
    glow: 'shadow-blue-500/10'
  },
  {
    name: 'ItsReyoZ',
    role: 'MANAGEMENT',
    skinUrl: 'https://minotar.net/helm/ItsReyoZ/100',
    color: 'text-blue-400 border-blue-400/30 bg-blue-950/20',
    glow: 'shadow-blue-500/10'
  },
  {
    name: 'Gyvert',
    role: 'MANAGEMENT',
    skinUrl: 'https://minotar.net/helm/Gyvert/100',
    color: 'text-blue-400 border-blue-400/30 bg-blue-950/20',
    glow: 'shadow-blue-500/10'
  },
  // ADMIN
  {
    name: 'Zaaly',
    role: 'ADMIN',
    skinUrl: 'https://minotar.net/helm/Zaaly/100',
    color: 'text-red-400 border-red-400/30 bg-red-950/20',
    glow: 'shadow-red-500/10'
  },
  {
    name: 'VT_Echo',
    role: 'ADMIN',
    skinUrl: 'https://minotar.net/helm/VT_Echo/100',
    color: 'text-red-400 border-red-400/30 bg-red-950/20',
    glow: 'shadow-red-500/10'
  }
];

export interface Faq {
  question: string;
  answer: string;
}

export const FAQ_DATA: Faq[] = [
  {
    question: 'Apakah server CeresSMP mendukung Minecraft Java Edition?',
    answer: 'Ya, CeresSMP sepenuhnya mendukung Minecraft Java Edition dari komputer maupun laptop. Anda tinggal mendaftarkan alamat IP: ceressmp.fun untuk langsung bergabung.'
  },
  {
    question: 'Apakah CeresSMP mendukung Minecraft Bedrock (HP/PE)?',
    answer: 'Ya, server CeresSMP dilengkapi dengan teknologi crossplay canggih. Pemain Bedrock (HP, Tablet, Xbox, PS, Switch, Windows Edition) bisa bergabung menggunakan alamat IP: ceressmp.fun dengan Port: 30031.'
  },
  {
    question: 'Berapa versi Minecraft yang didukung?',
    answer: 'CeresSMP mendukung versi Minecraft terbaru yaitu 1.21 ke atas. Kami menyarankan menggunakan versi rilis terbaru untuk pengalaman bermain terbaik dengan fitur-fitur yang paling update.'
  },
  {
    question: 'Apakah server CeresSMP gratis dimainkan?',
    answer: 'Benar sekali! CeresSMP 100% gratis dimainkan oleh siapa saja tanpa biaya pendaftaran atau langganan bulanan. Anda dapat mengumpulkan uang di dalam game melalui Jobs, Quests, dan berdagang dengan pemain lain.'
  },
  {
    question: 'Bagaimana cara membeli Rank premium?',
    answer: 'Semua proses transaksi pembelian rank CeresSMP dilayani secara resmi dan aman melalui server Discord kami. Anda tinggal membuat ticket pembelian, lalu admin atau owner akan membantu memproses pembayaran via E-Wallet (Dana/Ovo/Gopay) atau Transfer Bank.'
  },
  {
    question: 'Bagaimana cara melakukan voting untuk CeresSMP?',
    answer: 'Anda bisa mengklik tombol VOTE di website ini atau mengunjungi situs vote Minecraft-MP kami. Isi username Minecraft Anda dengan benar untuk langsung menerima hadiah menarik berupa Key Crates dan uang di dalam game secara instan!'
  }
];
