import { Award, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { IMG, heroStats } from '@/lib/site';export function Hero({ onApply, onExplore }: { onApply: () => void; onExplore: () => void }) {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      {/* Backdrop */}
      <img
        src={IMG.hero}
        alt="Students of Royal Crest Academy in class"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/75 via-navy-950/60 to-navy-950" />
      <div className="absolute -top-32 -right-32 w-[28rem] h-[28rem] rounded-full bg-gold-400/10 blur-3xl" />
      <div className="absolute top-1/3 -left-40 w-96 h-96 rounded-full bg-gold-400/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 pt-24 pb-16 lg:pt-32 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-5 lg:gap-16">
          {/* Copy */}
          <div className="mt-0 lg:mt-14 lg:col-span-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/30 bg-gold-400/10 px-3.5 py-1.5 text-[11px] font-bold text-gold-300 tracking-wide">
              <Sparkles width={12} height={12} /> Admissions Open — January 2027
            </span>

            <h1 className="mt-6 font-serif text-4xl sm:text-6xl lg:text-[4.2rem] font-extrabold leading-[1.08] tracking-tight">
              Where Nigeria's brightest{' '}
              <span className="relative inline-block text-gold-400">
                rise to lead.
                <span className="absolute -bottom-1 left-0 h-1.5 w-full rounded-full bg-gold-400/30" />
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[15px] lg:text-base leading-relaxed text-white/70">
              A world-class British-Nigerian curriculum, gold-standard boarding care and a 40-acre
              green campus in the heart of Abuja — from Nursery to Senior Secondary.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <button
                onClick={onApply}
                className="group flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 px-8 py-4 text-[14px] font-extrabold text-navy-950 shadow-xl shadow-gold-500/25 hover:from-gold-400 hover:to-gold-500 hover:shadow-gold-500/40 active:scale-[0.99] transition-all"
              >
                Apply for January 2027
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </button>
              <button
                onClick={onExplore}
                className="rounded-xl border border-white/25 bg-white/5 px-8 py-4 text-[14px] font-bold text-white backdrop-blur hover:bg-white/10 active:scale-[0.99] transition-all"
              >
                Explore the School
              </button>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-2.5">
                {[IMG.students, IMG.classroom, IMG.lab].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt=""
                    loading="lazy"
                    className="w-9 h-9 rounded-full border-2 border-navy-950 object-cover"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} width={12} height={12} className="fill-gold-400 text-gold-400" />
                  ))}
                </div>
                <p className="mt-0.5 text-[11px] font-medium text-white/60">
                  Trusted by 800+ Abuja families since 2004
                </p>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative hidden lg:block lg:col-span-2">
            <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl shadow-navy-950/60">
              <img
                src={IMG.heroPortrait}
                alt="Royal Crest Academy pupils"
                className="h-[30rem] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
            </div>

            <div className="absolute -left-10 top-10 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 shadow-xl backdrop-blur-md">
              <span className="grid place-items-center w-9 h-9 rounded-xl bg-emerald-400/20 text-emerald-300">
                <ShieldCheck width={17} height={17} />
              </span>
              <div>
                <p className="text-[12px] font-extrabold leading-tight">98% WAEC Credit Pass</p>
                <p className="text-[10px] text-white/55">Class of 2026</p>
              </div>
            </div>

            <div className="absolute -right-6 bottom-12 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 shadow-xl backdrop-blur-md">
              <span className="grid place-items-center w-9 h-9 rounded-xl bg-gold-400/20 text-gold-300">
                <Award width={17} height={17} />
              </span>
              <div>
                <p className="text-[12px] font-extrabold leading-tight">National Robotics Champions</p>
                <p className="text-[10px] text-white/55">STEM Challenge 2026</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:mt-20 sm:grid-cols-4">
          {heroStats.map((s) => (
            <div key={s.label} className="bg-navy-950/80 backdrop-blur px-5 py-5">
              <p className="text-2xl lg:text-3xl font-extrabold text-gold-400 tracking-tight">
                {s.value}
              </p>
              <p className="mt-1 text-[11px] font-medium text-white/55">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
