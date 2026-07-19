import { useState } from 'react';
import { motion } from 'motion/react';
import { Crown, Star, Shield, ShieldAlert, Heart, User, Check } from 'lucide-react';
import { STAFF_DATA, Staff } from '../data';

export default function StaffTeam() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'OWNER':
        return <Crown className="w-4 h-4 text-amber-400" />;
      case 'MANAGEMENT':
        return <Star className="w-4 h-4 text-blue-400" />;
      case 'ADMIN':
        return <Shield className="w-4 h-4 text-red-400" />;
      default:
        return <User className="w-4 h-4 text-gray-400" />;
    }
  };

  // Group staff members by role for structured visual presentation
  const owners = STAFF_DATA.filter(s => s.role === 'OWNER');
  const management = STAFF_DATA.filter(s => s.role === 'MANAGEMENT');
  const admins = STAFF_DATA.filter(s => s.role === 'ADMIN');

  const renderStaffGrid = (staffList: Staff[], heading: string, roleColor: string) => {
    return (
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-6 justify-center lg:justify-start">
          <div className="h-[1px] w-8 bg-white/10 hidden lg:block" />
          <h3 className={`font-display font-black text-xs tracking-[0.2em] uppercase ${roleColor}`}>
            {heading}
          </h3>
          <div className="h-[1px] w-full bg-white/10 hidden lg:block" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {staffList.map((staff, idx) => {
            const indexHash = heading + '-' + idx;
            return (
              <motion.div
                key={staff.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative group rounded-2xl p-[1px] bg-gradient-to-b from-white/5 to-transparent hover:from-white/15 transition-all duration-300 shadow-xl ${staff.glow}`}
              >
                <div className="relative z-10 rounded-2xl bg-black/40 backdrop-blur-md p-5 flex flex-col items-center text-center border border-white/10 group-hover:border-blue-500/50 hover:bg-black/60 transition-colors">
                  
                  {/* Dynamic Minotar Character Helm Avatar */}
                  <div className="relative mb-4 group-hover:scale-105 transition-transform duration-300">
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-neon-blue/20 to-neon-purple/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-white/[0.03] border border-white/10 p-1">
                      <img
                        src={staff.skinUrl}
                        alt={`${staff.name} Skin`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain image-rendering-pixelated"
                        onError={(e) => {
                          // Fallback to Steve head if minotar fails
                          e.currentTarget.src = 'https://minotar.net/helm/Steve/100';
                        }}
                      />
                    </div>
                    {/* Tiny Role Icon Overlay */}
                    <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-lg bg-brand-dark border border-white/10 flex items-center justify-center`}>
                      {getRoleIcon(staff.role)}
                    </div>
                  </div>

                  {/* Character IGN Name */}
                  <h4 className="font-display font-extrabold text-base text-white tracking-wide group-hover:text-neon-blue transition-colors">
                    {staff.name}
                  </h4>

                  {/* Role Title Badge */}
                  <div className={`mt-1.5 flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[9px] font-mono font-bold tracking-widest ${staff.color}`}>
                    {staff.role}
                  </div>

                  <p className="text-[10px] text-gray-500 mt-3 font-mono">
                    🟢 ONLINE FORUM
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <section id="staff" className="relative py-24 bg-black/20 border-b border-white/10">
      {/* Visual lighting background */}
      <div className="absolute bottom-12 right-12 w-96 h-96 rounded-full bg-neon-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-blue/10 border border-neon-blue/20 backdrop-blur-md mb-4">
            <span className="w-2 h-2 rounded-full bg-neon-blue" />
            <span className="text-xs font-mono font-bold tracking-wider text-neon-blue uppercase">
              Server Administrators
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight">
            Tim Staf <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">CeresSMP</span>
          </h2>
          
          <p className="text-gray-400 mt-4 leading-relaxed font-light">
            Perkenalkan tim berdedikasi kami yang mengelola server, merancang sistem, menyelenggarakan event, dan menjaga ketertiban 
            serta kenyamanan seluruh pemain di dalam CeresSMP harian.
          </p>
        </div>

        {/* Structured Sections */}
        {renderStaffGrid(owners, 'OWNERS (PENGASUH & PENGEMBANG)', 'text-amber-400')}
        {renderStaffGrid(management, 'MANAGEMENT (MANAJEMEN & EVENT)', 'text-blue-400')}
        {renderStaffGrid(admins, 'ADMINISTRATORS (MODERASI & TIKET)', 'text-red-400')}

        {/* Call to join staff */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center max-w-lg mx-auto p-6 rounded-2xl bg-white/[0.02] border border-white/5"
        >
          <p className="text-sm text-gray-400 font-light leading-relaxed">
            Ingin berkontribusi sebagai Staf CeresSMP? Rekrutmen staf (Helper) dibuka secara berkala melalui pengumuman resmi di Discord kami. Silakan bergabung ke Discord kami untuk info selengkapnya!
          </p>
        </motion.div>

      </div>
    </section>
  );
}
