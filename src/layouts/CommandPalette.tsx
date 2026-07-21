import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { NAV_ITEMS } from '@/router/navigation';
import { useAppStore } from '@/store';
import { useTranslation } from '@/hooks/useTranslation';
import { cn } from '@/lib/cn';
import { SearchIcon } from '@/icons';

/**
 * Cmd/Ctrl+K palette for jumping straight to a route by name. Scoped to
 * navigation for this stage — as feature engines land, they can register
 * their own actions (e.g. "New project", "Apply Tulip Bloom") into the
 * same list rather than this component growing bespoke cases per engine.
 */
export function CommandPalette() {
  const isOpen = useAppStore((state) => state.isCommandPaletteOpen);
  const setOpen = useAppStore((state) => state.setCommandPaletteOpen);
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return NAV_ITEMS.filter((item) => t(item.labelKey).toLowerCase().includes(normalized));
  }, [query, t]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      const frame = requestAnimationFrame(() => inputRef.current?.focus());
      return () => cancelAnimationFrame(frame);
    }
    return undefined;
  }, [isOpen]);

  const close = () => setOpen(false);

  const goTo = (path: string) => {
    navigate(path);
    close();
  };

  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
          <motion.div
            className="absolute inset-0 bg-ink-950/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t('commandPalette.label')}
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel relative z-10 w-full max-w-lg overflow-hidden rounded-panel"
            onKeyDown={(event) => {
              if (event.key === 'Escape') close();
              if (event.key === 'Enter') {
                const first = results[0];
                if (first) goTo(first.path);
              }
            }}
          >
            <div className="flex items-center gap-2 border-b border-[var(--color-border)] px-4 py-3">
              <SearchIcon className="h-4 w-4 shrink-0 text-[var(--color-text-secondary)]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t('commandPalette.placeholder')}
                className="w-full bg-transparent text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none"
              />
            </div>
            <ul role="listbox" className="max-h-80 overflow-y-auto p-2">
              {results.length === 0 ? (
                <li className="px-3 py-6 text-center text-sm text-[var(--color-text-secondary)]">
                  {t('commandPalette.noResults')}
                </li>
              ) : (
                results.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected="false"
                      onClick={() => goTo(item.path)}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-start text-sm',
                        'text-[var(--color-text-primary)] hover:bg-[var(--color-surface-sunken)]',
                      )}
                    >
                      <item.icon className="h-4 w-4 shrink-0 text-[var(--color-text-secondary)]" />
                      {t(item.labelKey)}
                    </button>
                  </li>
                ))
              )}
            </ul>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    modalRoot,
  );
}
