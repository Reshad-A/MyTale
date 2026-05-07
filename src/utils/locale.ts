import type { Locale } from '../types/content';

export const localeLabels: Record<Locale, string> = {
  en: 'English',
  fr: 'Francais',
  ar: 'العربية',
  fa: 'فارسی',
};

export const supportedLocales: Locale[] = ['en', 'fr', 'ar', 'fa'];

export function isRtlLocale(locale: Locale): boolean {
  return locale === 'ar' || locale === 'fa';
}

export function normalizeLocale(value?: string): Locale {
  if (value && supportedLocales.includes(value as Locale)) {
    return value as Locale;
  }

  return 'en';
}
