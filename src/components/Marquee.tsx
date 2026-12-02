import React from 'react';

const items = ['Mode & Streetwear', 'Beauté & Skincare', 'E-commerce', 'Textile éco-responsable', 'Services locaux', 'Tech & Lifestyle', 'App & Streaming'];

const Marquee: React.FC = () => (
  <div className="border-y border-white/10 bg-night py-6 text-white/45" aria-hidden="true">
    <p className="mb-4 text-center text-[11px] font-semibold uppercase tracking-[0.22em]">Ils nous font confiance dans tous les secteurs</p>
    <div className="marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_15%,#000_85%,transparent)]">
      <div className="marquee-track items-center">
        {[...items, ...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center whitespace-nowrap font-display text-xl font-semibold">{t}<span className="mx-8 h-1 w-1 rounded-full bg-violet-300/60" /></span>
        ))}
      </div>
    </div>
  </div>
);

export default Marquee;
