import React, { useRef, useState, useEffect } from 'react';
import {
  Volume2,
  VolumeX,
  Play,
  Pause,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';

import { STUDIO_VIDEOS, StudioVideo } from '../data/studioVideos';
import { extractVideoFrame } from '../utils/videoThumbnails';

interface StudioCardProps {
  video: StudioVideo;
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenModal: (video: StudioVideo) => void;
}

const StudioCard: React.FC<StudioCardProps> = ({
  video,
  isMuted,
  onToggleMute,
  onOpenModal,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [posterUrl, setPosterUrl] = useState<string>('');
  const [showCenterIcon, setShowCenterIcon] = useState(false);
  const [progress, setProgress] = useState(0);

  // Generate real frame thumbnail from video itself
  useEffect(() => {
    let mounted = true;
    extractVideoFrame(video.src, 0.5)
      .then((dataUrl) => {
        if (mounted && dataUrl) {
          setPosterUrl(dataUrl);
        }
      })
      .catch(() => {});

    return () => {
      mounted = false;
    };
  }, [video.src]);

  // Autoplay muted on mount
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    vid.muted = isMuted;
    const playPromise = vid.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => {
          vid.muted = true;
          vid.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
        });
    }
  }, []);

  // Sync muted property smoothly without reload
  useEffect(() => {
    const vid = videoRef.current;
    if (vid) {
      vid.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;

    if (isPlaying) {
      vid.pause();
      setIsPlaying(false);
    } else {
      vid.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
    setShowCenterIcon(true);
    setTimeout(() => setShowCenterIcon(false), 700);
  };

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid || !vid.duration) return;
    setProgress((vid.currentTime / vid.duration) * 100);
  };

  return (
    <div
      onClick={togglePlay}
      className="group relative w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-gray-950 border border-white/10 shadow-xl hover:shadow-[0_20px_50px_rgba(137,62,184,0.3)] transition-all duration-300 cursor-pointer select-none"
      style={{ aspectRatio: '9 / 16' }}
    >
      {/* Video element */}
      <video
        ref={videoRef}
        src={video.src}
        poster={posterUrl || undefined}
        autoPlay
        muted={isMuted}
        loop
        playsInline
        preload="metadata"
        onTimeUpdate={handleTimeUpdate}
        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Subtle 2D Vignette & depth glow */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/50 group-hover:from-black/95 transition-all duration-300" />

      {/* Center play/pause indicator feedback */}
      {showCenterIcon && (
        <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-black/70 backdrop-blur-md text-white border border-white/20 shadow-2xl scale-110 transition-transform">
            {isPlaying ? (
              <Play size={24} fill="white" className="ml-1" />
            ) : (
              <Pause size={24} fill="white" />
            )}
          </div>
        </div>
      )}

      {/* Top Bar: Category Pill & Sound Button */}
      <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between gap-1.5">
        <span
          className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full text-white shadow-md backdrop-blur-md border border-white/15"
          style={{ backgroundColor: video.categoryColor }}
        >
          {video.category}
        </span>

        {/* Volume toggle button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleMute();
          }}
          aria-label={isMuted ? 'Activer le son' : 'Désactiver le son'}
          className={`flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full backdrop-blur-md border text-xs font-bold transition-all duration-200 shadow-md ${
            isMuted
              ? 'bg-black/60 text-white/90 border-white/20 hover:bg-black/80 hover:text-white'
              : 'bg-[#893EB8] text-white border-purple-300 shadow-purple-500/50 scale-105'
          }`}
        >
          {isMuted ? (
            <>
              <VolumeX size={14} />
              <span className="text-[10px] sm:text-[11px] font-semibold">Son</span>
            </>
          ) : (
            <>
              <Volume2 size={14} className="text-emerald-400" />
              <span className="text-[10px] sm:text-[11px] font-semibold">Actif</span>
              <span className="flex items-center gap-0.5 h-2.5">
                <span className="w-0.5 h-1.5 bg-white animate-pulse" />
                <span className="w-0.5 h-2.5 bg-white animate-pulse delay-75" />
                <span className="w-0.5 h-1.5 bg-white animate-pulse delay-150" />
              </span>
            </>
          )}
        </button>
      </div>

      {/* Floating Quick Action Overlay on hover */}
      <div
        onClick={(e) => {
          e.stopPropagation();
          onOpenModal(video);
        }}
        className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
      >
        <button
          type="button"
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[#893EB8] text-xs font-bold shadow-2xl transform scale-90 group-hover:scale-100 transition-transform duration-300 hover:bg-white"
        >
          <Maximize2 size={14} />
          <span>Agrandir</span>
        </button>
      </div>

      {/* Bottom Information */}
      <div className="absolute bottom-3 left-3 right-3 z-20 text-white">
        <div className="flex items-center justify-between gap-1 mb-1">
          <span className="text-[10px] font-extrabold text-[#F5C842] uppercase tracking-wider bg-black/50 px-2 py-0.5 rounded-md backdrop-blur-sm">
            {video.tag}
          </span>
          {video.stats && (
            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-md backdrop-blur-sm">
              {video.stats}
            </span>
          )}
        </div>

        <h3 className="text-xs sm:text-sm font-extrabold text-white leading-snug drop-shadow line-clamp-1">
          {video.title}
        </h3>

        <p className="text-[10px] sm:text-[11px] text-gray-300 line-clamp-2 mt-0.5 leading-relaxed drop-shadow">
          {video.caption}
        </p>

        {/* Creator & Format footer */}
        <div className="flex items-center justify-between text-[10px] text-purple-300 mt-2 pt-1.5 border-t border-white/10">
          <span>Créateur : {video.creator}</span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenModal(video);
            }}
            className="text-gray-300 hover:text-[#F5C842] font-semibold transition-colors"
          >
            Agrandir ↗
          </button>
        </div>

        {/* Tiny progress bar */}
        <div className="mt-2 h-0.5 w-full bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#893EB8] to-[#F5C842] transition-all duration-100 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export const StudioInfiniteSwiper: React.FC = () => {
  const swiperRef = useRef<SwiperType | null>(null);
  const [unmutedVideoId, setUnmutedVideoId] = useState<string | null>(null);
  const [activeModalVideo, setActiveModalVideo] = useState<StudioVideo | null>(null);
  const [isModalPlaying, setIsModalPlaying] = useState(true);
  const [isModalMuted, setIsModalMuted] = useState(false);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  // Repeat videos 3 times to create a completely seamless infinite loop without stutter
  const loopVideos = [...STUDIO_VIDEOS, ...STUDIO_VIDEOS, ...STUDIO_VIDEOS];

  const handleToggleMute = (id: string) => {
    setUnmutedVideoId((curr) => (curr === id ? null : id));
  };

  const openModal = (video: StudioVideo) => {
    setActiveModalVideo(video);
    setIsModalPlaying(true);
    setIsModalMuted(false);
  };

  const closeModal = () => {
    setActiveModalVideo(null);
  };

  const toggleModalPlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = modalVideoRef.current;
    if (!vid) return;

    if (isModalPlaying) {
      vid.pause();
      setIsModalPlaying(false);
    } else {
      vid.play().then(() => setIsModalPlaying(true)).catch(() => setIsModalPlaying(false));
    }
  };

  const toggleModalMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = modalVideoRef.current;
    if (!vid) return;
    vid.muted = !isModalMuted;
    setIsModalMuted(!isModalMuted);
  };

  return (
    <div className="w-full relative overflow-hidden">
      {/* Sub-header Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 px-1">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-200 text-xs font-semibold backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <span className="truncate">Défilement automatique continu · Glissez ou survolez</span>
        </div>

        {/* Navigation arrow buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#893EB8] text-white flex items-center justify-center transition-all duration-200 border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#893EB8]"
            aria-label="Vidéo précédente"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => swiperRef.current?.slideNext()}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#893EB8] text-white flex items-center justify-center transition-all duration-200 border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#893EB8]"
            aria-label="Vidéo suivante"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Infinite Horizontal Video Swiper */}
      <div className="relative w-full overflow-hidden">
        {/* Soft edge fade masks on desktop */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-[#0D0B1A] to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-[#0D0B1A] to-transparent z-10" />

        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          modules={[Autoplay, FreeMode]}
          loop={true}
          freeMode={{
            enabled: true,
            momentum: true,
            momentumRatio: 0.7,
            momentumVelocityRatio: 0.6,
          }}
          autoplay={{
            delay: 1,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          speed={6000}
          grabCursor={true}
          slidesPerView="auto"
          spaceBetween={16}
          breakpoints={{
            320: { spaceBetween: 14 },
            640: { spaceBetween: 18 },
            1024: { spaceBetween: 24 },
          }}
          className="studio-infinite-swiper !py-4"
        >
          {loopVideos.map((video, idx) => (
            <SwiperSlide
              key={`${video.id}-${idx}`}
              className="!w-[240px] xs:!w-[260px] sm:!w-[280px] md:!w-[300px] shrink-0"
            >
              <StudioCard
                video={video}
                isMuted={unmutedVideoId !== `${video.id}-${idx}`}
                onToggleMute={() => handleToggleMute(`${video.id}-${idx}`)}
                onOpenModal={openModal}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Interactive Modal Player */}
      <AnimatePresence>
        {activeModalVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/90 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-sm sm:max-w-md w-full bg-[#1A1530] border border-purple-500/30 rounded-3xl overflow-hidden shadow-2xl p-3 sm:p-4 text-white"
            >
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-40 w-9 h-9 rounded-full bg-black/70 flex items-center justify-center text-white hover:bg-black/95 transition-colors border border-white/20"
                aria-label="Fermer la vidéo"
              >
                <X size={18} />
              </button>

              {/* Video Player Container */}
              <div
                onClick={toggleModalPlay}
                className="relative rounded-2xl overflow-hidden aspect-[9/16] bg-black cursor-pointer group"
              >
                <video
                  ref={modalVideoRef}
                  src={activeModalVideo.src}
                  autoPlay
                  playsInline
                  loop
                  muted={isModalMuted}
                  className="w-full h-full object-cover"
                />

                {/* Center play icon when paused */}
                {!isModalPlaying && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center pointer-events-none">
                    <div className="w-16 h-16 rounded-full bg-[#893EB8] flex items-center justify-center text-white shadow-2xl">
                      <Play size={28} fill="white" className="ml-1" />
                    </div>
                  </div>
                )}

                {/* Top overlay in modal */}
                <div className="absolute top-3 left-3 z-30 flex items-center gap-2">
                  <span
                    className="text-[10px] font-bold px-2.5 py-1 rounded-full uppercase text-white shadow-md"
                    style={{ backgroundColor: activeModalVideo.categoryColor }}
                  >
                    {activeModalVideo.category}
                  </span>
                  <button
                    onClick={toggleModalMute}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-white text-xs font-bold border border-white/20 hover:bg-black/90 shadow-md"
                  >
                    {isModalMuted ? (
                      <VolumeX size={14} />
                    ) : (
                      <Volume2 size={14} className="text-emerald-400" />
                    )}
                    <span>{isModalMuted ? 'Activer son' : 'Son actif'}</span>
                  </button>
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-3 left-3 right-3 bg-black/85 backdrop-blur-md p-3.5 rounded-xl border border-white/10 text-white">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold text-[#F5C842] uppercase tracking-wider">
                      {activeModalVideo.tag}
                    </span>
                    {activeModalVideo.stats && (
                      <span className="text-[10px] font-bold text-emerald-400">
                        {activeModalVideo.stats}
                      </span>
                    )}
                  </div>
                  <p className="font-bold text-sm text-white">{activeModalVideo.title}</p>
                  <p className="text-[11px] text-gray-300 mt-0.5 line-clamp-2">
                    {activeModalVideo.caption}
                  </p>
                  <p className="text-[10px] text-purple-300 font-semibold mt-1">
                    Créateur : {activeModalVideo.creator} · Tournage Studio Casablanca
                  </p>
                </div>
              </div>

              {/* Modal footer CTA */}
              <div className="mt-3 flex items-center justify-between text-xs px-1">
                <span className="text-gray-400">Livraison 24h · Format 9:16</span>
                <a
                  href={`https://wa.me/212621309235?text=${encodeURIComponent(
                    `Bonjour Crealify, j'ai vu la vidéo studio "${activeModalVideo.title}" et je souhaite un résultat similaire pour ma marque.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#893EB8] hover:bg-[#A855D4] text-white font-bold transition-all shadow-md hover:scale-[1.02]"
                >
                  Commander ce style <ExternalLink size={12} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StudioInfiniteSwiper;
