import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merges conditional class names and resolves conflicting Tailwind
 * utilities (e.g. `p-2` vs `p-4`) in favor of the last one supplied.
 * Every component in the design system builds its `className` prop
 * through this helper so consumers can safely override styles.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
