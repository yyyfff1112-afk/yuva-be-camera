import { useEffect, type PropsWithChildren } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/cn';

export interface DrawerProps extends PropsWithChildren {
  open: boolean;
  onClose: () => void;
  side?: 'start' | 'end' | 'bottom';
  className?: string;
}

const sideVariants = {
  start: {
    hidden: { x: '-100%' },
    visible: { x: 0 },
    classes: 'inset-y-0 start-0 h-full w-full max-w-sm',
  },
  end: {
    hidden: { x: '100%' },
    visible: { x: 0 },
    classes: 'inset-y-0 end-0 h-full w-full max-w-sm',
  },
  bottom: {
    hidden: { y: '100%' },
    visible: { y: 0 },
    classes: 'inset-x-0 bottom-0 max-h-[85vh] w-full rounded-t-panel',
  },
} as const;

/**
 * Slide-in surface used for the mobile navigation drawer, quick settings,
 * and the future filter/layer panels. `side="start"/"end"` are logical
 * (not left/right) so the drawer flips correctly under RTL automatically.
 */
export function Drawer({ open, onClose, side = 'end', className, children }: DrawerProps) {
  const variant = sideVariants[side];

  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-50">
          <motion.div
            className="absolute inset-0 bg-ink-950/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={variant.hidden}
            animate={variant.visible}
            exit={variant.hidden}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'glass-panel absolute overflow-y-auto p-6',
              variant.classes,
              className,
            )}
          >
            {children}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    modalRoot,
  );
}
