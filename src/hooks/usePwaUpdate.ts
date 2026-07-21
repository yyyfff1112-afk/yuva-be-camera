import { useEffect } from 'react';
import { registerSW } from 'virtual:pwa-register';
import { useToastStore } from '@/store';
import { useTranslation } from '@/hooks/useTranslation';
import { isProduction } from '@/lib/env';

/**
 * Wires vite-plugin-pwa's service worker lifecycle into the app's own
 * toast queue instead of a separate PWA-specific UI: a new version ready
 * to install surfaces as a toast with a "Reload" action, and the
 * first-time "ready to work offline" confirmation surfaces as a single
 * info toast. Registration only runs in production builds — the service
 * worker isn't emitted in dev, and re-registering on every HMR reload
 * would be noise.
 */
export function usePwaUpdate(): void {
  const { t } = useTranslation();

  useEffect(() => {
    if (!isProduction) return undefined;

    const updateServiceWorker = registerSW({
      immediate: true,
      onNeedRefresh() {
        useToastStore.getState().push({
          variant: 'info',
          title: t('pwa.updateAvailable.title'),
          description: t('pwa.updateAvailable.description'),
          action: {
            label: t('pwa.updateAvailable.action'),
            onClick: () => {
              void updateServiceWorker(true);
            },
          },
        });
      },
      onOfflineReady() {
        useToastStore.getState().push({
          variant: 'success',
          title: t('pwa.offlineReady.title'),
          description: t('pwa.offlineReady.description'),
        });
      },
    });

    return undefined;
  }, [t]);
}
