import { AnimatePresence, motion } from 'framer-motion';
import { WifiOffIcon } from '@/icons';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { useTranslation } from '@/hooks/useTranslation';

/**
 * Fixed, non-blocking banner that appears whenever `navigator.onLine`
 * reports the app is offline. This is distinct from `public/offline.html`
 * (the service worker's full-page navigate fallback for a hard reload
 * with no cached shell) — this banner covers the common case of losing
 * connectivity mid-session, while the SPA shell itself is still cached
 * and running.
 */
export function OfflineBanner() {
  const isOnline = useOnlineStatus();
  const { t } = useTranslation();

  return (
    <AnimatePresence>
      {!isOnline ? (
        <motion.div
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -16, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          role="status"
          className="glass-panel fixed inset-x-4 top-4 z-[70] mx-auto flex max-w-md items-center gap-2.5 rounded-md border-s-4 border-warning-500 px-4 py-2.5"
        >
          <WifiOffIcon className="h-4 w-4 shrink-0 text-warning-500" />
          <div>
            <p className="text-sm font-semibold text-[var(--color-text-primary)]">
              {t('errors.offlineTitle')}
            </p>
            <p className="text-xs text-[var(--color-text-secondary)]">
              {t('errors.offlineBody')}
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
