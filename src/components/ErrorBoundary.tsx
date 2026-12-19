import React from 'react';
import { BRAND_ASSETS } from '@/config/site';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error('AVIAN 2K27 UI Error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-obsidian text-ivory flex flex-col items-center justify-center px-6 text-center space-y-5">
          <img
            src={BRAND_ASSETS.avianCrest}
            alt="AVIAN 2K27"
            className="h-20 w-20 object-contain"
          />
          <h1 className="font-heading text-xl font-bold text-champagne uppercase tracking-[0.03em]">
            AVIAN 2K27 — Reload Required
          </h1>
          <p className="max-w-md text-sm text-ivory-muted">
            Something interrupted this page on your browser. Tap below to reload cleanly.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="bg-gold-metallic px-6 py-3 font-heading text-xs font-bold tracking-[0.09em] text-obsidian uppercase rounded-xs cursor-pointer"
          >
            Reload AVIAN 2K27
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
