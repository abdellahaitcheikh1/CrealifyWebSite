import React from 'react';

const items = ['Studio UGC n°1 au Maroc', 'Livraison en 24h', 'Scripts darija & français', 'Formats 9:16 TikTok & Reels', 'ROAS & conversions', 'Casablanca → tout le Maroc'];

const Marquee: React.FC = () => (
  <div className="marquee overflow-hidden border-y-2 border-ink bg-ink py-4 text-paper" aria-hidden="true">
    <div className="marquee-track items-center">
      {[...items, ...items, ...items, ...items].map((t, i) => (
        <span key={i} className="flex items-center whitespace-nowrap font-display text-xl font-bold uppercase tracking-tight sm:text-2xl">
          {t}
          <span className={`mx-6 inline-block h-3 w-3 rotate-45 ${i % 2 ? 'bg-lemon' : 'bg-violet'}`} />
        </span>
      ))}
    </div>
  </div>
);

export default Marquee;
