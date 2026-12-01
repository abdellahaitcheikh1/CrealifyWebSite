import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  text: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Karima B.',
    role: 'Fondatrice \u2014 marque de cosmétiques',
    avatar: 'KB',
    rating: 5,
    text: "Crealify m\u2019a fourni 3 vidéos UGC incroyables. Mes ventes ont augmenté de 40% en deux semaines. La qualité du script et du tournage est vraiment au top.",
  },
  {
    id: 2,
    name: 'Youssef M.',
    role: 'E-commerçant \u2014 mode masculine',
    avatar: 'YM',
    rating: 5,
    text: "Le projet Crealify est vraiment sérieux, bonne équipe. Surtout les retours \u2014 vraiment le truc le plus utile que j\u2019ai eu comme publicité. Je recommande à 100%.",
  },
  {
    id: 3,
    name: 'Nadia R.',
    role: 'CEO \u2014 boutique en ligne',
    avatar: 'NR',
    rating: 5,
    text: "C\u2019est propre, c\u2019est livré dans les temps, la qualité est là. Je les ai re-commandés aussitôt que j\u2019ai vu un autre brand avoir du succès avec le même studio.",
  },
  {
    id: 4,
    name: 'Amine K.',
    role: 'Fondateur \u2014 marque de soins',
    avatar: 'AK',
    rating: 5,
    text: "Les vidéos UGC de Crealify ont transformé nos campagnes publicitaires. Le coût par acquisition a baissé de 35% et l\u2019engagement a explosé sur Instagram et TikTok.",
  },
  {
    id: 5,
    name: 'Sara L.',
    role: 'Directrice marketing \u2014 e-commerce',
    avatar: 'SL',
    rating: 5,
    text: "On cherchait une agence UGC au Maroc qui comprend notre audience. Crealify a livré des vidéos authentiques en darija qui parlent directement à nos clients. Résultat : +60% de conversions.",
  },
  {
    id: 6,
    name: 'Mehdi B.',
    role: 'CEO \u2014 startup tech',
    avatar: 'MB',
    rating: 5,
    text: "La rapidité de livraison est impressionnante. 24h et on a reçu des vidéos prêtes à publier. Les scripts étaient parfaitement adaptés à notre cible marocaine.",
  },
];

const avatarColors = [
  { bg: '#F3E8FF', text: '#893EB8' },
  { bg: '#E0F2FE', text: '#0369A1' },
  { bg: '#FEF3C7', text: '#92400E' },
  { bg: '#DCFCE7', text: '#166534' },
  { bg: '#FCE7F3', text: '#9D174D' },
  { bg: '#F0F9FF', text: '#075985' },
];

const Stars: React.FC<{ count: number }> = ({ count }) => (
  <div className="flex gap-0.5" aria-label={`${count} étoiles sur 5`}>
    {Array.from({ length: count }).map((_, i) => (
      <Star key={i} size={14} fill="#F5C842" color="#F5C842" />
    ))}
  </div>
);

const Testimonials: React.FC = () => (
  <section id="temoignages" className="py-16 sm:py-20 lg:py-24 bg-white overflow-hidden" aria-label="Avis clients - Témoignages marques marocaines UGC">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="mb-10 sm:mb-16"
      >
        <p className="text-xs font-bold tracking-widest uppercase text-gray-400 mb-4">
          06 — Ce que disent les marques
        </p>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight">
            Ce que disent
            <br />
            les{' '}
            <span style={{ color: '#893EB8' }}>marques.</span>
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm max-w-xs leading-relaxed">
            Ils nous font confiance pour leurs vidéos UGC au Maroc. Voici leurs retours après leurs premières collaborations.
          </p>
        </div>
      </motion.div>

      {/* Swiper carousel */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{
            clickable: true,
            dynamicBullets: false,
          }}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
          }}
          className="swiper-testimonials !pb-14"
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={t.id} className="!h-auto">
              <div className="bg-gray-50 rounded-2xl p-5 sm:p-6 flex flex-col gap-4 h-full hover:shadow-lg transition-shadow duration-300 border border-gray-100 relative">
                {/* Quote icon */}
                <Quote size={28} className="absolute top-4 right-4 opacity-5" style={{ color: '#893EB8' }} />

                <Stars count={t.rating} />
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed flex-grow">
                  &ldquo;{t.text}&rdquo;
                </p>

                <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                  <div
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold flex-shrink-0"
                    style={{ backgroundColor: avatarColors[i % avatarColors.length].bg, color: avatarColors[i % avatarColors.length].text }}
                    aria-hidden="true"
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-gray-900">{t.name}</p>
                    <p className="text-[10px] sm:text-xs text-gray-400">{t.role}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>
    </div>
  </section>
);

export default Testimonials;
