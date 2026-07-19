import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { FAQ_DATA, SERVER_CONFIG } from '../data';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-24 bg-black/20 overflow-hidden border-t border-b border-white/10">
      {/* Background glow overlay */}
      <div className="absolute top-1/4 left-1/3 w-80 h-80 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 backdrop-blur-md mb-4">
            <span className="w-2 h-2 rounded-full bg-purple-500" />
            <span className="text-xs font-mono font-bold tracking-wider text-purple-400 uppercase">
              Tanya & Jawab
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          
          <p className="text-gray-400 mt-4 leading-relaxed font-light text-sm sm:text-base">
            Punya pertanyaan mengenai server CeresSMP? Kami merangkum beberapa jawaban atas pertanyaan paling umum dari 
            para petualang baru di bawah ini.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQ_DATA.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? 'bg-black/60 border-blue-500/50 shadow-[0_5px_15px_rgba(59,130,246,0.1)]'
                    : 'bg-black/40 border-white/10 hover:border-white/20'
                }`}
              >
                {/* Trigger Row */}
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border transition-all ${
                      isOpen
                        ? 'bg-blue-500/10 border-blue-500/20 text-blue-400'
                        : 'bg-white/5 border-white/10 text-gray-500 group-hover:text-white'
                    }`}>
                      <HelpCircle className="w-4 h-4" />
                    </div>
                    <span className="text-sm sm:text-base font-display font-bold text-white group-hover:text-blue-400 transition-colors leading-tight">
                      {faq.question}
                    </span>
                  </div>

                  <div className="text-gray-500 group-hover:text-white transition-colors shrink-0">
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-blue-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </div>
                </button>

                {/* Content Block */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-gray-400 leading-relaxed font-light pl-[50px] sm:pl-[62px] border-t border-white/5">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Support Callout banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-6 rounded-2xl bg-brand-card/20 border border-white/5 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left justify-between"
        >
          <div className="flex items-center gap-3 justify-center sm:justify-start">
            <Sparkles className="w-5 h-5 text-minecraft-gold animate-pulse shrink-0" />
            <span className="text-xs sm:text-sm text-gray-400 font-light">
              Pertanyaan Anda belum terjawab? Hubungi tim admin kami di Discord!
            </span>
          </div>
          <a
            href={SERVER_CONFIG.discordUrl}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-bold tracking-wider text-white border border-white/10 transition-colors uppercase"
          >
            Hubungi Dukungan
          </a>
        </motion.div>

      </div>
    </section>
  );
}
