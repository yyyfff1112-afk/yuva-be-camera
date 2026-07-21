import type { ComponentType } from 'react';
import type { IconProps } from '@/icons';

/** A single entry in the app's primary navigation (sidebar / bottom nav /
 * command palette all render from this same list). */
export interface NavItem {
  id: string;
  path: string;
  /** Dot-notation key into the translation dictionary, e.g. "nav.camera". */
  labelKey: string;
  icon: ComponentType<IconProps>;
  /** Hidden from the visible nav chrome but still reachable by route and
   * searchable in the command palette (e.g. Help, About, Legal). */
  secondary?: boolean;
}
