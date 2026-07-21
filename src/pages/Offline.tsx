import { Link } from 'react-router-dom';
import { WifiOffIcon } from '@/icons';
import { Button } from '@/components/ui';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { useTranslation } from '@/hooks/useTranslation';

/**
 * Reachable at /offline — a real in-app destination for when a link is
 * followed while disconnected (as opposed to `public/offline.html`, which
 * only serves a full page load that has no cached shell at all). Once
 * connectivity returns, the primary action re-enables automatically.
 */
export function OfflinePage() {
  const isOnline = useOnlineStatus();
  const { t } = useTranslation();

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 py-24 text-center">
      <WifiOffIcon className="h-10 w-10 text-[var(--color-text-secondary)]" />
      <h1 className="font-display text-3xl text-[var(--color-text-primary)]">
        {t('errors.offlineTitle')}
      </h1>
      <p className="max-w-sm text-[var(--color-text-secondary)]">{t('errors.offlineBody')}</p>
      <Link to="/">
        <Button variant="secondary" disabled={!isOnline}>
          {t('nav.home')}
        </Button>
      </Link>
    </div>
  );
}
