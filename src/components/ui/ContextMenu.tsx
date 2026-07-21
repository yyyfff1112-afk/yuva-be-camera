import { useRef, useState, type MouseEvent, type PropsWithChildren } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { useDismissableLayer } from '@/hooks/useDismissableLayer';
import type { DropdownItem } from './Dropdown';

export interface ContextMenuProps extends PropsWithChildren {
  items: DropdownItem[];
}

/**
 * Wraps any element and replaces the native browser context menu with the
 * app's own menu, positioned at the cursor. Used for gallery items, layers,
 * and other "right click for actions" surfaces in later stages.
 */
export function ContextMenu({ items, children }: ContextMenuProps) {
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useDismissableLayer(menuRef, position !== null, () => setPosition(null));

  const handleContextMenu = (event: MouseEvent) => {
    event.preventDefault();
    setPosition({ x: event.clientX, y: event.clientY });
  };

  const root = document.getElementById('modal-root');

  return (
    <>
      <div onContextMenu={handleContextMenu}>{children}</div>
      {root
        ? createPortal(
            <AnimatePresence>
              {position ? (
                <motion.div
                  ref={menuRef}
                  role="menu"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  style={{ top: position.y, left: position.x }}
                  className="glass-panel fixed z-50 min-w-[10rem] rounded-md p-1"
                >
                  {items.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      role="menuitem"
                      disabled={item.disabled}
                      onClick={() => {
                        item.onSelect();
                        setPosition(null);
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
            </AnimatePresence>,
            root,
          )
        : null}
    </>
  );
}
