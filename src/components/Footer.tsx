import React from 'react';
import { Instagram, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onOpenICP: () => void;
}

const links = [
  { name: 'Estilos',  href: '#estilos'  },
  { name: 'Acervo',  href: '#portfolio' },
  { name: 'Processo',href: '#processo'  },
  { name: 'FAQ',     href: '#faq'       },
  { name: 'Agenda',  href: '#agenda'    },
];

export const Footer: React.FC<FooterProps> = ({ onOpenICP }) => {
  return (
    <footer className="py-12 md:py-20 bg-black px-6 border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto">

        {/* Top row */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">

          {/* Branding */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-white font-black text-2xl">*</span>
              <span className="text-xl font-black lowercase italic tracking-tight text-white">
                azbudapeste<span className="text-white/20">.</span>
              </span>
            </div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-white/30 leading-relaxed max-w-xs">
              Arte autoral e exclusiva. <br />
              Fine Line, Blackwork, Realismo e Piercing.
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-col gap-3">
            <p className="text-[9px] font-black uppercase tracking-[0.4em] text-white/20 mb-2">
              Navegação
            </p>
            {links.map((l) => (
              <a
                key={l.name}
                href={l.href}
                className="text-[11px] font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors duration-200"
              >
                {l.name}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="flex flex-col items-start gap-4">
            <p className="text-[9px] font-black uppercase tracking-[0.4em] text-white/20">
              Contato
            </p>
            <a
              href="https://www.instagram.com/azbudapeste?igsh=MWRhb2Rucmk0YjN6Zg=="
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors"
            >
              <Instagram size={14} />
              @azbudapeste
            </a>
            <button
              onClick={onOpenICP}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-full hover:bg-white/90 transition-colors"
            >
              Orçamento
              <ArrowUpRight size={12} />
            </button>
          </div>
        </div>

        {/* Bottom divider */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-white/[0.05]">
          <p className="text-[9px] font-bold uppercase tracking-[0.5em] text-white/15">
            © {new Date().getFullYear()} AZ Budapeste · Eduardo Vasconcellos
          </p>
          <p className="text-[9px] font-bold uppercase tracking-[0.5em] text-white/15">
            Design por Triade Studio
          </p>
        </div>
      </div>
    </footer>
  );
};
