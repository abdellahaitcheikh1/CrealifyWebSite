import { videoUrl } from '../utils/media';
import kawtar from '../assets/creators/kawtar.jpg';
import salma from '../assets/creators/salma.jpg';
import anas from '../assets/creators/anas.jpeg';

export interface ShowcaseVideo {
  poster: string;
  id: string;
  title: string;
  subtitle: string;
  src: string;
  category: string;
  categoryColor: string;
  creator: string;
  caption: string;
  tag: string;
}

/**
 * Exactly 3 real UGC videos stored in public/videos/
 * Displayed simultaneously in the 9:16 showcase.
 */
export const SHOWCASE_VIDEOS: ShowcaseVideo[] = [
  {
    id: 'pyjama-femme',
    poster: kawtar,
    title: 'Pyjama Satin Luxe',
    subtitle: 'Mode & Prêt-à-porter',
    src: videoUrl('/videos/pyjama_femme.mp4'),
    category: 'E-commerce Mode',
    categoryColor: '#E91E8C',
    creator: 'Kawtar',
    caption: 'Unboxing & essayage pyjama satin premium. Tissu soyeux et coupe moderne.',
    tag: 'Tendance TikTok',
  },
  {
    id: 'bestef-beauty',
    poster: salma,
    title: 'Bestef — Sérum Éclat',
    subtitle: 'Beauté & Skincare',
    src: videoUrl('/videos/bestef.mp4'),
    category: 'Cosmétique',
    categoryColor: '#893EB8',
    creator: 'Salma',
    caption: 'Démonstration routine glow visage au naturel. Résultats visibles en vidéo.',
    tag: 'Top Vente',
  },
  {
    id: 'serrurier-service',
    poster: anas,
    title: 'Serrurier Express 24/7',
    subtitle: 'Service & Dépannage Urgence',
    src: videoUrl('/videos/serrur_service.mp4'),
    category: 'Services & B2B',
    categoryColor: '#16A34A',
    creator: 'Mehdi',
    caption: 'Intervention rapide et professionnelle à Casablanca en 20 minutes chrono.',
    tag: 'Service Local',
  },
];
