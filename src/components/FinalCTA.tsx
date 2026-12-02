import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { waLink } from './Header';

const FinalCTA: React.FC = () => (
  <section className="relative overflow-hidden bg-violet py-24 text-white lg:py-32" aria-label="Lancez votre projet">
    <div className="mx-auto max-w-7xl px-5 lg:px-8">
      <p className="mb-6 text-xs font-bold uppercase tracking-[0.18em] text-lemon">Prêt à vendre plus ?</p>
      <h2 className="font-display text-[clamp(3rem,9vw,8rem)] font-extrabold leading-[0.9]">
        Votre prochain<br />contenu <span className="serif-i text-lemon">gagnant</span><br />commence ici.
      </h2>
      <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center">
        <a
          href={waLink('Bonjour Crealify, je souhaite lancer mon premier projet UGC. Pouvez-vous me contacter ?')}
          target="_blank" rel="noopener noreferrer"
          className="press inline-flex items-center justify-center gap-2 border-2 border-ink bg-lemon px-8 py-5 text-lg font-extrabold text-ink shadow-hard"
        >
          Lancer mon projet <ArrowUpRight size={20} />
        </a>
        <p className="max-w-sm text-white/80">UGC marocain, 100% authentique et calibré pour convertir. Réponse sur WhatsApp en quelques minutes.</p>
      </div>
    </div>
  </section>
);

export default FinalCTA;
