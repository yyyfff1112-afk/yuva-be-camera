import {
  AboutIcon,
  CameraIcon,
  EditorIcon,
  FiltersIcon,
  GalleryIcon,
  HelpIcon,
  HomeIcon,
  ProjectsIcon,
  SettingsIcon,
} from '@/icons';
import type { NavItem } from '@/types';

/**
 * Primary navigation, in display order. Sidebar (desktop) and BottomNav
 * (mobile) both render from this list instead of hardcoding their own
 * item sets, so adding a route here is enough to surface it everywhere.
 * `secondary` items are omitted from the compact nav chrome (bottom nav /
 * collapsed sidebar) but stay reachable via the sidebar's "more" group and
 * the command palette.
 */
export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'home', path: '/', labelKey: 'nav.home', icon: HomeIcon },
  { id: 'camera', path: '/camera', labelKey: 'nav.camera', icon: CameraIcon },
  { id: 'gallery', path: '/gallery', labelKey: 'nav.gallery', icon: GalleryIcon },
  { id: 'editor', path: '/editor', labelKey: 'nav.editor', icon: EditorIcon },
  { id: 'filters', path: '/filters', labelKey: 'nav.filters', icon: FiltersIcon },
  {
    id: 'projects',
    path: '/projects',
    labelKey: 'nav.projects',
    icon: ProjectsIcon,
    secondary: true,
  },
  {
    id: 'settings',
    path: '/settings',
    labelKey: 'nav.settings',
    icon: SettingsIcon,
    secondary: true,
  },
  { id: 'help', path: '/help', labelKey: 'nav.help', icon: HelpIcon, secondary: true },
  { id: 'about', path: '/about', labelKey: 'nav.about', icon: AboutIcon, secondary: true },
] as const;

/** The subset shown in compact chrome (bottom nav, collapsed sidebar rail). */
export const PRIMARY_NAV_ITEMS: readonly NavItem[] = NAV_ITEMS.filter(
  (item) => !item.secondary,
);
