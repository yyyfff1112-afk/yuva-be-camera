import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GlassPanel, Tooltip, Logo } from '@/components/ui';
import { useAppStore } from '@/store';
import { useTheme } from '@/hooks/useTheme';
import { useTranslation } from '@/hooks/useTranslation';
import { cn } from '@/lib/cn';
import { MenuIcon, MoonIcon, SearchIcon, SunIcon } from '@/icons';
import { MobileNavDrawer } from './MobileNavDrawer';

/**
 * Sticky top bar. Owns the two pieces of shell state that need to be
 * reachable from anywhere (theme, locale) plus the command palette
 * trigger and, on small viewports, the hamburger that opens
 * MobileNavDrawer for the nav items BottomNav doesn't have room for.
 */
export function AppHeader() {
  const { resolved, setMode } = useTheme();
  const { t, locale, setLocale } = useTranslation();
  const setCommandPaletteOpen = useAppStore((state) => state.setCommandPaletteOpen);
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <header>
        <GlassPanel className="sticky top-4 z-30 mx-4 mt-4 flex items-center justify-between gap-3 px-5 py-3">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Logo size="sm" className="h-7 w-7" />
            <span className="font-display text-lg text-[var(--color-text-primary)]">
              {t('app.shortName')}
            </span>
          </Link>

          <div className="flex items-center gap-1.5">
            <Tooltip label={t('commandPalette.label')}>
              <button
                type="button"
                onClick={() => setCommandPaletteOpen(true)}
                className={cn(
                  'hidden items-center gap-2 rounded-md border border-[var(--color-border)] px-3 py-1.5 text-xs text-[var(--color-text-secondary)] sm:flex',
                  'hover:text-[var(--color-text-primary)]',
                )}
              >
                <SearchIcon className="h-3.5 w-3.5" />
                {t('commandPalette.placeholder')}
                <kbd className="rounded-xs border border-[var(--color-border)] px-1 font-mono text-[0.65rem]">
                  ⌘K
                </kbd>
              </button>
            </Tooltip>

            <Tooltip label={locale === 'en' ? 'العربية' : 'English'}>
              <button
                type="button"
                onClick={() => setLocale(locale === 'en' ? 'ar' : 'en')}
                className="rounded-sm px-2 py-1.5 text-xs font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              >
                {locale === 'en' ? 'AR' : 'EN'}
              </button>
            </Tooltip>

            <Tooltip label={resolved === 'dark' ? t('theme.light') : t('theme.dark')}>
              <button
                type="button"
                onClick={() => setMode(resolved === 'dark' ? 'light' : 'dark')}
                aria-label={resolved === 'dark' ? t('theme.light') : t('theme.dark')}
                className="rounded-sm p-1.5 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              >
                {resolved === 'dark' ? (
                  <SunIcon className="h-4 w-4" />
                ) : (
                  <MoonIcon className="h-4 w-4" />
                )}
              </button>
            </Tooltip>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={t('nav.home')}
              className="rounded-sm p-1.5 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] md:hidden"
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>
        </GlassPanel>
      </header>

      <MobileNavDrawer open={isDrawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
