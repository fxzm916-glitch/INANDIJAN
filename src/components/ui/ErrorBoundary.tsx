import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    console.error('INANDIJAN render error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F7F4EC] text-[#171C19] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#DED9CD] rounded-2xl p-8 text-center space-y-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1B5E43]">
              INANDIJAN
            </p>
            <h1 className="font-display text-2xl font-semibold text-[#0F2E22]">
              Sahifani yuklashda kutilmagan xatolik yuz berdi
            </h1>
            <p className="text-sm text-[#5E6B63]">
              Sahifani qayta yuklash orqali platformadan foydalanishda davom etishingiz mumkin.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#0F2E22] text-[#FCFBF8] text-sm font-semibold hover:bg-[#1B5E43] transition-colors cursor-pointer"
            >
              Sahifani qayta yuklash
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
