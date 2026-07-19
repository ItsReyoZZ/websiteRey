export interface WikiCategory {
  id: string;
  name: string;
  icon: string;
}

export interface WikiArticle {
  id: string;
  categoryId: string;
  title: string;
  description: string;
  difficulty: 'Mudah' | 'Sedang' | 'Sulit';
  readTime: string;
  sections: {
    title: string;
    text?: string;
    command?: string;
    commandsList?: { cmd: string; desc: string }[];
    alert?: { type: 'info' | 'warning' | 'success'; text: string };
    steps?: string[];
    table?: { headers: string[]; rows: string[][] };
  }[];
}

export const WIKI_CATEGORIES: WikiCategory[] = [
  { id: 'memulai-bermain', name: 'Memulai Bermain', icon: '📖' },
  { id: 'survival', name: 'Survival & Land Claim', icon: '🏠' },
  { id: 'economy', name: 'Ekonomi & Finansial', icon: '💰' },
  { id: 'rpg', name: 'Semi RPG & Progression', icon: '⚔️' },
  { id: 'custom-enchant', name: 'Custom Enchantment', icon: '✨' },
  { id: 'crates', name: 'Peti Keberuntungan (Crates)', icon: '📦' },
  { id: 'vote', name: 'Vote Rewards', icon: '🎁' },
  { id: 'donate-rank', name: 'Donate Rank', icon: '💎' },
  { id: 'commands', name: 'Panduan Commands', icon: '📜' },
  { id: 'faq', name: 'Tanya Jawab (FAQ)', icon: '❓' },
  { id: 'rules', name: 'Peraturan Server', icon: '📢' }
];

export const WIKI_ARTICLES: WikiArticle[] = [
  // MEMULAI BERMAIN
  {
    id: 'cara-join-java',
    categoryId: 'memulai-bermain',
    title: 'Cara Join Java Edition',
    description: 'Panduan lengkap cara menghubungkan game Minecraft Java Edition dari PC atau laptop ke server CeresSMP.',
    difficulty: 'Mudah',
    readTime: '2 menit',
    sections: [
      {
        title: 'Persyaratan Utama',
        text: 'Untuk bergabung via Java Edition, pastikan Anda menggunakan client Minecraft versi 1.21 ke atas (disarankan versi 1.21.1). Anda dapat menggunakan Minecraft Premium launcher, Prism Launcher, Modrinth, CurseForge, maupun launcher lainnya.'
      },
      {
        title: 'Langkah-langkah Join',
        steps: [
          'Buka game Minecraft Java Edition Anda pada versi 1.21.1.',
          'Pilih menu Multiplayer dari halaman utama.',
          'Klik tombol Add Server di bagian kanan bawah.',
          'Masukkan Server Name bebas (misal: CeresSMP).',
          'Masukkan Server Address: ceressmp.fun',
          'Klik Done, lalu pilih server CeresSMP dan klik Join Server.'
        ]
      },
      {
        title: 'Informasi Koneksi',
        alert: {
          type: 'success',
          text: 'IP Server Java: ceressmp.fun (Port default 25565 tidak perlu diubah)'
        }
      }
    ]
  },
  {
    id: 'cara-join-bedrock',
    categoryId: 'memulai-bermain',
    title: 'Cara Join Bedrock Edition',
    description: 'Panduan bagi pengguna Android, iOS, Windows 10/11 Edition, Xbox, PlayStation, dan Nintendo Switch.',
    difficulty: 'Mudah',
    readTime: '3 menit',
    sections: [
      {
        title: 'Mengenal Crossplay CeresSMP',
        text: 'Berkat teknologi GeyserMC di CeresSMP, pemain di HP (Android/iOS) maupun konsol bisa bermain bersama di satu dunia yang sama dengan pemain PC Java secara realtime!'
      },
      {
        title: 'Langkah-langkah Koneksi',
        steps: [
          'Buka aplikasi Minecraft Bedrock Edition (versi HP / konsol / Windows 10/11).',
          'Klik tombol Play lalu geser ke tab Servers.',
          'Scroll ke bagian paling bawah dan klik Add Server.',
          'Isi Server Name: CeresSMP',
          'Isi Server Address / IP: ceressmp.fun',
          'Isi Port: 30031 (WAJIB diubah dari port bawaan 19132)',
          'Klik Save atau Play untuk langsung menyambung.'
        ]
      },
      {
        title: 'Catatan Penting Konsol',
        alert: {
          type: 'warning',
          text: 'Pemain konsol (Xbox/PS4/PS5/Switch) membutuhkan aplikasi pihak ketiga seperti BedrockTogether di HP Anda atau custom DNS untuk menambahkan alamat server eksternal karena keterbatasan bawaan konsol.'
        }
      }
    ]
  },
  {
    id: 'cara-registrasi',
    categoryId: 'memulai-bermain',
    title: 'Cara Registrasi Akun Baru',
    description: 'Cara mendaftarkan password akun Anda saat pertama kali masuk ke dalam lobi CeresSMP demi keamanan karakter.',
    difficulty: 'Mudah',
    readTime: '1 menit',
    sections: [
      {
        title: 'Mengapa Perlu Registrasi?',
        text: 'Registrasi dilakukan agar nama karakter (username) Anda terlindungi dan tidak bisa dimasuki oleh pemain lain tanpa izin. Sistem ini mengunci karakter Anda dengan password rahasia.'
      },
      {
        title: 'Langkah Registrasi di Dalam Game',
        text: 'Saat pertama kali join, karakter Anda akan membeku di lobi server dan chat box akan meminta Anda membuat kata sandi baru.',
        command: '/register <passwordBaru> <konfirmasiPassword>'
      },
      {
        title: 'Langkah Login di Masa Depan',
        text: 'Ketika Anda join kembali di lain waktu, Anda cukup mengetikkan perintah berikut dengan password yang telah dibuat sebelumnya:',
        command: '/login <passwordAnda>'
      },
      {
        title: 'Tips Keamanan Akun',
        alert: {
          type: 'info',
          text: 'Gunakan password yang unik dan mudah diingat, tetapi sulit ditebak orang lain. Jangan pernah membagikan password game Anda kepada siapapun, termasuk staf server!'
        }
      }
    ]
  },
  {
    id: 'claim-starter-kit',
    categoryId: 'memulai-bermain',
    title: 'Cara Claim Starter Kit',
    description: 'Dapatkan perlengkapan survival dasar secara gratis saat pertama kali memulai petualangan di dunia CeresSMP.',
    difficulty: 'Mudah',
    readTime: '2 menit',
    sections: [
      {
        title: 'Apa Saja Isi Starter Kit?',
        text: 'Sebagai sambutan hangat, CeresSMP membekali Anda dengan peralatan survival esensial kualitas baik untuk bertani, menambang, dan berburu monster di malam hari.'
      },
      {
        title: 'Mengklaim Starter Kit',
        text: 'Gunakan perintah di bawah ini saat berada di dalam server untuk menerima item secara otomatis ke dalam inventory Anda:',
        command: '/kit starter'
      },
      {
        title: 'Detail Isi Item Starter',
        table: {
          headers: ['Nama Item', 'Jumlah', 'Deskripsi'],
          rows: [
            ['Stone Tools Kit', '1 Set', 'Satu set lengkap kapak, beliung, sekop, dan pedang batu.'],
            ['Grilled Porkchop', '16 Pcs', 'Makanan pemulih energi lapar tingkat tinggi.'],
            ['Iron Helmet & Boots', '1 Pasang', 'Pelindung tubuh awal dari serangan zombie.'],
            ['Claim Shovel (Gold)', '1 Pcs', 'Beliung emas khusus untuk mengklaim wilayah rumah Anda.']
          ]
        }
      }
    ]
  },
  {
    id: 'tips-pemula',
    categoryId: 'memulai-bermain',
    title: 'Tips Penting untuk Pemula',
    description: 'Trik dan saran bertahan hidup di hari pertama untuk mengumpulkan kekayaan dengan cepat tanpa mati konyol.',
    difficulty: 'Sedang',
    readTime: '3 menit',
    sections: [
      {
        title: 'Prioritas Hari Pertama',
        steps: [
          'Gunakan /kit starter untuk mendapatkan tools.',
          'Cari daerah kosong yang aman menggunakan portal random teleport dengan perintah /rtp.',
          'Gunakan wooden Shovel starter untuk langsung mengklaim tanah (/claim) agar rumah tidak di-grief pemain lain.',
          'Segera pilih profesi di /jobs untuk menghasilkan koin saat menebang pohon atau menggali batu.',
          'Lakukan voting gratis harian menggunakan link /vote untuk meraih Key Crate langka.'
        ]
      },
      {
        title: 'Dilarang Keras!',
        alert: {
          type: 'warning',
          text: 'Jangan membangun rumah tanpa mengklaimnya terlebih dahulu menggunakan sekop emas. Barang yang hilang atau dihancurkan di luar area klaim resmi tidak ditanggung staf server.'
        }
      }
    ]
  },

  // SURVIVAL
  {
    id: 'cara-membuat-home',
    categoryId: 'survival',
    title: 'Cara Membuat Home',
    description: 'Tandai lokasi rumah atau basis penting Anda agar bisa diteleportasi kembali kapan saja secara instan.',
    difficulty: 'Mudah',
    readTime: '2 menit',
    sections: [
      {
        title: 'Menyimpan Lokasi Rumah',
        text: 'Saat Anda menemukan lokasi ideal untuk membangun istana atau markas rahasia, Anda dapat menyimpannya sebagai titik rumah menggunakan perintah sethome:',
        command: '/sethome <nama_rumah>'
      },
      {
        title: 'Pergi Kembali ke Rumah',
        text: 'Gunakan perintah home di bawah ini untuk menteleportasikan karakter Anda kembali ke lokasi yang disimpan dari tempat mana saja di seluruh dunia:',
        command: '/home <nama_rumah>'
      },
      {
        title: 'Melihat Daftar Semua Home',
        text: 'Lupa nama rumah yang disimpan? Tampilkan seluruh daftar koordinat home Anda dengan perintah:',
        command: '/homes'
      },
      {
        title: 'Kapasitas Default Pemain',
        alert: {
          type: 'info',
          text: 'Pemain default (non-donatur) memiliki batas maksimal 3 titik home. Anda dapat meningkatkan batas ini dengan menaikkan rank di server atau melakukan donasi.'
        }
      }
    ]
  },
  {
    id: 'cara-teleport',
    categoryId: 'survival',
    title: 'Cara Teleportasi Antar Pemain',
    description: 'Kirim permintaan teleportasi ke teman untuk berkumpul bersama atau bertukar item secara langsung.',
    difficulty: 'Mudah',
    readTime: '2 menit',
    sections: [
      {
        title: 'Kirim Permintaan Teleport',
        text: 'Untuk mengirim permintaan teleportasi ke posisi teman Anda, gunakan perintah:',
        command: '/tpa <namaPemain>'
      },
      {
        title: 'Teman Berteleportasi ke Anda',
        text: 'Gunakan perintah tpahere jika Anda ingin mengundang teman tersebut menteleportasikan dirinya ke hadapan Anda:',
        command: '/tpahere <namaPemain>'
      },
      {
        title: 'Menerima dan Menolak Permintaan',
        table: {
          headers: ['Command', 'Fungsi'],
          rows: [
            ['/tpaccept', 'Menerima permintaan teleportasi masuk.'],
            ['/tpdeny', 'Menolak permintaan teleportasi masuk.']
          ]
        }
      }
    ]
  },
  {
    id: 'cara-claim-land',
    categoryId: 'survival',
    title: 'Cara Claim Land (Klaim Wilayah)',
    description: 'Lindungi bangunan, chest penyimpanan barang, peternakan, dan ladang Anda dari jangkauan pencuri (griefer).',
    difficulty: 'Sedang',
    readTime: '4 menit',
    sections: [
      {
        title: 'Sistem Klaim GriefPrevention',
        text: 'CeresSMP menggunakan sistem perlindungan wilayah tercanggih. Ketika wilayah Anda telah diklaim, pemain lain tidak akan bisa menghancurkan balok, membuka peti mati, mengambil cairan, atau membunuh hewan ternak Anda.'
      },
      {
        title: 'Panduan Klaim Menggunakan Sekop Emas',
        steps: [
          'Pegang sekop emas (dapat dari /kit starter atau buat sendiri).',
          'Klik kanan pada satu sudut pojok area yang ingin diklaim (balok diamond akan muncul sebagai penanda visual).',
          'Berjalan diagonal menuju sudut pojok seberangnya, lalu klik kanan lagi di balok tersebut.',
          'Selamat! Area persegi di antara kedua koordinat tersebut sekarang resmi menjadi milik Anda ditandai dengan pagar emas di sekelilingnya.'
        ]
      },
      {
        title: 'Memberikan Izin Akses Teman',
        text: 'Ingin membangun rumah bersama teman dekat? Berikan hak akses membangun di tanah klaim Anda dengan perintah berikut:',
        command: '/trust <namaPemain>'
      },
      {
        title: 'Menghapus Izin Akses',
        text: 'Gunakan perintah untrust jika Anda ingin membatalkan kembali izin akses dari pemain tersebut:',
        command: '/untrust <namaPemain>'
      }
    ]
  },

  // ECONOMY
  {
    id: 'cara-mendapatkan-uang',
    categoryId: 'economy',
    title: 'Cara Mendapatkan Uang',
    description: 'Dapatkan pundi-pundi koin di CeresSMP untuk membeli material langka, enchants, dan meng-upgrade gear.',
    difficulty: 'Mudah',
    readTime: '3 menit',
    sections: [
      {
        title: 'Metode Utama Finansial',
        steps: [
          'Bekerja di Jobs System (/jobs join) untuk mendapatkan upah otomatis secara berkala.',
          'Menjual item berlebih di inventory menggunakan menu instan /sell atau toko global /shop.',
          'Berdagang dengan sesama pemain melalui pelelangan global /ah.',
          'Membuka Toko Warp Pribadi (/pwarp) untuk mendistribusikan hasil panen.',
          'Melakukan vote server setiap hari (/vote) untuk hadiah uang langsung.'
        ]
      }
    ]
  },
  {
    id: 'jobs',
    categoryId: 'economy',
    title: 'Sistem Profesi (Jobs)',
    description: 'Pilih karir terbaik Anda seperti Penambang, Petani, Pemburu, atau Nelayan untuk pendapatan pasif yang stabil.',
    difficulty: 'Mudah',
    readTime: '3 menit',
    sections: [
      {
        title: 'Cara Bergabung ke Pekerjaan',
        text: 'Tampilkan menu UI jobs interaktif di layar Anda menggunakan perintah:',
        command: '/jobs'
      },
      {
        title: 'Mendaftar via Chat Command',
        text: 'Atau daftarkan diri Anda langsung ke profesi tertentu lewat konsol chat:',
        command: '/jobs join <namaPekerjaan>'
      },
      {
        title: 'Daftar Pekerjaan Populer',
        table: {
          headers: ['Profesi', 'Cara Kerja', 'Bonus Upah'],
          rows: [
            ['Miner (Penambang)', 'Menambang batu obsidian, diamond, iron, coal, dll.', 'Uang + Job EXP + Miner Buff'],
            ['Woodcutter (Penebang)', 'Menebang berbagai pohon kayu hutan.', 'Uang + Job EXP'],
            ['Hunter (Pemburu)', 'Membasmi zombie, skeleton, creeper, dan monster.', 'Uang + Combat EXP'],
            ['Farmer (Petani)', 'Menanam & memanen gandum, wortel, melon, dll.', 'Uang + Herbology EXP']
          ]
        }
      },
      {
        title: 'Batas Pekerjaan',
        alert: {
          type: 'info',
          text: 'Pemain biasa dapat mengambil maksimal 2 pekerjaan sekaligus secara bersamaan. Donatur rank tinggi dapat memiliki hingga 4 pekerjaan sekaligus!'
        }
      }
    ]
  },

  // RPG
  {
    id: 'skills',
    categoryId: 'rpg',
    title: 'Skills & Levelling (McMMO)',
    description: 'Tingkatkan level kemampuan bertarung, bertahan, dan mengumpulkan sumber daya untuk membuka jurus spesial.',
    difficulty: 'Sedang',
    readTime: '3 menit',
    sections: [
      {
        title: 'Mengenal Leveling McMMO',
        text: 'Setiap aksi yang Anda lakukan seperti memukul dengan pedang, menambang ore, memotong pohon, atau melompat dari ketinggian akan mengumpulkan EXP skill tertentu. Seiring naiknya level skill, persentase keberhasilan memicu efek pasif kuat (Double Drop, Critical Strike, Roll Dodge) akan naik.'
      },
      {
        title: 'Melihat Level Skill Anda',
        text: 'Tampilkan statistik menu skill lengkap Anda dengan perintah:',
        command: '/mcstats'
      },
      {
        title: 'Jurus Aktif (Super Abilities)',
        text: 'Ketika memegang beliung (Pickaxe), kapak (Axe), sekop (Shovel), atau pedang (Sword), klik kanan di udara lalu klik kiri balok/target untuk mengaktifkan jurus pamungkas sementara (misal: Super Breaker untuk menambang instan secepat kilat).'
      }
    ]
  },
  {
    id: 'boss-battle',
    categoryId: 'rpg',
    title: 'Custom Boss Battle',
    description: 'Tantang monster raksasa dengan serangan berbahaya untuk memperebutkan senjata dan armor magis.',
    difficulty: 'Sulit',
    readTime: '4 menit',
    sections: [
      {
        title: 'Jadwal dan Tempat Spawn Boss',
        text: 'Boss di CeresSMP muncul di arena khusus secara berkala (atau dipanggil menggunakan summon scroll). Setiap boss memiliki ratusan HP, ketahanan armor tinggi, serta mekanik serangan khusus seperti melempar api, memanggil petir, atau menyerap darah pemain.'
      },
      {
        title: 'Perintah ke Arena Boss',
        text: 'Membuka gerbang teleportasi langsung ke wilayah bertarung dengan monster:',
        command: '/warp boss'
      },
      {
        title: 'Daftar Boss CeresSMP',
        table: {
          headers: ['Nama Boss', 'Tingkat Bahaya', 'Item Drop Utama'],
          rows: [
            ['Necromancer King', '⭐⭐⭐ (Sedang)', 'Necro Wand, EXP Bottle, Skeleton Key'],
            ['Infernal Behemoth', '⭐⭐⭐⭐ (Sulit)', 'Firestorm Sword, Blaze Powder Bag, Inferno Key'],
            ['Ceres Sentinel', '⭐⭐⭐⭐⭐ (Ekstrem)', 'Ceres Blade, Divine Artifact Shard, Legendary Key']
          ]
        }
      }
    ]
  },

  // CUSTOM ENCHANT
  {
    id: 'penjelasan-custom-enchant',
    categoryId: 'custom-enchant',
    title: 'Penjelasan Custom Enchantment',
    description: 'Bawa pertempuran dan survival Anda ke level berikutnya dengan efek magis di luar batas ramuan dasar.',
    difficulty: 'Sedang',
    readTime: '3 menit',
    sections: [
      {
        title: 'Apa itu Custom Enchant?',
        text: 'Selain enchant vanilla (seperti Sharpness atau Protection), CeresSMP memiliki ratusan custom enchant unik dengan tier Common, Rare, Epic, dan Legendary. Enchant ini memberikan efek menakjubkan seperti menembakkan panah beracun, memulihkan darah otomatis saat memukul, hingga menghancurkan batu area 3x3.'
      },
      {
        title: 'Membuka Menu Custom Enchant',
        text: 'Gunakan perintah berikut untuk mengakses toko dan penggabungan kitab suci enchant menggunakan XP level Anda:',
        command: '/ae'
      }
    ]
  },

  // CRATES
  {
    id: 'jenis-crate',
    categoryId: 'crates',
    title: 'Daftar Jenis Crates',
    description: 'Dapatkan item kosmetik, koin raksasa, senjata dewa, hingga rank gratis dari peti keberuntungan.',
    difficulty: 'Mudah',
    readTime: '2 menit',
    sections: [
      {
        title: 'Di mana Letak Crates?',
        text: 'Crates terletak di pusat area Spawn kota utama. Anda membutuhkan kunci (Crate Key) yang sesuai untuk membukanya.'
      },
      {
        title: 'Daftar Crate & Kunci',
        table: {
          headers: ['Nama Peti', 'Tingkat Kelangkaan', 'Hadiah Terbaik'],
          rows: [
            ['Vote Crate', 'Common (Hijau)', 'XP Bottle, Claim Block, Starter Coins'],
            ['Epic Crate', 'Rare (Biru)', 'Custom Enchant Book, Diamond Block, Iron Tools'],
            ['Legendary Crate', 'Epic (Ungu)', 'Netherite Armor, Ceres Blade, Donator Voucher'],
            ['Ceres Cosmic Crate', 'Mythic (Emas)', 'Legendary Tools, Custom Title, VIP Rank Up']
          ]
        }
      }
    ]
  },

  // VOTE REWARDS
  {
    id: 'cara-vote',
    categoryId: 'vote',
    title: 'Panduan Voting CeresSMP',
    description: 'Dukung perkembangan server CeresSMP secara gratis setiap hari dan raih hadiah fantastis!',
    difficulty: 'Mudah',
    readTime: '2 menit',
    sections: [
      {
        title: 'Langkah Voting',
        steps: [
          'Ketik perintah /vote di dalam chat game.',
          'Klik link situs voting yang muncul di layar Anda.',
          'Masukkan Username Minecraft Anda dengan ejaan yang tepat (sensitif huruf kapital).',
          'Selesaikan verifikasi recaptcha lalu klik Submit Vote.',
          'Kembali ke game dan klaim hadiah vote instan Anda!'
        ]
      },
      {
        title: 'Hadiah Setiap Vote',
        alert: {
          type: 'success',
          text: 'Anda akan langsung mendapatkan: 1x Vote Crate Key, $5,000 Uang In-Game, +100 Claim Blocks, dan 1 Vote Point.'
        }
      }
    ]
  },

  // DONATE RANK
  {
    id: 'perbandingan-rank',
    categoryId: 'donate-rank',
    title: 'Perbandingan Semua Rank Donatur',
    description: 'Lihat perbandingan lengkap fitur, command, benefit, dan kapasitas penyimpanan antar rank donasi.',
    difficulty: 'Mudah',
    readTime: '3 menit',
    sections: [
      {
        title: 'Tabel Perbandingan Rank',
        table: {
          headers: ['Fitur / Limit', 'Default', 'Veteran', 'Knight', 'Hero', 'Legend'],
          rows: [
            ['Maksimal SetHome', '3 Lokasi', '6 Lokasi', '8 Lokasi', '12 Lokasi', '15 Lokasi'],
            ['Backpack Virtual', '❌ Tidak Ada', '1 Baris (9)', '2 Baris (18)', '4 Baris (36)', '15 Baris (135)'],
            ['Terbang (/fly)', '❌ Tidak', '❌ Tidak', '❌ Tidak', '✔ Di Klaim', '✔ Bebas Dunia'],
            ['Skill EXP Boost', '0%', '+10%', '+25%', '+50%', '+100%'],
            ['Enderchest Portabel', '❌ Tidak', '✔ Ya', '✔ Ya', '✔ Ya', '✔ Ya']
          ]
        }
      }
    ]
  },

  // COMMANDS
  {
    id: 'commands-player',
    categoryId: 'commands',
    title: 'Player Commands (Perintah Umum)',
    description: 'Kumpulan perintah dasar navigasi, sosial, dan kegunaan umum untuk seluruh pemain CeresSMP.',
    difficulty: 'Mudah',
    readTime: '3 menit',
    sections: [
      {
        title: 'Daftar Perintah Pemain',
        commandsList: [
          { cmd: '/spawn', desc: 'Menteleportasikan karakter Anda kembali ke titik awal server aman.' },
          { cmd: '/rtp', desc: 'Melakukan teleportasi secara acak mencari wilayah baru di dunia.' },
          { cmd: '/msg <pemain> <pesan>', desc: 'Mengirimkan pesan rahasia secara pribadi kepada pemain lain.' },
          { cmd: '/pay <pemain> <jumlah>', desc: 'Mengirimkan uang secara instan kepada pemain lain.' },
          { cmd: '/rules', desc: 'Membaca daftar peraturan server CeresSMP langsung di dalam chat game.' }
        ]
      }
    ]
  },
  {
    id: 'commands-economy',
    categoryId: 'commands',
    title: 'Economy Commands',
    description: 'Atur keuangan, saldo, transaksi lelang, dan pekerjaan Anda.',
    difficulty: 'Mudah',
    readTime: '2 menit',
    sections: [
      {
        title: 'Daftar Perintah Ekonomi',
        commandsList: [
          { cmd: '/balance', desc: 'Mengecek sisa saldo koin yang Anda miliki saat ini.' },
          { cmd: '/jobs stats', desc: 'Mengecek level dan jumlah EXP pekerjaan yang sedang ditekuni.' },
          { cmd: '/shop', desc: 'Membuka toko GUI server untuk membeli dan menjual barang.' },
          { cmd: '/ah', desc: 'Membuka menu pelelangan global antar pemain.' },
          { cmd: '/sellgui', desc: 'Membuka kotak sampah ajaib untuk menjual semua item di dalamnya menjadi uang.' }
        ]
      }
    ]
  },
  {
    id: 'commands-warp',
    categoryId: 'commands',
    title: 'Warp Commands',
    description: 'Daftar perintah teleportasi ke lokasi-lokasi penting server.',
    difficulty: 'Mudah',
    readTime: '2 menit',
    sections: [
      {
        title: 'Daftar Perintah Warp',
        commandsList: [
          { cmd: '/warp list', desc: 'Melihat seluruh daftar warp resmi yang disediakan oleh server.' },
          { cmd: '/warp spawn', desc: 'Teleportasi ke pusat kota aman.' },
          { cmd: '/warp crates', desc: 'Teleportasi ke jajaran peti hadiah misterius.' },
          { cmd: '/warp boss', desc: 'Teleportasi ke arena pertarungan menantang melawan custom boss.' },
          { cmd: '/pwarp', desc: 'Membuka menu daftar lokasi toko buatan pemain lain.' }
        ]
      }
    ]
  },
  {
    id: 'commands-auction',
    categoryId: 'commands',
    title: 'Auction Commands',
    description: 'Panduan lengkap cara menjual dan membeli item di lelang global (/ah).',
    difficulty: 'Mudah',
    readTime: '2 menit',
    sections: [
      {
        title: 'Daftar Perintah Lelang',
        commandsList: [
          { cmd: '/ah sell <harga>', desc: 'Menjual barang yang sedang dipegang di tangan ke menu pelelangan global.' },
          { cmd: '/ah buying', desc: 'Melihat penawaran barang yang ingin dibeli pemain lain.' },
          { cmd: '/ah search <namaItem>', desc: 'Mencari barang tertentu secara spesifik di pelelangan.' },
          { cmd: '/ah expired', desc: 'Mengambil kembali barang lelang Anda yang tidak laku terjual.' }
        ]
      }
    ]
  },
  {
    id: 'commands-claim',
    categoryId: 'commands',
    title: 'Claim Commands',
    description: 'Kendalikan wilayah aman Anda, kelola izin teman, dan hapus area klaim.',
    difficulty: 'Mudah',
    readTime: '2 menit',
    sections: [
      {
        title: 'Daftar Perintah Klaim',
        commandsList: [
          { cmd: '/claim', desc: 'Mengklaim area berdiri Anda jika memiliki claim block yang cukup.' },
          { cmd: '/trust <pemain>', desc: 'Memberikan izin penuh untuk mengedit, membuka chest, dan membangun di area Anda.' },
          { cmd: '/containertrust <pemain>', desc: 'Hanya memberikan izin membuka chest, pintu, dan menunggangi kuda.' },
          { cmd: '/untrust <pemain>', desc: 'Menghapus segala bentuk izin dari pemain tersebut di klaim Anda.' },
          { cmd: '/abandonclaim', desc: 'Menghapus wilayah klaim berdiri saat ini dan mengembalikan kuota claim block.' }
        ]
      }
    ]
  },
  {
    id: 'commands-rank',
    categoryId: 'commands',
    title: 'Rank Commands',
    description: 'Kumpulan perintah khusus bagi para donatur dan pemilik rank premium.',
    difficulty: 'Mudah',
    readTime: '2 menit',
    sections: [
      {
        title: 'Daftar Perintah Rank',
        commandsList: [
          { cmd: '/fly', desc: 'Mengaktifkan atau menonaktifkan mode terbang melayang.' },
          { cmd: '/nick <namaBaru>', desc: 'Mengganti nama panggilan karakter Anda dengan teks custom.' },
          { cmd: '/enderchest', desc: 'Membuka brankas enderchest pribadi dari mana saja tanpa balok asli.' },
          { cmd: '/feed', desc: 'Mengisi bar rasa lapar Anda hingga kenyang seketika.' },
          { cmd: '/heal', desc: 'Memulihkan nyawa HP karakter hingga penuh ( cooldown sesuai rank ).' }
        ]
      }
    ]
  },
  {
    id: 'commands-admin',
    categoryId: 'commands',
    title: 'Admin Commands',
    description: 'Perintah rahasia khusus yang hanya bisa diakses oleh moderator, admin, dan owner server.',
    difficulty: 'Sulit',
    readTime: '3 menit',
    sections: [
      {
        title: 'Daftar Perintah Staf',
        commandsList: [
          { cmd: '/kick <pemain> <alasan>', desc: 'Mengeluarkan pemain secara paksa karena melanggar aturan.' },
          { cmd: '/ban <pemain> <alasan>', desc: 'Memblokir pemain secara permanen agar tidak bisa masuk ke server.' },
          { cmd: '/mute <pemain> <durasi>', desc: 'Membungkam chat pemain sementara waktu karena spamming.' },
          { cmd: '/co inspect', desc: 'Mengaktifkan kuas detektif untuk melacak pelaku griefer blok / chest.' },
          { cmd: '/tp <pemain>', desc: 'Berteleportasi secara gaib langsung ke pemain sasaran.' }
        ]
      }
    ]
  },

  // FAQ
  {
    id: 'faq',
    categoryId: 'faq',
    title: 'Pertanyaan Sering Diajukan (FAQ)',
    description: 'Temukan jawaban cepat atas pertanyaan-pertanyaan umum dari para petualang CeresSMP.',
    difficulty: 'Mudah',
    readTime: '4 menit',
    sections: [
      {
        title: 'Pertanyaan Teknis & Gameplay',
        text: 'Berikut adalah kumpulan rincian informasi ringkas seputar server CeresSMP:'
      },
      {
        title: 'Bagaimana cara mengatasi lag?',
        text: 'Jika Anda mengalami stuttering, pastikan jarak render distance (Render Distance) di pengaturan video Minecraft Anda diatur ke 6-8 chunk. Anda juga dapat menggunakan client optimasi seperti Fabric dengan mod Sodium.'
      },
      {
        title: 'Apakah keep inventory aktif?',
        alert: {
          type: 'info',
          text: 'Tidak. CeresSMP adalah server semi-survival yang menantang. Bila Anda mati, barang bawaan Anda akan jatuh di tanah. Oleh karena itu, gunakan sistem klaim rumah untuk menyimpan harta terbaik Anda di tempat yang aman!'
        }
      },
      {
        title: 'Bagaimana cara melaporkan griefer atau cheater?',
        text: 'Segera tangkap layar (screenshot) atau rekam video pelaku, lalu buat laporan resmi melalui ticket laporan di server Discord CeresSMP. Tim staf kami yang aktif akan segera mengusut dan menindak tegas pelaku.'
      }
    ]
  },

  // RULES
  {
    id: 'rules',
    categoryId: 'rules',
    title: 'Peraturan Lengkap Server CeresSMP',
    description: 'Pahami hukum dan aturan bermain di CeresSMP demi menciptakan komunitas yang sehat, aman, dan damai.',
    difficulty: 'Mudah',
    readTime: '4 menit',
    sections: [
      {
        title: 'Aturan 1: Dilarang Menggunakan Modifikasi Ilegal (Cheats)',
        text: 'Dilarang keras menggunakan client hack, x-ray pack, auto-clicker, baritone, fly mod, atau modifikasi curang lainnya yang merugikan pemain lain. Pelanggaran aturan ini berakibat BAN PERMANEN tanpa kompromi.'
      },
      {
        title: 'Aturan 2: Grieving dan Pencurian',
        alert: {
          type: 'warning',
          text: 'Dilarang merusak bangunan, mencuri hewan ternak, memanen ladang orang lain, atau merampas item di dalam wilayah yang bukan milik Anda, meskipun wilayah tersebut lupa diklaim. Kami mendeteksi segala aktivitas blok menggunakan CoreProtect!'
        }
      },
      {
        title: 'Aturan 3: Etika Berkomunikasi (Chat Rules)',
        steps: [
          'Dilarang melakukan spamming huruf, simbol, atau pesan berulang-ulang di chat publik.',
          'Dilarang berkata kasar, toxic, rasis, menyinggung SARA, atau melakukan pelecehan seksual/bullying.',
          'Dilarang mempromosikan IP server Minecraft lain di dalam chat publik maupun private msg CeresSMP.',
          'Hormati seluruh pemain dan staf server.'
        ]
      },
      {
        title: 'Aturan 4: Pemanfaatan Bug (Bug Exploiting)',
        text: 'Apabila Anda menemukan bug, celah keamanan, atau duplikasi item di dalam server, Anda diwajibkan segera melaporkannya ke pihak pengembang. Memanfaatkan bug untuk keuntungan pribadi akan dikenakan sanksi penghapusan akun (wipe) atau ban.'
      }
    ]
  }
];
