import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { ThemeProvider } from '@/context/ThemeProvider';
import { I18nProvider } from '@/context/I18nProvider';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { ToastViewport } from '@/components/ui';
import { AppRouter } from '@/router';
import { usePwaUpdate } from '@/hooks/usePwaUpdate';

function GlobalErrorFallback() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-2 bg-[var(--color-surface)] p-6 text-center">
      <h1 className="font-display text-2xl text-[var(--color-text-primary)]">
        Something went wrong
      </h1>
      <p className="text-sm text-[var(--color-text-secondary)]">
        Try reloading the page.
      </p>
    </div>
  );
}

export function App() {
  usePwaUpdate();

  return (
    <ErrorBoundary fallback={<GlobalErrorFallback />}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <I18nProvider>
            <AppRouter />
            <ToastViewport />
          </I18nProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
