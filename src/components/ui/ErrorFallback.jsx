"use client";

/**
 * Shared fallback UI for ErrorBoundary and Next.js error.js routes.
 * @param {{ error?: Error; onRetry: () => void; title?: string }} props
 */
export default function ErrorFallback({ error, onRetry, title = "Something went wrong" }) {
  const message = error?.message?.trim();
  const isDev = process.env.NODE_ENV === "development";

  return (
    <div className="error-fallback" role="alert">
      <div className="error-fallback-card card">
        <div className="error-fallback-icon" aria-hidden="true">
          📚
        </div>
        <h1 className="error-fallback-title">{title}</h1>
        <p className="error-fallback-desc">
          The app hit a snag. Your progress is saved on this device — try again or reload.
        </p>
        {isDev && message && (
          <pre className="error-fallback-detail">{message}</pre>
        )}
        <div className="error-fallback-actions">
          <button type="button" className="btn btn-primary" onClick={onRetry}>
            Try again
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => window.location.reload()}
          >
            Reload app
          </button>
        </div>
      </div>
    </div>
  );
}
