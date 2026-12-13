import { ArrowRight, Crown, MapPin, Phone } from 'lucide-react';
import { IMG } from '@/lib/site';

export function AdmissionCta({ onApply }: { onApply: () => void }) {
  return (
    <section className="relative overflow-hidden" id="admissions">
      <img
        src={IMG.campus}
        alt="Royal Crest Academy campus"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/85 to-navy-950/70" />

      <div className="relative mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/30 bg-gold-400/10 px-3.5 py-1.5 text-[11px] font-bold text-gold-300 tracking-wide">
            <Crown width={12} height={12} /> Admissions Open — January 2027
          </span>
          <h2 className="mt-5 font-serif text-3xl sm:text-5xl font-extrabold text-white leading-[1.1]">
            Give your child the Crest advantage.
          </h2>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-white/70">
            Places fill quickly each year. Apply online in two minutes, book a campus tour, or
            speak with our admissions desk — entrance assessments hold every January.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <button
              onClick={onApply}
              className="group flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 px-8 py-4 text-[14px] font-extrabold text-navy-950 shadow-xl shadow-gold-500/25 hover:from-gold-400 hover:to-gold-500 active:scale-[0.99] transition-all"
            >
              Start an Application
              <ArrowRight width={16} height={16} className="transition-transform group-hover:translate-x-0.5" />
            </button>
            <a
              href="tel:+2348090001111"
              className="flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-8 py-4 text-[14px] font-bold text-white backdrop-blur hover:bg-white/10 active:scale-[0.99] transition-all"
            >
              <Phone width={15} height={15} /> Call Admissions
            </a>
          </div>

          <p className="mt-6 flex items-center gap-2 text-[12px] font-medium text-white/55">
            <MapPin width={13} height={13} className="text-gold-400" />
            Plot 12, Aminu Kano Crescent, Wuse II, Abuja • Campus tours Tuesdays & Thursdays, 10 am
          </p>
        </div>
      </div>
    </section>
  );
}
