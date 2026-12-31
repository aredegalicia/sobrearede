import { gl, type Copy } from '../content/gl';
import { es } from '../content/es';
import type { Lang } from './i18n';

export function getCopy(lang: Lang): Copy {
  return lang === 'es' ? es : gl;
}
