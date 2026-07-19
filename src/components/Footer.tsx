import { motion } from 'motion/react';
import { Shield, Sparkles, Copyright, ExternalLink, Heart, MessageSquare, Terminal } from 'lucide-react';
import { SERVER_CONFIG } from '../data';

interface FooterProps {
  onScrollTo: (id: string) => void;
}

export default function Footer({ onScrollTo }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#050507] border-t border-white/10 pt-16 pb-8 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Links Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          
          {/* Brand Col */}
          <div className="md:col-span-5 flex flex-col gap-4 text-center md:text-left">
            <div className="flex items-center gap-2.5 justify-center md:justify-start cursor-pointer" onClick={() => onScrollTo('home')}>
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-blue-500 to-purple-600 p-[2px]">
                <div className="w-full h-full bg-[#050507] rounded-md flex items-center justify-center font-display font-extrabold text-sm text-white">
                  C
                </div>
              </div>
              <span className="font-display font-extrabold text-lg tracking-wider text-white">
                Ceres<span className="text-purple-400">SMP</span>
              </span>
            </div>
            
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed max-w-sm font-light mx-auto md:mx-0">
              CeresSMP adalah server Minecraft Survival Economy Semi RPG premium yang mendukung crossplay Java dan Bedrock Edition. 
              Kami berdedikasi menyajikan gameplay stabil, ramah, aman, dan penuh keseruan harian.
            </p>

            <div className="flex items-center justify-center md:justify-start gap-3 mt-2 text-[10px] font-mono tracking-widest text-gray-600 uppercase">
              <span>ACTIVE SINCE 2026</span>
              <span>•</span>
              <span className="text-blue-400 font-bold">100% ONLINE</span>
            </div>
          </div>

          {/* Navigation Menu Links */}
          <div className="md:col-span-3 text-center md:text-left">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-[0.2em] mb-4">
              Navigasi Menu
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-light">
              <li>
                <button onClick={() => onScrollTo('home')} className="hover:text-blue-400 transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onScrollTo('about')} className="hover:text-blue-400 transition-colors">
                  Tentang Ceres
                </button>
              </li>
              <li>
                <button onClick={() => onScrollTo('features')} className="hover:text-blue-400 transition-colors">
                  Fitur Server
                </button>
              </li>
              <li>
                <button onClick={() => onScrollTo('donate')} className="hover:text-blue-400 transition-colors">
                  Donate Rank Shop
                </button>
              </li>
              <li>
                <button onClick={() => onScrollTo('tutorial')} className="hover:text-blue-400 transition-colors">
                  Tutorial Bergabung
                </button>
              </li>
              <li>
                <button onClick={() => onScrollTo('staff')} className="hover:text-blue-400 transition-colors">
                  Tim Staf
                </button>
              </li>
              <li>
                <button onClick={() => onScrollTo('faq')} className="hover:text-blue-400 transition-colors">
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Links / Connections Col */}
          <div className="md:col-span-4 text-center md:text-left">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-[0.2em] mb-4">
              Quick Connection Links
            </h4>
            <div className="space-y-4">
              
              {/* Discord Link */}
              <a
                href={SERVER_CONFIG.discordUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-black/50 border border-white/10 hover:border-blue-500/50 hover:bg-black/70 transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <MessageSquare className="w-4 h-4 text-blue-400" />
                  <span className="text-xs sm:text-sm text-gray-300 font-light group-hover:text-white transition-colors">Discord Server</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-gray-600 group-hover:text-white transition-colors" />
              </a>

              {/* Vote Link */}
              <a
                href={SERVER_CONFIG.voteUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-black/50 border border-white/10 hover:border-emerald-500/50 hover:bg-black/70 transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs sm:text-sm text-gray-300 font-light group-hover:text-white transition-colors">Dukung & Vote Harian</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-gray-600 group-hover:text-white transition-colors" />
              </a>

              {/* Server IP Info */}
              <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 text-left text-xs font-mono flex flex-col gap-1">
                <div className="flex justify-between">
                  <span className="text-gray-600 uppercase">Java Server IP</span>
                  <span className="text-white font-bold">{SERVER_CONFIG.ip}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 uppercase">Bedrock Port</span>
                  <span className="text-purple-400 font-bold">{SERVER_CONFIG.port}</span>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Divider Line */}
        <div className="h-[1px] w-full bg-white/5 my-8" />

        {/* Copyright and Legal Notice */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-light text-gray-600 text-center sm:text-left">
          
          <div className="flex items-center gap-1">
            <Copyright className="w-3.5 h-3.5" />
            <span>{currentYear} CeresSMP. All Rights Reserved.</span>
          </div>

          <p className="max-w-md text-[10px] leading-relaxed text-gray-700">
            CeresSMP tidak berafiliasi dengan Mojang AB, Microsoft, atau Xbox Game Studios. Minecraft adalah merek dagang terdaftar milik Mojang Synergies AB.
          </p>

          <div className="flex items-center gap-1 text-[11px] hover:text-blue-400 transition-colors cursor-pointer" onClick={() => onScrollTo('home')}>
            <span>Made with</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500 animate-pulse" />
            <span>for CeresSMP Community</span>
          </div>

        </div>

      </div>
    </footer>
  );
}
