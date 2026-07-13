import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ShieldCheck, Zap, Award } from 'lucide-react';

const stats = [
  { value: '500+', label: 'Projetos Realizados' },
  { value: '8',    label: 'Anos de Experiência' },
  { value: '100%', label: 'Arte Autoral' },
];

const benefits = [
  {
    Icon: ShieldCheck,
    title: 'Exclusividade Absoluta',
    desc: 'Não repetimos artes. Cada projeto é desenhado do zero, focado na anatomia e narrativa de cada cliente.',
  },
  {
    Icon: Award,
    title: 'Técnica Predial',
    desc: 'Especialista em Fine Line e Blackwork. Linhas que resistem ao tempo com precisão cirúrgica.',
  },
  {
    Icon: Zap,
    title: 'Experiência VIP',
    desc: 'Atendimento privativo em estúdio de alto padrão. Conforto, tecnologia e biossegurança total.',
  },
];

export const Authority: React.FC = () => {
  const numbersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.stat-number',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: numbersRef.current,
            start: 'top 80%',
          },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="authority" className="py-28 md:py-40 bg-black relative overflow-hidden px-6 border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto">

        {/* Stats row */}
        <div ref={numbersRef} className="grid grid-cols-3 gap-4 md:gap-8 mb-28 md:mb-40">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="stat-number text-5xl md:text-8xl font-black uppercase italic tracking-tighter text-white leading-none mb-2">
                {s.value}
              </p>
              <p className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] text-white/25">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
          <div>
            <span className="text-[10px] font-black tracking-[0.5em] text-white/20 uppercase mb-6 block">
              O Diferencial AZ
            </span>
            <h2 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter leading-none text-white mb-8">
              POR QUE <br />
              ESCOLHER <br />
              <span className="text-white/25">O NOSSO ARTE?</span>
            </h2>
            <p className="text-sm font-bold uppercase tracking-widest text-white/30 leading-relaxed max-w-sm">
              Elevamos o conceito de tatuagem para uma experiência de galeria. Arte autoral que comunica autoridade.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {benefits.map(({ Icon, title, desc }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="group flex items-start gap-6 p-8 md:p-10 bg-white/[0.03] border border-white/[0.07] rounded-[2rem] hover:bg-white hover:text-black transition-all duration-500 cursor-default"
              >
                <div className="p-3 bg-white/5 rounded-2xl group-hover:bg-black/8 transition-colors shrink-0">
                  <Icon size={28} className="text-white group-hover:text-black transition-colors" />
                </div>
                <div>
                  <h3 className="text-base font-black uppercase italic tracking-tight mb-2 text-white group-hover:text-black transition-colors">
                    {title}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-white/40 group-hover:text-black/50 leading-relaxed transition-colors">
                    {desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
