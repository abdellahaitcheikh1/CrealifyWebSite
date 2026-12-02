import React from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, MousePointerClick, PenLine, LineChart, PackageCheck } from 'lucide-react';
import creator1 from '../assets/images/creator1.png';

const Benefits: React.FC = () => {
  const card = 'group relative overflow-hidden rounded-3xl border border-black/[0.06] bg-white p-7 shadow-[0_1px_2px_rgba(0,0,0,.04)] transition hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(21,19,28,.25)]';
  const icon = 'mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-violet/10 text-violet';
  const fade = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.25 }, transition: { duration: 0.55 } } as const;

  return (
    <section id="pourquoi" className="bg-snow py-24 lg:py-32" aria-label="Pourquoi choisir Crealify">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-violet">Pourquoi Crealify</p>
          <h2 className="mt-3 text-4xl font-extrabold leading-[1.08] sm:text-5xl">Pas des pubs. Du contenu que les gens regardent.</h2>
          <p className="mt-5 text-lg text-ink/60">Les Marocains zappent la publicité classique mais consomment des heures de contenu UGC. Nous mettons votre produit exactement là.</p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-6">
          <motion.div {...fade} className="relative min-h-[360px] overflow-hidden rounded-3xl bg-night md:col-span-3 lg:row-span-3">
            <img src={creator1} alt="Tournage UGC Crealify à Casablanca" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-white">
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">Making-of · Casablanca</span>
              <h3 className="mt-4 text-3xl font-bold leading-tight">Authentique par nature.</h3>
              <p className="mt-2 max-w-sm text-white/70">Un contenu pensé pour les audiences marocaines, tourné par des créateurs qui leur ressemblent vraiment.</p>
            </div>
          </motion.div>

          <motion.div {...fade} className={`${card} md:col-span-3`}>
            <div className={icon}><MousePointerClick size={22} /></div>
            <h3 className="text-xl font-bold">Des angles qui arrêtent le scroll</h3>
            <p className="mt-2 text-ink/60">Chaque vidéo part d’un angle créatif testé sur les codes des réseaux sociaux, pas d’un simple produit posé sur une table.</p>
          </motion.div>

          <motion.div {...fade} className={`${card} md:col-span-3`}>
            <div className={icon}><PenLine size={22} /></div>
            <h3 className="text-xl font-bold">Scripts pro</h3>
            <p className="mt-2 text-ink/60">Les bénéfices de votre produit en quelques secondes, en français ou en darija.</p>
          </motion.div>

          <motion.div {...fade} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet to-violet-600 p-7 text-white md:col-span-3">
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-white/15"><LineChart size={22} /></div>
            <h3 className="text-xl font-bold">Pensées pour convertir</h3>
            <p className="mt-2 text-white/80">Un rythme, un hook et un call-to-action calibrés pour l’engagement et les ventes, pas pour la décoration.</p>
            <div className="mt-6 flex gap-8 border-t border-white/20 pt-5">
              <div><div className="font-display text-3xl font-extrabold">+380%</div><div className="text-xs text-white/70">ROAS moyen</div></div>
              <div><div className="font-display text-3xl font-extrabold">x3.2</div><div className="text-xs text-white/70">taux de clic</div></div>
            </div>
          </motion.div>

          <motion.div {...fade} className={`${card} md:col-span-6`}>
            <div className="flex items-start gap-5">
              <div className={`${icon} mb-0 shrink-0`}><PackageCheck size={22} /></div>
              <div>
                <h3 className="text-xl font-bold">Une production sans friction</h3>
                <p className="mt-2 text-ink/60">Vous envoyez votre produit, on s’occupe de tout le reste — de la stratégie au montage final.</p>
                <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-violet"><BadgeCheck size={16} /> Révisions incluses</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
