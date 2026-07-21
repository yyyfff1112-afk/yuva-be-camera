import { isRouteErrorResponse, Link, useRouteError } from 'react-router-dom';
import { Button, Card, CardDescription, CardHeader, CardTitle } from '@/components/ui';
import { useTranslation } from '@/hooks/useTranslation';

/**
 * `errorElement` for the router. React Router only replaces the failing
 * part of the tree with this component (the rest of the shell — header,
 * nav — stays mounted and interactive), which is why this can stay
 * lightweight: it doesn't need to rebuild app chrome, just explain what
 * happened and offer a way out. The root `ErrorBoundary` in App.tsx
 * remains the last line of defense for errors that happen outside the
 * router entirely (e.g. a provider throwing during render).
 */
export function RouteErrorBoundary() {
  const error = useRouteError();
  const { t } = useTranslation();

  if (import.meta.env.DEV) {
    console.error('[RouteErrorBoundary]', error);
  }

  const status = isRouteErrorResponse(error) ? error.status : null;

  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-24 text-center">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>{status ? `${status}` : t('errors.genericTitle')}</CardTitle>
          <CardDescription>{t('errors.genericBody')}</CardDescription>
        </CardHeader>
        <div className="flex justify-center gap-2">
          <Button variant="secondary" onClick={() => window.location.reload()}>
            {t('actions.retry')}
          </Button>
          <Link to="/">
            <Button variant="primary">{t('nav.home')}</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
