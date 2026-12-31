import type { ImageMetadata } from 'astro';

const modules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/muimenta/*.jpg',
  { eager: true },
);

const byFile = new Map<string, ImageMetadata>();

for (const [path, mod] of Object.entries(modules)) {
  const file = path.split('/').pop();
  if (file) byFile.set(file, mod.default);
}

export function muimentaPhoto(file: string): ImageMetadata {
  const image = byFile.get(file);
  if (!image) {
    throw new Error(`Falta a foto de Muimenta: ${file}`);
  }
  return image;
}

export function photosForSlide(slide: string): string[] {
  const prefix = `diapo${slide}_`;
  return [...byFile.keys()].filter((file) => file.startsWith(prefix)).sort();
}

const cameraName =
  /^(IMG|P\d|PHOTO|DSC|[0-9a-f]{8}|\d{10,}|65A)/i;

export function captionFromFile(file: string, fallback = ''): string {
  const base = file.replace(/\.[^.]+$/, '');
  const rest = base.replace(/^diapo\d+_\d+_/, '');
  if (!rest || cameraName.test(rest) || /^[0-9a-f_]+$/i.test(rest)) {
    return fallback;
  }
  const cleaned = rest.replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
  if (/inauguracion muimenta centrosocial/i.test(cleaned) && file.startsWith('diapo06_')) {
    return fallback;
  }
  return cleaned;
}
