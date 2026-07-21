import { useTranslation } from '@/hooks/useTranslation';

/**
 * Standard a11y affordance: invisible until focused, lets keyboard users
 * jump past the header/sidebar straight to route content. Targets
 * `#main-content`, which RootLayout assigns to its <main>.
 */
export function SkipLink() {
  const { t } = useTranslation();

  return (
    <a
      href="#main-content"
      className="fixed start-4 top-4 z-[80] -translate-y-24 rounded-md bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-text-primary)] shadow-glass-dark transition-transform duration-150 focus:translate-y-0"
    >
      {t('a11y.skipToContent')}
    </a>
  );
}
