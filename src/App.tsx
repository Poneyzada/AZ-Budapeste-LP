import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { Navbar }       from './components/Navbar';
import { Hero }         from './components/Hero';
import { Ticker }       from './components/Ticker';
import { Styles }       from './components/Styles';
import { Authority }    from './components/Authority';
import { Portfolio }    from './components/Portfolio';
import { Flashes }      from './components/Flashes';
import { Process }      from './components/Process';
import { Testimonials } from './components/Testimonials';
import { FAQ }          from './components/FAQ';
import { Location }     from './components/Location';
import { Footer }       from './components/Footer';
import { ICPModal }     from './components/ICPModal';

function App() {
  const [isICPOpen, setIsICPOpen]       = useState(false);
  const [selectedStyle, setSelectedStyle] = useState('');
  const [selectedTipo, setSelectedTipo]   = useState('');
  const [selectedIdeia, setSelectedIdeia] = useState('');

  const openICP = (style = '', tipo = '', ideia = '') => {
    setSelectedStyle(style);
    // Se vier de um card de tatuagem vs piercing
    setSelectedTipo(
      style === 'Fine Line' || style === 'Blackwork' || style === 'Realismo'
        ? 'Tatuagem'
        : style === 'Piercing'
        ? 'Piercing'
        : tipo
    );
    setSelectedIdeia(ideia);
    setIsICPOpen(true);
  };
  const closeICP = () => setIsICPOpen(false);

  return (
    <div className="bg-black min-h-screen" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <Navbar onOpenICP={openICP} />

      <main>
        <Hero         onOpenICP={openICP} />
        <Ticker />
        <Styles       onOpenICP={(style) => openICP(style)} />
        <Flashes      onOpenICP={(style, tipo, ideia) => openICP(style, tipo, ideia)} />
        <Authority />
        <Portfolio />
        <Process />
        <Testimonials />
        <FAQ />
        <Location     onOpenICP={openICP} />
      </main>

      <Footer onOpenICP={openICP} />

      {/* ── WhatsApp FAB ── */}
      <motion.a
        href="https://wa.me/5511999999999"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2.5, type: 'spring', stiffness: 200 }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 z-[150] w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-[0_8px_32px_rgba(255,255,255,0.15)] hover:shadow-[0_8px_40px_rgba(255,255,255,0.25)] transition-shadow"
        aria-label="WhatsApp"
      >
        <MessageCircle size={22} className="text-black" />
      </motion.a>

      <ICPModal
        isOpen={isICPOpen}
        onClose={closeICP}
        initialStyle={selectedStyle}
        initialTipo={selectedTipo}
        initialIdeia={selectedIdeia}
      />
    </div>
  );
}

export default App;
