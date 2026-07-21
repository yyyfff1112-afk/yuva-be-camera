import type { ReactNode } from 'react';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui';
import { cn } from '@/lib/cn';
import { useTheme } from '@/hooks/useTheme';
import { useTranslation } from '@/hooks/useTranslation';
import type { ThemeMode } from '@/types';
import { SUPPORTED_LOCALES } from '@/types';

const THEME_MODES: readonly ThemeMode[] = ['light', 'dark', 'system'];

function OptionButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      onClick={onClick}
      className={cn(
        'flex-1 rounded-md border px-3 py-2 text-sm font-medium transition-colors duration-200',
        active
          ? 'border-gold-500 bg-gold-500/10 text-[var(--color-text-primary)]'
          : 'border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
      )}
    >
      {children}
    </button>
  );
}

/**
 * The one settings surface that's genuinely functional in this stage: it
 * reads and writes the existing theme/locale stores directly, since that
 * state (and its persistence) already exists. Feature-specific settings
 * (capture defaults, export presets, storage/cloud sync...) are added
 * alongside the engines that own them rather than stubbed here.
 */
export function SettingsPage() {
  const { mode, setMode } = useTheme();
  const { t, locale, setLocale } = useTranslation();

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-6 py-12">
      <h1 className="font-display text-3xl text-[var(--color-text-primary)]">
        {t('nav.settings')}
      </h1>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t('settings.appearance.title')}</CardTitle>
          <CardDescription>{t('settings.appearance.description')}</CardDescription>
        </CardHeader>
        <div role="radiogroup" aria-label={t('settings.appearance.title')} className="flex gap-2">
          {THEME_MODES.map((themeMode) => (
            <OptionButton
              key={themeMode}
              active={mode === themeMode}
              onClick={() => setMode(themeMode)}
            >
              {t(`theme.${themeMode}`)}
            </OptionButton>
          ))}
        </div>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t('language.label')}</CardTitle>
          <CardDescription>{t('settings.language.description')}</CardDescription>
        </CardHeader>
        <div role="radiogroup" aria-label={t('language.label')} className="flex gap-2">
          {SUPPORTED_LOCALES.map((entry) => (
            <OptionButton
              key={entry.code}
              active={locale === entry.code}
              onClick={() => setLocale(entry.code)}
            >
              {entry.nativeLabel}
            </OptionButton>
          ))}
        </div>
      </Card>
    </div>
  );
}
