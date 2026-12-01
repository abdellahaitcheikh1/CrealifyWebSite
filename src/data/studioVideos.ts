export interface StudioVideo {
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
    title: 'Lghazi — Streetwear Urbain',
    brand: 'Lghazi Casablanca',
    src: '/videos2/lghazi.mp4',
    category: 'Mode & Streetwear',
    categoryColor: '#893EB8',
    tag: 'Streetwear Maroc',
    creator: 'Yassine',
    caption: 'Présentation collection urbaine & essayage dynamique en Darija avec hook fort.',
    stats: '+240% Ventes',
  },
  {
    id: 'studio-panda',
    title: 'Panda Uniform — Tenues Pro',
    brand: 'Panda Uniform',
    src: '/videos2/pandauniform-sanslogo.mp4',
    category: 'B2B & Médical',
    categoryColor: '#0EA5E9',
    tag: 'Uniforme Pro',
    creator: 'Kenza',
    caption: 'Démonstration confort, élasticité et finitions soignées pour le personnel soignant.',
    stats: 'x3.2 Clics',
  },
  {
    id: 'studio-wearbamboo',
    title: 'WearBamboo — Éco-Textile',
    brand: 'WearBamboo Maroc',
    src: '/videos2/Para_WearBamabo.mp4',
    category: 'Textile Éco-Bio',
    categoryColor: '#10B981',
    tag: 'Fibre Naturelle',
    creator: 'Rim',
    caption: 'Unboxing sensoriel et essayage de pièces hypoallergéniques en fibre de bambou.',
    stats: '+185% ROAS',
  },
  {
    id: 'studio-temu',
    title: 'Gadget Viral — E-commerce',
    brand: 'E-Com Trend',
    src: '/videos2/produit_temu.mp4',
    category: 'Tech & Lifestyle',
    categoryColor: '#F59E0B',
    tag: 'Viral TikTok',
    creator: 'Hamza',
    caption: 'Accroche 3 secondes, mise en scène du problème quotidien et démonstration produit.',
    stats: '+4.8 ROAS',
  },
  {
    id: 'studio-tod',
    title: 'TOD Streaming — Nouhaila',
    brand: 'TOD TV MENA',
    src: '/videos2/tod-nouhaila.mp4',
    category: 'App & Streaming',
    categoryColor: '#EC4899',
    tag: 'Divertissement',
    creator: 'Nouhaila',
    caption: 'Expérience immersive en direct : séries, matchs et offres exclusives pour les abonnés.',
    stats: 'x4.1 Abonnements',
  },
];

