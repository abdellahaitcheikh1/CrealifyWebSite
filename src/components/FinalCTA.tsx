import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { waLink } from './Header';

const FinalCTA: React.FC = () => (
  <section className="bg-snow px-5 pb-24 lg:px-8 lg:pb-32" aria-label="Lancez votre projet">
    <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-night px-6 py-20 text-center text-white sm:px-12 lg:py-28">
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute left-1/2 top-0 -z-10 h-[360px] w-[760px] -translate-x-1/2 rounded-full bg-violet/35 blur-[120px]" />
      <p className="text-sm font-semibold text-violet-300">Prêt à vendre plus ?</p>
      <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold leading-[1.05] sm:text-6xl">Votre prochain contenu gagnant commence ici.</h2>
      <p className="mx-auto mt-6 max-w-xl text-lg text-white/65">UGC marocain, 100% authentique et calibré pour convertir. Réponse sur WhatsApp en quelques minutes.</p>
      <a href={waLink('Bonjour Crealify, je souhaite lancer mon premier projet UGC. Pouvez-vous me contacter ?')} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-night transition hover:bg-violet-300">
        Lancer mon projet <ArrowUpRight size={18} />
      </a>
    </div>
  </section>
);

export default FinalCTA;
