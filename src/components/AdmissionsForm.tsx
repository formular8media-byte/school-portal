import { useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  ChevronDown,
  MessageCircle,
  PartyPopper,
  Sparkles,
} from 'lucide-react';
import { APPLICATION_FEE, formatNaira, nextReference, saveApplicationToDb } from '@/lib/data';

const CLASSES = ['Nursery 2', 'Primary 4', 'JSS 1', 'SS 1'];

export type Application = {
  reference: string;
  studentName: string;
  klass: string;
};

export function AdmissionsForm({
  onBack,
  onToast,
  onSubmitted,
}: {
  onBack: () => void;
  onToast: (m: string) => void;
  onSubmitted: (app: Application) => void;
}) {
  const [form, setForm] = useState({
    studentName: '',
    klass: '',
    parentName: '',
    whatsapp: '',
    previousSchool: '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<Application | null>(null);
  const [paid, setPaid] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const valid =
    form.studentName.trim() && form.klass && form.parentName.trim() && form.whatsapp.trim().length >= 7;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid || saving) return;
    setSaving(true);
    setError('');
    const reference = nextReference();
    try {
      await saveApplicationToDb({
        student_name: form.studentName.trim(),
        class_applying: form.klass,
        parent_name: form.parentName.trim(),
        whatsapp: form.whatsapp.trim(),
        previous_school: form.previousSchool.trim(),
        reference,
        status: 'Under Review',
      });
      onSubmitted({ reference, studentName: form.studentName.trim(), klass: form.klass });
      setResult({ reference, studentName: form.studentName.trim(), klass: form.klass });
    } catch {
      setError('Could not save your application. Please check your connection and try again.');
    } finally {
      setSaving(false);
    }
  };

  const payFee = () => {
    setPaid(true);
    onToast('Application fee of ' + formatNaira(APPLICATION_FEE) + ' received — receipt sent to WhatsApp.');
  };

  if (result) {
    return (
      <div className="animate-pop space-y-3">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg shadow-navy-950/5">
          <div className="relative bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 px-5 py-6 text-center overflow-hidden">
            <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-gold-400/10" />
            <span className="mx-auto grid place-items-center w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-400/30">
              <PartyPopper width={20} height={20} className="text-emerald-300" />
            </span>
            <p className="mt-3 text-lg font-serif font-bold text-white">Application Received</p>
            <p className="text-[11px] text-white/50 mt-0.5">Admission Reference Card</p>
          </div>

          <div className="p-5">
            <div className="rounded-2xl border-2 border-dashed border-gold-300 bg-gold-50/60 p-5 text-center">
              <p className="text-[10px] uppercase tracking-[0.2em] text-gold-700 font-bold">
                Royal Crest Academy • January 2027 Entry
              </p>
              <p className="mt-2 font-mono text-2xl font-extrabold text-navy-950 tracking-tight">
                {result.reference}
              </p>
              <p className="mt-1.5 text-[13px] font-semibold text-slate-700">
                {result.studentName} — {result.klass}
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-amber-100 border border-amber-300 px-3 py-1 text-[11px] font-bold text-amber-700">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                Status: Under Review
              </span>
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-slate-50 border border-slate-100 px-4 py-3">
              <BadgeCheck width={16} height={16} className="text-navy-600 shrink-0 mt-0.5" />
              <p className="text-[12px] text-slate-600 leading-relaxed">
                Keep this reference safe. Our admissions office will reach you on WhatsApp within
                48 hours with your entrance assessment date.
              </p>
            </div>

            {paid ? (
              <div className="mt-4 flex items-center gap-2.5 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3.5">
                <BadgeCheck width={18} height={18} className="text-emerald-600 shrink-0" />
                <p className="text-[13px] font-bold text-emerald-700">
                  Application Fee Paid — {formatNaira(APPLICATION_FEE)}
                </p>
              </div>
            ) : (
              <button
                onClick={payFee}
                className="mt-4 w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 py-3.5 text-[13px] font-extrabold text-navy-950 shadow-md shadow-gold-500/25 hover:from-gold-400 hover:to-gold-500 active:scale-[0.99] transition-all"
              >
                Pay {formatNaira(APPLICATION_FEE)} Application Fee
              </button>
            )}

            <button
              onClick={onBack}
              className="mt-3 w-full rounded-xl border border-slate-200 py-3 text-[13px] font-semibold text-slate-600 hover:bg-slate-50 active:scale-[0.99] transition-all"
            >
              Done — Back to Portal
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-pop">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg shadow-navy-950/5">
        <div className="flex items-center gap-3 bg-navy-950 px-5 py-4">
          <button
            onClick={onBack}
            className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-white transition-colors"
            aria-label="Back"
          >
            <ArrowLeft width={18} height={18} />
          </button>
          <div>
            <p className="text-[15px] font-bold text-white leading-tight">January 2027 Admissions</p>
            <p className="text-[10px] text-white/50">Application takes about 2 minutes</p>
          </div>
        </div>

        <form onSubmit={submit} className="p-5 space-y-4">
          <Field label="Student's Full Name">
            <input
              value={form.studentName}
              onChange={set('studentName')}
              placeholder="e.g. Tunde Bakare"
              className={inputCls}
            />
          </Field>

          <Field label="Class Applying For">
            <div className="relative">
              <select value={form.klass} onChange={set('klass')} className={inputCls + ' appearance-none pr-10 ' + (form.klass ? '' : 'text-slate-400')}>
                <option value="" disabled>
                  Select a class
                </option>
                {CLASSES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <ChevronDown width={16} height={16} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            </div>
          </Field>

          <div className="grid grid-cols-1 gap-4">
            <Field label="Parent / Guardian Name">
              <input
                value={form.parentName}
                onChange={set('parentName')}
                placeholder="e.g. Mrs. Kemi Bakare"
                className={inputCls}
              />
            </Field>
            <Field label="WhatsApp Number">
              <input
                value={form.whatsapp}
                onChange={set('whatsapp')}
                inputMode="tel"
                placeholder="0803 000 0000"
                className={inputCls}
              />
            </Field>
            <Field label="Previous School (optional)">
              <input
                value={form.previousSchool}
                onChange={set('previousSchool')}
                placeholder="e.g. Little Angels School, Gwarinpa"
                className={inputCls}
              />
            </Field>
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={!valid || saving}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-navy-900 py-3.5 text-[13px] font-bold text-white hover:bg-navy-800 active:scale-[0.99] transition-all disabled:opacity-40 disabled:active:scale-100"
          >
            {saving ? 'Submitting…' : 'Submit Application'}
          </button>

          <button
            type="button"
            onClick={() => {
              setForm({
                studentName: 'Chidera Maduka',
                klass: 'JSS 1',
                parentName: 'Mrs. Adaeze Maduka',
                whatsapp: '0803 456 7890',
                previousSchool: 'Starlight Academy, Garki',
              });
              setError('');
            }}
            className="w-full flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gold-400 bg-gold-50 py-3 text-[13px] font-bold text-gold-800 hover:bg-gold-100 active:scale-[0.99] transition-all"
          >
            <Sparkles width={15} height={15} /> Fill Demo Application
          </button>

          <p className="flex items-center justify-center gap-1.5 text-center text-[10px] text-slate-400">
            <MessageCircle width={11} height={11} />
            Questions? WhatsApp the admissions desk: 0809 000 1111
          </p>
        </form>
      </div>
    </div>
  );
}

const inputCls =
  'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[14px] text-slate-800 placeholder:text-slate-300 outline-none transition-colors focus:border-navy-500 focus:ring-4 focus:ring-navy-500/10';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{label}</label>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}
