import { cn } from '@/lib/cn';
import logoSvg from '@/assets/branding/logo.svg';

export interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Official YUVA BE Camera logo component.
 * Displays the logo with optional sizing. The logo file is located at
 * src/assets/branding/logo.svg
 */
export function Logo({ className, size = 'md' }: LogoProps) {
  const sizeMap = {
    sm: 'h-6 w-6',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  };

  return (
    <img
      src={logoSvg}
      alt="YUVA Camera"
      className={cn(sizeMap[size], 'flex-shrink-0', className)}
    />
  );
}

/**
 * Logo with app name for the header branding.
 */
export function LogoWithName({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Logo size="sm" />
      <span className="font-display text-lg text-[var(--color-text-primary)]">
        YUVA Camera
      </span>
    </div>
  );
}
