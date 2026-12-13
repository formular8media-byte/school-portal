import { Bus, Circle, MapPin, Navigation, Phone, Radio } from 'lucide-react';
import { busRoutes, type BusRoute } from '@/lib/data';

function RouteCard({ r, onToast }: { r: BusRoute; onToast: (m: string) => void }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-navy-950/5">
      <div className="flex items-center gap-3 bg-navy-950 px-4 py-3.5">
        <span className="grid place-items-center w-9 h-9 rounded-lg bg-gold-400/15 text-gold-400 relative">
          <Bus width={17} height={17} />
          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-navy-950" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-bold text-white truncate">{r.name}</p>
          <p className="text-[10px] text-white/50">
            {r.plate} • Driver: {r.driver}
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 text-[9px] font-bold text-emerald-300">
          {r.status.toUpperCase()}
        </span>
      </div>

      <div className="px-4 py-3">
        <div className="relative">
          {r.stops.map((s, i) => {
            const done = i < r.currentStop;
            const current = i === r.currentStop;
            return (
              <div key={s.name} className="relative flex gap-3 pb-4 last:pb-0">
                {i < r.stops.length - 1 && (
                  <span
                    className={`absolute left-[5px] top-4 h-full w-0.5 ${done ? 'bg-emerald-400' : 'bg-slate-200'}`}
                  />
                )}
                <span className="relative mt-1.5 shrink-0">
                  {current ? (
                    <span className="grid place-items-center w-3 h-3 rounded-full bg-gold-500 ring-4 ring-gold-500/20">
                      <Navigation width={8} height={8} className="text-navy-950" />
                    </span>
                  ) : (
                    <Circle
                      width={11}
                      height={11}
                      className={done ? 'fill-emerald-400 text-emerald-400' : 'fill-white text-slate-300'}
                    />
                  )}
                </span>
                <div className="flex-1 flex items-center justify-between gap-2">
                  <p className={`text-[12.5px] font-medium ${current ? 'text-navy-950 font-bold' : done ? 'text-slate-500 line-through' : 'text-slate-400'}`}>
                    {s.name}
                  </p>
                  <p className={`text-[11px] shrink-0 tabular-nums ${current ? 'font-bold text-gold-600' : 'text-slate-400'}`}>
                    {s.time}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-2 flex gap-2">
          <button
            onClick={() => onToast(`Bus ${r.plate} location shared — arriving ${r.stops[r.currentStop].time}.`)}
            className="flex-1 flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 py-2.5 text-[11px] font-bold text-slate-600 hover:bg-slate-100 active:scale-[0.99] transition-all"
          >
            <MapPin width={12} height={12} /> Live Location
          </button>
          <button
            onClick={() => onToast(`Calling driver ${r.driver}…`)}
            className="flex-1 flex items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 py-2.5 text-[11px] font-bold text-emerald-700 hover:bg-emerald-100 active:scale-[0.99] transition-all"
          >
            <Phone width={12} height={12} /> Call Driver
          </button>
        </div>
      </div>
    </div>
  );
}

export function BusTracker({ onToast }: { onToast: (m: string) => void }) {
  return (
    <div className="animate-pop space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-serif text-lg font-bold text-navy-950">Bus Route Tracker</h3>
          <p className="text-[11px] text-slate-400">Live GPS • Morning pickup, {busRoutes.length} routes</p>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[10px] font-bold text-emerald-600">
          <Radio width={11} height={11} className="animate-pulse" /> LIVE
        </span>
      </div>
      {busRoutes.map((r) => (
        <RouteCard key={r.id} r={r} onToast={onToast} />
      ))}
      <p className="text-center text-[10px] text-slate-400">
        Demo tracking — positions refresh automatically every 30 seconds on live devices.
      </p>
    </div>
  );
}
