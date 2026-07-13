import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

const faqs = [
  {
    q: 'Como funciona o processo de agendamento?',
    a: 'Basta clicar em "Iniciar Orçamento", preencher o formulário com sua ideia e aguardar o contato pelo WhatsApp. Eduardo analisa pessoalmente cada projeto antes de marcar a sessão.',
  },
  {
    q: 'Em quanto tempo recebo o orçamento?',
    a: 'Geralmente em até 48h úteis após o envio do formulário. Projetos mais complexos podem requerer um pouco mais de tempo para análise detalhada.',
  },
  {
    q: 'Que estilos de tatuagem são feitos no estúdio?',
    a: 'Somos especializados em Fine Line, Blackwork e Realismo. Cada estilo é desenvolvido com dedicação máxima para garantir resultado de galeria.',
  },
  {
    q: 'Fazem piercing de todos os tipos?',
    a: 'Realizamos piercings corporais e faciais com joias de titânio implant-grade certificadas. Todos os procedimentos seguem protocolo rigoroso de biossegurança.',
  },
  {
    q: 'Como cuidar da tatuagem após a sessão?',
    a: 'Você receberá um guia completo de cuidados pós-sessão e suporte pelo WhatsApp durante todo o processo de cicatrização.',
  },
  {
    q: 'Atendem clientes de fora do Rio de Janeiro?',
    a: 'Sim! Temos clientes de todo o Brasil e do exterior. Ficamos felizes em orientar sobre hospedagem e logística para sua visita.',
  },
  {
    q: 'Quanto custa uma tatuagem?',
    a: 'Os valores variam conforme tamanho, complexidade e estilo. Após analisar sua ideia, Eduardo passa um orçamento detalhado e sem surpresas.',
  },
  {
    q: 'Posso trazer referência de outra arte?',
    a: 'Referências são bem-vindas para entender o estilo desejado. Porém, nunca copiamos outras artes — criamos sempre projetos 100% autorais.',
  },
];

export const FAQ: React.FC = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-16 md:py-28 bg-black px-6 border-t border-white/[0.05]">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="mb-16 md:mb-20">
          <span className="text-[10px] font-black tracking-[0.5em] text-white/20 uppercase mb-4 block">
            Dúvidas Frequentes
          </span>
          <h2 className="text-5xl md:text-6xl font-black uppercase italic tracking-tighter leading-none text-white">
            FAQ.<br />
            <span className="text-white/20">TUDO QUE VOCÊ</span><br />
            <span className="text-white/20">PRECISA SABER.</span>
          </h2>
        </div>

        {/* Accordion */}
        <div className="divide-y divide-white/[0.06]">
          {faqs.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex justify-between items-center py-7 text-left gap-8 group"
              >
                <span className="text-sm md:text-base font-black uppercase italic tracking-tight text-white/70 group-hover:text-white transition-colors duration-200">
                  {item.q}
                </span>
                <motion.div
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="shrink-0 w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white/50 transition-colors duration-200"
                >
                  <Plus size={16} className="text-white/50 group-hover:text-white transition-colors duration-200" />
                </motion.div>
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-8 text-sm font-bold uppercase tracking-wider text-white/35 leading-relaxed">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
