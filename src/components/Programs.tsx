import { Banknote, BookOpen, GraduationCap, Sparkles } from 'lucide-react';
import { programs } from '@/lib/site';

export function Programs() {
  return (
    <section className="bg-slate-50 py-16 lg:py-24" id="programs">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-gold-600">
            Academic Programmes
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-extrabold text-navy-950 leading-tight">
            One journey, from first steps to first degree
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-slate-500">
            Four schools on one 40-acre campus — each with its own building, specialists and
            culture, all sharing one standard of excellence.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {programs.map((p) => (
            <article
              key={p.name}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm shadow-navy-950/5 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-950/10"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/25 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-white leading-tight">
                      {p.name}
                    </h3>
                    <p className="text-[11px] font-semibold text-gold-300 mt-0.5">
                      {p.ages} • {p.classes}
                    </p>
                  </div>
                  <span className="shrink-0 grid place-items-center w-9 h-9 rounded-xl bg-white/15 border border-white/25 text-white backdrop-blur">
                    <GraduationCap width={16} height={16} />
                  </span>
                </div>
              </div>
              <div className="p-5">
                <p className="text-[13px] leading-relaxed text-slate-500">{p.detail}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.highlights.map((h) => (
                    <span
                      key={h}
                      className="inline-flex items-center gap-1 rounded-full bg-slate-50 border border-slate-200 px-2.5 py-1 text-[10.5px] font-bold text-slate-600"
                    >
                      {h === 'Montessori methods' ? (
                        <Sparkles width={10} height={10} className="text-gold-600" />
                      ) : h === 'Coding from Primary 4' ? (
                        <BookOpen width={10} height={10} className="text-gold-600" />
                      ) : (
                        <Banknote width={10} height={10} className="hidden" />
                      )}
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
