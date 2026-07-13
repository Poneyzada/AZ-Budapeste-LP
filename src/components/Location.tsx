import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Instagram, ArrowUpRight } from 'lucide-react';

interface LocationProps {
  onOpenICP: () => void;
}

const contacts = [
  { Icon: MapPin, label: 'Endereço',       value: 'Rua das Artes, 123 — Centro\nRio de Janeiro, RJ' },
  { Icon: Clock,  label: 'Funcionamento',  value: 'Terça a Sábado\n10h às 20h' },
  { Icon: Phone,  label: 'WhatsApp',       value: '(11) 98765-4321' },
];

export const Location: React.FC<LocationProps> = ({ onOpenICP }) => {
  return (
    <section id="agenda" className="py-16 md:py-28 bg-black px-6 border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

        {/* Left: text + contacts */}
        <div>
          <span className="text-[10px] font-black tracking-[0.5em] text-white/20 uppercase mb-4 block">
            Onde Estamos
          </span>
          <h2 className="text-5xl md:text-6xl font-black uppercase italic tracking-tighter leading-none text-white mb-12">
            LOCALIZAÇÃO <br />
            <span className="text-white/20">&amp; CONTATO.</span>
          </h2>

          <div className="space-y-8 mb-12">
            {contacts.map(({ Icon, label, value }) => (
              <div key={label} className="flex items-start gap-5">
                <div className="p-3.5 bg-white/[0.04] border border-white/[0.08] rounded-2xl shrink-0">
                  <Icon size={20} className="text-white/50" />
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-white/20 mb-1.5">
                    {label}
                  </p>
                  <p className="text-sm font-bold uppercase tracking-wider text-white whitespace-pre-line">
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://wa.me/5511987654321"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-7 py-4 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-full hover:bg-white/90 hover:scale-105 transition-all duration-200"
            >
              <Instagram size={14} />
              WhatsApp
            </a>
            <button
              onClick={onOpenICP}
              className="inline-flex items-center gap-3 px-7 py-4 border border-white/20 text-white text-[10px] font-black uppercase tracking-widest rounded-full hover:border-white/50 hover:scale-105 transition-all duration-200"
            >
              Iniciar Orçamento
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>

        {/* Right: map area */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative min-h-[400px] md:min-h-[500px] bg-white/[0.02] border border-white/[0.07] rounded-[3rem] overflow-hidden"
        >
          {/* Blueprint grid bg */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px]" />

          {/* Center icon */}
          <div className="absolute inset-0 flex items-center justify-center flex-col opacity-20">
            <div className="relative w-20 h-20 rounded-full border border-white/20 flex items-center justify-center mb-5">
              <div className="absolute inset-0 rounded-full border border-white/10 animate-ping" />
              <span className="text-3xl font-black italic text-white select-none">*</span>
            </div>
            <p className="text-[9px] font-black uppercase tracking-[0.5em] text-white/40">Rio de Janeiro — RJ</p>
          </div>

          {/* Map button */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-7 py-4 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-full hover:scale-105 transition-transform shadow-2xl whitespace-nowrap"
            >
              <MapPin size={14} />
              Abrir no Google Maps
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
