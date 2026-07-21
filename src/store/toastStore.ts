import { create } from 'zustand';
import type { NotificationVariant } from '@/types';

export interface ToastItem {
  id: string;
  variant: NotificationVariant;
  title: string;
  description?: string;
  /** Optional single action rendered as a button on the toast (e.g. the
   * PWA "reload to update" prompt). Kept to one action to match the
   * compact toast layout — anything more complex belongs in a Dialog. */
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface ToastStore {
  toasts: ToastItem[];
  push: (toast: Omit<ToastItem, 'id'>) => void;
  dismiss: (id: string) => void;
}

/**
 * Minimal toast queue for the design-system primitive. This is
 * intentionally basic (no persistence, no grouping) — the full
 * Notification System (queue management, persistent notifications,
 * background task progress) is built out in the dedicated application
 * foundation pass; this store just gives Toast.tsx something real to
 * render against.
 */
export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  push: (toast) =>
    set((state) => ({
      toasts: [...state.toasts, { ...toast, id: crypto.randomUUID() }],
    })),
  dismiss: (id) =>
    set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) })),
}));
