import { useEffect, useState } from 'react';
import { Crown, GraduationCap, Menu, X } from 'lucide-react';

const LINKS = [
  { label: 'Why Crest', href: '#why' },
  { label: 'Programmes', href: '#programs' },
  { label: 'Our Staff', href: '#staff' },
  { label: 'Boarding', href: '#boarding' },
  { label: 'Calendar', href: '#calendar' },
  { label: 'Admissions', href: '#admissions' },
];

function listenHash(onAdmin: () => void) {
  const check = () => {
    if (window.location.hash === '#/admin') onAdmin();
  };
  check();
  window.addEventListener('hashchange', check);
  return () => window.removeEventListener('hashchange', check);
}

export function useAdminRoute(onAdmin: () => void) {
  useEffect(() => listenHash(onAdmin), [onAdmin]);
}

export function SiteHeader({
  onPortal,
  onApply,
}: {
  onPortal: () => void;
  onApply: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    fn();
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const go = (href: string) => {
    setMenu(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const clearHash = () => {
    setMenu(false);
    if (window.location.hash === '#/admin') {
      history.replaceState(null, '', window.location.pathname);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md shadow-navy-950/5 border-b border-slate-100'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex h-16 lg:h-[4.5rem] items-center justify-between gap-4">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              clearHash();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3"
          >
            <span
              className={`grid place-items-center w-10 h-10 rounded-xl border transition-colors ${
                scrolled
                  ? 'bg-navy-950 text-gold-400 border-navy-950'
                  : 'bg-gold-400/15 border-gold-400/30 text-gold-400'
              }`}
            >
              <Crown width={18} height={18} />
            </span>
            <span className="leading-tight">
              <span
                className={`block font-serif text-[16px] font-bold transition-colors ${
                  scrolled ? 'text-navy-950' : 'text-white'
                }`}
              >
                Royal Crest Academy
              </span>
              <span
                className={`block text-[9.5px] font-bold uppercase tracking-[0.22em] transition-colors ${
                  scrolled ? 'text-gold-600' : 'text-gold-300'
                }`}
              >
                Wuse II • Abuja
              </span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className={`rounded-lg px-3.5 py-2 text-[13px] font-semibold transition-colors ${
                  scrolled
                    ? 'text-slate-600 hover:text-navy-950 hover:bg-slate-100'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={onApply}
              className="hidden sm:flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 px-4 py-2.5 text-[12.5px] font-extrabold text-navy-950 shadow-md shadow-gold-500/25 hover:from-gold-400 hover:to-gold-500 active:scale-[0.98] transition-all"
            >
              Apply Now
            </button>
            <button
              onClick={onPortal}
              className="hidden sm:flex items-center gap-2 rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-[12.5px] font-bold text-navy-900 hover:border-navy-400 active:scale-[0.98] transition-all"
            >
              <GraduationCap width={14} height={14} /> Portal Login
            </button>

            <button
              onClick={() => setMenu((m) => !m)}
              className={`lg:hidden rounded-lg p-2 transition-colors ${
                scrolled ? 'text-navy-950 hover:bg-slate-100' : 'text-white hover:bg-white/10'
              }`}
              aria-label="Toggle menu"
            >
              {menu ? <X width={20} height={20} /> : <Menu width={20} height={20} />}
            </button>
          </div>
        </div>
      </div>

      {menu && (
        <div className="lg:hidden border-t border-slate-100 bg-white/97 backdrop-blur-md shadow-xl animate-fade">
          <div className="px-6 py-4 space-y-1">
            {LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="block w-full rounded-lg px-3 py-2.5 text-left text-[14px] font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
              >
                {l.label}
              </button>
            ))}
            <div className="pt-3 grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setMenu(false);
                  onApply();
                }}
                className="flex items-center justify-center rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 py-3 text-[12.5px] font-extrabold text-navy-950"
              >
                Apply Now
              </button>
              <button
                onClick={() => {
                  setMenu(false);
                  onPortal();
                }}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-navy-200 bg-white py-3 text-[12.5px] font-bold text-navy-900"
              >
                <GraduationCap width={14} height={14} /> Portal Login
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
