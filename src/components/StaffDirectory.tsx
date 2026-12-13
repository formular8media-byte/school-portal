import { Award, BookOpen, GraduationCap, Microscope, Users } from 'lucide-react';
import { IMG, staff, type StaffMember } from '@/lib/site';

function StaffCard({ m }: { m: StaffMember }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-navy-950/5 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-950/10">
      <div className="relative h-52 overflow-hidden">
        <img
          src={m.photo}
          alt={m.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent" />
        <div className="absolute bottom-3 left-4 right-4">
          <p className="text-[15px] font-bold text-white leading-tight">{m.name}</p>
          <p className="text-[11px] font-semibold text-gold-300 mt-0.5">{m.role}</p>
        </div>
      </div>
      <div className="px-4 py-3.5">
        <p className="text-[12px] text-slate-500 leading-relaxed">{m.credentials}</p>
        <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-slate-50 border border-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-500">
          <Award width={11} height={11} className="text-gold-600" /> {m.years}+ years experience
        </p>
      </div>
    </article>
  );
}

const FACULTY = [
  { icon: Microscope, label: 'Fully equipped Physics, Chemistry & Biology labs' },
  { icon: BookOpen, label: 'British-Nigerian hybrid curriculum, IGCSE ready' },
  { icon: Users, label: 'TRCN-certified teachers, continuous training' },
  { icon: GraduationCap, label: 'University counselling from JSS 3' },
];

export function StaffDirectory() {
  return (
    <section className="relative bg-white py-16 lg:py-24" id="staff">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-gold-600">
              Staff Directory
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-extrabold text-navy-950 leading-tight">
              Taught by the finest educators in Abuja
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-slate-500">
              Our leadership team blends decades of Nigerian classroom excellence with global best
              practice. Every teacher is TRCN certified and trained twice a year.
            </p>
          </div>
          <div className="relative shrink-0 hidden sm:block">
            <img
              src={IMG.classroom}
              alt="Classroom at Royal Crest Academy"
              loading="lazy"
              className="h-40 w-72 rounded-2xl object-cover shadow-lg shadow-navy-950/10"
            />
            <div className="absolute -bottom-3 -left-3 h-full w-full rounded-2xl border-2 border-gold-400/50 -z-10" />
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {staff.map((m) => (
            <StaffCard key={m.name} m={m} />
          ))}
        </div>

        <div className="mt-10 grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:grid-cols-2 lg:grid-cols-4">
          {FACULTY.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-start gap-3">
              <span className="grid place-items-center w-9 h-9 shrink-0 rounded-lg bg-navy-950 text-gold-400">
                <Icon width={16} height={16} />
              </span>
              <p className="text-[12.5px] font-medium text-slate-600 leading-relaxed pt-1.5">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
