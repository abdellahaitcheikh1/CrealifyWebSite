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
const hues = ['from-violet-300 to-violet', 'from-amber to-orange-400', 'from-sky-300 to-sky-600', 'from-emerald-300 to-emerald-600', 'from-pink-300 to-pink-600', 'from-indigo-300 to-indigo-600'];
const initials = (n: string) => n.split(' ').map((w) => w[0]).join('');

const Testimonials: React.FC = () => (
  <section id="temoignages" className="bg-mist py-24 lg:py-32" aria-label="Avis clients">
    <div className="mx-auto max-w-7xl px-5 lg:px-8">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-violet">Avis clients</p>
          <h2 className="mt-3 text-4xl font-extrabold leading-[1.08] sm:text-5xl">Ils en parlent mieux que nous.</h2>
        </div>
        <div className="flex items-center gap-4 rounded-2xl border border-black/[0.06] bg-white px-6 py-4">
          <div className="font-display text-4xl font-extrabold">4.9</div>
          <div><div className="flex gap-0.5 text-amber">{[0, 1, 2, 3, 4].map((s) => <Star key={s} size={16} fill="currentColor" strokeWidth={0} />)}</div><div className="text-xs text-ink/55">moyenne des avis clients</div></div>
        </div>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map(([name, role, text], i) => (
          <figure key={name} className="flex flex-col justify-between rounded-3xl border border-black/[0.06] bg-white p-7">
            <div>
              <div className="flex gap-0.5 text-amber" aria-label="5 étoiles">{[0, 1, 2, 3, 4].map((s) => <Star key={s} size={15} fill="currentColor" strokeWidth={0} />)}</div>
              <blockquote className="mt-4 leading-relaxed text-ink/80">“{text}”</blockquote>
            </div>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-black/[0.06] pt-5">
              <span className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${hues[i]} text-xs font-bold text-white`}>{initials(name)}</span>
              <span className="text-sm leading-tight"><b className="block">{name}</b><span className="text-ink/55">{role}</span></span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
