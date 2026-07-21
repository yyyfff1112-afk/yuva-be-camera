import { useRef, useState, type ReactElement, type ReactNode, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { useDismissableLayer } from '@/hooks/useDismissableLayer';

export interface DropdownItem {
  key: string;
  label: ReactNode;
  onSelect: () => void;
  destructive?: boolean;
  disabled?: boolean;
}

export interface DropdownProps {
  trigger: ReactElement;
  items: DropdownItem[];
  align?: 'start' | 'end';
}

export function Dropdown({ trigger, items, align = 'start' }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useDismissableLayer(containerRef, open, () => setOpen(false));

  const handleTriggerClick = (event: MouseEvent<HTMLElement>) => {
    const onClick = (trigger.props as { onClick?: (event: MouseEvent<HTMLElement>) => void }).onClick;
    onClick?.(event);
    setOpen((prev) => !prev);
  };

  const triggerEl = (
    <span aria-haspopup="menu" aria-expanded={open} onClick={handleTriggerClick}>
      {trigger}
    </span>
  );

  return (
    <div ref={containerRef} className="relative inline-block">
      {triggerEl}
      <AnimatePresence>
        {open ? (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -4, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className={cn(
              'glass-panel absolute z-50 mt-2 min-w-[10rem] rounded-md p-1',
              align === 'end' ? 'end-0' : 'start-0',
            )}
          >
            {items.map((item) => (
              <button
                key={item.key}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                onClick={() => {
                  item.onSelect();
                  setOpen(false);
                }}
                className={cn(
                  'flex w-full items-center rounded-sm px-3 py-2 text-start text-sm',
                  'text-[var(--color-text-primary)] hover:bg-[var(--color-surface-sunken)]',
                  'disabled:pointer-events-none disabled:opacity-40',
                  item.destructive && 'text-danger-500 hover:text-danger-600',
                )}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
