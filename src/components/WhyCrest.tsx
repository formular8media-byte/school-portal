import { FlaskConical, HeartHandshake, Trophy, Globe2 } from 'lucide-react';
import { IMG } from '@/lib/site';

const PILLARS = [
  {
    icon: Globe2,
    title: 'British-Nigerian Curriculum',
    detail:
      'A hybrid of the Nigerian national curriculum and Cambridge pathways — students graduate IGCSE-ready with WAEC and BECE confidence.',
  },
  {
    icon: FlaskConical,
    title: 'STEM From Day One',
    detail:
      'A 40-station robotics & science lab, coding from Primary 4, and our national-champion Crest Circuits team.',
  },
  {
    icon: HeartHandshake,
    title: 'Character & Care',
    detail:
      'Small classes, dedicated form tutors, matrons and a resident nurse — every child is known, challenged and championed.',
  },
  {
    icon: Trophy,
    title: 'Consistent Excellence',
    detail:
      '98% WAEC credit pass, top-3 finishes at national debates and olympiads, and university placements in Nigeria and abroad.',
  },
];

export function WhyCrest() {
  return (
    <section className="relative bg-white py-16 lg:py-24 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[50rem] h-px bg-gradient-to-r from-transparent via-gold-300/60 to-transparent" />
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-gold-600">
            Why Royal Crest
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-extrabold text-navy-950 leading-tight">
            Four pillars behind every RCA graduate
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-slate-500">
            Since 2004, we have combined academic rigour with warmth and character — the reason
            Abuja families choose Crest, generation after generation.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(({ icon: Icon, title, detail }) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-navy-950/5 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-950/10"
            >
              <span className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-gold-500 to-gold-300 transition-all duration-500 group-hover:w-full" />
              <span className="grid place-items-center w-12 h-12 rounded-xl bg-navy-950 text-gold-400 transition-transform group-hover:scale-110">
                <Icon width={20} height={20} />
              </span>
              <h3 className="mt-5 text-[15.5px] font-extrabold text-navy-950 leading-snug">
                {title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-500">{detail}</p>
            </article>
          ))}
        </div>

        {/* Life on campus strip */}
        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          <figure className="group relative overflow-hidden rounded-2xl lg:col-span-2">
            <img
              src={IMG.labWide}
              alt="Students in the RCA science laboratory"
              loading="lazy"
              className="h-64 lg:h-80 w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
            <figcaption className="absolute bottom-5 left-6 right-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold-400">
                Inside the labs
              </p>
              <p className="mt-1 font-serif text-xl lg:text-2xl font-bold text-white leading-snug">
                Science is something our students do, not just read.
              </p>
            </figcaption>
          </figure>

          <figure className="group relative overflow-hidden rounded-2xl">
            <img
              src={IMG.students}
              alt="RCA pupils on campus"
              loading="lazy"
              className="h-64 lg:h-80 w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
            <figcaption className="absolute bottom-5 left-6 right-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold-400">
                Life on campus
              </p>
              <p className="mt-1 font-serif text-xl font-bold text-white leading-snug">
                40 acres to learn, play and grow.
              </p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
