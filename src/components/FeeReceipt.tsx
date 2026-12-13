import { BadgeCheck, Calendar, Download, Landmark } from 'lucide-react';
import { QRCode } from '@/components/QRCode';
import { FEES, FEES_TOTAL, formatNaira } from '@/lib/data';

export type Receipt = {
  student: string;
  klass: string;
  reference: string;
  method: string;
  timestamp: Date;
};

export function FeeReceipt({ receipt, onDownload }: { receipt: Receipt; onDownload: () => void }) {
  const ts = receipt.timestamp.toLocaleString('en-NG', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="animate-pop overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg shadow-navy-950/5">
      <div className="bg-navy-950 px-5 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="grid place-items-center w-9 h-9 rounded-lg bg-gold-400/15 text-gold-400">
            <Landmark width={17} height={17} />
          </span>
          <div>
            <p className="text-[13px] font-bold text-white leading-tight">Royal Crest Academy</p>
            <p className="text-[10px] text-white/50">Official Fee Receipt • 2026/2027</p>
          </div>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-1 text-[10px] font-bold text-emerald-300 tracking-wide">
          <BadgeCheck width={12} height={12} /> VERIFIED PAID
        </span>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2.5 text-[13px]">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">Receipt No.</p>
              <p className="font-bold text-navy-950 font-mono text-[12.5px]">{receipt.reference}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">Student</p>
              <p className="font-semibold text-slate-800">
                {receipt.student} <span className="text-slate-400 font-normal">• {receipt.klass}</span>
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-slate-500 text-xs">
              <Calendar width={12} height={12} /> {ts}
            </div>
          </div>
          <div className="text-center shrink-0">
            <QRCode value={`${receipt.reference}|${receipt.student}|${FEES_TOTAL}|PAID`} size={84} />
            <p className="mt-1 text-[9px] text-slate-400 font-medium">Scan to verify</p>
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-slate-50 border border-slate-100 divide-y divide-slate-100">
          {[
            ['Tuition Fee', FEES.tuition],
            ['ICT & Laboratory', FEES.ictLab],
            ['School Bus Service', FEES.bus],
          ].map(([label, amount]) => (
            <div key={label as string} className="flex items-center justify-between px-4 py-2.5 text-[13px]">
              <span className="text-slate-500">{label}</span>
              <span className="font-semibold text-slate-800">{formatNaira(amount as number)}</span>
            </div>
          ))}
          <div className="flex items-center justify-between px-4 py-3 bg-navy-950 rounded-b-xl">
            <span className="text-[11px] uppercase tracking-wider text-white/60 font-semibold">
              Total Paid • {receipt.method}
            </span>
            <span className="text-lg font-extrabold text-gold-400">{formatNaira(FEES_TOTAL)}</span>
          </div>
        </div>

        <button
          onClick={onDownload}
          className="mt-4 w-full flex items-center justify-center gap-2 rounded-xl bg-navy-900 py-3 text-[13px] font-bold text-white hover:bg-navy-800 active:scale-[0.99] transition-all"
        >
          <Download width={15} height={15} /> Download PDF Receipt
        </button>
        <p className="mt-2.5 text-center text-[10px] text-slate-400">
          Receipt generated instantly. Zero fake alerts — verified on the school ledger.
        </p>
      </div>
    </div>
  );
}
