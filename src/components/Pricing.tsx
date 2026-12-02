import React from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import { waLink } from './Header';

const tiers = [
  { name: 'Basic', price: '349', desc: 'Idéal pour tester votre premier contenu UGC au Maroc.', features: ['1 vidéo UGC', '1 script professionnel', 'Montage vidéo'], featured: false },
  { name: 'Premium', price: '949', desc: 'La meilleure offre pour tester et convertir rapidement.', features: ['3 vidéos UGC', '3 angles marketing différents', 'Scripts professionnels', 'Montage vidéo', 'Révisions incluses'], featured: true },
  { name: 'Entreprise', price: '1 299', desc: 'Pour les marques marocaines qui veulent dominer.', features: ['5 vidéos UGC', '5 profils créateurs différents', '5 angles marketing', 'Montage vidéo', 'Révisions incluses'], featured: false },
];

const Pricing: React.FC = () => (
  <section id="tarifs" className="bg-paper py-20 lg:py-28" aria-label="Tarifs vidéos UGC">
    <div className="mx-auto max-w-7xl px-5 lg:px-8">
      <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-violet">05 — Tarifs</p>
      <h2 className="font-display text-5xl font-extrabold leading-[0.95] sm:text-6xl lg:text-7xl">
        Des prix <span className="serif-i text-violet">clairs.</span><br />Sans surprise.
      </h2>

      <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
        {tiers.map((t) => (
          <article key={t.name} className={`relative flex flex-col border-2 border-ink p-7 shadow-hard ${t.featured ? 'bg-ink text-paper lg:-translate-y-4' : 'bg-paper'}`} style={t.featured ? { boxShadow: '6px 6px 0 0 var(--color-violet)' } : undefined}>
            {t.featured && <span className="wobble absolute -top-4 right-5 border-2 border-ink bg-lemon px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-ink">Plus populaire</span>}
            <h3 className="font-display text-2xl font-bold">{t.name}</h3>
            <p className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-7xl font-extrabold leading-none">{t.price}</span>
              <span className="text-lg font-bold">DH</span>
            </p>
            <p className={`mt-4 text-sm ${t.featured ? 'text-paper/70' : 'text-ink/65'}`}>{t.desc}</p>
            <ul className="mt-6 flex-1 space-y-3 border-t-2 border-current/20 pt-6">
              {t.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm font-semibold"><Check size={18} className={t.featured ? 'text-lemon' : 'text-violet'} strokeWidth={3} />{f}</li>
              ))}
            </ul>
            <a
              href={waLink(`Bonjour Crealify, je souhaite commander le pack ${t.name} à ${t.price} DH. Pouvez-vous me donner plus d’informations ?`)}
              target="_blank" rel="noopener noreferrer"
              className={`press mt-8 inline-flex items-center justify-center gap-2 border-2 border-ink px-6 py-4 font-bold shadow-hard-sm ${t.featured ? 'bg-lemon text-ink' : 'bg-violet text-white'}`}
            >
              Choisir ce pack <ArrowUpRight size={18} />
            </a>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Pricing;
