import { useEffect, useState } from 'react';
import { Banknote, CreditCard, Loader2, Lock, Smartphone, X } from 'lucide-react';
import { formatNaira } from '@/lib/data';

type Method = 'Card' | 'Bank Transfer' | 'USSD';

const METHODS: { id: Method; label: string; hint: string; icon: typeof CreditCard }[] = [
  { id: 'Card', label: 'Card', hint: 'Visa, Mastercard, Verve', icon: CreditCard },
  { id: 'Bank Transfer', label: 'Bank Transfer', hint: 'One-time account number', icon: Banknote },
  { id: 'USSD', label: 'USSD', hint: 'Dial from your phone', icon: Smartphone },
];

export function PaystackModal({
  amount,
  email,
  onClose,
  onSuccess,
}: {
  amount: number;
  email: string;
  onClose: () => void;
  onSuccess: (method: Method) => void;
}) {
  const [method, setMethod] = useState<Method | null>(null);
  const [phase, setPhase] = useState<'choose' | 'processing' | 'done'>('choose');

  useEffect(() => {
    if (phase !== 'processing') return;
    const t = setTimeout(() => setPhase('done'), 1000);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'done') return;
    const t = setTimeout(() => {
      onSuccess(method ?? 'Card');
    }, 900);
    return () => clearTimeout(t);
  }, [phase, method, onSuccess]);

  return (
    <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center animate-fade">
      <button
        aria-label="Close checkout"
        onClick={onClose}
        className="absolute inset-0 bg-navy-950/70 backdrop-blur-[2px] cursor-default"
      />
      <div className="relative w-full sm:max-w-sm rounded-t-3xl sm:rounded-2xl bg-white shadow-2xl overflow-hidden animate-slide-up sm:animate-pop">
        {/* Header */}
        <div className="bg-[#011b33] text-white px-5 py-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-widest uppercase text-[#09a5db]">
                <Lock width={11} height={11} /> Paystack Checkout
              </div>
              <p className="mt-1.5 text-2xl font-bold tracking-tight">{formatNaira(amount)}</p>
              <p className="text-[11px] text-white/60">{email}</p>
            </div>
            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-white/60 hover:bg-white/10 hover:text-white transition-colors"
              aria-label="Close"
            >
              <X width={18} height={18} />
            </button>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[10px] text-emerald-300/90 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Secured by Paystack • PCI DSS compliant
          </div>
        </div>

        {phase === 'choose' && (
          <div className="p-4 space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-1 pb-1">
              Choose payment method
            </p>
            {METHODS.map(({ id, label, hint, icon: Icon }) => (
              <button
                key={id}
                onClick={() => {
                  setMethod(id);
                  setPhase('processing');
                }}
                className="w-full flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3.5 text-left hover:border-[#09a5db] hover:bg-[#09a5db]/5 active:scale-[0.99] transition-all group"
              >
                <span className="grid place-items-center w-9 h-9 rounded-lg bg-slate-100 text-slate-500 group-hover:bg-[#09a5db]/10 group-hover:text-[#09a5db] transition-colors">
                  <Icon width={18} height={18} />
                </span>
                <span className="flex-1">
                  <span className="block text-sm font-semibold text-slate-800">{label}</span>
                  <span className="block text-xs text-slate-400">{hint}</span>
                </span>
              </button>
            ))}
          </div>
        )}

        {phase === 'processing' && (
          <div className="p-10 flex flex-col items-center text-center">
            <Loader2 width={34} height={34} className="text-[#09a5db] animate-spin" />
            <p className="mt-4 text-sm font-semibold text-slate-700">
              Processing {method} payment…
            </p>
            <p className="mt-1 text-xs text-slate-400">Confirming with your bank</p>
          </div>
        )}

        {phase === 'done' && (
          <div className="p-10 flex flex-col items-center text-center">
            <span className="grid place-items-center w-14 h-14 rounded-full bg-emerald-100">
              <svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </span>
            <p className="mt-4 text-sm font-bold text-emerald-600">Payment Successful</p>
            <p className="mt-1 text-xs text-slate-400">Generating receipt…</p>
          </div>
        )}

        <div className="border-t border-slate-100 px-5 py-3 flex items-center justify-center gap-1.5 text-[10px] text-slate-400">
          <Lock width={10} height={10} /> 256-bit SSL encrypted • Demo simulation — no real money moves
        </div>
      </div>
    </div>
  );
}
