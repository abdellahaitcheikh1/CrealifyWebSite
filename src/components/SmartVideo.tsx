import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, RotateCcw } from 'lucide-react';

interface SmartVideoProps {
  src: string;
  poster?: string;
  alt: string;
  /** Sound on/off is controlled by the parent so only one video speaks at a time. */
  soundOn: boolean;
  onToggleSound: () => void;
  className?: string;
}

/**
 * Reliable 9:16 video:
 * - plays only while on screen (saves bandwidth + battery, fixes iOS/Safari autoplay stalls)
 * - lazy: nothing is fetched until the card is near the viewport
 * - always muted-autoplay first (browser policy), sound only after a user click
 * - poster photo stays visible while loading and when the file fails, with a retry button
 */
const SmartVideo: React.FC<SmartVideoProps> = ({ src, poster, alt, soundOn, onToggleSound, className = '' }) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  // Start loading slightly before the card scrolls into view
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting || near), { rootMargin: '300px' });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Play / pause based on real visibility
  useEffect(() => {
    const el = wrapRef.current;
    const v = videoRef.current;
    if (!el || !v || !near) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near, attempt]);

  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = !soundOn;
  }, [soundOn]);

  const retry = () => {
    setFailed(false);
    setReady(false);
    setAttempt((n) => n + 1);
  };

  return (
    <div ref={wrapRef} className={`relative overflow-hidden bg-ink ${className}`} style={{ aspectRatio: '9 / 16' }}>
      {poster && (
        <img
          src={poster}
          alt={alt}
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${ready ? 'opacity-0' : 'opacity-100'}`}
        />
      )}

      {near && !failed && (
        <video
          key={attempt}
          ref={videoRef}
          src={src}
          muted={!soundOn}
          loop
          playsInline
          preload="auto"
          aria-label={alt}
          onLoadedData={() => setReady(true)}
          onPlaying={() => setReady(true)}
          onError={() => setFailed(true)}
          onClick={(e) => {
            const v = e.currentTarget;
            if (v.paused) v.play().catch(() => {});
            else v.pause();
          }}
          className="absolute inset-0 h-full w-full cursor-pointer object-cover"
        />
      )}

      {failed && (
        <div className="absolute inset-0 flex flex-col items-end justify-end bg-gradient-to-t from-ink/90 via-ink/30 to-transparent p-3">
          <button
            onClick={retry}
            className="inline-flex items-center gap-1.5 border-2 border-ink bg-lemon px-3 py-1.5 text-xs font-bold text-ink"
          >
            <RotateCcw size={12} /> Vidéo indisponible · Réessayer
          </button>
        </div>
      )}

      {ready && !failed && (
        <button
          onClick={onToggleSound}
          aria-label={soundOn ? 'Couper le son' : 'Activer le son'}
          className={`absolute right-2.5 top-2.5 z-10 flex h-9 w-9 items-center justify-center border-2 border-ink transition-colors ${
            soundOn ? 'bg-lemon text-ink' : 'bg-paper text-ink hover:bg-lemon'
          }`}
        >
          {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>
      )}
    </div>
  );
};

export default SmartVideo;
