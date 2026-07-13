import React from 'react';
import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';

const works = [
  { title: 'Estudo Floral',    category: 'Fine Line',      span: 'md:row-span-2', aspect: 'aspect-[3/4] md:h-full', image: 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?q=80&w=700' },
  { title: 'Composição Dark',  category: 'Blackwork',      span: '',              aspect: 'aspect-[4/3]',            image: 'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=700' },
  { title: 'Retrato P&B',      category: 'Realismo',       span: '',              aspect: 'aspect-[4/3]',            image: 'https://images.unsplash.com/photo-1598136490941-30d885318abd?q=80&w=700' },
  { title: 'Geometria Sacra',  category: 'Blackwork',      span: '',              aspect: 'aspect-[4/3]',            image: 'https://images.unsplash.com/photo-1504198453319-5ce911baf2ea?q=80&w=700' },
  { title: 'Finesse Manga',    category: 'Fine Line',      span: '',              aspect: 'aspect-[4/3]',            image: 'https://images.unsplash.com/photo-1547813045-ef4ab289e775?q=80&w=700' },
  { title: 'Arte Corporal',    category: 'Realismo',       span: 'md:col-span-2', aspect: 'aspect-video',            image: 'https://images.unsplash.com/photo-1556888044-4e11d4a9e696?q=80&w=1000' },
];

export const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-16 md:py-28 bg-black px-6 border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20 gap-6">
          <div>
            <span className="text-[10px] font-black tracking-[0.5em] text-white/20 uppercase mb-4 block">
              Acervo Autoral
            </span>
            <h2 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter leading-none text-white">
              O ESTÚDIO <br />
              <span className="text-white/20">&amp; OS TRAMPOS.</span>
            </h2>
          </div>

          <a
            href="https://www.instagram.com/azbudapeste?igsh=MWRhb2Rucmk0YjN6Zg=="
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3.5 border border-white/20 rounded-full text-[10px] font-black uppercase tracking-widest text-white/60 hover:text-white hover:border-white/50 transition-all duration-300 group self-start md:self-auto"
          >
            <Instagram size={14} />
            <span>Ver Instagram</span>
          </a>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 md:grid-rows-[auto_auto] gap-3 md:gap-4">
          {works.map((work, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative overflow-hidden rounded-[2rem] bg-white/[0.03] border border-white/[0.06] cursor-pointer ${work.span}`}
            >
              <div className={`relative ${work.aspect}`}>
                <img
                  src={work.image}
                  alt={work.title}
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Hover reveal text */}
                <div className="absolute bottom-6 left-6 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="text-[9px] font-black text-white/50 uppercase tracking-widest mb-1">
                    {work.category}
                  </p>
                  <h4 className="text-lg md:text-xl font-black text-white uppercase italic tracking-tighter">
                    {work.title}
                  </h4>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
