import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenICP: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenICP }) => {
  const [isOpen, setIsOpen]       = useState(false);
  const [scrolled, setScrolled]   = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { name: 'Estilos',    href: '#estilos'    },
    { name: 'Acervo',     href: '#portfolio'  },
    { name: 'Processo',   href: '#processo'   },
    { name: 'Agenda',     href: '#agenda'     },
  ];

  return (
    <nav className="fixed w-full z-[100] px-4 py-5 transition-all duration-500">
      <div
        className={`max-w-7xl mx-auto flex justify-between items-center rounded-full px-6 py-3.5 transition-all duration-500 ${
          scrolled
            ? 'bg-black/70 backdrop-blur-2xl border border-white/10 shadow-2xl'
            : 'bg-transparent border border-transparent'
        }`}
      >
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 cursor-pointer"
        >
          <span className="text-white font-black text-xl leading-none">*</span>
          <span className="text-[13px] font-black lowercase tracking-[0.06em] text-white">
            azbudapeste<span className="text-white/20">.</span>
          </span>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 hover:text-white transition-colors duration-200"
            >
              {item.name}
            </a>
          ))}
          <button
            onClick={onOpenICP}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-full hover:bg-white/90 hover:scale-105 transition-all duration-200"
          >
            <span>Orçamento</span>
            <ArrowUpRight size={12} />
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-white"
          aria-label="Menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="absolute top-full left-4 right-4 mt-2 p-8 bg-black/95 backdrop-blur-3xl border border-white/10 rounded-[2rem] shadow-2xl md:hidden"
          >
            <div className="flex flex-col gap-7 text-center">
              {links.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-black uppercase tracking-[0.2em] text-white/50 hover:text-white transition-colors"
                >
                  {item.name}
                </a>
              ))}
              <button
                onClick={() => { onOpenICP(); setIsOpen(false); }}
                className="w-full py-4 bg-white text-black text-xs font-black uppercase tracking-widest rounded-full hover:bg-white/90 transition-colors"
              >
                Solicitar Orçamento
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
