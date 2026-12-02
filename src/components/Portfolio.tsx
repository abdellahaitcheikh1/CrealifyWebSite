import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SmartVideo from './SmartVideo';
import { STUDIO_VIDEOS } from '../data/studioVideos';

const Portfolio: React.FC = () => {
  const [sound, setSound] = useState<string | null>(null);

  return (
    <section id="realisations" className="bg-ink py-20 text-paper lg:py-28" aria-label="Réalisations vidéo Crealify">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-lemon">03 — Nos réalisations</p>
            <h2 className="font-display text-5xl font-extrabold leading-[0.95] sm:text-6xl lg:text-7xl">
              Le studio, en<br /><span className="serif-i text-lemon">vraies vidéos.</span>
            </h2>
          </div>
          <p className="max-w-sm text-paper/70">
            Du travail réel pour des marques marocaines, tourné à Casablanca et optimisé pour TikTok, Reels et Meta Ads.
          </p>
        </div>
      </div>

      <div className="no-scrollbar flex snap-x snap-mandatory scroll-pl-5 gap-5 overflow-x-auto px-5 pb-8 pt-2 lg:scroll-pl-[max(2rem,calc((100vw_-_80rem)/2_+_2rem))] lg:px-[max(2rem,calc((100vw_-_80rem)/2_+_2rem))]">
        {STUDIO_VIDEOS.map((v, i) => (
          <motion.article
            key={v.id}
            initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: i * 0.06 }}
            className="w-[68vw] max-w-[300px] shrink-0 snap-start"
          >
            <div className="border-2 border-paper/90 p-1.5" style={{ boxShadow: `6px 6px 0 0 ${v.categoryColor}` }}>
              <SmartVideo src={v.src} poster={v.poster} alt={v.title} soundOn={sound === v.id} onToggleSound={() => setSound(sound === v.id ? null : v.id)} />
            </div>
            <div className="mt-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-paper/60">{v.category}</span>
                {v.stats && <span className="bg-lemon px-2 py-0.5 text-xs font-extrabold text-ink">{v.stats}</span>}
              </div>
              <h3 className="mt-1.5 font-display text-xl font-bold leading-tight">{v.title}</h3>
              <p className="mt-1 text-sm text-paper/60">Créateur·rice : {v.creator}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
