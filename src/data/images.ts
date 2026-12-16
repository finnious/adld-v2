import type { ImageMetadata } from 'astro';

// Every image copied from wp-content/uploads, keyed by its WordPress path (e.g. "2021/10/putting04.jpeg").
const all = import.meta.glob<{ default: ImageMetadata }>('../assets/uploads/**/*.{jpg,jpeg,png,webp}', {
  eager: true,
});

export function img(path: string): ImageMetadata {
  const hit = all[`../assets/uploads/${path}`];
  if (!hit) throw new Error(`Image not found in src/assets/uploads: ${path}`);
  return hit.default;
}
