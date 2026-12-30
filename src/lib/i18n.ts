export type Lang = 'gl' | 'es';

export type PageId =
  | 'home'
  | 'services'
  | 'method'
  | 'work'
  | 'about'
  | 'contact'
  | 'thanks'
  | 'legal'
  | 'privacy';

export const routes: Record<PageId, Record<Lang, string>> = {
  home: { gl: '/', es: '/es/' },
  services: { gl: '/que-facemos/', es: '/es/que-hacemos/' },
  method: { gl: '/como-traballamos-4c/', es: '/es/como-trabajamos-4c/' },
  work: { gl: '/traballos/', es: '/es/trabajos/' },
  about: { gl: '/quen-somos/', es: '/es/quienes-somos/' },
  contact: { gl: '/contacto/', es: '/es/contacto/' },
  thanks: { gl: '/grazas/', es: '/es/gracias/' },
  legal: { gl: '/aviso-legal/', es: '/es/aviso-legal/' },
  privacy: { gl: '/privacidade/', es: '/es/privacidad/' },
};

export const navPages: PageId[] = [
  'home',
  'services',
  'method',
  'work',
  'about',
  'contact',
];

export function otherLang(lang: Lang): Lang {
  return lang === 'gl' ? 'es' : 'gl';
}

export function href(page: PageId, lang: Lang): string {
  return routes[page][lang];
}

export function htmlLang(lang: Lang): string {
  return lang === 'gl' ? 'gl' : 'es-ES';
}

export function ogLocale(lang: Lang): string {
  return lang === 'gl' ? 'gl_ES' : 'es_ES';
}
