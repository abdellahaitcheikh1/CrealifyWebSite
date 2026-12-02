import React from 'react';
import { motion } from 'framer-motion';
import { Package, Lightbulb, Clapperboard, Rocket } from 'lucide-react';

const steps = [
  { Icon: Package, tag: 'Brief', title: 'Vous nous envoyez votre produit', text: 'Votre produit, vos objectifs marketing et votre audience cible. On s’occupe de tout le reste.' },
  { Icon: Lightbulb, tag: 'Stratégie', title: 'Nous préparons la stratégie', text: 'Recherche d’angles à fort taux de clic, scripts persuasifs en français ou en darija marocaine.' },
  { Icon: Clapperboard, tag: 'Tournage', title: 'Nous tournons avec les créateurs', text: 'Des créateurs UGC marocains authentiques, qui maîtrisent TikTok, Instagram Reels et Meta Ads.' },
  { Icon: Rocket, tag: 'Livraison', title: 'Votre vidéo prête en 24 h', text: 'Montage dynamique, sous-titres animés, sound design. Prête à booster vos campagnes.' },
];

const Process: React.FC = () => (
  <section id="processus" className="bg-mist py-24 lg:py-32" aria-label="Processus de production">
    <div className="mx-auto max-w-7xl px-5 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold text-violet">Le processus</p>
        <h2 className="mt-3 text-4xl font-extrabold leading-[1.08] sm:text-5xl">De votre produit à votre vidéo en 4 étapes.</h2>
      </div>

      <div className="relative mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        <div aria-hidden="true" className="absolute left-[12%] right-[12%] top-[38px] hidden h-px bg-gradient-to-r from-transparent via-violet/40 to-transparent lg:block" />
        {steps.map(({ Icon, tag, title, text }, i) => (
          <motion.div key={tag} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: i * 0.1, duration: 0.5 }} className="relative rounded-3xl border border-black/[0.06] bg-white p-7 shadow-[0_1px_2px_rgba(0,0,0,.04)]">
            <div className="flex items-center justify-between">
              <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-night text-white shadow-lg"><Icon size={24} /></span>
              <span className="font-display text-5xl font-extrabold text-ink/[0.07]">0{i + 1}</span>
            </div>
            <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-violet">{tag}</p>
            <h3 className="mt-2 text-xl font-bold leading-snug">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/60">{text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Process;
