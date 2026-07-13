import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, User, Phone, MapPin, Edit3, CheckCircle2 } from 'lucide-react';

interface ICPModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialStyle?: string;
  initialTipo?: string;
  initialIdeia?: string;
}

const TIPOS = ['Tatuagem', 'Piercing'];
const ESTILOS = ['Fine Line', 'Blackwork', 'Realismo', 'Outro'];

export const ICPModal: React.FC<ICPModalProps> = ({ isOpen, onClose, initialStyle = '', initialTipo = '', initialIdeia = '' }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    nome: '',
    whatsapp: '',
    tipo: initialTipo,
    estilo: initialStyle,
    local: '',
    ideia: initialIdeia,
  });

  // Sync pre-selections when modal opens with a specific style
  React.useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({
        ...prev,
        tipo: initialTipo || prev.tipo,
        estilo: initialStyle || prev.estilo,
        ideia: initialIdeia || prev.ideia,
      }));
      setStep(1);
    }
  }, [isOpen, initialStyle, initialTipo, initialIdeia]);

  const set = (key: string, val: string) =>
    setFormData((prev) => ({ ...prev, [key]: val }));

  const handleSend = () => {
    const msg = `Olá! Gostaria de um orçamento:\n\n*Nome:* ${formData.nome}\n*WhatsApp:* ${formData.whatsapp}\n*Tipo:* ${formData.tipo}\n*Estilo:* ${formData.estilo}\n*Local:* ${formData.local}\n*Ideia:* ${formData.ideia}`;
    window.open(`https://wa.me/5511999999999?text=${encodeURIComponent(msg)}`, '_blank');
    setStep(3);
  };

  const inputCls =
    'w-full bg-white/[0.04] border border-white/[0.08] rounded-2xl py-4 px-5 text-white placeholder:text-white/20 focus:border-white/25 outline-none transition-all text-sm font-medium';

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-xl"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg bg-[#080808] border border-white/[0.09] rounded-[3rem] p-8 md:p-12 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex justify-between items-start mb-10">
              <div>
                <span className="text-[9px] font-black text-white/20 uppercase tracking-[0.35em] block mb-2">
                  Protocolo de Orçamento
                </span>
                <h2 className="text-4xl font-black text-white uppercase italic tracking-tighter leading-none">
                  AGENDA <br />
                  <span className="text-white/30">MASTER.</span>
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-3 bg-white/[0.04] border border-white/[0.08] rounded-full text-white/40 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <AnimatePresence mode="wait">
              {/* Form */}
              {step === 1 && (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  {/* Nome */}
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                    <input
                      type="text"
                      placeholder="Nome Completo"
                      value={formData.nome}
                      onChange={(e) => set('nome', e.target.value)}
                      className={`${inputCls} pl-11`}
                    />
                  </div>

                  {/* WhatsApp */}
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                    <input
                      type="text"
                      placeholder="WhatsApp (com DDD)"
                      value={formData.whatsapp}
                      onChange={(e) => set('whatsapp', e.target.value)}
                      className={`${inputCls} pl-11`}
                    />
                  </div>

                  {/* Tipo */}
                  <div className="grid grid-cols-2 gap-3">
                    {TIPOS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => set('tipo', t)}
                        className={`py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-200 border ${
                          formData.tipo === t
                            ? 'bg-white text-black border-white'
                            : 'bg-white/[0.04] text-white/40 border-white/[0.08] hover:border-white/20'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>

                  {/* Estilo (only for tatuagem) */}
                  {formData.tipo === 'Tatuagem' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="grid grid-cols-2 gap-3"
                    >
                      {ESTILOS.map((e) => (
                        <button
                          key={e}
                          type="button"
                          onClick={() => set('estilo', e)}
                          className={`py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-200 border ${
                            formData.estilo === e
                              ? 'bg-white text-black border-white'
                              : 'bg-white/[0.04] text-white/40 border-white/[0.08] hover:border-white/20'
                          }`}
                        >
                          {e}
                        </button>
                      ))}
                    </motion.div>
                  )}

                  {/* Local */}
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                    <input
                      type="text"
                      placeholder="Local do corpo (ex: Antebraço)"
                      value={formData.local}
                      onChange={(e) => set('local', e.target.value)}
                      className={`${inputCls} pl-11`}
                    />
                  </div>

                  {/* Ideia */}
                  <div className="relative">
                    <Edit3 className="absolute left-4 top-4 text-white/20" size={16} />
                    <textarea
                      rows={3}
                      placeholder="Descreva sua ideia ou estilo desejado..."
                      value={formData.ideia}
                      onChange={(e) => set('ideia', e.target.value)}
                      className={`${inputCls} pl-11 resize-none`}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    onClick={handleSend}
                    className="w-full py-5 bg-white text-black font-black uppercase italic tracking-tighter text-lg rounded-full flex items-center justify-center gap-4 hover:bg-white/90 hover:scale-[1.02] transition-all group shadow-2xl mt-4"
                  >
                    <span>Solicitar Análise</span>
                    <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </motion.div>
              )}

              {/* Success */}
              {step === 3 && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center"
                >
                  <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} className="text-white" />
                  </div>
                  <h3 className="text-3xl font-black text-white uppercase italic tracking-tighter mb-3">
                    Protocolo Enviado!
                  </h3>
                  <p className="text-white/35 uppercase font-bold tracking-widest text-xs max-w-xs mx-auto mb-10 leading-relaxed">
                    Eduardo analisará seu projeto pessoalmente e entrará em contato em breve.
                  </p>
                  <button
                    onClick={() => { onClose(); setStep(1); setFormData({ nome: '', whatsapp: '', tipo: '', estilo: '', local: '', ideia: '' }); }}
                    className="px-10 py-4 bg-white/[0.06] border border-white/10 text-white font-black uppercase tracking-widest text-[10px] rounded-full hover:bg-white hover:text-black transition-all"
                  >
                    Fechar
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
