import { NavLink } from 'react-router-dom';
import { PRIMARY_NAV_ITEMS } from '@/router/navigation';
import { useTranslation } from '@/hooks/useTranslation';
import { cn } from '@/lib/cn';

/**
 * Bottom tab bar shown below the `md` breakpoint, in place of the
 * Sidebar. Renders only the primary nav items (see navigation.ts) —
 * secondary destinations (Settings, Help, About, Projects) stay reachable
 * through the command palette and, once built, a "More" entry point.
 */
export function BottomNav() {
  const { t } = useTranslation();

  return (
    <nav
      aria-label={t('nav.home')}
      className="glass-panel fixed inset-x-4 bottom-4 z-40 flex items-center justify-around rounded-panel px-2 py-2 md:hidden"
    >
      {PRIMARY_NAV_ITEMS.map((item) => (
        <NavLink
          key={item.id}
          to={item.path}
          end={item.path === '/'}
          className={({ isActive }) =>
            cn(
              'flex flex-1 flex-col items-center gap-1 rounded-md py-1.5 text-[0.65rem] font-medium transition-colors duration-200',
              isActive
                ? 'text-[var(--color-text-primary)]'
                : 'text-[var(--color-text-secondary)]',
            )
          }
        >
          <item.icon className="h-5 w-5" />
          <span>{t(item.labelKey)}</span>
        </NavLink>
      ))}
    </nav>
  );
}
