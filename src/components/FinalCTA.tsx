import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const whatsappNumber = '+212621309235';

const FinalCTA: React.FC = () => {
  const handlePrimary = () => {
    const message = encodeURIComponent(
      "Bonjour Crealify, je souhaite lancer mon premier projet UGC. Pouvez-vous me contacter ?"
    );
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  const handleSecondary = () => {
    const el = document.querySelector('#realisations');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="py-20 sm:py-28 lg:py-32 relative overflow-hidden"
      style={{ backgroundColor: '#0D0B1A' }}
      aria-label="Lancez votre projet vidéo UGC au Maroc"
    >
      {/* Clean 2D Soft Radial Depth Glow */}

      {/* Radial depth glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[450px] rounded-full opacity-25 pointer-events-none blur-3xl"
        style={{ background: 'radial-gradient(ellipse, #893EB8 0%, transparent 70%)' }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/40 text-purple-300 text-xs font-black tracking-widest uppercase mb-6 shadow-lg backdrop-blur-md">
            <Sparkles size={14} className="text-[#F5C842]" />
            Prêt à vendre plus
          </div>

          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-4 sm:mb-6 tracking-tight">
            Votre prochain contenu
            <br />
            <span className="gradient-text">gagnant commence ici.</span>
          </h2>

          <p className="text-gray-300 text-xs sm:text-base lg:text-lg max-w-xl mx-auto mb-8 sm:mb-10 leading-relaxed px-2 sm:px-0">
            Envoyez-nous votre produit, recevez vos premières vidéos UGC prêtes en 24 h.{' '}
            <span className="text-white font-semibold">UGC Marocain, 100% authentique & calibré pour convertir.</span>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 max-w-sm sm:max-w-none mx-auto w-full"
        >
          <button
            onClick={handlePrimary}
            className="group inline-flex items-center justify-center gap-2.5 px-8 py-3.5 sm:py-4 rounded-full bg-[#893EB8] text-white font-black text-sm sm:text-base min-h-[46px] transition-all duration-300 hover:bg-[#A855D4] hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#893EB8] focus:ring-offset-2 focus:ring-offset-[#0D0B1A] active:scale-98"
          >
            <span>Lancer mon projet</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={handleSecondary}
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 sm:py-4 rounded-full border-2 border-white/20 bg-white/5 backdrop-blur-md text-white font-bold text-sm sm:text-base min-h-[46px] transition-all duration-300 hover:border-white/50 hover:bg-white/10 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white/30 focus:ring-offset-2 focus:ring-offset-[#0D0B1A] active:scale-98"
          >
            Découvrir nos réalisations
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-gray-400 text-xs mt-10 tracking-wider uppercase font-semibold"
        >
          ⚡ Livraison en 24 h &nbsp;·&nbsp; Formats 9:16 &nbsp;·&nbsp; Casablanca, tout le Maroc
        </motion.p>
      </div>
    </section>
  );
};

export default FinalCTA;
