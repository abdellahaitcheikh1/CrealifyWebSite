import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  ['Brief', 'Vous nous envoyez votre produit.', 'Votre produit, vos objectifs marketing et votre audience cible. On s’occupe de tout le reste.'],
  ['Stratégie', 'Nous préparons la stratégie.', 'Recherche d’angles à fort taux de clic, scripts persuasifs en français ou en darija marocaine.'],
  ['Tournage', 'Nous tournons avec les créateurs.', 'Des créateurs UGC marocains authentiques, qui maîtrisent TikTok, Instagram Reels et Meta Ads.'],
  ['Livraison', 'Votre vidéo prête en 24 h.', 'Montage dynamique, sous-titres animés, sound design. Prête à booster vos campagnes.'],
];

const Process: React.FC = () => (
  <section id="processus" className="bg-lemon py-20 lg:py-28" aria-label="Processus de production">
    <div className="mx-auto max-w-7xl px-5 lg:px-8">
      <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-ink/70">04 — Le processus</p>
      <h2 className="font-display text-5xl font-extrabold leading-[0.95] sm:text-6xl lg:text-7xl">
        4 étapes.<br /><span className="serif-i">Zéro</span> prise de tête.
      </h2>

      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {steps.map(([tag, title, text], i) => (
          <motion.div
            key={tag}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: i * 0.1, duration: 0.5 }}
            className="press flex min-h-[300px] flex-col justify-between border-2 border-ink bg-paper p-6 shadow-hard"
          >
            <div className="flex items-start justify-between">
              <span className="font-display text-6xl font-extrabold leading-none">0{i + 1}</span>
              <span className="border-2 border-ink px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider">{tag}</span>
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold leading-tight">{title}</h3>
              <p className="mt-2 text-sm text-ink/70">{text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Process;
