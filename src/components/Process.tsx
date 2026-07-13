import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Ideia',
    desc: 'Nos envie uma mensagem descrevendo sua ideia, estilo desejado e o local do corpo. Quanto mais detalhes, melhor.',
    duration: 'Imediato',
  },
  {
    num: '02',
    title: 'Projeto',
    desc: 'Eduardo desenvolve um arte autoral exclusivo para você. Aprovação e ajustes até o resultado ser perfeito.',
    duration: '3–7 dias',
  },
  {
    num: '03',
    title: 'Sessão',
    desc: 'Atendimento privativo em estúdio de alto padrão. Conforto total e biossegurança completa durante toda a sessão.',
    duration: 'Agendado',
  },
  {
    num: '04',
    title: 'Cuidados',
    desc: 'Orientações completas de cicatrização + acompanhamento pós-sessão. Queremos que fique perfeita para sempre.',
    duration: 'Pós-sessão',
  },
];

export const Process: React.FC = () => {
  return (
    <section id="processo" className="py-16 md:py-28 bg-black px-6 border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-16 md:mb-24">
          <span className="text-[10px] font-black tracking-[0.5em] text-white/20 uppercase mb-4 block">
            Como Funciona
          </span>
          <h2 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter leading-none text-white">
            PROCESSO <br />
            <span className="text-white/20">CRIATIVO.</span>
          </h2>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-[3.5rem] left-[12.5%] right-[12.5%] h-px bg-white/[0.06] z-0" />

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 p-8 bg-white/[0.03] border border-white/[0.07] rounded-[2rem] hover:bg-white/[0.05] transition-colors duration-300"
            >
              {/* Number */}
              <div className="flex items-center justify-between mb-8">
                <span className="text-5xl font-black uppercase italic tracking-tighter text-white/10 leading-none">
                  {step.num}
                </span>
                <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/20 px-3 py-1.5 border border-white/10 rounded-full">
                  {step.duration}
                </span>
              </div>

              {/* Content */}
              <h3 className="text-2xl font-black uppercase italic tracking-tighter text-white mb-4">
                {step.title}
              </h3>
              <p className="text-[11px] font-bold uppercase tracking-wider text-white/30 leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
