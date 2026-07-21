import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useToastStore, type ToastItem } from '@/store';
import { cn } from '@/lib/cn';
import type { NotificationVariant } from '@/types';

const variantClasses: Record<NotificationVariant, string> = {
  info: 'border-ink-300 dark:border-ink-600',
  success: 'border-success-500',
  warning: 'border-warning-500',
  error: 'border-danger-500',
};

function ToastCard({ toast }: { toast: ToastItem }) {
  const dismiss = useToastStore((state) => state.dismiss);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      role="status"
      className={cn(
        'glass-panel w-80 rounded-lg border-s-4 p-4',
        variantClasses[toast.variant],
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-[var(--color-text-primary)]">
            {toast.title}
          </p>
          {toast.description ? (
            <p className="mt-0.5 text-xs text-[var(--color-text-secondary)]">
              {toast.description}
            </p>
          ) : null}
          {toast.action ? (
            <button
              type="button"
              onClick={() => {
                toast.action?.onClick();
                dismiss(toast.id);
              }}
              className="mt-2 text-xs font-semibold text-gold-600 hover:text-gold-700 dark:text-gold-400 dark:hover:text-gold-300"
            >
              {toast.action.label}
            </button>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => dismiss(toast.id)}
          aria-label="Dismiss notification"
          className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
        >
          ×
        </button>
      </div>
    </motion.div>
  );
}

/**
 * Renders the live toast queue into #toast-root. Mount once near the
 * root of the app (see App.tsx) — individual features just call
 * `useToastStore.getState().push(...)`.
 */
export function ToastViewport() {
  const toasts = useToastStore((state) => state.toasts);
  const root = document.getElementById('toast-root');
  if (!root) return null;

  return createPortal(
    <div className="pointer-events-none fixed bottom-4 end-4 z-[60] flex flex-col gap-2">
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <div key={toast.id} className="pointer-events-auto">
            <ToastCard toast={toast} />
          </div>
        ))}
      </AnimatePresence>
    </div>,
    root,
  );
}
