import { useCallback, useEffect, useState } from 'react';
import { SiteHeader, useAdminRoute } from '@/components/SiteHeader';
import { PortalSection } from '@/components/PortalSection';
import { Programs } from '@/components/Programs';
import { Testimonials } from '@/components/Testimonials';
import { AdmissionCta } from '@/components/AdmissionCta';
import { ParentLogin } from '@/components/ParentLogin';
import { ParentPortal } from '@/components/ParentPortal';
import { AdminLogin } from '@/components/AdminLogin';
import { AdminDashboard, type ShopOrder } from '@/components/AdminDashboard';
import { Hero } from '@/components/Hero';
import { WhyCrest } from '@/components/WhyCrest';
import { StaffDirectory } from '@/components/StaffDirectory';
import { BoardingFees } from '@/components/BoardingFees';
import { TermCalendar } from '@/components/TermCalendar';
import { useToast } from '@/components/Toast';
import { initialApplicants, type ApplicantRow } from '@/lib/data';
import type { Application } from '@/components/AdmissionsForm';

type Area = 'site' | 'parentLogin' | 'parentPortal' | 'adminLogin' | 'adminDashboard';

export default function App() {
  const [area, setArea] = useState<Area>('site');
  const [family, setFamily] = useState('Okafor');
  const [applicants, setApplicants] = useState<ApplicantRow[]>(initialApplicants);
  const [orders, setOrders] = useState<ShopOrder[]>([]);
  const { showToast, toastNode } = useToast();

  const openAdmin = useCallback(() => {
    setArea((a) => (a === 'adminLogin' || a === 'adminDashboard' ? a : 'adminLogin'));
    window.scrollTo({ top: 0 });
  }, []);

  useAdminRoute(openAdmin);

  useEffect(() => {
    if (area !== 'site') window.scrollTo({ top: 0 });
  }, [area]);

  const addApplicant = (app: Application) => {
    setApplicants((prev) => [
      {
        id: Date.now(),
        student: app.studentName,
        klass: app.klass,
        parent: 'New applicant',
        reference: app.reference,
        status: 'Under Review',
      },
      ...prev,
    ]);
  };

  const goSite = () => {
    if (window.location.hash === '#/admin') {
      history.replaceState(null, '', window.location.pathname);
    }
    setArea('site');
    window.scrollTo({ top: 0 });
  };

  const startParentLogin = () => {
    setArea('parentLogin');
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {area === 'site' && (
        <>
          <SiteHeader onPortal={startParentLogin} onApply={startParentLogin} />
          <main>
            <Hero
              onApply={startParentLogin}
              onExplore={() =>
                document.getElementById('why')?.scrollIntoView({ behavior: 'smooth' })
              }
            />
            <WhyCrest />
            <Programs />
            <StaffDirectory />
            <BoardingFees />
            <TermCalendar />
            <Testimonials />
            <PortalSection onPortal={startParentLogin} />
            <AdmissionCta onApply={startParentLogin} />
            <Footer />
          </main>
        </>
      )}

      {area === 'parentLogin' && (
        <ParentLogin
          onBack={goSite}
          onSuccess={(name) => {
            setFamily(name);
            setArea('parentPortal');
            showToast('Welcome to the family portal.');
          }}
          onToast={showToast}
        />
      )}

      {area === 'parentPortal' && (
        <ParentPortal
          family={family}
          onSignOut={goSite}
          onToast={showToast}
          onApplicantAdded={addApplicant}
        />
      )}

      {area === 'adminLogin' && (
        <AdminLogin
          onSuccess={() => setArea('adminDashboard')}
          onBack={goSite}
          onToast={showToast}
        />
      )}

      {area === 'adminDashboard' && (
        <AdminDashboard
          onToast={showToast}
          applicants={applicants}
          orders={orders}
          onMarkOrderDelivered={(id) =>
            setOrders((os) =>
              os.map((o) => (o.id === id ? { ...o, status: 'Delivered' as const } : o))
            )
          }
          onSignOut={goSite}
        />
      )}

      {toastNode}
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-serif text-[15px] font-bold">Royal Crest Academy</p>
            <p className="mt-3 text-[12.5px] leading-relaxed text-white/55">
              Raising Nigeria's next generation of leaders through academic excellence, character
              and service — since 2004.
            </p>
          </div>
          <div className="space-y-3 text-[13px] text-white/70">
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/40">Contact</p>
            <p>Plot 12, Aminu Kano Crescent, Wuse II, Abuja</p>
            <p>+234 809 000 1111</p>
            <p>hello@royalcrestabuja.edu.ng</p>
          </div>
          <div className="space-y-3 text-[13px] text-white/70">
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/40">
              School Hours
            </p>
            <p>Mon — Fri: 7:30 am — 4:00 pm</p>
            <p>Saturday: Clubs & Sports, 9 am — 1 pm</p>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="text-[11px] text-white/40">
            © 2026 Royal Crest Academy, Wuse II, Abuja. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
