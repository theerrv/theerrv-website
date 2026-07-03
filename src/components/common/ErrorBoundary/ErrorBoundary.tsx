/**
 * ErrorBoundary
 * -------------
 * Purpose:
 *   Catches render-time errors anywhere below it and shows a friendly fallback
 *   instead of a blank white screen. Wraps the whole app in `providers.tsx`.
 *
 * Props:
 *   - children: the protected subtree.
 *   - fallback?: optional custom fallback node.
 *
 * Responsibilities:
 *   - Implement React's class-based error boundary contract (only class
 *     components can be boundaries).
 *   - Offer a recovery action (reload).
 *
 * Developer notes:
 *   - `componentDidCatch` is the hook to forward errors to an external service
 *     (Sentry/LogRocket) in a future Analytics phase.
 */
import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  public state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    // Future extension: report to an error-tracking service here.
    // e.g. reportError(error, info)
    void error;
    void info;
  }

  private handleReload = (): void => {
    window.location.reload();
  };

  public render(): ReactNode {
    if (!this.state.hasError) return this.props.children;
    if (this.props.fallback) return this.props.fallback;

    return (
      <div
        role="alert"
        className="flex min-h-screen flex-col items-center justify-center gap-6 bg-surface px-6 text-center"
      >
        <h1 className="text-3xl font-bold text-ink">Something went wrong</h1>
        <p className="max-w-md text-ink-500">
          An unexpected error occurred. Please reload the page — if the problem
          persists, contact our team.
        </p>
        <button
          type="button"
          onClick={this.handleReload}
          className="rounded-full bg-primary-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-700"
        >
          Reload page
        </button>
      </div>
    );
  }
}
