import React, { useRef, useState, useEffect } from 'react';
import { Volume2, VolumeX, Play, Pause, AlertCircle, RotateCcw } from 'lucide-react';
import { SHOWCASE_VIDEOS, ShowcaseVideo } from '../data/ugcVideos';
import { extractVideoFrame } from '../utils/videoThumbnails';

interface UGCVideoCardProps {
  video: ShowcaseVideo;
  isMuted: boolean;
  onToggleMute: () => void;
}

const UGCVideoCard: React.FC<UGCVideoCardProps> = ({
  video,
  isMuted,
  onToggleMute,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [posterUrl, setPosterUrl] = useState<string>('');
  const [hasError, setHasError] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showCenterIcon, setShowCenterIcon] = useState(false);

  // Extract real frame from the video itself on mount
  useEffect(() => {
    let isMounted = true;
    extractVideoFrame(video.src, 0.5)
      .then((dataUrl) => {
        if (isMounted && dataUrl) {
          setPosterUrl(dataUrl);
        }
      })
      .catch(() => {
        // Fallback: browser video metadata will render natively
      });

    return () => {
      isMounted = false;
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
        .then(() => {
          setIsPlaying(true);
          setHasError(false);
        })
        .catch(() => {
          // Autoplay policy or device restriction
          vid.muted = true;
          vid.play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        });
    }
  }, []);

  // Update muted state smoothly without reloading the video
  useEffect(() => {
    const vid = videoRef.current;
    if (vid) {
      vid.muted = isMuted;
    }
  }, [isMuted]);

  // Handle play/pause toggle
  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;

    if (isPlaying) {
      vid.pause();
      setIsPlaying(false);
    } else {
      vid.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }

    setShowCenterIcon(true);
    setTimeout(() => setShowCenterIcon(false), 700);
  };

  // Track playback progress
  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid || !vid.duration) return;
    setProgress((vid.currentTime / vid.duration) * 100);
  };

  // Retry loading in case of temporary network glitch
  const handleRetry = (e: React.MouseEvent) => {
    e.stopPropagation();
    setHasError(false);
    const vid = videoRef.current;
    if (vid) {
      vid.load();
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  return (
    <div
      onClick={togglePlay}
      className="group relative w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-gray-900 border border-gray-200/60 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer select-none"
      style={{ aspectRatio: '9 / 16' }}
    >
      {/* Video Element */}
      {!hasError ? (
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
          onError={() => setHasError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
        />
      ) : (
        /* Graceful fallback if video file missing */
        <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center text-white bg-gray-900">
          <AlertCircle size={32} className="text-[#F5C842] mb-2" />
          <p className="text-xs font-bold uppercase tracking-wider mb-1">Vidéo indisponible</p>
          <p className="text-[11px] text-gray-400 mb-3">{video.title}</p>
          <button
            onClick={handleRetry}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#893EB8] text-white text-xs font-semibold hover:bg-[#6B2F93] transition-colors"
          >
            <RotateCcw size={12} /> Réessayer
          </button>
        </div>
      )}

      {/* Subtle 2D Gradient Vignette for Text Contrast */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/45" />

      {/* Center Play/Pause Indicator Animation */}
      {showCenterIcon && (
        <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20 shadow-xl scale-110 transition-transform">
            {isPlaying ? <Play size={24} fill="white" className="ml-1" /> : <Pause size={24} fill="white" />}
          </div>
        </div>
      )}

      {/* Top Header Bar */}
      <div className="absolute top-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between gap-2">
        {/* Category Pill */}
        <span
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md backdrop-blur-md border border-white/10"
          style={{ backgroundColor: video.categoryColor }}
        >
          {video.category}
        </span>

        {/* Clear Sound Toggle Button with Volume Icon */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleMute();
          }}
          aria-label={isMuted ? 'Activer le son' : 'Désactiver le son'}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md border text-xs font-bold transition-all duration-200 shadow-md ${
            isMuted
              ? 'bg-black/60 text-white/95 border-white/20 hover:bg-black/80'
              : 'bg-[#893EB8] text-white border-purple-300 shadow-purple-500/40 scale-105'
          }`}
        >
          {isMuted ? (
            <>
              <VolumeX size={15} />
              <span className="text-[11px] font-semibold">Activer son</span>
            </>
          ) : (
            <>
              <Volume2 size={15} />
              <span className="text-[11px] font-semibold">Son actif</span>
              {/* Animated audio equalizer bars */}
              <span className="flex items-center gap-0.5 h-3">
                <span className="w-0.5 h-2 bg-white animate-pulse" />
                <span className="w-0.5 h-3 bg-white animate-pulse delay-75" />
                <span className="w-0.5 h-1.5 bg-white animate-pulse delay-150" />
              </span>
            </>
          )}
        </button>
      </div>

      {/* Bottom Content Bar */}
      <div className="absolute bottom-3.5 left-3.5 right-3.5 z-20 text-white">
        <div className="mb-1 flex items-center gap-2">
          <span className="text-[10px] font-extrabold text-[#F5C842] uppercase tracking-wider bg-black/40 px-2 py-0.5 rounded-md backdrop-blur-sm">
            {video.tag}
          </span>
          <span className="text-[11px] text-gray-300 font-medium">
            Créateur : {video.creator}
          </span>
        </div>

        <h3 className="text-sm sm:text-base font-extrabold text-white leading-tight drop-shadow truncate">
          {video.title}
        </h3>

        <p className="text-[11px] sm:text-xs text-gray-300 line-clamp-2 leading-relaxed mt-0.5 drop-shadow">
          {video.caption}
        </p>

        {/* Progress bar at the very bottom */}
        <div className="mt-2.5 h-1 w-full bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#893EB8] to-[#F5C842] transition-all duration-100 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export const UGCVideoShowcase: React.FC = () => {
  // Sound management: which video is currently unmuted (or null if all muted)
  const [unmutedVideoId, setUnmutedVideoId] = useState<string | null>(null);

  // Exactly 3 videos
  const videos = SHOWCASE_VIDEOS.slice(0, 3);

  const handleToggleSound = (id: string) => {
    setUnmutedVideoId((current) => (current === id ? null : id));
  };

  return (
    <div className="w-full">
      {/* Sub-header instruction indicator */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-100 text-[#893EB8] text-xs font-bold">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>3 Réalisations UGC Vidéo en direct</span>
        </div>

        <div className="text-xs text-gray-500 font-medium hidden sm:block">
          💡 Cliquez sur le bouton volume pour écouter avec le son
        </div>
      </div>

      {/* Mobile view: Horizontal swipe carousel (snap scroll) */}
      <div className="md:hidden overflow-hidden w-full">
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 pt-1 px-1 scrollbar-none no-scrollbar">
          {videos.map((video) => (
            <div
              key={video.id}
              className="w-[78vw] max-w-[270px] xs:w-[82vw] xs:max-w-[290px] shrink-0 snap-center"
            >
              <UGCVideoCard
                video={video}
                isMuted={unmutedVideoId !== video.id}
                onToggleMute={() => handleToggleSound(video.id)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Desktop & Tablet view: Exactly 3 UGC videos side by side */}
      <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-7 items-stretch">
        {videos.map((video) => (
          <UGCVideoCard
            key={video.id}
            video={video}
            isMuted={unmutedVideoId !== video.id}
            onToggleMute={() => handleToggleSound(video.id)}
          />
        ))}
      </div>

      {/* Mobile Swipe Guidance Dots */}
      <div className="flex md:hidden items-center justify-center gap-1.5 mt-2">
        {videos.map((v) => (
          <span
            key={v.id}
            className="h-1.5 w-6 rounded-full bg-purple-200"
            aria-hidden="true"
          />
        ))}
      </div>
    </div>
  );
};

export default UGCVideoShowcase;
