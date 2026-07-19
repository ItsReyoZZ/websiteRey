import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { FEATURES_DATA, Feature } from '../data';

export default function Features() {
  // Helper to dynamically render a lucide icon
  const renderIcon = (iconName: string, colorClass: string) => {
    const IconComponent = (Icons as any)[iconName];
    if (!IconComponent) {
      return <Icons.HelpCircle className={`w-6 h-6 ${colorClass}`} />;
    }
    return <IconComponent className={`w-6 h-6 ${colorClass}`} />;
  };

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'emerald':
        return {
          icon: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
          badge: 'bg-emerald-500/10 text-emerald-300',
          hoverBorder: 'hover:border-emerald-500/30 shadow-emerald-500/5',
        };
      case 'neon-blue':
        return {
          icon: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
          badge: 'bg-cyan-500/10 text-cyan-300',
          hoverBorder: 'hover:border-cyan-500/30 shadow-cyan-500/5',
        };
      case 'neon-purple':
        return {
          icon: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
          badge: 'bg-purple-500/10 text-purple-300',
          hoverBorder: 'hover:border-purple-500/30 shadow-purple-500/5',
        };
      case 'minecraft-gold':
        return {
          icon: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
          badge: 'bg-amber-500/10 text-amber-300',
          hoverBorder: 'hover:border-amber-500/30 shadow-amber-500/5',
        };
      case 'red':
        return {
          icon: 'text-red-400 bg-red-500/10 border-red-500/20',
          badge: 'bg-red-500/10 text-red-300',
          hoverBorder: 'hover:border-red-500/30 shadow-red-500/5',
        };
      default:
        return {
          icon: 'text-gray-400 bg-gray-500/10 border-gray-500/20',
          badge: 'bg-gray-500/10 text-gray-300',
          hoverBorder: 'hover:border-gray-500/30 shadow-gray-500/5',
        };
    }
  };

  return (
    <section id="features" className="relative py-24 bg-black/20 border-t border-b border-white/10">
      {/* Background glow filters */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 rounded-full bg-blue-500/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 backdrop-blur-md mb-4">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-xs font-mono font-bold tracking-wider text-blue-400 uppercase">
              Gameplay & Fitur Utama
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight leading-tight">
            Fitur Keren di <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-amber-400">CeresSMP</span>
          </h2>
          
          <p className="text-gray-400 mt-4 leading-relaxed font-light">
            Kami mengintegrasikan plugin-plugin modern terpilih yang telah disesuaikan sepenuhnya untuk menghadirkan petualangan 
            survival ekonomi yang kaya tantangan, asyik, dan tak membosankan.
          </p>
        </div>

        {/* Features Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {FEATURES_DATA.map((feature: Feature, index: number) => {
            const styles = getColorClasses(feature.color);
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className={`relative group rounded-2xl p-6 bg-black/40 border border-white/10 backdrop-blur-md hover:bg-black/60 transition-all duration-300 ${styles.hoverBorder} hover:shadow-lg`}
              >
                {/* Accent glow corner */}
                <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-tr-2xl`} />

                {/* Card Icon */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border mb-6 group-hover:scale-110 transition-transform duration-300 ${styles.icon}`}>
                  {renderIcon(feature.iconName, '')}
                </div>

                {/* Feature Title */}
                <h3 className="text-lg font-display font-bold text-white mb-2 group-hover:text-neon-blue transition-colors">
                  {feature.title}
                </h3>

                {/* Feature Description */}
                <p className="text-sm text-gray-400 leading-relaxed font-light mb-4">
                  {feature.description}
                </p>

                {/* Dynamic Status/Category Tag */}
                <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/5">
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${styles.badge}`}>
                    ACTIVE
                  </span>
                  <span className="text-[10px] font-mono text-gray-600 group-hover:text-gray-400 transition-colors">
                    #CeresSMP
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
