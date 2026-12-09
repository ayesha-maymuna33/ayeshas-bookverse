import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#FBF8F3] px-6 text-[#1F1A24]">
          <div className="max-w-md rounded-xl border border-[#E4DDD3] bg-white p-8 text-center">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9E2A4B]">
              Notice
            </p>
            <h1 className="font-editorial mt-2 text-2xl font-medium">
              Something interrupted the reading room.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#5E5466]">
              Please refresh the page to reconnect to Ayesha&apos;s BookVerse.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex h-10 items-center rounded-md bg-[#9E2A4B] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#7E1F3A]"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
