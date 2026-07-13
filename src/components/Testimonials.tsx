import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Mariana S.',
    style: 'Fine Line — Antebraço',
    quote: 'A tatuagem ficou exatamente como imaginei. Detalhe absurdo, precisão de outro nível. Eduardo é um artista de verdade.',
    initials: 'MS',
  },
  {
    name: 'Rafael M.',
    style: 'Blackwork — Costela',
    quote: 'Profissionalismo e arte no mesmo lugar. O estúdio é incrível, o atendimento é exclusivo. Melhor experiência que já tive.',
    initials: 'RM',
  },
  {
    name: 'Camila T.',
    style: 'Realismo — Antebraço',
    quote: 'Já fiz 3 tattoos com o Eduardo. Cada uma é única e perfeita. Não consigo imaginar ir em outro lugar.',
    initials: 'CT',
  },
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-16 md:py-28 bg-black px-6 border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-16 md:mb-20 text-center">
          <span className="text-[10px] font-black tracking-[0.5em] text-white/20 uppercase mb-4 block">
            Depoimentos
          </span>
          <h2 className="text-5xl md:text-6xl font-black uppercase italic tracking-tighter leading-none text-white">
            O QUE DIZEM <br />
            <span className="text-white/20">OS CLIENTES.</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between p-8 md:p-10 bg-white/[0.03] border border-white/[0.07] rounded-[2.5rem] hover:bg-white/[0.05] transition-colors duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, s) => (
                  <Star key={s} size={12} className="text-white/40 fill-white/40" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-base md:text-lg font-bold text-white/70 leading-relaxed mb-8 flex-1">
                "{t.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/10 shrink-0">
                  <span className="text-[10px] font-black uppercase tracking-wide text-white/60">
                    {t.initials}
                  </span>
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-widest text-white">
                    {t.name}
                  </p>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-white/30 mt-0.5">
                    {t.style}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
