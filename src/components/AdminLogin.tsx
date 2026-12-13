import { useState } from 'react';
import { ArrowLeft, Crown, Eye, EyeOff, KeyRound, Lock, ShieldCheck, User } from 'lucide-react';

export function AdminLogin({
  onSuccess,
  onBack,
  onToast,
}: {
  onSuccess: () => void;
  onBack: () => void;
  onToast: (m: string) => void;
}) {
  const [staffId, setStaffId] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (staffId.trim().toUpperCase() === 'RCA-ADMIN' && password === 'royal2027') {
      setError('');
      setBusy(true);
      setTimeout(() => {
        setBusy(false);
        onSuccess();
        onToast('Welcome back, Proprietor. Dashboard unlocked.');
      }, 700);
    } else {
      setError('Invalid staff ID or password. Try the demo credentials below.');
    }
  };

  const useDemo = () => {
    setStaffId('RCA-ADMIN');
    setPassword('royal2027');
    setError('');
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
            <Crown width={24} height={24} />
          </span>
          <p className="mt-4 font-serif text-xl font-bold text-white">
            Staff & Administrator Access
          </p>
          <p className="mt-1 text-[11px] text-white/50">
            Royal Crest Academy • Restricted Area
          </p>
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/25 px-2.5 py-1 text-[9px] font-bold text-emerald-300 tracking-wide">
            <ShieldCheck width={11} height={11} /> 256-BIT SECURE LOGIN
          </span>
        </div>

        <form onSubmit={submit} className="px-7 pb-8 space-y-4">
          <div>
            <label className="text-[11px] font-bold uppercase tracking-wider text-white/60">
              Staff ID
            </label>
            <div className="relative mt-1.5">
              <User width={15} height={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                value={staffId}
                onChange={(e) => {
                  setStaffId(e.target.value);
                  setError('');
                }}
                placeholder="e.g. RCA-ADMIN"
                className="w-full rounded-xl border border-white/15 bg-white/5 pl-10 pr-4 py-3 text-[14px] text-white placeholder:text-white/30 outline-none transition-colors focus:border-gold-400/50 focus:ring-4 focus:ring-gold-400/10"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-bold uppercase tracking-wider text-white/60">
              Password
            </label>
            <div className="relative mt-1.5">
              <Lock width={15} height={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-white/15 bg-white/5 pl-10 pr-11 py-3 text-[14px] text-white placeholder:text-white/30 outline-none transition-colors focus:border-gold-400/50 focus:ring-4 focus:ring-gold-400/10"
              />
              <button
                type="button"
                onClick={() => setShowPw((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-white/40 hover:text-white transition-colors"
                aria-label={showPw ? 'Hide password' : 'Show password'}
              >
                {showPw ? <EyeOff width={15} height={15} /> : <Eye width={15} height={15} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="rounded-xl bg-red-500/15 border border-red-400/30 px-4 py-2.5 text-xs font-medium text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={!staffId.trim() || !password || busy}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 py-3.5 text-[13px] font-extrabold text-navy-950 shadow-lg shadow-gold-500/25 hover:from-gold-400 hover:to-gold-500 active:scale-[0.99] transition-all disabled:opacity-40"
          >
            <KeyRound width={15} height={15} /> {busy ? 'Verifying…' : 'Sign In to Dashboard'}
          </button>

          <button
            type="button"
            onClick={useDemo}
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 py-3 text-[13px] font-bold text-white/80 hover:bg-white/10 active:scale-[0.99] transition-all"
          >
            Use Demo Admin Credentials
          </button>

          <p className="text-center text-[10px] text-white/40 leading-relaxed">
            Demo credentials: Staff ID <span className="font-bold text-white/70">RCA-ADMIN</span> •
            Password <span className="font-bold text-white/70">royal2027</span>
          </p>
        </form>
      </div>
    </div>
  );
}
