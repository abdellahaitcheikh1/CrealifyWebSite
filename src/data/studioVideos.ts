import { videoUrl } from '../utils/media';
import nouhaila from '../assets/creators/nouhaila.jpeg';
import anas from '../assets/creators/anas.jpeg';
import kawtar from '../assets/creators/kawtar.jpg';
import salma from '../assets/creators/salma.jpg';

export interface StudioVideo {
  poster: string;
  id: string;
  title: string;
  brand: string;
  src: string;
  category: string;
  categoryColor: string;
  tag: string;
  creator: string;
  caption: string;
  stats?: string;
}

/**
 * Videos exclusively from public/videos2/ for "Le studio, en vraies vidéos."
 * Real client work shot at Crealify studio in Casablanca.
 */
export const STUDIO_VIDEOS: StudioVideo[] = [
  {
    id: 'studio-lghazi',
    poster: anas,
    title: 'Lghazi — Streetwear Urbain',
    brand: 'Lghazi Casablanca',
    src: videoUrl('/videos2/lghazi.mp4'),
    category: 'Mode & Streetwear',
    categoryColor: '#893EB8',
    tag: 'Streetwear Maroc',
    creator: 'Yassine',
    caption: 'Présentation collection urbaine & essayage dynamique en Darija avec hook fort.',
    stats: '+240% Ventes',
  },
  {
    id: 'studio-panda',
    poster: salma,
    title: 'Panda Uniform — Tenues Pro',
    brand: 'Panda Uniform',
    src: videoUrl('/videos2/pandauniform-sanslogo.mp4'),
    category: 'B2B & Médical',
    categoryColor: '#0EA5E9',
    tag: 'Uniforme Pro',
    creator: 'Kenza',
    caption: 'Démonstration confort, élasticité et finitions soignées pour le personnel soignant.',
    stats: 'x3.2 Clics',
  },
  {
    id: 'studio-wearbamboo',
    poster: kawtar,
    title: 'WearBamboo — Éco-Textile',
    brand: 'WearBamboo Maroc',
    src: videoUrl('/videos2/Para_WearBamabo.mp4'),
    category: 'Textile Éco-Bio',
    categoryColor: '#10B981',
    tag: 'Fibre Naturelle',
    creator: 'Rim',
    caption: 'Unboxing sensoriel et essayage de pièces hypoallergéniques en fibre de bambou.',
    stats: '+185% ROAS',
  },
  {
    id: 'studio-temu',
    poster: anas,
    title: 'Gadget Viral — E-commerce',
    brand: 'E-Com Trend',
    src: videoUrl('/videos2/produit_temu.mp4'),
    category: 'Tech & Lifestyle',
    categoryColor: '#F59E0B',
    tag: 'Viral TikTok',
    creator: 'Hamza',
    caption: 'Accroche 3 secondes, mise en scène du problème quotidien et démonstration produit.',
    stats: '+4.8 ROAS',
  },
  {
    id: 'studio-tod',
    poster: nouhaila,
    title: 'TOD Streaming — Nouhaila',
    brand: 'TOD TV MENA',
    src: videoUrl('/videos2/tod-nouhaila.mp4'),
    category: 'App & Streaming',
    categoryColor: '#EC4899',
    tag: 'Divertissement',
    creator: 'Nouhaila',
    caption: 'Expérience immersive en direct : séries, matchs et offres exclusives pour les abonnés.',
    stats: 'x4.1 Abonnements',
  },
];

