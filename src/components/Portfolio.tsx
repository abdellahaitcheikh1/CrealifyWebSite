import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SmartVideo, { Phone } from './SmartVideo';
import { STUDIO_VIDEOS } from '../data/studioVideos';

const Portfolio: React.FC = () => {
  const [sound, setSound] = useState<string | null>(null);

  return (
    <section id="realisations" className="relative isolate overflow-hidden bg-night py-24 text-white lg:py-32" aria-label="Réalisations vidéo Crealify">
      <div aria-hidden="true" className="absolute right-0 top-0 -z-10 h-[420px] w-[620px] rounded-full bg-violet/20 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-violet-300">Nos réalisations</p>
            <h2 className="mt-3 text-4xl font-extrabold leading-[1.08] sm:text-5xl">Le studio, en vraies vidéos.</h2>
          </div>
          <p className="max-w-md text-white/60">Du travail réel pour des marques marocaines, tourné à Casablanca et optimisé pour TikTok, Reels et Meta Ads.</p>
        </div>
      </div>

      <div className="no-scrollbar mt-14 flex snap-x snap-mandatory scroll-pl-5 gap-6 overflow-x-auto px-5 pb-6 pt-2 lg:scroll-pl-[max(2rem,calc((100vw_-_80rem)/2_+_2rem))] lg:px-[max(2rem,calc((100vw_-_80rem)/2_+_2rem))]">
        {STUDIO_VIDEOS.map((v, i) => (
          <motion.article key={v.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ delay: i * 0.06, duration: 0.6 }} className="w-[66vw] max-w-[290px] shrink-0 snap-start">
            <Phone glow={`${v.categoryColor}66`}>
              <SmartVideo src={v.src} poster={v.poster} alt={v.title} soundOn={sound === v.id} onToggleSound={() => setSound(sound === v.id ? null : v.id)} />
            </Phone>
            <div className="mt-5 px-1">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/60"><span className="h-1.5 w-1.5 rounded-full" style={{ background: v.categoryColor }} />{v.category}</span>
                {v.stats && <span className="rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-xs font-bold text-emerald-300">{v.stats}</span>}
              </div>
              <h3 className="mt-2 text-lg font-bold leading-snug">{v.title}</h3>
              <p className="mt-1 text-sm text-white/50">Créateur·rice : {v.creator}</p>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="mx-auto mt-6 max-w-7xl px-5 lg:px-8">
        <a href="#tarifs" className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 hover:text-white">Obtenir ma vidéo <ArrowUpRight size={16} /></a>
      </div>
    </section>
  );
};

export default Portfolio;
