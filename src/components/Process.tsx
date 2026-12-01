import React from 'react';
import { Package, Lightbulb, Video, Zap, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface Step {
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  tag: string;
}

const steps: Step[] = [
  {
    number: '01',
    icon: <Package size={24} />,
    title: 'Vous nous envoyez votre produit.',
    description: "Vous nous faites parvenir votre produit, vos objectifs marketing et votre audience cible. On s\u2019occupe de tout.",
    tag: 'Étape 1 · Brief',
  },
  {
    number: '02',
    icon: <Lightbulb size={24} />,
    title: 'Nous préparons la stratégie.',
    description: "Recherche d\u2019angles marketing à fort taux de clic, rédaction de scripts persuasifs en français ou en darija marocaine.",
    tag: 'Étape 2 · Stratégie',
  },
  {
    number: '03',
    icon: <Video size={24} />,
    title: 'Nous tournons avec les créateurs.',
    description: "Tournage par nos créateurs UGC marocains authentiques, maîtrisant les codes de TikTok, Instagram Reels et Meta Ads.",
    tag: 'Étape 3 · Tournage',
  },
  {
    number: '04',
    icon: <Zap size={24} />,
    title: 'Votre vidéo prête en 24 h.',
    description: "Montage dynamique, sous-titres animés, sound design percutant. Vidéo livrée prête à booster vos campagnes.",
    tag: 'Étape 4 · Livraison',
  },
];

const stepCardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.15,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

const Process: React.FC = () => (
  <section id="processus" className="py-16 sm:py-24 lg:py-28 bg-white relative overflow-hidden" aria-label="Processus de production vidéo UGC au Maroc">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16 sm:mb-20"
      >
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-[#893EB8] text-xs font-bold tracking-widest uppercase mb-4">
          <CheckCircle2 size={13} />
          04 — Comment ça marche
        </div>
        <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight">
          De votre colis
          <br />à la vidéo{' '}
          <span style={{ color: '#893EB8' }}>finie.</span>
        </h2>
      </motion.div>

      {/* Desktop 3D Steps */}
      <div className="hidden md:grid md:grid-cols-4 gap-6 relative">
        {/* Animated 3D flowing connecting line */}
        <div
          className="absolute top-10 left-[12%] right-[12%] h-1 rounded-full overflow-hidden"
          style={{ background: 'linear-gradient(90deg, #E9D5F8 0%, #893EB8 50%, #E9D5F8 100%)' }}
          aria-hidden="true"
        >
          <div className="w-1/3 h-full bg-gradient-to-r from-transparent via-white to-transparent animate-marquee opacity-80" />
        </div>

        {steps.map((step, index) => (
          <motion.div
            key={step.number}
            custom={index}
            variants={stepCardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="relative flex flex-col items-center text-center px-3 group"
          >
            {/* Step Icon */}
            <motion.div
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-md hover:shadow-xl cursor-pointer border border-purple-100"
              style={{
                background:
                  index === 3
                    ? 'linear-gradient(135deg, #893EB8 0%, #6B2F93 100%)'
                    : 'linear-gradient(135deg, #FFFFFF 0%, #F8F5FC 100%)',
                color: index === 3 ? '#ffffff' : '#893EB8',
                boxShadow:
                  index === 3
                    ? '0 15px 35px -5px rgba(137, 62, 184, 0.5)'
                    : '0 15px 30px -5px rgba(0, 0, 0, 0.08)',
              }}
            >
              {step.icon}

              {/* Pulsing glow ring on final step */}
              {index === 3 && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-2xl border-2 border-purple-400 animate-pulse-ring pointer-events-none"
                />
              )}
            </motion.div>

            <span
              className="inline-block text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full mb-3 shadow-sm"
              style={{ backgroundColor: '#F3E8FF', color: '#893EB8' }}
            >
              {step.tag}
            </span>
            <h3 className="text-sm lg:text-base font-bold text-gray-900 mb-2 leading-snug group-hover:text-[#893EB8] transition-colors">
              {step.title}
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed max-w-[220px]">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Mobile Steps */}
      <div className="md:hidden space-y-6">
        {steps.map((step, index) => (
          <motion.div
            key={`m-${step.number}`}
            custom={index}
            variants={stepCardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex gap-4 p-4 rounded-2xl bg-gray-50/70 border border-gray-100"
          >
            <div className="flex-shrink-0 flex flex-col items-center">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md"
                style={{
                  background:
                    index === 3
                      ? 'linear-gradient(135deg, #893EB8, #6B2F93)'
                      : '#F3E8FF',
                  color: index === 3 ? '#ffffff' : '#893EB8',
                }}
              >
                {step.icon}
              </div>
            </div>
            <div className="pb-1">
              <span
                className="inline-block text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-full mb-1.5"
                style={{ backgroundColor: '#F3E8FF', color: '#893EB8' }}
              >
                {step.tag}
              </span>
              <h3 className="text-sm font-bold text-gray-900 mb-1">{step.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{step.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Process;
