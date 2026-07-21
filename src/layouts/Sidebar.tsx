import { NavLink } from 'react-router-dom';
import { NAV_ITEMS } from '@/router/navigation';
import { useAppStore } from '@/store';
import { useTranslation } from '@/hooks/useTranslation';
import { cn } from '@/lib/cn';
import { ChevronRightIcon } from '@/icons';
import { Tooltip } from '@/components/ui';

/**
 * Persistent desktop navigation rail. Collapses to icon-only (state lives
 * in appStore so it can be toggled from the header too) rather than
 * hiding — the sidebar is always the primary nav on laptop/ultrawide
 * viewports, with BottomNav taking over below that breakpoint instead of
 * this component disappearing.
 */
export function Sidebar() {
  const isCollapsed = useAppStore((state) => state.isSidebarCollapsed);
  const toggleSidebar = useAppStore((state) => state.toggleSidebar);
  const { t } = useTranslation();

  return (
    <aside
      className={cn(
        'glass-panel sticky top-[4.5rem] hidden h-[calc(100dvh-6rem)] shrink-0 flex-col gap-1 self-start rounded-panel p-3 transition-[width] duration-300 md:flex',
        isCollapsed ? 'w-[4.5rem]' : 'w-56',
      )}
    >
      <nav aria-label={t('nav.home')} className="flex flex-1 flex-col gap-1">
        {NAV_ITEMS.map((item) => (
          <Tooltip key={item.id} label={t(item.labelKey)} side="end">
            <NavLink
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors duration-200',
                  isActive
                    ? 'bg-gold-500/10 text-[var(--color-text-primary)]'
                    : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-sunken)] hover:text-[var(--color-text-primary)]',
                )
              }
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {isCollapsed ? null : <span className="truncate">{t(item.labelKey)}</span>}
            </NavLink>
          </Tooltip>
        ))}
      </nav>

      <button
        type="button"
        onClick={toggleSidebar}
        aria-label={t(isCollapsed ? 'nav.expandSidebar' : 'nav.collapseSidebar')}
        className="flex items-center justify-center rounded-md p-2 text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-sunken)] hover:text-[var(--color-text-primary)]"
      >
        <ChevronRightIcon className={cn('h-4 w-4 transition-transform', !isCollapsed && 'rotate-180')} />
      </button>
    </aside>
  );
}
