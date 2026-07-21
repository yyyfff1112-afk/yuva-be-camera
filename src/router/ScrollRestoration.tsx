import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Restores scroll position to the top on every route change. A future
 * pass can extend this with per-route scroll memory (e.g. returning to a
 * gallery scroll offset) — kept simple for the foundation stage.
 */
export function ScrollRestoration() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return null;
}
