import { en } from './en';
import { zh } from './zh';
import { ja } from './ja';
import { ko } from './ko';
import type { Translations } from './en';

export type Locale = 'en' | 'zh' | 'ja' | 'ko';

/** All supported locales with display metadata. Add new entries here when adding a language. */
export const LOCALES: { code: Locale; nativeName: string; flag: string }[] = [
  { code: 'en', nativeName: 'English', flag: '🇬🇧' },
  { code: 'zh', nativeName: '中文', flag: '🇨🇳' },
  { code: 'ja', nativeName: '日本語', flag: '🇯🇵' },
  { code: 'ko', nativeName: '한국어', flag: '🇰🇷' },
];

const translations: Record<Locale, Translations> = { en, zh, ja, ko };

export function useTranslations(locale: Locale): Translations {
  return translations[locale] ?? en;
}

export function getLocalePath(locale: Locale, path: string = ''): string {
  if (locale === 'en') return `/${path}`;
  return `/${locale}/${path}`;
}
