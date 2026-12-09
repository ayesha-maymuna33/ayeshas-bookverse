interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <div
      aria-live="polite"
      className={`pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-md bg-[#1F1A24] px-4 py-2.5 text-xs font-medium text-[#FBF8F3] shadow-lg transition-opacity duration-200 ${
        message ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {message ?? ''}
    </div>
  );
}
