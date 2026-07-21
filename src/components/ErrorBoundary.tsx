import { Component, type ErrorInfo, type PropsWithChildren, type ReactNode } from 'react';

interface ErrorBoundaryProps extends PropsWithChildren {
  fallback: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Root-level safety net so a rendering error never blanks the whole app.
 * This catches errors that happen outside the router entirely (e.g. a
 * context provider throwing during render, before RouterProvider even
 * mounts). Errors thrown by a route's own render/loader are instead
 * caught by `RouteErrorBoundary` (see src/router/RouteErrorBoundary.tsx),
 * which can show a retry/home affordance without tearing down the rest
 * of the app shell — this component is intentionally the last resort.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('[ErrorBoundary] Unhandled render error:', error, info.componentStack);
  }

  override render(): ReactNode {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}
