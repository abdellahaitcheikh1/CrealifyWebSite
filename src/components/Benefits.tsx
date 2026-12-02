import React from 'react';
import { motion } from 'framer-motion';
import creator1 from '../assets/images/creator1.png';

const benefits = [
  ['Authentique par nature', 'Un contenu pensé pour les audiences marocaines, tourné par des créateurs qui leur ressemblent vraiment.'],
  ['Des angles qui arrêtent le scroll', 'Chaque vidéo part d’un angle créatif testé sur les codes des réseaux sociaux, pas d’un simple produit posé sur une table.'],
  ['Des scripts professionnels', 'Des scripts écrits pour communiquer les bénéfices de votre produit en quelques secondes, en français ou en darija.'],
  ['Pensées pour convertir', 'Un rythme, un hook et un call-to-action calibrés pour l’engagement et les ventes, pas pour la décoration.'],
  ['Une production sans friction', 'Vous envoyez votre produit, on s’occupe de tout le reste — de la stratégie au montage final.'],
];

const Benefits: React.FC = () => (
  <section id="pourquoi" className="bg-paper py-20 lg:py-28" aria-label="Pourquoi choisir Crealify">
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 lg:grid-cols-12 lg:gap-16 lg:px-8">
      <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-violet">02 — Pourquoi Crealify</p>
        <h2 className="font-display text-5xl font-extrabold leading-[0.95] sm:text-6xl">
          Pas des pubs.<br />Du contenu que<br />les gens <span className="serif-i text-violet">regardent.</span>
        </h2>
        <p className="mt-6 max-w-sm text-ink/70">
          Les Marocains zappent la publicité classique mais consomment des heures de contenu UGC. Nous mettons votre produit exactement là.
        </p>
        <figure className="relative mt-10 rotate-[-2deg] border-2 border-ink bg-paper p-2 shadow-hard">
          <img src={creator1} alt="Tournage UGC Crealify à Casablanca" loading="lazy" className="h-64 w-full object-cover object-top" />
          <figcaption className="absolute -bottom-4 right-4 border-2 border-ink bg-lemon px-3 py-1 text-xs font-bold uppercase tracking-wider">Making-of · Casablanca</figcaption>
        </figure>
      </div>

      <ol className="lg:col-span-7">
        {benefits.map(([title, text], i) => (
          <motion.li
            key={title}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.5 }}
            className="group grid grid-cols-[auto_1fr] gap-x-6 border-t-2 border-ink py-8 last:border-b-2"
          >
            <span className="font-display text-6xl font-extrabold leading-none text-transparent [-webkit-text-stroke:2px_var(--color-ink)] transition-colors group-hover:text-lemon sm:text-7xl">0{i + 1}</span>
            <div>
              <h3 className="font-display text-2xl font-bold sm:text-3xl">{title}</h3>
              <p className="mt-2 max-w-xl text-ink/70">{text}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  </section>
);

export default Benefits;
