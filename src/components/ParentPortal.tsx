import { useState } from 'react';
import { Banknote, Bell, BookOpen, BookOpenCheck, Bus, CalendarDays, CircleCheck as CheckCircle2, ChevronRight, ClipboardList, Crown, Signature as FileSignature, GraduationCap, LayoutDashboard, LogOut, Menu, MessageCircle, MonitorPlay, Newspaper, Phone, TrendingUp, User, X } from 'lucide-react';
import { AdmissionsForm, type Application } from '@/components/AdmissionsForm';
import { FeesScreen } from '@/components/FeesScreen';
import { ResultChecker } from '@/components/ResultChecker';
import { TextbookShop } from '@/components/TextbookShop';
import { BusTracker } from '@/components/BusTracker';
import { CbtPortal } from '@/components/CbtPortal';
import { NewsBlog } from '@/components/NewsBlog';
import { formatNaira, subjects, DEMO_STUDENT } from '@/lib/data';
import {
  children as myChildren,
  homework,
  notices,
  timetable,
  type Child,
} from '@/lib/parentData';

type Page =
  | 'overview'
  | 'children'
  | 'results'
  | 'fees'
  | 'homework'
  | 'timetable'
  | 'admissions'
  | 'shop'
  | 'bus'
  | 'cbt'
  | 'news';

const NAV: { id: Page; label: string; icon: typeof Crown }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'children', label: 'My Children', icon: User },
  { id: 'results', label: 'Results', icon: BookOpenCheck },
  { id: 'fees', label: 'School Fees', icon: Banknote },
  { id: 'homework', label: 'Homework & Assignments', icon: ClipboardList },
  { id: 'timetable', label: 'Class Timetable', icon: CalendarDays },
  { id: 'admissions', label: 'Apply for Another Child', icon: FileSignature },
  { id: 'shop', label: 'Textbook Shop', icon: BookOpen },
  { id: 'bus', label: 'Bus Tracker', icon: Bus },
  { id: 'cbt', label: 'CBT Practice', icon: MonitorPlay },
  { id: 'news', label: 'School News', icon: Newspaper },
];

const PAGE_META: Record<Page, { title: string; sub: string }> = {
  overview: { title: 'Family Overview', sub: 'Everything about your children, in one place' },
  children: { title: 'My Children', sub: 'Profiles, attendance and performance' },
  results: { title: 'Term Results', sub: 'PIN-verified report cards' },
  fees: { title: 'School Fees', sub: 'Bills, payments and receipts' },
  homework: { title: 'Homework & Assignments', sub: 'What is due, and when' },
  timetable: { title: 'Class Timetable', sub: 'Weekly subject schedule' },
  admissions: { title: 'Admissions', sub: 'Apply for another child — January 2027' },
  shop: { title: 'Textbook Shop', sub: 'Order books, pay on delivery' },
  bus: { title: 'Bus Tracker', sub: 'Live route positions' },
  cbt: { title: 'CBT Practice', sub: 'Timed exam drills for the children' },
  news: { title: 'School News', sub: 'Announcements from the school' },
};

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-slate-200 bg-white shadow-sm shadow-navy-950/5 ${className}`}>
      {children}
    </div>
  );
}

function PanelTitle({ icon: Icon, children }: { icon: typeof Bell; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
      <Icon width={12} height={12} /> {children}
    </p>
  );
}

function ChildCard({ c }: { c: Child }) {
  return (
    <Card className="p-5">
      <div className="flex items-center gap-3">
        <span className="grid place-items-center w-11 h-11 rounded-2xl bg-navy-950 text-gold-400 text-[13px] font-extrabold shrink-0">
          {c.name.split(' ').map((w) => w[0]).join('')}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-bold text-navy-950 truncate">{c.name}</p>
          <p className="text-[11px] text-slate-400">{c.klass} • {c.id}</p>
        </div>
        <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold border ${
          c.feesStatus === 'Paid'
            ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
            : 'bg-amber-50 text-amber-600 border-amber-200'
        }`}>
          {c.feesStatus === 'Paid' ? 'FEES PAID' : formatNaira(c.balance) + ' DUE'}
        </span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        {[
          [`${c.attendance}%`, 'Attendance'],
          [`${c.average}%`, 'Term Average'],
          [`${c.position}`, `of ${c.outOf}`],
        ].map(([v, l]) => (
          <div key={l} className="rounded-xl bg-slate-50 border border-slate-100 py-2.5">
            <p className="text-[15px] font-extrabold text-navy-950 tabular-nums">{v}</p>
            <p className="text-[9.5px] font-bold uppercase tracking-wide text-slate-400 mt-0.5">{l}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
        <GraduationCap width={12} height={12} className="text-gold-600" />
        Form tutor: <span className="font-bold text-slate-700">{c.teacher}</span>
      </p>
    </Card>
  );
}

export function ParentPortal({
  family,
  onSignOut,
  onToast,
  onApplicantAdded,
}: {
  family: string;
  onSignOut: () => void;
  onToast: (m: string) => void;
  onApplicantAdded: (app: Application) => void;
}) {
  const [page, setPage] = useState<Page>('overview');
  const [navOpen, setNavOpen] = useState(false);

  const feature = (() => {
    switch (page) {
      case 'results':
        return <ResultChecker onToast={onToast} />;
      case 'fees':
        return <FeesScreen onToast={onToast} onPaid={() => {}} />;
      case 'admissions':
        return (
          <AdmissionsForm
            onBack={() => setPage('overview')}
            onToast={onToast}
            onSubmitted={onApplicantAdded}
          />
        );
      case 'shop':
        return <TextbookShop onToast={onToast} onOrdered={() => {}} />;
      case 'bus':
        return <BusTracker onToast={onToast} />;
      case 'cbt':
        return <CbtPortal onToast={onToast} />;
      case 'news':
        return <NewsBlog onToast={onToast} />;
      default:
        return null;
    }
  })();

  const navNode = (
    <nav className="flex-1 space-y-0.5 px-3 py-4 overflow-y-auto">
      {NAV.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => {
            setPage(id);
            setNavOpen(false);
          }}
          className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-[12.5px] font-bold transition-all ${
            page === id
              ? 'bg-gold-400/15 text-gold-300'
              : 'text-white/55 hover:bg-white/5 hover:text-white'
          }`}
        >
          <Icon width={15} height={15} />
          <span className="flex-1 text-left">{label}</span>
        </button>
      ))}
    </nav>
  );

  const brandNode = (
    <div className="px-5 py-5 border-b border-white/10">
      <div className="flex items-center gap-3">
        <span className="grid place-items-center w-10 h-10 rounded-xl bg-gold-400/15 border border-gold-400/30 text-gold-400 shrink-0">
          <Crown width={18} height={18} />
        </span>
        <div className="min-w-0">
          <p className="font-serif text-[14px] font-bold text-white leading-tight truncate">
            {family} Family
          </p>
          <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-gold-400">
            Parent Portal
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col bg-navy-950 sticky top-0 h-screen">
        {brandNode}
        {navNode}
        <div className="border-t border-white/10 p-3">
          <button
            onClick={onSignOut}
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-[12.5px] font-bold text-white/55 hover:bg-white/5 hover:text-white transition-all"
          >
            <LogOut width={15} height={15} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile drawer */}
      {navOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            aria-label="Close menu"
            onClick={() => setNavOpen(false)}
            className="absolute inset-0 bg-navy-950/70 backdrop-blur-[2px]"
          />
          <aside className="relative flex h-full w-72 flex-col bg-navy-950 animate-slide-up">
            <div className="flex items-center justify-between px-5 py-5 border-b border-white/10">
              <p className="font-serif text-[14px] font-bold text-white">{family} Family Portal</p>
              <button
                onClick={() => setNavOpen(false)}
                className="rounded-lg p-1.5 text-white/60 hover:bg-white/10"
                aria-label="Close"
              >
                <X width={18} height={18} />
              </button>
            </div>
            {navNode}
            <div className="border-t border-white/10 p-3">
              <button
                onClick={onSignOut}
                className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-[12.5px] font-bold text-white/55 hover:bg-white/5 hover:text-white transition-all"
              >
                <LogOut width={15} height={15} /> Sign Out
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main column */}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
          <div className="flex items-center gap-3 px-4 sm:px-6 py-3.5">
            <button
              onClick={() => setNavOpen(true)}
              className="lg:hidden rounded-lg p-2 text-navy-950 hover:bg-slate-100"
              aria-label="Open menu"
            >
              <Menu width={20} height={20} />
            </button>
            <div className="min-w-0 flex-1">
              <h1 className="font-serif text-[16px] sm:text-lg font-bold text-navy-950 leading-tight truncate">
                {PAGE_META[page].title}
              </h1>
              <p className="hidden sm:block text-[11px] text-slate-400">{PAGE_META[page].sub}</p>
            </div>
            <button
              onClick={() => setPage('news')}
              className="relative rounded-xl border border-slate-200 bg-white p-2.5 text-slate-500 hover:text-navy-950 transition-colors"
              aria-label="Notifications"
            >
              <Bell width={16} height={16} />
              <span className="absolute -top-1 -right-1 grid place-items-center min-w-4.5 h-4.5 rounded-full bg-red-500 px-1 text-[9px] font-extrabold text-white">
                3
              </span>
            </button>
            <span className="hidden sm:flex items-center gap-2 rounded-xl bg-navy-950 px-3.5 py-2.5">
              <span className="grid place-items-center w-6 h-6 rounded-full bg-gold-400 text-[10px] font-extrabold text-navy-950">
                {family[0]?.toUpperCase()}
              </span>
              <span className="text-[12px] font-bold text-white">{family} Family</span>
            </span>
          </div>
        </header>

        <main className="px-4 sm:px-6 py-6 max-w-6xl">
          {/* ---------- OVERVIEW ---------- */}
          {page === 'overview' && (
            <div className="animate-fade space-y-4">
              <div className="grid gap-3 md:grid-cols-2">
                {myChildren.map((c) => (
                  <ChildCard key={c.id} c={c} />
                ))}
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <Card className="p-5">
                  <PanelTitle icon={ClipboardList}>Homework Due This Week</PanelTitle>
                  <div className="mt-3 space-y-2">
                    {homework.filter((h) => h.status === 'Due').slice(0, 3).map((h) => (
                      <div key={h.id} className="flex items-center gap-3 rounded-xl bg-slate-50 border border-slate-100 px-3.5 py-2.5">
                        <span className="grid place-items-center w-8 h-8 rounded-lg bg-gold-100 text-gold-700 shrink-0">
                          <BookOpen width={14} height={14} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[12px] font-bold text-navy-950 truncate">{h.subject} — {h.child.split(' ')[0]}</p>
                          <p className="text-[10.5px] text-slate-400 truncate">{h.task}</p>
                        </div>
                        <span className="shrink-0 rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5 text-[9.5px] font-bold text-amber-600">
                          {h.due}
                        </span>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setPage('homework')}
                    className="mt-3 flex items-center gap-1 text-[11.5px] font-extrabold text-navy-950 hover:text-navy-600 transition-colors"
                  >
                    View all assignments <ChevronRight width={13} height={13} />
                  </button>
                </Card>

                <Card className="p-5">
                  <PanelTitle icon={Bell}>Latest From School</PanelTitle>
                  <div className="mt-3 space-y-2">
                    {notices.map((n) => (
                      <div key={n.id} className="flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-100 px-3.5 py-2.5">
                        <CheckCircle2 width={14} height={14} className="text-emerald-500 shrink-0 mt-0.5" />
                        <div className="min-w-0 flex-1">
                          <p className="text-[12px] font-semibold text-slate-700 leading-snug">{n.title}</p>
                          <p className="text-[10px] text-slate-400 mt-0.5">{n.tag} • {n.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setPage('news')}
                    className="mt-3 flex items-center gap-1 text-[11.5px] font-extrabold text-navy-950 hover:text-navy-600 transition-colors"
                  >
                    Open news feed <ChevronRight width={13} height={13} />
                  </button>
                </Card>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <button
                  onClick={() => setPage('results')}
                  className="group flex items-center gap-3 rounded-2xl bg-navy-950 p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <span className="grid place-items-center w-10 h-10 rounded-xl bg-gold-400/15 text-gold-400 shrink-0">
                    <BookOpenCheck width={18} height={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-extrabold text-white">Check Results</span>
                    <span className="block text-[10.5px] text-white/50">Term 1 report cards</span>
                  </span>
                  <ChevronRight width={16} height={16} className="text-gold-400 transition-transform group-hover:translate-x-0.5" />
                </button>
                <button
                  onClick={() => setPage('fees')}
                  className="group flex items-center gap-3 rounded-2xl bg-emerald-600 p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <span className="grid place-items-center w-10 h-10 rounded-xl bg-white/15 text-white shrink-0">
                    <Banknote width={18} height={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-extrabold text-white">Pay School Fees</span>
                    <span className="block text-[10.5px] text-white/70">Secure Paystack checkout</span>
                  </span>
                  <ChevronRight width={16} height={16} className="text-white transition-transform group-hover:translate-x-0.5" />
                </button>
                <button
                  onClick={() => setPage('bus')}
                  className="group flex items-center gap-3 rounded-2xl bg-gradient-to-r from-gold-500 to-gold-600 p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <span className="grid place-items-center w-10 h-10 rounded-xl bg-white/20 text-navy-950 shrink-0">
                    <Bus width={18} height={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-extrabold text-navy-950">Track School Bus</span>
                    <span className="block text-[10.5px] text-navy-800/70">Live GPS positions</span>
                  </span>
                  <ChevronRight width={16} height={16} className="text-navy-950 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          )}

          {/* ---------- CHILDREN ---------- */}
          {page === 'children' && (
            <div className="animate-fade grid gap-3 md:grid-cols-2">
              {myChildren.map((c) => (
                <ChildCard key={c.id} c={c} />
              ))}
              <Card className="p-5 flex flex-col items-center justify-center text-center border-dashed">
                <span className="grid place-items-center w-12 h-12 rounded-full bg-navy-50 text-navy-700">
                  <FileSignature width={20} height={20} />
                </span>
                <p className="mt-3 text-[13px] font-bold text-navy-950">Another child joining?</p>
                <p className="mt-1 text-[11.5px] text-slate-400">
                  Submit a new application for January 2027.
                </p>
                <button
                  onClick={() => setPage('admissions')}
                  className="mt-3 rounded-xl bg-navy-950 px-5 py-2.5 text-[12px] font-bold text-white hover:bg-navy-800 transition-all"
                >
                  Start Application
                </button>
              </Card>
            </div>
          )}

          {/* ---------- RESULTS ---------- */}
          {page === 'results' && (
            <div className="animate-fade max-w-xl mx-auto">
              <ResultChecker onToast={onToast} />
            </div>
          )}

          {/* ---------- FEES ---------- */}
          {page === 'fees' && (
            <div className="animate-fade max-w-xl mx-auto">
              <FeesScreen onToast={onToast} onPaid={() => {}} />
            </div>
          )}

          {/* ---------- HOMEWORK ---------- */}
          {page === 'homework' && (
            <div className="animate-fade space-y-4 max-w-3xl">
              <div className="grid grid-cols-3 gap-3">
                <Card className="p-4 text-center">
                  <p className="text-2xl font-extrabold text-navy-950">3</p>
                  <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Due this week</p>
                </Card>
                <Card className="p-4 text-center">
                  <p className="text-2xl font-extrabold text-emerald-600">1</p>
                  <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Submitted</p>
                </Card>
                <Card className="p-4 text-center">
                  <p className="text-2xl font-extrabold text-gold-600">0</p>
                  <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Overdue</p>
                </Card>
              </div>
              <div className="space-y-2">
                {homework.map((h) => (
                  <Card key={h.id} className="p-4 flex items-center gap-3">
                    <span className={`grid place-items-center w-9 h-9 rounded-xl shrink-0 ${
                      h.status === 'Due' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'
                    }`}>
                      <ClipboardList width={15} height={15} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] font-bold text-navy-950 truncate">
                        {h.subject} <span className="font-normal text-slate-400">• {h.child.split(' ')[0]}</span>
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">{h.task}</p>
                    </div>
                    <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold border ${
                      h.status === 'Due'
                        ? 'bg-amber-50 text-amber-600 border-amber-200'
                        : 'bg-emerald-50 text-emerald-600 border-emerald-200'
                    }`}>
                      {h.status === 'Due' ? `Due ${h.due}` : 'Submitted'}
                    </span>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* ---------- TIMETABLE ---------- */}
          {page === 'timetable' && (
            <div className="animate-fade max-w-3xl space-y-3">
              <p className="text-[12px] text-slate-500 font-medium px-1">
                Weekly timetable for {DEMO_STUDENT.name} — {DEMO_STUDENT.klass}
              </p>
              <div className="grid gap-3 md:grid-cols-3">
                {timetable.map((d) => (
                  <Card key={d.day} className="overflow-hidden">
                    <div className="bg-navy-950 px-4 py-2.5">
                      <p className="text-[12px] font-bold text-white">{d.day}</p>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {d.periods.map((p, i) => (
                        <div key={i} className="flex items-center justify-between px-4 py-2">
                          <span className="text-[11px] font-bold text-slate-400 tabular-nums">{p.time}</span>
                          <span className={`text-[12px] font-semibold ${p.subject === 'Break' ? 'text-gold-600' : 'text-slate-700'}`}>
                            {p.subject}
                          </span>
                        </div>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* ---------- ADMISSIONS / SHOP / BUS / CBT / NEWS ---------- */}
          {feature && <div className="animate-fade max-w-xl mx-auto">{feature}</div>}
        </main>
      </div>
    </div>
  );
}
