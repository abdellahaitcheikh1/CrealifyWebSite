/**
 * Videos are large and not stored in git (see .gitignore).
 * - Local dev / same-host deploy: put MP4 files in public/videos and public/videos2.
 * - Hosted elsewhere (recommended: Cloudflare R2, Bunny, S3...): set
 *   VITE_VIDEO_BASE_URL=https://cdn.example.com  (files keep the same /videos/... path).
 */
const BASE = (import.meta.env.VITE_VIDEO_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? '';

export const videoUrl = (path: string): string => `${BASE}${path}`;
