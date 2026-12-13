import { useMemo, useState } from 'react';
import { BadgeCheck, Bell, BookOpen, Bus, CircleCheck as CheckCircle2, Clock, Crown, Signature as FileSignature, GraduationCap, LayoutDashboard, LogOut, Megaphone, Menu, MessageCircle, Newspaper, Phone, Search, Send, TrendingUp, Users, Wallet, X } from 'lucide-react';
import {
  adminSummary,
  busRoutes,
  books,
  formatNaira,
  saveNewsToDb,
  students as allStudents,
  type ApplicantRow,
  type StudentRow,
} from '@/lib/data';
import { staff } from '@/lib/site';
import {
  admissionPipeline,
  attendanceToday,
  enrollment,
  fmtMillions,
  recentTransactions,
  revenueTrend,
} from '@/lib/adminData';

export type ShopOrder = {
  id: string;
  student: string;
  klass: string;
  items: string;
  total: number;
  status: 'Confirmed' | 'Delivered';
};

type Page =
  | 'overview'
  | 'finance'
  | 'admissions'
  | 'students'
  | 'staff'
  | 'transport'
  | 'shop'
  | 'news';

const NAV: { id: Page; label: string; icon: typeof Crown }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'finance', label: 'Fees & Finance', icon: Wallet },
  { id: 'admissions', label: 'Admissions', icon: FileSignature },
  { id: 'students', label: 'Students', icon: Users },
  { id: 'staff', label: 'Staff Directory', icon: GraduationCap },
  { id: 'transport', label: 'Transport', icon: Bus },
  { id: 'shop', label: 'Book Shop', icon: BookOpen },
  { id: 'news', label: 'News & Announcements', icon: Newspaper },
];

const PAGE_META: Record<Page, { title: string; sub: string }> = {
  overview: { title: 'School Overview', sub: 'First Term 2026/27 • Live snapshot' },
  finance: { title: 'Fees & Finance', sub: 'Collections, transactions & reminders' },
  admissions: { title: 'Admissions', sub: 'January 2027 entry pipeline' },
  students: { title: 'Student Enrolment', sub: '1,200 students across four schools' },
  staff: { title: 'Staff Directory', sub: 'Leadership & faculty' },
  transport: { title: 'Transport', sub: 'Live bus routes & fleet' },
  shop: { title: 'Book Shop', sub: 'Orders & catalogue' },
  news: { title: 'News & Announcements', sub: 'Publish to the parent portal' },
};

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-slate-200 bg-white shadow-sm shadow-navy-950/5 ${className}`}>
      {children}
    </div>
  );
}

function Kpi({
  label,
  value,
  sub,
  icon: Icon,
  tint,
}: {
  label: string;
  value: string;
  sub: string;
  icon: typeof Wallet;
  tint: string;
}) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{label}</p>
        <span className={`grid place-items-center w-8 h-8 rounded-lg ${tint}`}>
          <Icon width={15} height={15} />
        </span>
      </div>
      <p className="mt-2 text-xl font-extrabold text-navy-950 tracking-tight tabular-nums">{value}</p>
      <p className="text-[10px] font-medium text-slate-400 mt-0.5">{sub}</p>
    </Card>
  );
}

function PanelTitle({ icon: Icon, children }: { icon: typeof Wallet; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
      <Icon width={12} height={12} /> {children}
    </p>
  );
}

export function AdminDashboard({
  onToast,
  applicants,
  orders,
  onMarkOrderDelivered,
  onSignOut,
}: {
  onToast: (m: string) => void;
  applicants: ApplicantRow[];
  orders: ShopOrder[];
  onMarkOrderDelivered: (id: string) => void;
  onSignOut: () => void;
}) {
  const [page, setPage] = useState<Page>('overview');
  const [navOpen, setNavOpen] = useState(false);
  const [rows, setRows] = useState<StudentRow[]>(allStudents);
  const [reminded, setReminded] = useState<Record<number, boolean>>({});
  const [query, setQuery] = useState('');
  const [nTitle, setNTitle] = useState('');
  const [nCat, setNCat] = useState('Announcement');
  const [publishing, setPublishing] = useState(false);

  const pending = rows.filter((r) => r.status === 'Pending');
  const filteredStudents = useMemo(
    () =>
      rows.filter((s) =>
        (s.student + ' ' + s.klass + ' ' + s.parent).toLowerCase().includes(query.toLowerCase())
      ),
    [rows, query]
  );

  const sendReminders = () => {
    if (pending.length === 0) {
      onToast('All fees collected — no reminders needed.');
      return;
    }
    onToast(`Reminder queued to ${pending.length} parents via WhatsApp.`);
    setReminded(Object.fromEntries(pending.map((p) => [p.id, true])));
  };

  const publish = async () => {
    if (!nTitle.trim() || publishing) return;
    setPublishing(true);
    try {
      await saveNewsToDb({
        title: nTitle.trim(),
        body: `${nTitle.trim()} — published from the Proprietor dashboard, ${new Date().toLocaleDateString('en-NG', { day: 'numeric', month: 'long', year: 'numeric' })}. Details will follow on WhatsApp and the notice board.`,
        category: nCat,
        author: 'Proprietor’s Office',
      });
      onToast('News published — live on the parent portal now.');
      setNTitle('');
    } catch {
      onToast('Could not publish right now — please try again.');
    } finally {
      setPublishing(false);
    }
  };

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
          {id === 'finance' && pending.length > 0 && (
            <span className="grid place-items-center min-w-4.5 h-4.5 rounded-full bg-amber-400 px-1 text-[9px] font-extrabold text-navy-950">
              {pending.length}
            </span>
          )}
          {id === 'admissions' && applicants.length > 0 && (
            <span className="grid place-items-center min-w-4.5 h-4.5 rounded-full bg-sky-400 px-1 text-[9px] font-extrabold text-navy-950">
              {applicants.length}
            </span>
          )}
        </button>
      ))}
    </nav>
  );

  const brandNode = (
    <div className="flex items-center gap-3 border-b border-white/10 px-5 py-5">
      <span className="grid place-items-center w-10 h-10 rounded-xl bg-gold-400/15 border border-gold-400/30 text-gold-400">
        <Crown width={18} height={18} />
      </span>
      <div className="min-w-0">
        <p className="font-serif text-[14px] font-bold text-white leading-tight">Royal Crest Academy</p>
        <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-gold-400">
          Admin Console
        </p>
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
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
              <p className="font-serif text-[14px] font-bold text-white">Admin Console</p>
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
        {/* Topbar */}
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
              onClick={() => {
                setPage('finance');
                setNavOpen(false);
              }}
              className="relative rounded-xl border border-slate-200 bg-white p-2.5 text-slate-500 hover:text-navy-950 transition-colors"
              aria-label="Notifications"
            >
              <Bell width={16} height={16} />
              {pending.length > 0 && (
                <span className="absolute -top-1 -right-1 grid place-items-center min-w-4.5 h-4.5 rounded-full bg-red-500 px-1 text-[9px] font-extrabold text-white">
                  {pending.length}
                </span>
              )}
            </button>
            <span className="hidden sm:flex items-center gap-2 rounded-xl bg-navy-950 px-3.5 py-2.5">
              <span className="grid place-items-center w-6 h-6 rounded-full bg-gold-400 text-[10px] font-extrabold text-navy-950">
                P
              </span>
              <span className="text-[12px] font-bold text-white">Proprietor</span>
            </span>
          </div>
        </header>

        <main className="px-4 sm:px-6 py-6 max-w-6xl">
          {/* ---------- OVERVIEW ---------- */}
          {page === 'overview' && (
            <div className="animate-fade space-y-4">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <Kpi label="Students Enrolled" value="1,200" sub="+41 this session" icon={Users} tint="bg-navy-50 text-navy-700" />
                <Kpi label="Fees Collected" value={fmtMillions(adminSummary.collected)} sub="89% of term target" icon={Wallet} tint="bg-emerald-50 text-emerald-600" />
                <Kpi label="Pending Fees" value={String(pending.length)} sub="parents to remind" icon={Clock} tint="bg-amber-50 text-amber-600" />
                <Kpi label="Jan 2027 Applicants" value={String(adminSummary.applicants + applicants.length)} sub="admissions open" icon={FileSignature} tint="bg-gold-100 text-gold-700" />
              </div>

              <div className="grid gap-4 lg:grid-cols-3">
                <Card className="p-5 lg:col-span-2">
                  <PanelTitle icon={TrendingUp}>Fee Collection Trend</PanelTitle>
                  <div className="mt-4 flex items-end justify-between gap-3 h-36">
                    {revenueTrend.map((r) => {
                      const max = revenueTrend[revenueTrend.length - 1].amount;
                      return (
                        <div key={r.month} className="flex flex-1 flex-col items-center gap-2">
                          <span className="text-[9.5px] font-bold text-slate-400 tabular-nums">
                            {fmtMillions(r.amount)}
                          </span>
                          <div
                            className="w-full rounded-t-lg bg-gradient-to-t from-navy-950 to-navy-700 transition-all"
                            style={{ height: `${(r.amount / max) * 100}%` }}
                          />
                          <span className="text-[10px] font-bold text-slate-500">{r.month}</span>
                        </div>
                      );
                    })}
                  </div>
                </Card>

                <Card className="p-5">
                  <PanelTitle icon={CheckCircle2}>Attendance Today</PanelTitle>
                  <p className="mt-3 text-3xl font-extrabold text-navy-950 tabular-nums">
                    {attendanceToday.present}
                    <span className="text-slate-300 text-lg font-bold">/{attendanceToday.total}</span>
                  </p>
                  <div className="mt-3 flex gap-2 text-[11px] font-bold">
                    <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-emerald-700">
                      {attendanceToday.present} present
                    </span>
                    <span className="rounded-full bg-amber-50 border border-amber-200 px-2.5 py-1 text-amber-700">
                      {attendanceToday.late} late
                    </span>
                    <span className="rounded-full bg-red-50 border border-red-200 px-2.5 py-1 text-red-600">
                      {attendanceToday.absent} absent
                    </span>
                  </div>
                  <div className="mt-4 space-y-2">
                    <PanelTitle icon={Users}>Quick Actions</PanelTitle>
                    <button onClick={sendReminders} className="w-full rounded-lg bg-emerald-600 py-2.5 text-[11.5px] font-bold text-white hover:bg-emerald-500 transition-all">
                      Send Fee Reminders
                    </button>
                    <button onClick={() => setPage('admissions')} className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 text-[11.5px] font-bold text-slate-600 hover:bg-slate-100 transition-all">
                      Review Applicants
                    </button>
                  </div>
                </Card>
              </div>

              <Card className="overflow-hidden">
                <div className="border-b border-slate-100 px-5 py-3.5">
                  <PanelTitle icon={Wallet}>Recent Transactions</PanelTitle>
                </div>
                <div className="divide-y divide-slate-100">
                  {recentTransactions.map((t) => (
                    <div key={t.id} className="flex items-center gap-3 px-5 py-3">
                      <span className="grid place-items-center w-9 h-9 rounded-full bg-emerald-50 text-emerald-600 shrink-0">
                        <BadgeCheck width={15} height={15} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[12.5px] font-bold text-navy-950 truncate">{t.student} <span className="font-normal text-slate-400">• {t.klass}</span></p>
                        <p className="text-[10.5px] text-slate-400">{t.id} • {t.method} • {t.time}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-[13px] font-extrabold text-navy-950 tabular-nums">{formatNaira(t.amount)}</p>
                        <span className={`text-[9.5px] font-bold ${t.status === 'Verified' ? 'text-emerald-600' : 'text-amber-600'}`}>
                          {t.status.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-5">
                <PanelTitle icon={GraduationCap}>Enrolment by School</PanelTitle>
                <div className="mt-4 space-y-2.5">
                  {enrollment.map((e) => {
                    const max = Math.max(...enrollment.map((x) => x.students));
                    return (
                      <div key={e.klass} className="flex items-center gap-3">
                        <span className="w-20 shrink-0 text-[11.5px] font-bold text-slate-600">{e.klass}</span>
                        <div className="h-6 flex-1 rounded-lg bg-slate-100 overflow-hidden">
                          <div
                            className="h-full rounded-lg bg-gradient-to-r from-gold-500 to-gold-400"
                            style={{ width: `${(e.students / max) * 100}%` }}
                          />
                        </div>
                        <span className="w-10 text-right text-[12px] font-extrabold text-navy-950 tabular-nums">{e.students}</span>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </div>
          )}

          {/* ---------- FINANCE ---------- */}
          {page === 'finance' && (
            <div className="animate-fade space-y-4">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <Kpi label="Collected This Term" value={fmtMillions(adminSummary.collected)} sub="all classes" icon={Wallet} tint="bg-emerald-50 text-emerald-600" />
                <Kpi label="Collection Rate" value={`${adminSummary.rate}%`} sub="of ₦54.7M billed" icon={TrendingUp} tint="bg-sky-50 text-sky-600" />
                <Kpi label="Outstanding" value={formatNaira(pending.reduce((s, r) => s + r.totalDue - r.totalPaid, 0))} sub={`${pending.length} students`} icon={Clock} tint="bg-amber-50 text-amber-600" />
                <Kpi label="Transactions Today" value="2" sub="verified on ledger" icon={BadgeCheck} tint="bg-navy-50 text-navy-700" />
              </div>

              <div className="flex items-center justify-between gap-3">
                <p className="text-[12px] text-slate-500 font-medium px-1">
                  {pending.length} pending • {rows.length - pending.length} paid
                </p>
                <button
                  onClick={sendReminders}
                  className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2.5 text-[12px] font-bold text-white shadow-sm shadow-emerald-600/25 hover:bg-emerald-500 active:scale-[0.98] transition-all"
                >
                  <MessageCircle width={14} height={14} /> Send WhatsApp Fee Reminder
                </button>
              </div>

              <div className="grid gap-3 lg:grid-cols-2">
                {rows.map((s) => {
                  const isPaid = s.status === 'Paid';
                  return (
                    <Card key={s.id} className="p-3.5">
                      <div className="flex items-center gap-3">
                        <span className={`grid place-items-center w-9 h-9 rounded-full text-[11px] font-extrabold shrink-0 ${isPaid ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                          {s.student.split(' ').map((w) => w[0]).join('')}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[13px] font-bold text-navy-950 truncate">{s.student}</p>
                          <p className="text-[11px] text-slate-400">{s.klass} • {s.parent}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${isPaid ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' : 'bg-amber-50 text-amber-600 border border-amber-200'}`}>
                            {isPaid ? <BadgeCheck width={10} height={10} /> : <Clock width={10} height={10} />}
                            {s.status}
                          </span>
                          <p className="mt-0.5 text-[11px] font-semibold text-slate-500 tabular-nums">
                            {isPaid ? formatNaira(s.totalPaid) : formatNaira(s.totalDue - s.totalPaid) + ' due'}
                          </p>
                        </div>
                      </div>
                      {!isPaid && (
                        <div className="mt-2.5 flex gap-2">
                          <button
                            onClick={() => {
                              setReminded((r) => ({ ...r, [s.id]: true }));
                              onToast(`Reminder sent to ${s.parent} — ${s.student}'s fees.`);
                            }}
                            className="flex-1 flex items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 py-2 text-[11px] font-bold text-emerald-700 hover:bg-emerald-100 transition-all"
                          >
                            <MessageCircle width={12} height={12} />
                            {reminded[s.id] ? 'Reminder Sent' : 'Remind Parent'}
                          </button>
                          <button
                            onClick={() => setRows((rs) => rs.map((r) => (r.id === s.id ? { ...r, status: 'Paid' as const, totalPaid: r.totalDue } : r)))}
                            className="flex-1 rounded-lg border border-slate-200 bg-slate-50 py-2 text-[11px] font-bold text-slate-600 hover:bg-slate-100 transition-all"
                          >
                            Mark as Paid
                          </button>
                        </div>
                      )}
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* ---------- ADMISSIONS ---------- */}
          {page === 'admissions' && (
            <div className="animate-fade space-y-4">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {admissionPipeline.map((s) => (
                  <Kpi key={s.stage} label={s.stage} value={String(s.count)} sub="this cycle" icon={FileSignature} tint={s.tint} />
                ))}
              </div>

              {applicants.length === 0 && (
                <Card className="px-4 py-8 text-center text-[12px] text-slate-400">
                  No new applicants yet. Submissions from the admissions form appear here instantly.
                </Card>
              )}

              <div className="grid gap-3 lg:grid-cols-2">
                {applicants.map((a) => (
                  <Card key={a.id} className="p-3.5">
                    <div className="flex items-center gap-3">
                      <span className="grid place-items-center w-9 h-9 rounded-full bg-navy-50 text-navy-700 shrink-0">
                        <Users width={15} height={15} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] font-bold text-navy-950 truncate">
                          {a.student} <span className="font-normal text-slate-400">• {a.klass}</span>
                        </p>
                        <p className="text-[11px] text-slate-400 font-mono">{a.reference} — {a.parent}</p>
                      </div>
                      <span className="shrink-0 rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5 text-[10px] font-bold text-amber-600">
                        {a.status}
                      </span>
                    </div>
                    <div className="mt-2.5 flex gap-2">
                      <button
                        onClick={() => onToast(`Assessment slip for ${a.student} queued to ${a.reference}.`)}
                        className="flex-1 rounded-lg border border-navy-200 bg-navy-50 py-2 text-[11px] font-bold text-navy-700 hover:bg-navy-100 transition-all"
                      >
                        Send Assessment Slip
                      </button>
                      <button
                        onClick={() => onToast(`${a.student} accepted — offer letter drafted for ${a.reference}.`)}
                        className="flex-1 rounded-lg border border-emerald-200 bg-emerald-50 py-2 text-[11px] font-bold text-emerald-700 hover:bg-emerald-100 transition-all"
                      >
                        Accept Applicant
                      </button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* ---------- STUDENTS ---------- */}
          {page === 'students' && (
            <div className="animate-fade space-y-4">
              <div className="relative max-w-sm">
                <Search width={15} height={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search students, classes or parents…"
                  className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-3 text-[13px] text-slate-800 placeholder:text-slate-300 outline-none focus:border-navy-500 focus:ring-4 focus:ring-navy-500/10 transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <Kpi label="Total Enrolled" value="1,200" sub="Nursery to SS 3" icon={Users} tint="bg-navy-50 text-navy-700" />
                <Kpi label="Boarders" value="312" sub="26% of students" icon={GraduationCap} tint="bg-gold-100 text-gold-700" />
                <Kpi label="Avg. Class Size" value="18" sub="target max 22" icon={BookOpen} tint="bg-sky-50 text-sky-600" />
                <Kpi label="Staff Count" value="96" sub="teaching & support" icon={FileSignature} tint="bg-emerald-50 text-emerald-600" />
              </div>

              <div className="grid gap-3 lg:grid-cols-2">
                {filteredStudents.map((s) => (
                  <Card key={s.id} className="p-3.5 flex items-center gap-3">
                    <span className="grid place-items-center w-9 h-9 rounded-full bg-navy-950 text-gold-400 text-[11px] font-extrabold shrink-0">
                      {s.student.split(' ').map((w) => w[0]).join('')}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-bold text-navy-950 truncate">{s.student}</p>
                      <p className="text-[11px] text-slate-400">{s.klass} • {s.parent}</p>
                    </div>
                    <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold border ${s.status === 'Paid' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 'bg-amber-50 text-amber-600 border-amber-200'}`}>
                      {s.status}
                    </span>
                  </Card>
                ))}
                {filteredStudents.length === 0 && (
                  <Card className="lg:col-span-2 px-4 py-8 text-center text-[12px] text-slate-400">
                    No students match “{query}”.
                  </Card>
                )}
              </div>
            </div>
          )}

          {/* ---------- STAFF ---------- */}
          {page === 'staff' && (
            <div className="animate-fade grid gap-3 md:grid-cols-2">
              {staff.map((m) => (
                <Card key={m.name} className="p-4 flex items-center gap-4">
                  <img
                    src={m.photo}
                    alt={m.name}
                    loading="lazy"
                    className="w-14 h-14 rounded-2xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[13.5px] font-bold text-navy-950 truncate">{m.name}</p>
                    <p className="text-[11.5px] font-semibold text-gold-700">{m.role}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5 truncate">{m.credentials}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-slate-50 border border-slate-200 px-2.5 py-1 text-[10px] font-bold text-slate-500">
                    {m.years}+ yrs
                  </span>
                </Card>
              ))}
            </div>
          )}

          {/* ---------- TRANSPORT ---------- */}
          {page === 'transport' && (
            <div className="animate-fade space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <Kpi label="Active Buses" value={String(busRoutes.length)} sub="morning routes" icon={Bus} tint="bg-amber-50 text-amber-600" />
                <Kpi label="Students on Route" value="184" sub="daily riders" icon={Users} tint="bg-navy-50 text-navy-700" />
                <Kpi label="On-Time Rate" value="97%" sub="this term" icon={CheckCircle2} tint="bg-emerald-50 text-emerald-600" />
              </div>

              <div className="grid gap-3 lg:grid-cols-2">
                {busRoutes.map((r) => (
                  <Card key={r.id} className="overflow-hidden">
                    <div className="flex items-center gap-3 bg-navy-950 px-4 py-3">
                      <span className="grid place-items-center w-9 h-9 rounded-lg bg-gold-400/15 text-gold-400">
                        <Bus width={17} height={17} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[12.5px] font-bold text-white truncate">{r.name}</p>
                        <p className="text-[10px] text-white/50">{r.plate} • {r.driver}</p>
                      </div>
                      <span className="shrink-0 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 text-[9px] font-bold text-emerald-300">
                        {r.status.toUpperCase()}
                      </span>
                    </div>
                    <div className="px-4 py-3 flex items-center justify-between">
                      <p className="text-[12px] font-semibold text-slate-600">
                        Now at: <span className="text-navy-950 font-bold">{r.stops[r.currentStop].name}</span>
                      </p>
                      <button
                        onClick={() => onToast(`Calling driver ${r.driver}…`)}
                        className="flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] font-bold text-emerald-700 hover:bg-emerald-100 transition-all"
                      >
                        <Phone width={12} height={12} /> Call Driver
                      </button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* ---------- BOOK SHOP ---------- */}
          {page === 'shop' && (
            <div className="animate-fade space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <Kpi label="Orders" value={String(orders.length)} sub="this week" icon={BookOpen} tint="bg-indigo-50 text-indigo-600" />
                <Kpi label="Catalogue" value={String(books.length)} sub="titles in stock" icon={BookOpen} tint="bg-navy-50 text-navy-700" />
                <Kpi label="Revenue" value={formatNaira(orders.reduce((s, o) => s + o.total, 0))} sub="all orders" icon={Wallet} tint="bg-emerald-50 text-emerald-600" />
              </div>

              {orders.length === 0 && (
                <Card className="px-4 py-8 text-center text-[12px] text-slate-400">
                  No book orders yet. Orders from the parent textbook shop appear here.
                </Card>
              )}

              <div className="grid gap-3 lg:grid-cols-2">
                {orders.map((o) => (
                  <Card key={o.id} className="p-3.5">
                    <div className="flex items-center gap-3">
                      <span className="grid place-items-center w-9 h-9 rounded-full bg-indigo-50 text-indigo-600 shrink-0">
                        <BookOpen width={15} height={15} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] font-bold text-navy-950 truncate">
                          {o.student} <span className="font-normal text-slate-400">• {o.klass}</span>
                        </p>
                        <p className="text-[11px] text-slate-400 truncate">{o.items}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-[13px] font-extrabold text-navy-950 tabular-nums">{formatNaira(o.total)}</p>
                        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9.5px] font-bold ${
                          o.status === 'Delivered'
                            ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                            : 'bg-sky-50 text-sky-600 border border-sky-200'
                        }`}>
                          {o.status}
                        </span>
                      </div>
                    </div>
                    {o.status === 'Confirmed' && (
                      <button
                        onClick={() => {
                          onMarkOrderDelivered(o.id);
                          onToast(`Order marked delivered to ${o.student}.`);
                        }}
                        className="mt-2.5 w-full flex items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 py-2 text-[11px] font-bold text-emerald-700 hover:bg-emerald-100 transition-all"
                      >
                        <CheckCircle2 width={12} height={12} /> Mark as Delivered
                      </button>
                    )}
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* ---------- NEWS ---------- */}
          {page === 'news' && (
            <div className="animate-fade space-y-4 max-w-2xl">
              <Card className="p-5">
                <PanelTitle icon={Megaphone}>Publish to Parent Portal</PanelTitle>
                <input
                  value={nTitle}
                  onChange={(e) => setNTitle(e.target.value)}
                  placeholder="Headline, e.g. Inter-house Sports holds 6 March"
                  className="mt-3 w-full rounded-xl border border-slate-200 px-4 py-3 text-[13px] text-slate-800 placeholder:text-slate-300 outline-none focus:border-navy-500 focus:ring-4 focus:ring-navy-500/10 transition-colors"
                />
                <div className="mt-2.5 flex gap-2 overflow-x-auto no-scrollbar">
                  {['Announcement', 'Achievement', 'Admissions', 'Facilities'].map((c) => (
                    <button
                      key={c}
                      onClick={() => setNCat(c)}
                      className={`shrink-0 rounded-full border px-3 py-1.5 text-[10.5px] font-bold transition-all ${
                        nCat === c ? 'bg-navy-950 text-white border-navy-950' : 'border-slate-200 text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <button
                  onClick={publish}
                  disabled={!nTitle.trim() || publishing}
                  className="mt-3 w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 py-3 text-[12.5px] font-extrabold text-navy-950 shadow-md shadow-gold-500/25 active:scale-[0.99] transition-all disabled:opacity-40"
                >
                  <Send width={13} height={13} /> {publishing ? 'Publishing…' : 'Publish to News Feed'}
                </button>
                <p className="mt-2 text-center text-[10px] text-slate-400">
                  Published stories appear instantly in the parents' School News feed.
                </p>
              </Card>

              <p className="px-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Recently published
              </p>
              {[
                { id: 'n1', title: 'Royal Crest Wins National Robotics Championship', category: 'Achievement' },
                { id: 'n2', title: 'January 2027 Entrance Assessment Dates Released', category: 'Admissions' },
                { id: 'n3', title: 'New STEM & Robotics Lab Commissioned', category: 'Facilities' },
              ].map((p) => (
                <Card key={p.id} className="p-3.5 flex items-center gap-3">
                  <span className="grid place-items-center w-8 h-8 rounded-lg bg-gold-50 text-gold-700 shrink-0">
                    <Newspaper width={14} height={14} />
                  </span>
                  <p className="flex-1 min-w-0 text-[12.5px] font-semibold text-slate-700 truncate">{p.title}</p>
                  <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[9.5px] font-bold text-slate-500">{p.category}</span>
                </Card>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
