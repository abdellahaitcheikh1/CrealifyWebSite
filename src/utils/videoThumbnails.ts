/**
 * In-memory cache to prevent re-extracting frames for the same video.
 */
const thumbnailCache = new Map<string, string>();

/**
 * Extracts a real frame directly from an MP4 video file using an offscreen video element + canvas.
 * - Does NOT download the full video (uses preload="metadata" and seeks to seekTime).
 * - Generates a 9:16 high-quality JPEG poster data URL.
 * - Handles errors gracefully and cleans up all DOM/media resources immediately.
 */
export function extractVideoFrame(
  videoSrc: string,
  seekTime: number = 0.5
): Promise<string> {
  if (thumbnailCache.has(videoSrc)) {
    return Promise.resolve(thumbnailCache.get(videoSrc)!);
  }

  return new Promise((resolve) => {
    if (typeof window === 'undefined') {
      resolve('');
      return;
    }

    const video = document.createElement('video');
    video.src = videoSrc;
    video.crossOrigin = 'anonymous';
    video.muted = true;
    video.playsInline = true;
    video.preload = 'metadata';

    let resolved = false;

    const cleanup = () => {
      if (resolved) return;
      resolved = true;
      video.pause();
      video.removeAttribute('src');
      video.load();
      video.remove();
    };

    // Safety timeout: if seeking takes longer than 2.5s, resolve gracefully
    const timer = setTimeout(() => {
      cleanup();
      resolve('');
    }, 2500);

    video.onloadedmetadata = () => {
      const dur = video.duration || 1;
      video.currentTime = Math.min(seekTime, dur > 0.5 ? 0.5 : dur / 2);
    };

    video.onseeked = () => {
      clearTimeout(timer);
      try {
        const width = video.videoWidth || 360;
        const height = video.videoHeight || 640;
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(video, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
          thumbnailCache.set(videoSrc, dataUrl);
          cleanup();
          resolve(dataUrl);
          return;
        }
      } catch {
        // Silently continue to fallback
      }
      cleanup();
      resolve('');
    };

    video.onerror = () => {
      clearTimeout(timer);
      cleanup();
      resolve('');
    };
  });
}

