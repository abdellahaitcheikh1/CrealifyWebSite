import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  ['Karima B.', 'Fondatrice — marque de cosmétiques', 'Crealify m’a fourni 3 vidéos UGC incroyables. Mes ventes ont augmenté de 40% en deux semaines. La qualité du script et du tournage est vraiment au top.'],
  ['Youssef M.', 'E-commerçant — mode masculine', 'Le projet Crealify est vraiment sérieux, bonne équipe. Surtout les retours — vraiment le truc le plus utile que j’ai eu comme publicité. Je recommande à 100%.'],
  ['Nadia R.', 'CEO — boutique en ligne', 'C’est propre, c’est livré dans les temps, la qualité est là. Je les ai re-commandés aussitôt que j’ai vu un autre brand avoir du succès avec le même studio.'],
  ['Amine K.', 'Fondateur — marque de soins', 'Les vidéos UGC de Crealify ont transformé nos campagnes. Le coût par acquisition a baissé de 35% et l’engagement a explosé sur Instagram et TikTok.'],
  ['Sara L.', 'Directrice marketing — e-commerce', 'Des vidéos authentiques en darija qui parlent directement à nos clients. Résultat : +60% de conversions.'],
  ['Mehdi B.', 'CEO — startup tech', 'La rapidité de livraison est impressionnante. 24h et on a reçu des vidéos prêtes à publier, parfaitement adaptées à notre cible marocaine.'],
];
const bg = ['bg-paper', 'bg-lemon', 'bg-paper', 'bg-paper', 'bg-paper', 'bg-violet text-white'];

const Testimonials: React.FC = () => (
  <section id="temoignages" className="bg-paper-2 py-20 lg:py-28" aria-label="Avis clients">
    <div className="mx-auto max-w-7xl px-5 lg:px-8">
      <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-violet">06 — Avis</p>
      <h2 className="font-display text-5xl font-extrabold leading-[0.95] sm:text-6xl lg:text-7xl">
        Ils en <span className="serif-i text-violet">parlent</span><br />mieux que nous.
      </h2>

      <div className="mt-14 columns-1 gap-5 md:columns-2 lg:columns-3 [&>*]:mb-5">
        {testimonials.map(([name, role, text], i) => (
          <figure key={name} className={`break-inside-avoid border-2 border-ink p-6 shadow-hard-sm ${bg[i]}`}>
            <div className="flex gap-0.5" aria-label="5 étoiles">{[0, 1, 2, 3, 4].map((s) => <Star key={s} size={16} fill="currentColor" strokeWidth={0} />)}</div>
            <blockquote className="mt-4 font-display text-lg font-semibold leading-snug">“{text}”</blockquote>
            <figcaption className="mt-5 border-t-2 border-current/20 pt-4 text-sm"><b>{name}</b><br /><span className="opacity-70">{role}</span></figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
