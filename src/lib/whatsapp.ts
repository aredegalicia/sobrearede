import { site } from '../content/site';
import type { Lang } from './i18n';

const prefill: Record<Lang, string> = {
  gl: 'Ola, escribo desde sobrearede.com',
  es: 'Hola, te escribo desde sobrearede.com',
};

export function whatsappHref(lang: Lang): string {
  const text = encodeURIComponent(prefill[lang]);
  return `https://wa.me/${site.whatsapp}?text=${text}`;
}
