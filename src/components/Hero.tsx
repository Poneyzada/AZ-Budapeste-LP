import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

interface HeroProps {
  onOpenICP: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenICP }) => {
  const sectionRef  = useRef<HTMLElement>(null);
  const videoRef    = useRef<HTMLDivElement>(null);   // zoom target
  const contentRef  = useRef<HTMLDivElement>(null);   // parallax text

  useEffect(() => {
    const ctx = gsap.context(() => {

      // ── Vídeo: zoom in conforme scroll (profundidade) ──
      gsap.fromTo(
        videoRef.current,
        { scale: 1, transformOrigin: 'center center' },
        {
          scale: 1.25,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.5,
          },
        }
      );

      // ── Texto: sobe mais rápido que o vídeo (cria profundidade) ──
      gsap.to(contentRef.current, {
        y: -120,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen bg-black overflow-hidden flex items-center justify-center"
    >
      {/* ════════════════════════════════════════
          VÍDEO FULLSCREEN DE FUNDO
      ════════════════════════════════════════ */}
      <div
        ref={videoRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform' }}
      >
        {/* Oscilação de "tatuando" no vídeo */}
        <motion.div
          className="w-full h-full"
          animate={{
            y:      [0, -6,  1,  -4,   0],
            x:      [0,  2, -1,  1.5,  0],
            rotate: [0, 0.4, -0.1, 0.3, 0],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: 'easeInOut',
            times: [0, 0.25, 0.5, 0.75, 1],
          }}
        >
          <video
            src="/tattoo_hero.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* ── Gradiente sobre o vídeo para legibilidade ── */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/30" />
        {/* Sutil vinheta nas bordas */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.7)_100%)]" />
      </div>

      {/* ════════════════════════════════════════
          CONTEÚDO (texto por cima do vídeo)
      ════════════════════════════════════════ */}
      <div
        ref={contentRef}
        className="relative z-10 w-full px-6 flex flex-col items-center text-center"
        style={{ willChange: 'transform' }}
      >
        {/* Badge */}
        <motion.p
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-8 inline-flex items-center gap-3 px-5 py-2 border border-white/20 rounded-full text-[10px] font-bold tracking-[0.25em] uppercase text-white/60 backdrop-blur-sm bg-black/20"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-pulse" />
          Estúdio Premium · Rio de Janeiro
        </motion.p>

        {/* Nome — slide up */}
        <div className="overflow-hidden mb-6">
          <motion.h1
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[13vw] md:text-[10vw] font-black lowercase italic tracking-tighter leading-none text-white drop-shadow-2xl"
          >
            azbudapeste<span className="text-white/30">.</span>
          </motion.h1>
        </div>

        {/* Subtítulo */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.9 }}
          className="text-[11px] font-black uppercase tracking-[0.4em] text-white/40 mb-12"
        >
          Fine Line &nbsp;·&nbsp; Blackwork &nbsp;·&nbsp; Realismo &nbsp;·&nbsp; Piercing
        </motion.p>

        {/* CTA */}
        <motion.button
          onClick={onOpenICP}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="group inline-flex items-center gap-4 px-10 py-5 bg-white text-black font-black uppercase italic tracking-tighter text-lg rounded-full shadow-2xl hover:bg-white/90 transition-colors"
        >
          <span>Iniciar Orçamento</span>
          <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center group-hover:rotate-45 transition-transform duration-500">
            <ArrowUpRight size={16} className="text-white" />
          </div>
        </motion.button>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[9px] font-black uppercase tracking-[0.4em] text-white/30">
          Scroll
        </span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ArrowDown size={14} className="text-white/30" />
        </motion.div>
      </motion.div>
    </section>
  );
};
