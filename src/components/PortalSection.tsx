import { ArrowRight, Crown, GraduationCap } from 'lucide-react';

export function PortalSection({ onPortal }: { onPortal: () => void }) {
  return (
    <section className="relative overflow-hidden bg-white py-16 lg:py-24" id="portal">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-gold-600">
            School Portal
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-extrabold text-navy-950 leading-tight">
            The Crest Family Portal
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-slate-500">
            One secure doorway for everything: term results, fee payments, the school bus, textbook
            orders, practice exams and school news.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-xl">
          <button
            onClick={onPortal}
            className="group relative w-full overflow-hidden rounded-3xl bg-navy-950 p-8 text-left shadow-xl shadow-navy-950/20 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-navy-950/30 active:scale-[0.99]"
          >
            <div className="absolute -top-16 -right-16 w-52 h-52 rounded-full bg-gold-400/10 blur-2xl transition-all group-hover:bg-gold-400/20" />
            <div className="relative flex items-center gap-6">
              <span className="grid place-items-center w-14 h-14 shrink-0 rounded-2xl bg-gold-400/15 border border-gold-400/30 text-gold-400">
                <GraduationCap width={24} height={24} />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-serif text-2xl font-bold text-white">
                  Parent / Student Login
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/60">
                  Sign in with your family surname and portal PIN.
                </p>
              </div>
              <span className="shrink-0 grid place-items-center w-11 h-11 rounded-full bg-gold-400 text-navy-950">
                <ArrowRight width={18} height={18} className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </button>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[
              ['PIN-protected', 'Results stay private to your family'],
              ['Paystack secured', 'Fees paid with instant receipts'],
              ['Live updates', 'Bus tracking & school news'],
            ].map(([t, d]) => (
              <div
                key={t}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-center"
              >
                <p className="flex items-center justify-center gap-1.5 text-[12px] font-extrabold text-navy-950">
                  <Crown width={12} height={12} className="text-gold-600" /> {t}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-500">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
