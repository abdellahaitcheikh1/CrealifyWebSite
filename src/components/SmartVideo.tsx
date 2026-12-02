import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, RotateCcw, Play } from 'lucide-react';

interface SmartVideoProps {
  src: string;
  poster?: string;
  alt: string;
  soundOn: boolean;
  onToggleSound: () => void;
  className?: string;
}

/** Human-readable reason for a <video> failure (MediaError codes). */
const reasonFor = (code?: number) => {
  if (code === 4) return 'Fichier introuvable ou format non supporté (utilisez MP4 H.264 + AAC).';
  if (code === 3) return 'Fichier vidéo corrompu ou encodage non supporté.';
  if (code === 2) return 'Erreur réseau pendant le chargement.';
  return 'La vidéo n’a pas pu être lue.';
};

/**
 * Reliable 9:16 player:
 * lazy-loads near the viewport, plays only while visible, starts muted (browser policy),
 * keeps a poster photo until the first frame, and reports the real cause when a file fails.
 */
const SmartVideo: React.FC<SmartVideoProps> = ({ src, poster, alt, soundOn, onToggleSound, className = '' }) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setNear(true); }, { rootMargin: '400px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    const v = videoRef.current;
    if (!el || !v || !near) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near, attempt]);

  useEffect(() => { if (videoRef.current) videoRef.current.muted = !soundOn; }, [soundOn]);

  const retry = () => { setError(null); setReady(false); setAttempt((n) => n + 1); };

  return (
    <div ref={wrapRef} className={`relative overflow-hidden bg-night-3 ${className}`} style={{ aspectRatio: '9 / 16' }}>
      {poster && (
        <img src={poster} alt={alt} decoding="async" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${ready ? 'opacity-0' : 'opacity-100'}`} />
      )}

      {near && !error && (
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
          onPlaying={() => { setReady(true); setPaused(false); }}
          onPause={() => setPaused(true)}
          onError={(e) => {
            const code = e.currentTarget.error?.code;
            console.warn(`[Crealify] Vidéo non lisible: ${src} (code ${code})`);
            setError(reasonFor(code));
          }}
          onClick={(e) => { const v = e.currentTarget; if (v.paused) v.play().catch(() => {}); else v.pause(); }}
          className="absolute inset-0 h-full w-full cursor-pointer object-cover"
        />
      )}

      {ready && paused && !error && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/25">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-night shadow-xl"><Play size={22} fill="currentColor" className="ml-0.5" /></span>
        </div>
      )}

      {error && (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night via-night/85 to-transparent p-4 pt-14 text-white">
          <p className="text-[11px] leading-snug text-white/75">{error}</p>
          <button onClick={retry} className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-night hover:bg-violet-300">
            <RotateCcw size={12} /> Réessayer
          </button>
        </div>
      )}

      {ready && !error && (
        <button
          onClick={onToggleSound}
          aria-label={soundOn ? 'Couper le son' : 'Activer le son'}
          className={`absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition ${soundOn ? 'bg-violet text-white' : 'bg-black/45 text-white hover:bg-black/65'}`}
        >
          {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>
      )}
    </div>
  );
};

/** Phone bezel used around every video. */
export const Phone: React.FC<{ children: React.ReactNode; className?: string; glow?: string }> = ({ children, className = '', glow }) => (
  <div className={`relative rounded-[2.4rem] bg-[#0d0c14] p-[7px] ring-1 ring-white/15 shadow-[0_30px_60px_-20px_rgba(0,0,0,.65)] ${className}`} style={glow ? { boxShadow: `0 30px 70px -25px ${glow}, 0 0 0 1px rgb(255 255 255 / .12)` } : undefined}>
    <span aria-hidden="true" className="absolute left-1/2 top-[13px] z-20 h-[18px] w-[60px] -translate-x-1/2 rounded-full bg-black/80" />
    <div className="overflow-hidden rounded-[1.95rem]">{children}</div>
  </div>
);

export default SmartVideo;
