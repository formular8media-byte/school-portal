import { useState } from 'react';
import { Award, Crown, Download, KeyRound, Lock, ShieldCheck, Sparkles } from 'lucide-react';
import { QRCode } from '@/components/QRCode';
import { DEMO_STUDENT, subjects } from '@/lib/data';

const average = Math.round(subjects.reduce((s, x) => s + x.score, 0) / subjects.length);

function Stamp() {
  return (
    <div className="relative grid place-items-center w-20 h-20 rounded-full border-[2.5px] border-navy-800/70 text-navy-900 rotate-[-12deg]">
      <div className="absolute inset-1 rounded-full border border-navy-800/40" />
      <div className="text-center leading-tight">
        <Crown width={14} height={14} className="mx-auto text-gold-600" />
        <p className="text-[7px] font-extrabold tracking-widest uppercase mt-0.5">Principal</p>
        <p className="text-[6.5px] font-semibold text-navy-700">Royal Crest Academy</p>
        <p className="text-[6px] text-slate-500 mt-0.5">Abuja • FCT</p>
      </div>
    </div>
  );
}

export function ReportCard({ onToast }: { onToast: (m: string) => void }) {
  const download = () =>
    onToast('Report card PDF prepared — check your downloads on a real device.');

  return (
    <div className="animate-pop space-y-3">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg shadow-navy-950/5">
        <div className="bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 px-5 py-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gold-400 font-semibold">
                Royal Crest Academy • Wuse II, Abuja
              </p>
              <p className="mt-0.5 text-lg font-serif font-bold text-white leading-tight">
                Terminal Report Card
              </p>
              <p className="text-[11px] text-white/50 mt-0.5">
                First Term • 2026/2027 Academic Session
              </p>
            </div>
            <QRCode value={`RCA|${DEMO_STUDENT.name}|${DEMO_STUDENT.klass}|TERM1`} size={56} />
          </div>
        </div>

        <div className="px-5 py-4 flex items-center justify-between border-b border-slate-100 bg-slate-50/60">
          <div>
            <p className="text-sm font-bold text-navy-950">{DEMO_STUDENT.name}</p>
            <p className="text-xs text-slate-500">
              {DEMO_STUDENT.klass} • ID {DEMO_STUDENT.id}
            </p>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
            <ShieldCheck width={12} height={12} /> PIN VERIFIED
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {subjects.map((s, i) => (
            <div key={s.subject} className="flex items-center gap-3 px-5 py-2.5">
              <span className="w-5 text-[10px] font-bold text-slate-300">{i + 1}</span>
              <span className="flex-1 text-[13px] font-medium text-slate-700">{s.subject}</span>
              <span className="w-10 text-right text-[13px] font-bold text-navy-950 tabular-nums">
                {s.score}
              </span>
              <span className="w-12 text-right">
                <span
                  className={`inline-grid place-items-center w-7 h-6 rounded-md text-[11px] font-extrabold ${
                    s.grade === 'A' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                  }`}
                >
                  {s.grade}
                </span>
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 px-5 py-4">
          <div className="rounded-xl bg-navy-950 px-4 py-3">
            <p className="text-[10px] uppercase tracking-wider text-white/50 font-semibold">
              Total Average
            </p>
            <p className="text-2xl font-extrabold text-gold-400">{average}%</p>
            <p className="text-[10px] text-emerald-300 font-medium">Grade: A (Excellent)</p>
          </div>
          <div className="rounded-xl border border-gold-300 bg-gold-50 px-4 py-3">
            <p className="text-[10px] uppercase tracking-wider text-gold-700 font-semibold">
              Class Position
            </p>
            <p className="text-2xl font-extrabold text-navy-950">3rd</p>
            <p className="text-[10px] text-slate-500 font-medium">out of 42 students</p>
          </div>
        </div>

        <div className="px-5 pb-5 flex items-end justify-between gap-4">
          <div className="flex-1 rounded-xl bg-slate-50 border border-slate-100 px-4 py-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
              <Award width={11} height={11} className="text-gold-600" /> Form Tutor's Remark
            </p>
            <p className="mt-1 text-[12px] italic text-slate-600 leading-relaxed">
              "An outstanding term. Chinedu is diligent, curious and a joy to teach. Keep soaring!"
            </p>
          </div>
          <Stamp />
        </div>
      </div>

      <button
        onClick={download}
        className="w-full flex items-center justify-center gap-2 rounded-xl bg-navy-900 py-3.5 text-[13px] font-bold text-white hover:bg-navy-800 active:scale-[0.99] transition-all"
      >
        <Download width={15} height={15} /> Download PDF
      </button>
    </div>
  );
}

export function ResultChecker({ onToast }: { onToast: (m: string) => void }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [unlocked, setUnlocked] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.trim() === DEMO_STUDENT.pin) {
      setError('');
      setUnlocked(true);
      onToast('Result unlocked — Term 1 report card loaded.');
    } else {
      setError('Invalid or expired result PIN. Check and try again.');
    }
  };

  const useDemoPin = () => {
    setPin(DEMO_STUDENT.pin);
    setError('');
    setUnlocked(true);
    onToast('Demo result PIN applied — Chinedu’s result unlocked.');
  };

  if (unlocked) return <ReportCard onToast={onToast} />;

  return (
    <div className="animate-pop">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg shadow-navy-950/5">
        <div className="bg-navy-950 px-5 py-5 text-center">
          <span className="mx-auto grid place-items-center w-12 h-12 rounded-xl bg-gold-400/15 text-gold-400">
            <Lock width={22} height={22} />
          </span>
          <p className="mt-3 text-lg font-serif font-bold text-white">Result Checker</p>
          <p className="text-[11px] text-white/50 mt-0.5">
            First Term • 2026/2027 — PIN required
          </p>
        </div>

        <form onSubmit={submit} className="p-5 space-y-4">
          <div>
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Student
            </label>
            <div className="mt-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-[13px] font-semibold text-slate-700">
              {DEMO_STUDENT.name} — {DEMO_STUDENT.klass}
            </div>
          </div>
          <div>
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Result PIN
            </label>
            <div className="relative mt-1.5">
              <KeyRound
                width={16}
                height={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value.replace(/\D/g, '').slice(0, 4));
                  setError('');
                }}
                inputMode="numeric"
                placeholder="Enter 4-digit PIN"
                className={`w-full rounded-xl border px-10 py-3 text-base font-bold tracking-[0.4em] placeholder:tracking-widest placeholder:font-medium placeholder:text-sm placeholder:text-slate-300 outline-none transition-colors ${
                  error
                    ? 'border-red-300 bg-red-50/50'
                    : 'border-slate-200 focus:border-navy-500 focus:ring-4 focus:ring-navy-500/10'
                }`}
              />
            </div>
            {error && <p className="mt-2 text-xs font-medium text-red-500">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-navy-900 py-3.5 text-[13px] font-bold text-white hover:bg-navy-800 active:scale-[0.99] transition-all disabled:opacity-40"
            disabled={pin.length < 4}
          >
            Check Result
          </button>

          <button
            type="button"
            onClick={useDemoPin}
            className="w-full flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gold-400 bg-gold-50 py-3 text-[13px] font-bold text-gold-800 hover:bg-gold-100 active:scale-[0.99] transition-all"
          >
            <Sparkles width={15} height={15} /> Use Demo Result PIN
          </button>
        </form>
      </div>
    </div>
  );
}
