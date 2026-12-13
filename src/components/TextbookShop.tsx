import { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Trash2,
} from 'lucide-react';
import { books, DEMO_STUDENT, formatNaira, saveOrderToDb } from '@/lib/data';

type Cart = Record<number, number>;

export function TextbookShop({
  onToast,
  onOrdered,
}: {
  onToast: (m: string) => void;
  onOrdered: (o: { items: string; total: number }) => void;
}) {
  const [cart, setCart] = useState<Cart>({});
  const [checkout, setCheckout] = useState(false);
  const [orderRef, setOrderRef] = useState<string | null>(null);
  const [dbErr, setDbErr] = useState('');

  const count = Object.values(cart).reduce((s, n) => s + n, 0);
  const total = useMemo(
    () => Object.entries(cart).reduce((s, [id, q]) => {
      const b = books.find((x) => x.id === Number(id));
      return s + (b ? b.price * q : 0);
    }, 0),
    [cart]
  );

  const add = (id: number) => setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  const remove = (id: number) =>
    setCart((c) => {
      const q = (c[id] ?? 0) - 1;
      const next = { ...c };
      if (q <= 0) delete next[id];
      else next[id] = q;
      return next;
    });

  const quickLoad = () => {
    setCart({ 1: 1, 2: 1, 3: 1 });
    onToast('Demo booklist loaded — 3 required textbooks.');
  };

  const placeOrder = async () => {
    const summary = Object.entries(cart)
      .map(([id, q]) => `${books.find((b) => b.id === Number(id))?.title} x${q}`)
      .join(', ');
    const ref = 'RCA-SHOP-' + Date.now().toString().slice(-6);
    try {
      await saveOrderToDb({
        student_name: DEMO_STUDENT.name,
        student_class: DEMO_STUDENT.klass,
        items: summary,
        total,
        status: 'Confirmed',
      });
      setDbErr('');
    } catch {
      setDbErr('Order placed, but the school list could not sync right now.');
    }
    onOrdered({ items: summary, total });
    setOrderRef(ref);
    setCart({});
  };

  if (orderRef) {
    return (
      <div className="animate-pop rounded-2xl border border-emerald-200 bg-white p-6 text-center shadow-lg shadow-navy-950/5">
        <span className="mx-auto grid place-items-center w-14 h-14 rounded-full bg-emerald-100">
          <CheckCircle2 width={26} height={26} className="text-emerald-600" />
        </span>
        <p className="mt-4 text-lg font-serif font-bold text-navy-950">Order Confirmed</p>
        <p className="mt-1 text-[13px] text-slate-500">
          Your books will be delivered to {DEMO_STUDENT.name}'s class within 2 school days.
        </p>
        <p className="mt-4 rounded-xl bg-slate-50 border border-slate-100 px-4 py-3 font-mono text-[13px] font-bold text-navy-950">
          {orderRef}
        </p>
        {dbErr && <p className="mt-3 text-xs text-amber-600 font-medium">{dbErr}</p>}
        <button
          onClick={() => { setOrderRef(null); setCheckout(false); }}
          className="mt-4 w-full rounded-xl bg-navy-950 py-3 text-[13px] font-bold text-white hover:bg-navy-800 transition-all"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="animate-pop space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-serif text-lg font-bold text-navy-950">Textbook Shop</h3>
          <p className="text-[11px] text-slate-400">{DEMO_STUDENT.klass} booklist • 2026/27</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={quickLoad}
            className="rounded-lg border border-gold-300 bg-gold-50 px-3 py-2 text-[11px] font-bold text-gold-800 hover:bg-gold-100 transition-all"
          >
            Load Booklist
          </button>
          <button
            onClick={() => setCheckout(true)}
            disabled={count === 0}
            className="relative flex items-center gap-2 rounded-lg bg-navy-950 px-3.5 py-2 text-[11px] font-bold text-white hover:bg-navy-800 transition-all disabled:opacity-40"
          >
            <ShoppingCart width={13} height={13} />
            {formatNaira(total)}
            {count > 0 && (
              <span className="absolute -top-1.5 -right-1.5 grid place-items-center w-4.5 h-4.5 rounded-full bg-gold-500 text-[9px] font-extrabold text-navy-950">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="grid gap-2.5">
        {books.map((b) => {
          const inCart = cart[b.id] ?? 0;
          return (
            <div
              key={b.id}
              className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm shadow-navy-950/5"
            >
              <span className="grid place-items-center w-10 h-10 shrink-0 rounded-xl bg-navy-50 text-navy-700">
                <BookOpen width={17} height={17} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-bold text-navy-950 truncate">{b.title}</p>
                <p className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1.5">
                  {b.subject}
                  {b.tag && (
                    <span className={`rounded-full px-1.5 py-px text-[9px] font-bold ${
                      b.tag === 'Required' ? 'bg-emerald-50 text-emerald-600' : 'bg-sky-50 text-sky-600'
                    }`}>
                      {b.tag}
                    </span>
                  )}
                </p>
              </div>
              {inCart > 0 ? (
                <div className="flex items-center gap-1.5 rounded-lg bg-slate-100 p-1">
                  <button onClick={() => remove(b.id)} className="grid place-items-center w-7 h-7 rounded-md bg-white text-slate-600 shadow-sm" aria-label="Remove one">
                    <Minus width={13} height={13} />
                  </button>
                  <span className="w-4 text-center text-[13px] font-extrabold text-navy-950">{inCart}</span>
                  <button onClick={() => add(b.id)} className="grid place-items-center w-7 h-7 rounded-md bg-navy-950 text-white shadow-sm" aria-label="Add one">
                    <Plus width={13} height={13} />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => add(b.id)}
                  className="shrink-0 rounded-lg bg-navy-950 px-3.5 py-2 text-[11px] font-bold text-white hover:bg-navy-800 active:scale-[0.98] transition-all"
                >
                  {formatNaira(b.price)}
                </button>
              )}
            </div>
          );
        })}
      </div>

      {checkout && (
        <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center">
          <button
            aria-label="Close"
            onClick={() => setCheckout(false)}
            className="absolute inset-0 bg-navy-950/70 backdrop-blur-[2px] cursor-default"
          />
          <div className="relative w-full sm:max-w-sm animate-slide-up rounded-t-3xl sm:rounded-2xl bg-white p-5 shadow-2xl">
            <p className="font-serif text-lg font-bold text-navy-950">Order Summary</p>
            <div className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-100">
              {Object.entries(cart).map(([id, q]) => {
                const b = books.find((x) => x.id === Number(id))!;
                return (
                  <div key={id} className="flex items-center justify-between px-4 py-2.5 text-[12.5px]">
                    <span className="text-slate-600 truncate pr-3">{b.title} × {q}</span>
                    <span className="font-bold text-navy-950 tabular-nums">{formatNaira(b.price * q)}</span>
                  </div>
                );
              })}
              <div className="flex items-center justify-between bg-navy-950 px-4 py-3">
                <span className="text-[11px] uppercase tracking-wider text-white/60 font-bold">Total</span>
                <span className="text-lg font-extrabold text-gold-400">{formatNaira(total)}</span>
              </div>
            </div>
            {dbErr && <p className="mt-3 text-xs text-amber-600 font-medium">{dbErr}</p>}
            <button
              onClick={placeOrder}
              className="mt-4 w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 py-3.5 text-[13px] font-extrabold text-navy-950 shadow-md shadow-gold-500/25 active:scale-[0.99] transition-all"
            >
              <ShieldCheck width={15} height={15} /> Confirm Order — Pay on Delivery
            </button>
            <button
              onClick={() => setCheckout(false)}
              className="mt-2.5 w-full rounded-xl border border-slate-200 py-3 text-[12px] font-semibold text-slate-500 hover:bg-slate-50 transition-all"
            >
              Keep Editing
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function TrashIcon() {
  return <Trash2 width={14} height={14} />;
}
