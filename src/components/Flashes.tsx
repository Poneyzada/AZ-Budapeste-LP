import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Image as ImageIcon } from 'lucide-react';

interface FlashesProps {
  onOpenICP: (style?: string, tipo?: string, ideia?: string) => void;
}

const flashes = [
  {
    id: 1,
    title: 'Borboleta Sombreada',
    style: 'Blackwork',
    price: 'A partir de R$ 350',
    image: 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 2,
    title: 'Adaga Old School',
    style: 'Old School',
    price: 'A partir de R$ 450',
    image: 'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 3,
    title: 'Rosa Fine Line',
    style: 'Fine Line',
    price: 'A partir de R$ 300',
    image: 'https://images.unsplash.com/photo-1568515045052-f9a854d70bfd?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 4,
    title: 'Cobra Geométrica',
    style: 'Geométrico',
    price: 'A partir de R$ 500',
    image: 'https://images.unsplash.com/photo-1550537687-c91072c4792d?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 5,
    title: 'Dragão Oriental',
    style: 'Oriental',
    price: 'A partir de R$ 800',
    image: 'https://images.unsplash.com/photo-1621570068595-15a04ce591cc?auto=format&fit=crop&q=80&w=600'
  }
];

export const Flashes: React.FC<FlashesProps> = ({ onOpenICP }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [dragged, setDragged] = useState(false);

  const onMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setDragged(false);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const onMouseLeave = () => {
    setIsDragging(false);
  };

  const onMouseUp = () => {
    setIsDragging(false);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    setDragged(true);
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleCardClick = (flash: any) => {
    if (dragged) return;
    onOpenICP(flash.style, 'Tatuagem', `Gostaria de agendar o Flash: ${flash.title}`);
  };

  return (
    <section className="py-16 md:py-24 bg-zinc-950 relative overflow-hidden" id="flashes">
      {/* Elementos de background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/[0.02] rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-white/[0.03] rounded-full blur-[80px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-[1px] bg-white/30" />
              <span className="text-white/60 uppercase tracking-[0.2em] text-xs font-bold">Flashes Exclusivos</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
              DESENHOS <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/30">DISPONÍVEIS</span>
            </h2>
            <p className="mt-6 text-white/60 text-lg leading-relaxed">
              Artes prontas e exclusivas criadas por mim. Escolha o seu desenho favorito e agende sua sessão antes que outra pessoa reserve.
            </p>
          </motion.div>
        </div>

        {/* Carousel Container */}
        <div className="relative -mx-6 px-6 lg:mx-0 lg:px-0">
          <div 
            ref={scrollRef}
            onMouseDown={onMouseDown}
            onMouseLeave={onMouseLeave}
            onMouseUp={onMouseUp}
            onMouseMove={onMouseMove}
            className={`flex overflow-x-auto gap-6 pb-12 pt-4 hide-scrollbar ${isDragging ? 'cursor-grabbing snap-none' : 'cursor-grab snap-x snap-mandatory'}`} 
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {flashes.map((flash, index) => (
              <motion.div
                key={flash.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="min-w-[280px] w-[280px] md:min-w-[320px] md:w-[320px] flex-shrink-0 snap-start group"
                onClick={() => handleCardClick(flash)}
              >
                {/* Image Container */}
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-6 bg-white/[0.02] border border-white/[0.05]">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <img
                    src={flash.image}
                    alt={flash.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out opacity-80 group-hover:opacity-100"
                    loading="lazy"
                  />
                  
                  {/* Badge */}
                  <div className="absolute top-4 left-4 z-20 px-3 py-1 bg-black/80 backdrop-blur-md rounded-full border border-white/10">
                    <span className="text-[10px] font-bold text-white uppercase tracking-wider">{flash.style}</span>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex flex-col justify-end p-6">
                    <button className="w-full bg-white text-black py-3 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-white/90 transition-colors flex items-center justify-center gap-2">
                      Quero este <ArrowRight size={14} />
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-white/80 transition-colors">{flash.title}</h3>
                  <div className="flex items-center gap-2 text-white/50 text-sm">
                    <ImageIcon size={14} />
                    <span>Desenho Exclusivo</span>
                    <span className="w-1 h-1 rounded-full bg-white/20" />
                    <span>{flash.price}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Styles for hiding scrollbar but keeping functionality */}
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </section>
  );
};
