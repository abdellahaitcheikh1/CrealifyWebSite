import React from 'react';
import { ArrowRight, MapPin, Zap, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import UGCVideoShowcase from './UGCVideoShowcase';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const Hero: React.FC = () => {
  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      className="relative min-h-screen bg-gradient-to-b from-[#FAF8FC] via-white to-[#FAFAF9] pt-20 sm:pt-24 lg:pt-28 pb-12 sm:pb-16 lg:pb-20 overflow-hidden"
      aria-label="Section principale - Vidéos UGC au Maroc"
    >
      {/* Clean 2D Soft Ambient Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full blur-3xl opacity-40"
        style={{ background: 'radial-gradient(circle, rgba(137,62,184,0.12) 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-32 w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] rounded-full blur-3xl opacity-30"
        style={{ background: 'radial-gradient(circle, rgba(245,200,66,0.12) 0%, transparent 70%)' }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        {/* Top: Headline & Value Proposition */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-3xl mx-auto space-y-4 sm:space-y-5 mb-8 sm:mb-12"
        >
          {/* Location badge */}
          <motion.div variants={itemVariants} className="flex justify-center px-2">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-white/95 border border-purple-100 rounded-full px-3 py-1.5 sm:px-4 sm:py-2 shadow-sm max-w-full">
              <span className="w-2 h-2 rounded-full bg-[#893EB8] animate-pulse shrink-0" aria-hidden="true" />
              <MapPin size={13} className="text-[#893EB8] shrink-0" />
              <span className="text-[9.5px] xs:text-[10.5px] sm:text-xs font-bold text-gray-700 tracking-wider uppercase truncate">
                Studio UGC — Casablanca — Tout le Maroc
              </span>
            </div>
          </motion.div>

          {/* Headline with responsive typography */}
          <motion.div variants={itemVariants}>
            <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-black leading-[1.12] sm:leading-[1.08] text-gray-900 tracking-tight">
              Des vidéos UGC
              <br />
              qui font{' '}
              <span
                className="relative inline-block"
                style={{
                  color: '#893EB8',
                  textDecoration: 'underline',
                  textDecorationColor: '#F5C842',
                  textDecorationThickness: '5px',
                  textUnderlineOffset: '6px',
                }}
              >
                vendre&nbsp;!
              </span>
            </h1>
          </motion.div>

          {/* Subtext */}
          <motion.p
            variants={itemVariants}
            className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed px-2 sm:px-0"
          >
            Nous créons des vidéos UGC authentiques, créatives et pensées pour convertir sur TikTok & Instagram Reels,
            spécialement pour les marques marocaines.
          </motion.p>

          {/* CTA Buttons with responsive flex */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-3.5 items-stretch sm:items-center pt-2 max-w-sm sm:max-w-none mx-auto w-full"
          >
            <button
              onClick={() => scrollToSection('#tarifs')}
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#893EB8] text-white font-bold text-sm min-h-[46px] transition-all duration-300 hover:bg-[#6B2F93] hover:shadow-xl hover:shadow-purple-500/30 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#893EB8] focus:ring-offset-2 active:scale-98"
            >
              <span>Découvrir nos tarifs</span>
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => scrollToSection('#processus')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border-2 border-gray-200 bg-white text-gray-700 font-bold text-sm min-h-[46px] transition-all duration-200 hover:border-[#893EB8] hover:text-[#893EB8] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#893EB8] active:scale-98"
            >
              Comment ça marche
            </button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            variants={itemVariants}
            className="pt-2 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-[11px] sm:text-xs font-semibold text-gray-500"
          >
            <span className="flex items-center gap-1.5 text-gray-700 font-bold">
              <Zap size={13} className="text-[#F5C842]" />
              Livraison en 24h
            </span>
            <span className="hidden xs:inline">•</span>
            <span className="text-gray-700 font-bold">Formats 9:16 Reels & TikTok</span>
            <span className="hidden xs:inline">•</span>
            <span className="flex items-center gap-1 text-gray-700 font-bold">
              <Star size={12} fill="#F5C842" color="#F5C842" />
              4.9/5 Avis clients
            </span>
          </motion.div>
        </motion.div>

        {/* Centerpiece: Exactly 3 UGC Videos Showcase Side by Side */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="w-full"
        >
          <UGCVideoShowcase />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
