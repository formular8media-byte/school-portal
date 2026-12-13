import { CalendarDays, CalendarRange, Download, MapPin } from 'lucide-react';
import { IMG, termCalendar, type CalendarEvent } from '@/lib/site';

const MONTHS = ['September', 'October', 'November', 'December', 'January'];

function EventRow({ e }: { e: CalendarEvent }) {
  return (
    <div className="group flex gap-4 px-5 py-4 transition-colors hover:bg-slate-50/80">
      <div
        className={`grid w-14 shrink-0 place-content-center rounded-xl text-center border ${
          e.highlight
            ? 'bg-navy-950 border-navy-950 text-gold-400'
            : 'bg-slate-50 border-slate-200 text-navy-900'
        }`}
      >
        <span className="text-[15px] font-extrabold leading-none">{e.date.split(' ')[0]}</span>
        <span className="text-[10px] font-bold uppercase tracking-wide opacity-70 mt-0.5">
          {e.date.split(' ')[1]}
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[14px] font-bold text-navy-950 leading-snug">{e.title}</p>
        <p className="mt-0.5 text-[12px] text-slate-500 leading-relaxed">{e.detail}</p>
      </div>
    </div>
  );
}

export function TermCalendar() {
  return (
    <section className="bg-slate-50 py-16 lg:py-24" id="calendar">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-gold-600">
              Term Calendar
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-extrabold text-navy-950 leading-tight">
              First Term 2026/27 at a glance
            </h2>
            <p className="mt-3 flex items-center gap-1.5 text-[13px] text-slate-500">
              <CalendarRange width={14} height={14} className="text-navy-600" />
              Resumption 14 September • Term ends 11 December
            </p>
          </div>
          <button className="flex items-center justify-center gap-2 rounded-xl bg-navy-950 px-5 py-3 text-[13px] font-bold text-white hover:bg-navy-800 active:scale-[0.99] transition-all">
            <Download width={15} height={15} /> Download Full Calendar
          </button>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-navy-950/5">
            <div className="flex items-center gap-2 bg-navy-950 px-5 py-3.5">
              <CalendarDays width={15} height={15} className="text-gold-400" />
              <p className="text-[12px] font-bold uppercase tracking-wider text-white">
                Key Dates & Events
              </p>
            </div>
            <div className="divide-y divide-slate-100">
              {termCalendar.map((e) => (
                <EventRow key={e.title} e={e} />
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-navy-950/5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Term Structure
              </p>
              <div className="mt-4 space-y-4">
                {[
                  ['First Term', '14 Sep — 11 Dec 2026', '13 weeks of instruction'],
                  ['Second Term', '11 Jan — 03 Apr 2027', '12 weeks of instruction'],
                  ['Third Term', '26 Apr — 17 Jul 2027', '12 weeks + WAEC / BECE season'],
                ].map(([term, span, note], i) => (
                  <div key={term} className="flex items-center gap-4">
                    <span
                      className={`grid place-items-center w-9 h-9 rounded-full text-[12px] font-extrabold ${
                        i === 0 ? 'bg-navy-950 text-gold-400' : 'bg-slate-100 text-navy-900'
                      }`}
                    >
                      {i + 1}
                    </span>
                    <div className="flex-1">
                      <p className="text-[13.5px] font-bold text-navy-950">{term}</p>
                      <p className="text-[11.5px] text-slate-400 font-medium">{note}</p>
                    </div>
                    <p className="text-[11.5px] font-semibold text-slate-500 shrink-0">{span}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl">
              <img
                src={IMG.classroom}
                alt="Students at Royal Crest Academy"
                loading="lazy"
                className="h-56 w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 to-navy-950/10" />
              <div className="absolute bottom-4 left-5 right-5">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gold-300">
                  <MapPin width={12} height={12} /> Plot 12, Aminu Kano Crescent, Wuse II
                </p>
                <p className="mt-1 text-[13px] font-semibold text-white leading-relaxed">
                  Campus tours hold every Tuesday & Thursday at 10 am — book through the portal.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {MONTHS.map((m) => (
            <span
              key={m}
              className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-[11px] font-bold text-slate-500"
            >
              {m}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
