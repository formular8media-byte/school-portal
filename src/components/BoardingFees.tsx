import { BedDouble, Check, ShieldCheck, Sparkles, UtensilsCrossed } from 'lucide-react';
import { boardingLines, boardingTotal, IMG } from '@/lib/site';
import { formatNaira } from '@/lib/data';

const INCLUDED = [
  '24/7 matron & resident nurse',
  'Chef-prepared 3-course meals',
  'Weekly laundry & room care',
  'Guided prep & evening tutorials',
  'Weekend excursions & clubs',
  'Secure estate with CCTV patrol',
];

export function BoardingFees() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-16 lg:py-24 text-white" id="boarding">
      <img
        src={IMG.campus}
        alt="Royal Crest Academy boarding campus"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-15"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/80 via-navy-950/70 to-navy-950" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="max-w-xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-gold-400">
            Boarding House Fees
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-extrabold leading-tight">
            A home away from home, per term
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-white/65">
            Our boarding house pairs structured academic evenings with warm, family-style care —
            matrons, resident nurse and a full weekend programme.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur">
            <div className="divide-y divide-white/5">
              {boardingLines.map((l) => (
                <div key={l.label} className="flex items-center gap-4 px-5 py-4">
                  <span className="grid place-items-center w-10 h-10 shrink-0 rounded-xl bg-gold-400/15 text-gold-400">
                    {l.label.includes('Meals') ? (
                      <UtensilsCrossed width={17} height={17} />
                    ) : l.label.includes('Health') ? (
                      <ShieldCheck width={17} height={17} />
                    ) : l.label.includes('Weekend') ? (
                      <Sparkles width={17} height={17} />
                    ) : (
                      <BedDouble width={17} height={17} />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13.5px] font-bold">{l.label}</p>
                    <p className="text-[11.5px] text-white/50 mt-0.5">{l.detail}</p>
                  </div>
                  <p className="text-[14px] font-extrabold text-gold-400 tabular-nums shrink-0">
                    {formatNaira(l.amount)}
                  </p>
                </div>
              ))}
              <div className="flex items-center justify-between bg-gold-400/10 px-5 py-4">
                <p className="text-[12px] font-bold uppercase tracking-wider text-gold-300">
                  Boarding Total / Term
                </p>
                <p className="text-xl font-extrabold text-gold-400 tabular-nums">
                  {formatNaira(boardingTotal)}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur p-6">
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/50">
              Every boarder enjoys
            </p>
            <ul className="mt-4 space-y-3">
              {INCLUDED.map((i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="grid place-items-center w-4.5 h-4.5 mt-0.5 shrink-0 rounded-full bg-emerald-400/20 text-emerald-300">
                    <Check width={11} height={11} />
                  </span>
                  <span className="text-[13px] text-white/80 leading-relaxed">{i}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl border border-gold-400/25 bg-gold-400/10 px-4 py-3">
              <p className="text-[11px] font-semibold text-gold-200 leading-relaxed">
                Boarding is optional. Day students pay only the standard tuition —{' '}
                <span className="font-extrabold">{formatNaira(280000)}</span> per term.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
