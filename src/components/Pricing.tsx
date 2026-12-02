import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { waLink } from './Header';

const tiers = [
  { name: 'Basic', price: '349', desc: 'Idéal pour tester votre premier contenu UGC au Maroc.', features: ['1 vidéo UGC', '1 script professionnel', 'Montage vidéo'], featured: false },
  { name: 'Premium', price: '949', desc: 'La meilleure offre pour tester et convertir rapidement.', features: ['3 vidéos UGC', '3 angles marketing différents', 'Scripts professionnels', 'Montage vidéo', 'Révisions incluses'], featured: true },
  { name: 'Entreprise', price: '1 299', desc: 'Pour les marques marocaines qui veulent dominer.', features: ['5 vidéos UGC', '5 profils créateurs différents', '5 angles marketing', 'Montage vidéo', 'Révisions incluses'], featured: false },
];

const Pricing: React.FC = () => (
  <section id="tarifs" className="bg-snow py-24 lg:py-32" aria-label="Tarifs vidéos UGC">
    <div className="mx-auto max-w-7xl px-5 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold text-violet">Tarifs</p>
        <h2 className="mt-3 text-4xl font-extrabold leading-[1.08] sm:text-5xl">Des prix clairs, sans surprise.</h2>
        <p className="mt-5 text-lg text-ink/60">Choisissez le pack qui correspond à vos objectifs. Livraison en 24 h dans tous les cas.</p>
      </div>

      <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
        {tiers.map((t) => (
          <article key={t.name} className={`relative flex flex-col rounded-[28px] p-8 ${t.featured ? 'gborder bg-night text-white shadow-[0_40px_80px_-30px_rgba(137,62,184,.7)] lg:-my-4 lg:py-12' : 'border border-black/[0.07] bg-white'}`}>
            {t.featured && <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet to-violet-600 px-4 py-1 text-xs font-bold text-white shadow-lg">Plus populaire</span>}
            <h3 className="text-lg font-bold">{t.name}</h3>
            <p className="mt-5 flex items-baseline gap-1.5"><span className="font-display text-6xl font-extrabold tracking-tight">{t.price}</span><span className={`text-lg font-semibold ${t.featured ? 'text-white/60' : 'text-ink/50'}`}>DH</span></p>
            <p className={`mt-3 text-sm ${t.featured ? 'text-white/60' : 'text-ink/60'}`}>{t.desc}</p>
            <ul className={`mt-7 flex-1 space-y-3.5 border-t pt-7 ${t.featured ? 'border-white/10' : 'border-black/[0.07]'}`}>
              {t.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm font-medium"><span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${t.featured ? 'bg-violet text-white' : 'bg-violet/10 text-violet'}`}><Check size={12} strokeWidth={3} /></span>{f}</li>
              ))}
            </ul>
            <a href={waLink(`Bonjour Crealify, je souhaite commander le pack ${t.name} à ${t.price} DH. Pouvez-vous me donner plus d’informations ?`)} target="_blank" rel="noopener noreferrer"
              className={`group mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 font-semibold transition ${t.featured ? 'bg-white text-night hover:bg-violet-300' : 'bg-night text-white hover:bg-violet'}`}>
              Choisir ce pack <ArrowRight size={17} className="transition group-hover:translate-x-1" />
            </a>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Pricing;
