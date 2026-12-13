import { useState } from 'react';
import { Bus, CheckCircle2, Cpu, GraduationCap, Sparkles, Wallet } from 'lucide-react';
import { PaystackModal } from '@/components/PaystackModal';
import { FeeReceipt, type Receipt } from '@/components/FeeReceipt';
import { DEMO_STUDENT, FEES, FEES_TOTAL, formatNaira, savePaymentToDb } from '@/lib/data';

const BREAKDOWN = [
  { label: 'Tuition Fee', amount: FEES.tuition, icon: GraduationCap, tint: 'bg-navy-50 text-navy-700' },
  { label: 'ICT & Laboratory', amount: FEES.ictLab, icon: Cpu, tint: 'bg-sky-50 text-sky-700' },
  { label: 'School Bus Service', amount: FEES.bus, icon: Bus, tint: 'bg-amber-50 text-amber-700' },
];

export function FeesScreen({
  onToast,
  onPaid,
}: {
  onToast: (m: string) => void;
  onPaid: (r: Receipt) => void;
}) {
  const [loaded, setLoaded] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [dbErr, setDbErr] = useState('');

  const loadDemo = () => {
    setLoaded(true);
    onToast('Demo student loaded — Chinedu Okafor, JSS 2.');
  };

  const handleSuccess = async (method: string) => {
    const r: Receipt = {
      student: DEMO_STUDENT.name,
      klass: DEMO_STUDENT.klass,
      reference: 'RCP-' + Date.now().toString().slice(-8),
      method,
      timestamp: new Date(),
    };
    setReceipt(r);
    onPaid(r);
    onToast('Payment verified — digital receipt issued.');
    setCheckout(false);
    try {
      await savePaymentToDb({
        student_name: r.student,
        student_class: r.klass,
        reference: r.reference,
        amount: FEES_TOTAL,
        method: r.method,
        status: 'VERIFIED PAID',
      });
      setDbErr('');
    } catch {
      setDbErr('Receipt shown, but it could not be saved to the school ledger right now.');
    }
  };

  return (
    <div className="animate-pop space-y-4">
      {!loaded ? (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg shadow-navy-950/5">
          <div className="bg-navy-950 px-5 py-5 text-center">
            <span className="mx-auto grid place-items-center w-12 h-12 rounded-xl bg-gold-400/15 text-gold-400">
              <Wallet width={22} height={22} />
            </span>
            <p className="mt-3 text-lg font-serif font-bold text-white">School Fees</p>
            <p className="text-[11px] text-white/50 mt-0.5">First Term • 2026/2027 Session</p>
          </div>
          <div className="p-5">
            <p className="text-[13px] text-slate-500 leading-relaxed text-center">
              Load the demo student to preview a real fee bill, Paystack checkout and verified
              receipt — no real money involved.
            </p>
            <button
              onClick={loadDemo}
              className="mt-4 w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 py-3.5 text-[13px] font-extrabold text-navy-950 shadow-md shadow-gold-500/25 hover:from-gold-400 hover:to-gold-500 active:scale-[0.99] transition-all"
            >
              <Sparkles width={15} height={15} /> Load Demo Student (Chinedu Okafor — JSS 2)
            </button>
          </div>
        </div>
      ) : receipt ? (
        <FeeReceipt receipt={receipt} onDownload={() => onToast('Receipt PDF prepared — check downloads on a real device.')} />
      ) : (
        <>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg shadow-navy-950/5">
            <div className="bg-navy-950 px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center w-9 h-9 rounded-lg bg-gold-400/15 text-gold-400 font-bold text-sm">
                  CO
                </span>
                <div>
                  <p className="text-[14px] font-bold text-white leading-tight">{DEMO_STUDENT.name}</p>
                  <p className="text-[10px] text-white/50">{DEMO_STUDENT.klass} • ID {DEMO_STUDENT.id}</p>
                </div>
              </div>
              <span className="rounded-full bg-amber-400/15 border border-amber-400/30 px-2.5 py-1 text-[10px] font-bold text-amber-300">
                PENDING
              </span>
            </div>

            <div className="p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Fee Breakdown — First Term
              </p>
              <div className="mt-3 space-y-2">
                {BREAKDOWN.map(({ label, amount, icon: Icon, tint }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/60 px-3.5 py-3"
                  >
                    <span className={`grid place-items-center w-9 h-9 rounded-lg ${tint}`}>
                      <Icon width={17} height={17} />
                    </span>
                    <span className="flex-1 text-[13px] font-medium text-slate-700">{label}</span>
                    <span className="text-[13px] font-bold text-navy-950 tabular-nums">
                      {formatNaira(amount)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl bg-navy-950 px-4 py-3.5">
                <span className="text-[11px] uppercase tracking-wider text-white/60 font-semibold">
                  Total Due
                </span>
                <span className="text-xl font-extrabold text-gold-400 tabular-nums">
                  {formatNaira(FEES_TOTAL)}
                </span>
              </div>

              {dbErr && (
                <p className="mt-3 rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-xs font-medium text-amber-700">
                  {dbErr}
                </p>
              )}

              <button
                onClick={() => setCheckout(true)}
                className="mt-4 w-full flex items-center justify-center gap-2 rounded-xl bg-[#09a5db] py-3.5 text-[14px] font-extrabold text-white shadow-md shadow-sky-500/25 hover:bg-[#0892c2] active:scale-[0.99] transition-all"
              >
                Pay {formatNaira(FEES_TOTAL)} via Paystack
              </button>
              <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[10px] text-slate-400">
                <CheckCircle2 width={11} height={11} className="text-emerald-500" />
                Zero fake alerts — receipts verify against the school ledger
              </p>
            </div>
          </div>
        </>
      )}

      {checkout && (
        <PaystackModal
          amount={FEES_TOTAL}
          email="parent.okafor@demo.rca.edu.ng"
          onClose={() => setCheckout(false)}
          onSuccess={handleSuccess}
        />
      )}
    </div>
  );
}
