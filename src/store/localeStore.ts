import { create } from 'zustand';
import type { LocaleCode, TextDirection } from '@/types';
import { SUPPORTED_LOCALES } from '@/types';
import { getDictionary, getPreferredLocale, storeLocale, translate } from '@/lib/i18n';

interface LocaleStore {
  locale: LocaleCode;
  direction: TextDirection;
  setLocale: (locale: LocaleCode) => void;
  /** Translate a dot-notation key against the active dictionary. */
  t: (key: string) => string;
}

function directionFor(locale: LocaleCode): TextDirection {
  return SUPPORTED_LOCALES.find((entry) => entry.code === locale)?.direction ?? 'ltr';
}

const initialLocale = getPreferredLocale();

export const useLocaleStore = create<LocaleStore>((set, get) => ({
  locale: initialLocale,
  direction: directionFor(initialLocale),
  setLocale: (locale) => {
    storeLocale(locale);
    set({ locale, direction: directionFor(locale) });
  },
  t: (key) => translate(getDictionary(get().locale), key),
}));
