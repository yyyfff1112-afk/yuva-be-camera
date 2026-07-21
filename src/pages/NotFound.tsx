import { Link } from 'react-router-dom';
import { Button } from '@/components/ui';

export function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 py-24 text-center">
      <h1 className="font-display text-3xl text-[var(--color-text-primary)]">404</h1>
      <p className="text-[var(--color-text-secondary)]">This page doesn't exist yet.</p>
      <Link to="/">
        <Button variant="secondary">Back home</Button>
      </Link>
    </div>
  );
}
