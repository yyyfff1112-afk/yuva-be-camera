import { useEffect, type PropsWithChildren } from 'react';
import { useLocaleStore } from '@/store';

/**
 * Keeps <html lang> and <html dir> in sync with the active locale so
 * every native browser behavior (spellcheck, text selection, form
 * controls) and every CSS logical-property rule follows the same
 * direction as the rest of the UI — no per-component RTL branching.
 */
export function I18nProvider({ children }: PropsWithChildren) {
  const locale = useLocaleStore((state) => state.locale);
  const direction = useLocaleStore((state) => state.direction);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = direction;
  }, [locale, direction]);

  return <>{children}</>;
}
