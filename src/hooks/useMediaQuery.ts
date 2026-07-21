import { useEffect, useState } from 'react';

/**
 * Subscribes to a media query and returns whether it currently matches.
 * Used for the breakpoint-aware layout logic (sidebar vs. bottom nav,
 * foldable/ultra-wide adjustments) instead of duplicating `window.innerWidth`
 * checks across components.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(() =>
    typeof window === 'undefined' ? false : window.matchMedia(query).matches,
  );

  useEffect(() => {
    const media = window.matchMedia(query);
    const handleChange = () => setMatches(media.matches);

    handleChange();
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, [query]);

  return matches;
}

/** Named breakpoints shared across the app, mirroring tailwind.config.ts. */
export const BREAKPOINTS = {
  mobile: '(max-width: 639px)',
  tablet: '(min-width: 640px) and (max-width: 1023px)',
  laptop: '(min-width: 1024px) and (max-width: 1535px)',
  ultrawide: '(min-width: 1536px)',
} as const;
