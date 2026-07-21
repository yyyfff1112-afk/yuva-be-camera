import type { LocaleCode, TranslationDictionary } from '@/types';
import en from '@/locales/en/common.json';
import ar from '@/locales/ar/common.json';

const dictionaries: Record<LocaleCode, TranslationDictionary> = { en, ar };

const STORAGE_KEY = 'yuva.locale';

export function getDictionary(locale: LocaleCode): TranslationDictionary {
  return dictionaries[locale];
}

/**
 * Resolves a dot-notation key ("nav.camera") against a dictionary.
 * Falls back to the key itself so missing strings are visibly obvious
 * during development instead of silently rendering blank.
 */
export function translate(dictionary: TranslationDictionary, key: string): string {
  const value = key
    .split('.')
    .reduce<TranslationDictionary | string | undefined>(
      (node, segment) =>
        typeof node === 'object' && node !== null ? node[segment] : undefined,
      dictionary,
    );

  return typeof value === 'string' ? value : key;
}

export function getStoredLocale(): LocaleCode | null {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored === 'en' || stored === 'ar' ? stored : null;
}

export function storeLocale(locale: LocaleCode): void {
  window.localStorage.setItem(STORAGE_KEY, locale);
}

export function getPreferredLocale(): LocaleCode {
  const stored = getStoredLocale();
  if (stored) return stored;

  const browserLang = window.navigator.language.slice(0, 2);
  return browserLang === 'ar' ? 'ar' : 'en';
}
