import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface StylesProps {
  onOpenICP: (style: string) => void;
}

const styles = [
  {
    id: 'fine-line',
    name: 'Fine Line',
    tipo: 'Tatuagem',
    label: '01',
    desc: 'Traços ultra-finos com precisão cirúrgica. Arte delicada que resiste ao tempo.',
    image: 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?q=80&w=800',
    cta: 'Quero Fine Line',
  },
  {
    id: 'blackwork',
    name: 'Blackwork',
    tipo: 'Tatuagem',
    label: '02',
    desc: 'Contraste absoluto em preto sólido. Impacto visual máximo e identidade forte.',
    image: 'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=800',
    cta: 'Quero Blackwork',
  },
  {
    id: 'realismo',
    name: 'Realismo',
    tipo: 'Tatuagem',
    label: '03',
    desc: 'Retratos e cenas que ganham vida na pele. Detalhamento fotográfico e profundidade.',
    image: 'https://images.unsplash.com/photo-1598136490941-30d885318abd?q=80&w=800',
    cta: 'Quero Realismo',
  },
  {
    id: 'piercing',
    name: 'Piercing',
    tipo: 'Piercing',
    label: '04',
    desc: 'Joias selecionadas e técnica apurada. Higiene total e acompanhamento pós-procedimento.',
    image: 'https://images.unsplash.com/photo-1504198453319-5ce911baf2ea?q=80&w=800',
    cta: 'Quero Piercing',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] as any },
  }),
};

export const Styles: React.FC<StylesProps> = ({ onOpenICP }) => {
  return (
    <section id="estilos" className="py-28 md:py-40 bg-black px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6">
          <div>
            <span className="text-[10px] font-black tracking-[0.5em] text-white/20 uppercase mb-4 block">
              O que fazemos
            </span>
            <h2 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter leading-none text-white">
              ESTILOS <br />
              <span className="text-white/20">&amp; TÉCNICAS.</span>
            </h2>
          </div>
          <p className="text-xs font-bold uppercase tracking-widest text-white/30 max-w-xs leading-relaxed">
            Cada estilo exige domínio próprio. Aqui, todos são executados com a mesma obsessão por excelência.
          </p>
        </div>

        {/* Grid 2×2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          {styles.map((s, i) => (
            <motion.div
              key={s.id}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-80px' }}
              onClick={() => onOpenICP(s.name)}
              whileTap={{ scale: 0.98 }}
              className="group relative overflow-hidden rounded-[2.5rem] border border-white/[0.07] cursor-pointer select-none"
              style={{ aspectRatio: '4/3' }}
            >
              {/* Background image */}
              <img
                src={s.image}
                alt={s.name}
                className="absolute inset-0 w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-80 transition-all duration-700 scale-100 group-hover:scale-105"
                loading="lazy"
              />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/20 transition-all duration-700" />

              {/* Content */}
              <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-between">
                {/* Number */}
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30">
                  {s.label}
                </span>

                {/* Name + desc + CTA */}
                <div>
                  <h3 className="text-3xl md:text-4xl font-black uppercase italic tracking-tighter text-white mb-3">
                    {s.name}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-widest text-white/40 leading-relaxed max-w-xs mb-5">
                    {s.desc}
                  </p>
                  {/* CTA — sempre visível, card inteiro é clicável */}
                  <div className="inline-flex items-center gap-3 px-6 py-3 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-full group-hover:bg-white/90 group-hover:scale-105 transition-all duration-300">
                    <span>{s.cta}</span>
                    <ArrowUpRight size={13} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
