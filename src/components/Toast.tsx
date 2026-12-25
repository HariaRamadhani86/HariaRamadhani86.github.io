import { CheckIcon } from './Icons';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[100] flex items-center gap-2 rounded-lg bg-[#0F172A] px-4 py-3 text-sm font-medium text-white shadow-lg border border-white/10 animate-sheet-in"
    >
      <CheckIcon className="w-4 h-4 text-[#93C5FD] shrink-0" />
      <span>{message}</span>
    </div>
  );
}
