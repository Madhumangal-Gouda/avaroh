"use client";

import ErrorFallback from "@/components/ui/ErrorFallback";
import "./globals.css";

export default function GlobalError({ error, reset }) {
  return (
    <html lang="en" data-theme="dark">
      <body>
        <ErrorFallback error={error} onRetry={reset} title="App error" />
      </body>
    </html>
  );
}
