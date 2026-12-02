import React, { useState } from 'react';
import { ArrowDownRight, MapPin, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import SmartVideo from './SmartVideo';
import { scrollToId } from './Header';
import { SHOWCASE_VIDEOS } from '../data/ugcVideos';

const tilt = ['-rotate-3 lg:translate-y-6', 'rotate-0 lg:-translate-y-4', 'rotate-3 lg:translate-y-10'];

const Hero: React.FC = () => {
  const [sound, setSound] = useState<string | null>(null);

  return (
    <section className="grain relative overflow-hidden bg-paper pt-28 pb-16 lg:pt-36 lg:pb-24" aria-label="Vidéos UGC au Maroc">
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 lg:grid-cols-12 lg:gap-8 lg:px-8">
        <div className="min-w-0 lg:col-span-6">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-ink/70">
            <MapPin size={14} className="text-violet" /> Studio UGC · Casablanca · Tout le Maroc
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(2.9rem,8.2vw,6.6rem)] font-extrabold leading-[0.92]"
          >
            Des vidéos
            <br />
            <span className="serif-i text-violet">UGC</span> qui font
            <br />
            <span className="relative inline-block">
              vendre
              <svg aria-hidden="true" viewBox="0 0 300 18" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full text-lemon">
                <path d="M2 12 C 60 2, 120 18, 180 8 S 270 6, 298 11" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
              </svg>
            </span>
            <span className="text-coral">.</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="mt-8 max-w-md text-base leading-relaxed text-ink/75 sm:text-lg">
            Des créateurs marocains, des scripts en darija ou en français, un montage prêt pour TikTok, Reels et Meta Ads. Livré en 24&nbsp;h.
          </motion.p>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <button onClick={() => scrollToId('#tarifs')} className="press inline-flex items-center justify-center gap-2 border-2 border-ink bg-violet px-7 py-4 text-base font-bold text-white shadow-hard">
              Voir les tarifs <ArrowDownRight size={18} />
            </button>
            <button onClick={() => scrollToId('#processus')} className="text-base font-bold underline decoration-2 decoration-lemon underline-offset-8 hover:decoration-violet">
              Comment ça marche
            </button>
          </motion.div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t-2 border-ink pt-5">
            {[['24h', 'livraison'], ['9:16', 'Reels & TikTok'], ['4.9', 'avis clients']].map(([k, v]) => (
              <div key={k}>
                <dt className="font-display text-3xl font-extrabold">{k === '4.9' ? <span className="inline-flex items-center gap-1">{k}<Star size={16} fill="#f5c842" stroke="#14110f" /></span> : k}</dt>
                <dd className="text-xs font-semibold uppercase tracking-wider text-ink/60">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* 3 live videos */}
        <div className="min-w-0 lg:col-span-6">
          <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 pt-4 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-12">
            {SHOWCASE_VIDEOS.map((v, i) => (
              <motion.figure
                key={v.id}
                initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.12, duration: 0.7 }}
                className={`w-[62vw] max-w-[260px] shrink-0 snap-center lg:w-auto lg:max-w-none ${tilt[i]}`}
              >
                <div className="border-2 border-ink bg-paper p-1.5 shadow-hard">
                  <SmartVideo src={v.src} poster={v.poster} alt={v.title} soundOn={sound === v.id} onToggleSound={() => setSound(sound === v.id ? null : v.id)} />
                </div>
                <figcaption className="mt-3 flex items-center justify-between gap-2 text-xs font-bold">
                  <span className="truncate">{v.title}</span>
                  <span className="shrink-0 border-2 border-ink px-1.5 py-0.5" style={{ background: v.categoryColor, color: '#fff' }}>{v.creator}</span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
          <p className="mt-2 text-center text-xs font-semibold text-ink/55 lg:text-left">Touchez une vidéo pour la mettre en pause · carré en haut à droite pour le son</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
