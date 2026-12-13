import { Quote, Star } from 'lucide-react';
import { testimonials } from '@/lib/site';

export function Testimonials() {
  return (
    <section className="bg-white py-16 lg:py-24" id="testimonials">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-gold-600">
            Family Voices
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-extrabold text-navy-950 leading-tight">
            Trusted by Abuja families, generation after generation
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-3xl border border-slate-200 bg-slate-50/60 p-6 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-navy-950/10"
            >
              <Quote width={22} height={22} className="text-gold-400" />
              <blockquote className="mt-4 flex-1 text-[13.5px] leading-relaxed text-slate-600">
                “{t.quote}”
              </blockquote>
              <div className="mt-5 flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} width={12} height={12} className="fill-gold-400 text-gold-400" />
                ))}
              </div>
              <figcaption className="mt-3 flex items-center gap-3">
                <span className="grid place-items-center w-10 h-10 rounded-full bg-navy-950 text-[12px] font-extrabold text-gold-400">
                  {t.initials}
                </span>
                <span>
                  <span className="block text-[13px] font-bold text-navy-950">{t.name}</span>
                  <span className="block text-[11px] text-slate-400">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
