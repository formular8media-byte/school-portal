import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';

export function Toast({ message, onDone }: { message: string; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3200);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className="fixed inset-x-0 top-3 z-[90] flex justify-center px-4">
      <div className="animate-toast flex items-center gap-2.5 rounded-xl bg-navy-950/95 text-white pl-3.5 pr-2.5 py-2.5 shadow-xl shadow-navy-950/30 border border-white/10 max-w-sm">
        <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0" width={18} height={18} />
        <p className="text-[13px] font-medium leading-snug">{message}</p>
        <button
          onClick={onDone}
          className="ml-1 rounded-lg p-1.5 text-white/60 hover:bg-white/10 hover:text-white transition-colors"
          aria-label="Dismiss"
        >
          <X width={14} height={14} />
        </button>
      </div>
    </div>
  );
}

export function useToast() {
  const [toast, setToast] = useState<string | null>(null);
  return {
    toast,
    showToast: setToast,
    toastNode: toast ? <Toast message={toast} onDone={() => setToast(null)} /> : null,
  };
}
