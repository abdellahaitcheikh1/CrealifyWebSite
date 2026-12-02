import React, { useState } from 'react';
import { ArrowRight, Play, Star, TrendingUp, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import SmartVideo, { Phone } from './SmartVideo';
import { scrollToId } from './Header';
import { SHOWCASE_VIDEOS } from '../data/ugcVideos';

const Hero: React.FC = () => {
  const [sound, setSound] = useState<string | null>(null);
  const order = [SHOWCASE_VIDEOS[0], SHOWCASE_VIDEOS[1], SHOWCASE_VIDEOS[2]];
  const pos = ['lg:mt-16 lg:-rotate-[4deg]', 'lg:-mt-2 z-10 scale-[1.04]', 'lg:mt-20 lg:rotate-[4deg]'];

  return (
    <section className="relative isolate overflow-hidden bg-night text-white" aria-label="Vidéos UGC au Maroc">
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute -top-40 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-violet/25 blur-[140px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-32 lg:grid-cols-12 lg:gap-6 lg:px-8 lg:pb-28 lg:pt-40">
        <div className="min-w-0 lg:col-span-6">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] py-1.5 pl-2 pr-4 text-xs font-medium text-white/80 backdrop-blur">
            <span className="flex items-center gap-1 rounded-full bg-violet px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white"><Zap size={10} fill="currentColor" /> Nouveau</span>
            Studio UGC à Casablanca · Livraison 24h
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.05 }} className="mt-7 text-balance text-[clamp(2.5rem,4.7vw,4.4rem)] font-extrabold leading-[1.04]">
            Des vidéos UGC qui transforment vos vues en{' '}
            <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-amber bg-clip-text text-transparent">ventes.</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="mt-6 max-w-xl text-lg leading-relaxed text-white/65">
            Créateurs marocains, scripts en darija ou en français, montage prêt pour TikTok, Instagram Reels et Meta Ads. Vous envoyez le produit, on livre les vidéos.
          </motion.p>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => scrollToId('#tarifs')} className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet to-violet-600 px-7 py-4 font-semibold shadow-[0_10px_30px_-8px_rgba(137,62,184,.9)] transition hover:brightness-110">
              Voir les tarifs <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </button>
            <button onClick={() => scrollToId('#realisations')} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-4 font-semibold backdrop-blur transition hover:bg-white/10">
              <Play size={16} fill="currentColor" /> Voir nos vidéos
            </button>
          </motion.div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-7">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {SHOWCASE_VIDEOS.map((v) => <img key={v.id} src={v.poster} alt="" className="h-9 w-9 rounded-full object-cover object-top ring-2 ring-night" />)}
              </div>
              <div className="text-sm leading-tight">
                <div className="flex items-center gap-1 font-semibold"><Star size={13} fill="#f5c842" stroke="none" /> 4.9/5</div>
                <div className="text-white/55">avis clients</div>
              </div>
            </div>
            <div className="text-sm leading-tight"><div className="font-display text-xl font-bold">+380%</div><div className="text-white/55">ROAS moyen</div></div>
            <div className="text-sm leading-tight"><div className="font-display text-xl font-bold">24h</div><div className="text-white/55">de livraison</div></div>
          </div>
        </div>

        <div className="relative min-w-0 lg:col-span-6">
          <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 pt-4 lg:mx-0 lg:justify-center lg:gap-5 lg:overflow-visible lg:px-0">
            {order.map((v, i) => (
              <motion.div key={v.id} initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className={`w-[58vw] max-w-[250px] shrink-0 snap-center lg:w-[31%] lg:max-w-none ${pos[i]}`}>
                <Phone glow="rgba(137,62,184,.55)">
                  <SmartVideo src={v.src} poster={v.poster} alt={v.title} soundOn={sound === v.id} onToggleSound={() => setSound(sound === v.id ? null : v.id)} />
                </Phone>
              </motion.div>
            ))}
          </div>

          <div className="floaty absolute -left-4 bottom-4 hidden rounded-2xl border border-white/15 bg-night-2/80 p-3.5 shadow-2xl backdrop-blur-xl xl:block">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300"><TrendingUp size={18} /></span>
              <div><div className="text-sm font-bold">+240% ventes</div><div className="text-xs text-white/50">Lghazi Streetwear</div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
