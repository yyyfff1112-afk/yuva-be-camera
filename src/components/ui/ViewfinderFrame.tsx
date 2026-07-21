import { cn } from '@/lib/cn';

export interface ViewfinderFrameProps {
  /** Shows the accent color, used to indicate focus/active/success state. */
  active?: boolean;
  className?: string;
}

/**
 * The design system's signature structural motif: four corner brackets,
 * borrowed from a camera viewfinder / autofocus reticle. Used to frame
 * focused panels, the active capture mode, or a selected gallery item —
 * instead of a generic border or box-shadow ring, this ties every
 * "highlighted" state back to the fact that the product is a camera.
 *
 * Purely decorative — render it as an absolutely positioned overlay
 * inside a `relative` parent.
 */
export function ViewfinderFrame({ active = false, className }: ViewfinderFrameProps) {
  const strokeClass = active ? 'stroke-gold-500 dark:stroke-gold-400' : 'stroke-current';

  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0', className)}
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className={cn('h-full w-full opacity-70 transition-colors duration-300', strokeClass)}
      >
        {/* top-left */}
        <path d="M2,14 L2,2 L14,2" fill="none" strokeWidth="2.5" strokeLinecap="round" />
        {/* top-right */}
        <path d="M86,2 L98,2 L98,14" fill="none" strokeWidth="2.5" strokeLinecap="round" />
        {/* bottom-right */}
        <path d="M98,86 L98,98 L86,98" fill="none" strokeWidth="2.5" strokeLinecap="round" />
        {/* bottom-left */}
        <path d="M14,98 L2,98 L2,86" fill="none" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}
