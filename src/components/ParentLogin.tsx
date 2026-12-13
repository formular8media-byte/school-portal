import { useState } from 'react';
import { ArrowLeft, Crown, GraduationCap, KeyRound, Sparkles, User } from 'lucide-react';

export function ParentLogin({
  onSuccess,
  onBack,
  onToast,
}: {
  onSuccess: (name: string) => void;
  onBack: () => void;
  onToast: (m: string) => void;
}) {
  const [surname, setSurname] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      if (surname.trim() && pin.trim().length >= 4) {
        onSuccess(surname.trim());
      } else {
        setError('Enter the family surname and the 4-digit portal PIN from the school office.');
      }
    }, 600);
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-navy-950 px-4 py-10">
      <div className="absolute -top-32 -right-32 w-[28rem] h-[28rem] rounded-full bg-gold-400/10 blur-3xl" />
      <div className="absolute bottom-0 -left-40 w-96 h-96 rounded-full bg-gold-400/5 blur-3xl" />

      <button
        onClick={onBack}
        className="absolute left-4 top-4 sm:left-6 sm:top-6 flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-[12px] font-bold text-white/80 hover:bg-white/10 hover:text-white transition-all"
      >
        <ArrowLeft width={14} height={14} /> Back to Website
      </button>

      <div className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] shadow-2xl backdrop-blur-xl">
        <div className="px-7 pt-8 pb-6 text-center">
          <span className="mx-auto grid place-items-center w-14 h-14 rounded-2xl bg-gold-400/15 border border-gold-400/30 text-gold-400">
            <GraduationCap width={24} height={24} />
          </span>
          <p className="mt-4 font-serif text-xl font-bold text-white">
            Parent / Student Portal
          </p>
          <p className="mt-1 text-[11px] text-white/50">
            Royal Crest Academy • Family Access
          </p>
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/25 px-2.5 py-1 text-[9px] font-bold text-emerald-300 tracking-wide">
            <Crown width={11} height={11} /> WELCOME BACK, CREST FAMILY
          </span>
        </div>

        <form onSubmit={submit} className="px-7 pb-8 space-y-4">
          <div>
            <label className="text-[11px] font-bold uppercase tracking-wider text-white/60">
              Family Surname
            </label>
            <div className="relative mt-1.5">
              <User width={15} height={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                value={surname}
                onChange={(e) => {
                  setSurname(e.target.value);
                  setError('');
                }}
                placeholder="e.g. Okafor"
                className="w-full rounded-xl border border-white/15 bg-white/5 pl-10 pr-4 py-3 text-[14px] text-white placeholder:text-white/30 outline-none transition-colors focus:border-gold-400/50 focus:ring-4 focus:ring-gold-400/10"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-bold uppercase tracking-wider text-white/60">
              Portal PIN
            </label>
            <div className="relative mt-1.5">
              <KeyRound width={15} height={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type="password"
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value.replace(/\D/g, '').slice(0, 4));
                  setError('');
                }}
                inputMode="numeric"
                placeholder="4-digit PIN"
                className="w-full rounded-xl border border-white/15 bg-white/5 pl-10 pr-4 py-3 text-[14px] tracking-[0.3em] text-white placeholder:tracking-normal placeholder:text-white/30 outline-none transition-colors focus:border-gold-400/50 focus:ring-4 focus:ring-gold-400/10"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-xl bg-red-500/15 border border-red-400/30 px-4 py-2.5 text-xs font-medium text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={!surname.trim() || pin.length < 4 || busy}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 py-3.5 text-[13px] font-extrabold text-navy-950 shadow-lg shadow-gold-500/25 hover:from-gold-400 hover:to-gold-500 active:scale-[0.99] transition-all disabled:opacity-40"
          >
            <KeyRound width={15} height={15} /> {busy ? 'Signing in…' : 'Sign In to Portal'}
          </button>

          <button
            type="button"
            onClick={() => {
              setSurname('Okafor');
              setPin('8842');
              setError('');
              onToast('Demo family credentials filled — tap Sign In.');
            }}
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 py-3 text-[13px] font-bold text-white/80 hover:bg-white/10 active:scale-[0.99] transition-all"
          >
            <Sparkles width={15} height={15} /> Use Demo Family Credentials
          </button>

          <button
            type="button"
            onClick={onBack}
            className="w-full text-center text-[11px] font-semibold text-white/50 hover:text-white transition-colors"
          >
            ← Back to the school website
          </button>
        </form>
      </div>
    </div>
  );
}
