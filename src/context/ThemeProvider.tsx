import { useEffect, type PropsWithChildren } from 'react';
import { useThemeStore } from '@/store';
import { applyThemeToDocument, resolveTheme } from '@/lib/theme';

/**
 * Applies the resolved theme to <html> and keeps it in sync with OS-level
 * scheme changes when the user's preference is 'system'. Also arms the
 * CSS transition class one frame after mount, so the very first paint is
 * instant (no flash of transitioning colors) but every toggle afterward
 * animates smoothly.
 */
export function ThemeProvider({ children }: PropsWithChildren) {
  const mode = useThemeStore((state) => state.mode);
  const resolved = useThemeStore((state) => state.resolved);

  useEffect(() => {
    applyThemeToDocument(resolved);
  }, [resolved]);

  useEffect(() => {
    if (mode !== 'system') return undefined;

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      useThemeStore.setState({ resolved: resolveTheme('system') });
    };

    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, [mode]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      document.documentElement.classList.add('theme-transition');
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return <>{children}</>;
}
