import { NavLink } from 'react-router-dom';
import { Drawer } from '@/components/ui';
import { NAV_ITEMS } from '@/router/navigation';
import { useTranslation } from '@/hooks/useTranslation';
import { cn } from '@/lib/cn';

export interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Full navigation list for small viewports, where BottomNav only has
 * room for the primary items. Also the mobile entry point to Legal,
 * which isn't part of NAV_ITEMS (it's a footer-tier link, not a nav
 * destination) but still needs to be reachable without a keyboard
 * shortcut.
 */
export function MobileNavDrawer({ open, onClose }: MobileNavDrawerProps) {
  const { t } = useTranslation();

  return (
    <Drawer open={open} onClose={onClose} side="end">
      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            end={item.path === '/'}
            onClick={onClose}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium',
                isActive
                  ? 'bg-gold-500/10 text-[var(--color-text-primary)]'
                  : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-sunken)]',
              )
            }
          >
            <item.icon className="h-5 w-5 shrink-0" />
            {t(item.labelKey)}
          </NavLink>
        ))}
        <NavLink
          to="/legal"
          onClick={onClose}
          className={({ isActive }) =>
            cn(
              'mt-2 rounded-md border-t border-[var(--color-border)] px-3 pt-4 text-sm font-medium',
              isActive
                ? 'text-[var(--color-text-primary)]'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
            )
          }
        >
          {t('legal.title')}
        </NavLink>
      </nav>
    </Drawer>
  );
}
