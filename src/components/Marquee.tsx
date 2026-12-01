import React from 'react';
import { Sparkles, Zap, Award, Flame, TrendingUp } from 'lucide-react';

const marqueeItems = [
  { text: 'STUDIO UGC N°1 AU MAROC', icon: <Award size={14} className="text-[#F5C842]" /> },
  { text: 'LIVRAISON EN 24H CHRONO', icon: <Zap size={14} className="text-white" /> },
  { text: 'FORMATS 9:16 TIKTOK & REELS', icon: <Flame size={14} className="text-[#F5C842]" /> },
  { text: 'SCRIPTS EN DARIJA & FRANÇAIS', icon: <Sparkles size={14} className="text-white" /> },
  { text: 'ROAS & CONVERSIONS MAXIMUM', icon: <TrendingUp size={14} className="text-[#F5C842]" /> },
  { text: 'CASABLANCA & TOUT LE MAROC', icon: <Award size={14} className="text-white" /> },
];

const Marquee: React.FC = () => {
  return (
    <div className="relative py-4 overflow-hidden bg-gradient-to-r from-[#0D0B1A] via-[#1A1530] to-[#0D0B1A] border-y border-purple-500/20 shadow-md z-20">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#893EB8]/10 to-transparent pointer-events-none" />

      <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
        {[...marqueeItems, ...marqueeItems].map((item, idx) => (
          <div
            key={idx}
            className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm"
          >
            {item.icon}
            <span className="text-xs font-bold text-white tracking-widest uppercase">
              {item.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;

