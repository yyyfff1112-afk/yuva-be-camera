import { useLocaleStore } from '@/store';
import type { LocaleCode } from '@/types';
import { SUPPORTED_LOCALES } from '@/types';

/**
 * Convenience hook for components: `const { t, locale } = useTranslation()`.
 * Thin wrapper over localeStore so feature code never imports the store
 * directly — keeps a single seam if the i18n backend changes later.
 */
export function useTranslation() {
  const locale = useLocaleStore((state) => state.locale);
  const direction = useLocaleStore((state) => state.direction);
  const t = useLocaleStore((state) => state.t);
  const setLocale = useLocaleStore((state) => state.setLocale);

  return {
    t,
    locale,
    direction,
    setLocale,
    availableLocales: SUPPORTED_LOCALES,
  };
}

export type UseTranslationReturn = ReturnType<typeof useTranslation>;
export type { LocaleCode };
