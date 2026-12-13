import { useEffect, useState } from 'react';
import { CalendarDays, Newspaper, User, X } from 'lucide-react';
import { fetchNews, type NewsRow } from '@/lib/data';

const TINT: Record<string, string> = {
  Achievement: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Admissions: 'bg-navy-50 text-navy-700 border-navy-200',
  Facilities: 'bg-gold-50 text-gold-700 border-gold-300',
  Announcement: 'bg-slate-100 text-slate-600 border-slate-200',
};

const CATS = ['All', 'Achievement', 'Admissions', 'Facilities', 'Announcement'];

export function NewsBlog({ onToast }: { onToast: (m: string) => void }) {
  const [posts, setPosts] = useState<NewsRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [cat, setCat] = useState('All');
  const [open, setOpen] = useState<NewsRow | null>(null);

  useEffect(() => {
    fetchNews()
      .then((rows) => {
        setPosts(rows);
        if (rows.length === 0) setFailed(true);
      })
      .catch(() => setFailed(true))
      .finally(() => setLoading(false));
  }, []);

  const shown = cat === 'All' ? posts : posts.filter((p) => p.category === cat);

  const fmtDate = (iso: string) =>
    new Date(iso).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <div className="animate-pop space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-serif text-lg font-bold text-navy-950">School News</h3>
          <p className="text-[11px] text-slate-400">Fresh from the RCA newsroom</p>
        </div>
        <Newspaper width={18} height={18} className="text-gold-600" />
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1">
        {CATS.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[11px] font-bold transition-all ${
              cat === c
                ? 'bg-navy-950 text-white border-navy-950'
                : 'border-slate-200 bg-white text-slate-500 hover:text-slate-800'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {loading && (
        <div className="space-y-2.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-24 animate-pulse rounded-2xl bg-slate-200/60" />
          ))}
        </div>
      )}

      {failed && !loading && (
        <p className="rounded-2xl border border-dashed border-slate-200 bg-white px-4 py-8 text-center text-[12px] text-slate-400">
          News feed unavailable right now. Please try again shortly.
        </p>
      )}

      {!loading && !failed && (
        <div className="space-y-2.5">
          {shown.map((p) => (
            <article
              key={p.id}
              onClick={() => setOpen(p)}
              className="cursor-pointer rounded-2xl border border-slate-200 bg-white p-4 shadow-sm shadow-navy-950/5 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-navy-950/10"
            >
              <div className="flex items-center gap-2">
                <span className={`rounded-full border px-2 py-0.5 text-[9.5px] font-bold ${TINT[p.category] ?? TINT.Announcement}`}>
                  {p.category}
                </span>
                <span className="flex items-center gap-1 text-[10px] text-slate-400">
                  <CalendarDays width={10} height={10} /> {fmtDate(p.created_at)}
                </span>
              </div>
              <h4 className="mt-2 text-[14px] font-bold text-navy-950 leading-snug">{p.title}</h4>
              <p className="mt-1 text-[12px] text-slate-500 leading-relaxed line-clamp-2">{p.body}</p>
              <p className="mt-2 flex items-center gap-1 text-[10px] font-medium text-slate-400">
                <User width={10} height={10} /> {p.author}
              </p>
            </article>
          ))}
          {shown.length === 0 && (
            <p className="rounded-2xl border border-dashed border-slate-200 bg-white px-4 py-8 text-center text-[12px] text-slate-400">
              No stories in this category yet.
            </p>
          )}
        </div>
      )}

      {open && (
        <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center">
          <button
            aria-label="Close"
            onClick={() => setOpen(null)}
            className="absolute inset-0 bg-navy-950/70 backdrop-blur-[2px] cursor-default"
          />
          <div className="relative w-full sm:max-w-md animate-slide-up sm:animate-pop max-h-[85vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-white shadow-2xl">
            <div className="sticky top-0 flex items-start justify-between gap-3 border-b border-slate-100 bg-white/95 backdrop-blur px-5 py-4">
              <div>
                <span className={`rounded-full border px-2 py-0.5 text-[9.5px] font-bold ${TINT[open.category] ?? TINT.Announcement}`}>
                  {open.category}
                </span>
                <h3 className="mt-2 font-serif text-lg font-bold text-navy-950 leading-snug">
                  {open.title}
                </h3>
                <p className="mt-1 text-[10.5px] text-slate-400">
                  {fmtDate(open.created_at)} • by {open.author}
                </p>
              </div>
              <button
                onClick={() => setOpen(null)}
                className="shrink-0 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 transition-colors"
                aria-label="Close"
              >
                <X width={17} height={17} />
              </button>
            </div>
            <div className="px-5 py-4">
              <p className="text-[13.5px] text-slate-600 leading-relaxed">{open.body}</p>
              <button
                onClick={() => {
                  setOpen(null);
                  onToast('Story link copied — share it on WhatsApp.');
                }}
                className="mt-5 w-full rounded-xl bg-navy-950 py-3 text-[12.5px] font-bold text-white hover:bg-navy-800 transition-all"
              >
                Share This Story
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
