import React from 'react';
import { Check, Sparkles, ArrowRight, Zap, Crown, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

interface PricingTier {
  id: string;
  name: string;
  price: string;
  currency: string;
  description: string;
  features: string[];
  cta: string;
  featured: boolean;
  badge?: string;
  icon: React.ReactNode;
}

const tiers: PricingTier[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: '349',
    currency: 'DH',
    description: 'Idéal pour tester votre premier contenu UGC au Maroc.',
    features: ['1 vidéo UGC', '1 script professionnel', 'Montage vidéo'],
    cta: 'Choisir ce pack',
    featured: false,
    icon: <Zap size={18} className="text-[#893EB8]" />,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '949',
    currency: 'DH',
    description: 'La meilleure offre pour tester et convertir rapidement.',
    features: [
      '3 vidéos UGC',
      '3 angles marketing différents',
      'Scripts professionnels',
      'Montage vidéo',
      'Révisions incluses',
    ],
    cta: 'Choisir ce pack',
    featured: true,
    badge: 'Plus populaire',
    icon: <Crown size={18} className="text-[#F5C842]" />,
  },
  {
    id: 'entreprise',
    name: 'Entreprise',
    price: '1 299',
    currency: 'DH',
    description: 'Pour les marques marocaines qui veulent dominer.',
    features: [
      '5 vidéos UGC',
      '5 profils créateurs différents',
      '5 angles marketing',
      'Montage vidéo',
      'Révisions incluses',
    ],
    cta: 'Choisir ce pack',
    featured: false,
    icon: <Shield size={18} className="text-[#893EB8]" />,
  },
];

const whatsappNumber = '+212621309235';

// Elegant staggered entrance animations
const cardVariants = {
  hidden: { opacity: 0, y: 35, scale: 0.98 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      delay: i * 0.12,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

const Pricing: React.FC = () => {
  const handleCTA = (tier: PricingTier) => {
    const message = encodeURIComponent(
      `Bonjour Crealify, je souhaite commander le pack ${tier.name} à ${tier.price} ${tier.currency}. Pouvez-vous me donner plus d’informations ?`
    );
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="tarifs"
      className="py-16 sm:py-24 lg:py-28 bg-[#FAFAF9] relative overflow-hidden"
      aria-label="Tarifs vidéo UGC Maroc - Packs et prix"
    >
      {/* Subtle 2D Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full blur-3xl opacity-20"
        style={{ background: 'radial-gradient(ellipse, #893EB8 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-[#893EB8] text-xs font-bold tracking-widest uppercase mb-4 shadow-sm">
            <Sparkles size={12} className="text-[#893EB8]" />
            05 — Tarifs & Packs
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-3 sm:mb-4">
            Un pack pour
            <br />
            <span style={{ color: '#893EB8' }}>chaque ambition.</span>
          </h2>
          <p className="text-gray-500 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
            Prix 100% transparents en Dirhams marocains. Qualité studio professionnelle, livraison rapide en 24h.
          </p>
        </motion.div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 lg:gap-8 items-stretch">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.id}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className={`h-full flex flex-col ${tier.featured ? 'md:-translate-y-2 lg:-translate-y-3' : ''}`}
            >
              <div
                className={`relative rounded-3xl p-6 sm:p-8 lg:p-9 flex flex-col h-full transition-all duration-300 ${
                  tier.featured
                    ? 'text-white shadow-[0_25px_60px_-15px_rgba(137,62,184,0.35)] border-2 border-[#893EB8] ring-1 ring-purple-400/30'
                    : 'bg-white border border-gray-200 shadow-md hover:shadow-[0_20px_45px_-12px_rgba(137,62,184,0.15)] hover:border-purple-300 text-gray-900'
                }`}
                style={
                  tier.featured
                    ? {
                        background:
                          'linear-gradient(155deg, #18122B 0%, #251B42 50%, #150F28 100%)',
                      }
                    : {}
                }
              >
                {/* Premium Glow Accent */}
                {tier.featured && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-48 h-48 bg-purple-600/30 blur-3xl rounded-full"
                  />
                )}

                {/* Featured Badge */}
                {tier.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-30">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full text-[11px] font-black text-white uppercase tracking-wider shadow-lg bg-gradient-to-r from-[#893EB8] via-[#A855D4] to-[#893EB8] border border-white/25">
                      <Sparkles size={12} className="text-[#F5C842] animate-pulse" />
                      {tier.badge}
                    </span>
                  </div>
                )}

                {/* Package Head */}
                <div className="mb-6 relative z-10">
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-xs font-black uppercase tracking-widest ${
                        tier.featured ? 'text-purple-300' : 'text-gray-400'
                      }`}
                    >
                      {tier.name}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        tier.featured ? 'bg-purple-900/60 border border-purple-400/30' : 'bg-purple-50'
                      }`}
                    >
                      {tier.icon}
                    </div>
                  </div>

                  <div className="flex items-baseline gap-1.5">
                    <span
                      className={`text-4xl sm:text-5xl font-black tracking-tight ${
                        tier.featured ? 'text-white' : 'text-gray-900'
                      }`}
                    >
                      {tier.price}
                    </span>
                    <span
                      className={`text-base sm:text-lg font-extrabold ${
                        tier.featured ? 'text-purple-300' : 'text-gray-400'
                      }`}
                    >
                      {tier.currency}
                    </span>
                  </div>

                  <p
                    className={`text-xs sm:text-sm mt-3 leading-relaxed min-h-[38px] ${
                      tier.featured ? 'text-gray-300' : 'text-gray-500'
                    }`}
                  >
                    {tier.description}
                  </p>
                </div>

                {/* Divider */}
                <div
                  className={`h-px mb-6 ${
                    tier.featured ? 'bg-white/10' : 'bg-gray-100'
                  }`}
                />

                {/* Features List */}
                <ul className="space-y-3.5 flex-grow mb-8 relative z-10">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span
                        className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 shadow-sm"
                        style={{
                          backgroundColor: tier.featured ? '#893EB8' : '#F3E8FF',
                        }}
                      >
                        <Check
                          size={11}
                          strokeWidth={3}
                          color={tier.featured ? '#fff' : '#893EB8'}
                        />
                      </span>
                      <span
                        className={`text-xs sm:text-sm font-medium ${
                          tier.featured ? 'text-gray-200' : 'text-gray-700'
                        }`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button with Luxury Click Feedback */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  onClick={() => handleCTA(tier)}
                  className={`group relative w-full flex items-center justify-center gap-2 px-6 py-4 rounded-full font-bold text-sm min-h-[48px] overflow-hidden transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                    tier.featured
                      ? 'bg-[#893EB8] text-white hover:bg-[#9B48D0] focus:ring-[#893EB8] focus:ring-offset-[#18122B] shadow-xl shadow-purple-500/35'
                      : 'border-2 border-[#893EB8] text-[#893EB8] hover:bg-[#893EB8] hover:text-white focus:ring-[#893EB8]'
                  }`}
                >
                  {/* Subtle shine glint across button on hover */}
                  <span className="relative z-10 flex items-center gap-2">
                    <span>{tier.cta}</span>
                    <ArrowRight
                      size={16}
                      className="group-hover:translate-x-1.5 transition-transform duration-200"
                    />
                  </span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Custom volume note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-center text-xs text-gray-500 mt-10 sm:mt-12 font-medium"
        >
          Besoin d&apos;un volume sur-mesure ou d&apos;une formule mensuelle ?{' '}
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#893EB8] font-bold hover:underline"
          >
            Discutons-en sur WhatsApp
          </a>{' '}
          pour un devis personnalisé sous 1h.
        </motion.p>
      </div>
    </section>
  );
};

export default Pricing;
