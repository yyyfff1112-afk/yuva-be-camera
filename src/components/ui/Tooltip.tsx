import { useId, useState, type FocusEvent, type MouseEvent, type PropsWithChildren, type ReactElement } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/cn';

export interface TooltipProps extends PropsWithChildren {
  label: string;
  side?: 'top' | 'bottom' | 'start' | 'end';
  children: ReactElement;
}

const sideClasses: Record<NonNullable<TooltipProps['side']>, string> = {
  top: 'bottom-full mb-2 start-1/2 -translate-x-1/2',
  bottom: 'top-full mt-2 start-1/2 -translate-x-1/2',
  start: 'end-full me-2 top-1/2 -translate-y-1/2',
  end: 'start-full ms-2 top-1/2 -translate-y-1/2',
};

/**
 * Wraps a single interactive child and shows a small label on hover or
 * keyboard focus. Clones the child to attach aria-describedby and the
 * hover/focus handlers, so callers keep full control of the trigger
 * element itself (a Button, an icon, etc).
 */
export function Tooltip({ label, side = 'top', children }: TooltipProps) {
  const [visible, setVisible] = useState(false);
  const id = useId();

  const handleMouseEnter = (event: MouseEvent<HTMLElement>) => {
    const onMouseEnter = (children.props as { onMouseEnter?: (event: MouseEvent<HTMLElement>) => void }).onMouseEnter;
    onMouseEnter?.(event);
    setVisible(true);
  };

  const handleMouseLeave = (event: MouseEvent<HTMLElement>) => {
    const onMouseLeave = (children.props as { onMouseLeave?: (event: MouseEvent<HTMLElement>) => void }).onMouseLeave;
    onMouseLeave?.(event);
    setVisible(false);
  };

  const handleFocus = (event: FocusEvent<HTMLElement>) => {
    const onFocus = (children.props as { onFocus?: (event: FocusEvent<HTMLElement>) => void }).onFocus;
    onFocus?.(event);
    setVisible(true);
  };

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    const onBlur = (children.props as { onBlur?: (event: FocusEvent<HTMLElement>) => void }).onBlur;
    onBlur?.(event);
    setVisible(false);
  };

  const trigger = (
    <span
      aria-describedby={id}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      {children}
    </span>
  );

  return (
    <span className="relative inline-flex">
      {trigger}
      <AnimatePresence>
        {visible ? (
          <motion.span
            id={id}
            role="tooltip"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className={cn(
              'pointer-events-none absolute z-50 whitespace-nowrap rounded-sm bg-ink-950 px-2 py-1',
              'text-xs text-paper-50 shadow-glass-dark dark:bg-paper-100 dark:text-ink-950',
              sideClasses[side],
            )}
          >
            {label}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </span>
  );
}
