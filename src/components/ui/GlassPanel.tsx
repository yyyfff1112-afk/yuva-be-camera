import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export type GlassPanelProps = HTMLAttributes<HTMLDivElement>;

/**
 * The floating, translucent surface used for headers, quick-settings
 * panels, and camera overlays. Kept as its own primitive (rather than a
 * Card modifier) since it needs `backdrop-filter`, which Card's opaque
 * surface deliberately avoids.
 */
export const GlassPanel = forwardRef<HTMLDivElement, GlassPanelProps>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('glass-panel rounded-panel', className)}
      {...props}
    >
      {children}
    </div>
  ),
);

GlassPanel.displayName = 'GlassPanel';
