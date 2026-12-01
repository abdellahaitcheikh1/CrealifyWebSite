import React from 'react';
import { motion } from 'framer-motion';
import creator1 from '../assets/images/creator1.png';

const benefits = [
  {
    number: '01',
    title: 'Authentique par nature',
    description:
      "Un contenu pensé pour les audiences marocaines, tourné par des créateurs qui leur ressemblent vraiment.",
  },
  {
    number: '02',
    title: "Des angles qui arrêtent le scroll",
    description:
      "Chaque vidéo part d\u2019un angle créatif testé sur les codes des réseaux sociaux, pas d\u2019un simple produit posé sur une table.",
  },
  {
    number: '03',
    title: 'Des scripts professionnels',
    description:
      "Des scripts écrits pour communiquer les bénéfices de votre produit en quelques secondes, en français ou en darija.",
  },
  {
    number: '04',
    title: 'Pensées pour convertir',
    description:
      "Un rythme, un hook et un call-to-action calibrés pour l\u2019engagement et les ventes, pas pour la décoration.",
  },
  {
    number: '05',
    title: 'Une production sans friction',
    description:
      "Vous envoyez votre produit, on s\u2019occupe de tout le reste \u2014 de la stratégie au montage final.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const slideInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const Benefits: React.FC = () => {
  return (
    <section id="pourquoi" className="py-16 sm:py-20 lg:py-24 bg-white relative overflow-hidden" aria-label="Pourquoi choisir Crealify - Agence UGC Maroc">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left Column */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            <motion.p variants={fadeUpVariant} className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-6">
              02 — Pourquoi Crealify
            </motion.p>

            <motion.h2 variants={fadeUpVariant} className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-gray-900 mb-4 sm:mb-6">
              Pas des pubs.
              <br />
              Du contenu que
              <br />
              les gens{' '}
              <span style={{ color: '#893EB8' }}>regardent.</span>
            </motion.h2>

            <motion.p variants={fadeUpVariant} className="text-gray-500 text-xs sm:text-sm md:text-base leading-relaxed mb-6 sm:mb-8 lg:mb-10 max-w-sm">
              Les Marocains zappent la publicité classique mais consomment des heures de contenu
              UGC. Nous mettons votre produit exactement là.
            </motion.p>

            {/* Studio Image */}
            <motion.div
              variants={slideInLeft}
              className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-100 bg-black group"
            >
              <img
                src={creator1}
                alt="Studio tournage UGC Crealify à Casablanca"
                className="w-full h-44 xs:h-52 sm:h-64 object-cover object-top transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="inline-block px-3 py-1 rounded-full bg-[#893EB8] text-white text-[10px] font-extrabold uppercase tracking-wider mb-1">
                  Making-of
                </span>
                <p className="text-white text-xs font-bold tracking-wider uppercase">
                  Tournage Studio Professionnel · Casablanca
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — benefits list with 3D hover effects */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
            className="space-y-0"
          >
            {benefits.map((b, i) => (
              <motion.div
                key={b.number}
                variants={fadeUpVariant}
                whileHover={{ x: 8, transition: { duration: 0.2 } }}
                className={`py-5 sm:py-6 group transition-colors rounded-xl px-2 sm:px-4 hover:bg-purple-50/50 ${
                  i < benefits.length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                <div className="flex gap-4 sm:gap-6 items-start">
                  <span
                    className="text-2xl sm:text-3xl font-black leading-none mt-1 group-hover:scale-110 group-hover:opacity-80 transition-all duration-300"
                    style={{ color: '#893EB8', opacity: 0.25 }}
                  >
                    {b.number}
                  </span>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1.5 group-hover:text-[#893EB8] transition-colors duration-300">
                      {b.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                      {b.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
