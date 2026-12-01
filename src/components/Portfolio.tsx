import React from 'react';
import { Sparkles, Clapperboard, Award, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import StudioInfiniteSwiper from './StudioInfiniteSwiper';

const Portfolio: React.FC = () => {
  return (
    <section
      id="realisations"
      className="py-16 sm:py-24 lg:py-28 relative overflow-hidden bg-[#0D0B1A]"
      aria-label="Réalisations vidéos UGC Crealify Maroc - Le studio en vraies vidéos"
    >
      {/* Clean 2D Soft Ambient Depth Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -left-20 w-[450px] h-[450px] rounded-full blur-3xl opacity-20"
        style={{ background: 'radial-gradient(circle, #893EB8 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-0 w-[400px] h-[400px] rounded-full blur-3xl opacity-15"
        style={{ background: 'radial-gradient(circle, #F5C842 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 sm:mb-14 gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-900/40 border border-purple-500/30 text-purple-300 text-xs font-bold tracking-widest uppercase mb-4 backdrop-blur-md">
              <Sparkles size={13} className="text-[#F5C842]" />
              03 — Nos réalisations réelles
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
              Le studio, en{' '}
              <span className="gradient-text">vraies vidéos.</span>
            </h2>
          </div>

          <div className="max-w-md space-y-2">
            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
              Découvrez le travail réel produit dans notre studio à Casablanca pour des marques marocaines.
              Chaque vidéo est optimisée pour TikTok, Instagram Reels et Meta Ads.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-[11px] text-gray-400 font-semibold pt-1">
              <span className="inline-flex items-center gap-1 text-purple-300">
                <Clapperboard size={12} className="text-[#893EB8]" />
                Tournage Darija & Français
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1 text-[#F5C842]">
                <Award size={12} />
                +380% ROAS Moyen
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1 text-emerald-400">
                <ShieldCheck size={12} />
                Livraison 24h
              </span>
            </div>
          </div>
        </motion.div>

        {/* New Automatic Infinite Video Swiper from public/videos2/ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <StudioInfiniteSwiper />
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
