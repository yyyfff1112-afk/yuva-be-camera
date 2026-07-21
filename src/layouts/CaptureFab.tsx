import { Link, useLocation } from 'react-router-dom';
import { CameraIcon } from '@/icons';
import { useTranslation } from '@/hooks/useTranslation';

/**
 * A camera app's single most important action deserves a thumb-reach
 * shortcut regardless of which route you're currently on. Hidden on the
 * Camera route itself (no point offering a shortcut to where you already
 * are) and on desktop, where the sidebar's Camera entry is already
 * always visible.
 */
export function CaptureFab() {
  const { pathname } = useLocation();
  const { t } = useTranslation();

  if (pathname === '/camera') return null;

  return (
    <Link
      to="/camera"
      aria-label={t('nav.camera')}
      className="fixed bottom-24 end-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gold-600 text-ink-950 shadow-gold-glow transition-transform duration-200 hover:scale-105 active:scale-95 dark:bg-gold-400 md:hidden"
    >
      <CameraIcon className="h-6 w-6" />
    </Link>
  );
}
