import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlarmClock,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  MonitorPlay,
  Sparkles,
  X,
} from 'lucide-react';
import { cbtQuestions, CBT_DURATION_SECONDS, DEMO_STUDENT } from '@/lib/data';

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export function CbtPortal({ onToast }: { onToast: (m: string) => void }) {
  const [stage, setStage] = useState<'intro' | 'exam' | 'result'>('intro');
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [left, setLeft] = useState(CBT_DURATION_SECONDS);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const subjects = useMemo(
    () => Array.from(new Set(cbtQuestions.map((q) => q.subject))),
    []
  );
  const answeredCount = Object.keys(answers).length;
  const score = cbtQuestions.reduce((s, q) => s + (answers[q.id] === q.answer ? 1 : 0), 0);
  const percent = Math.round((score / cbtQuestions.length) * 100);

  useEffect(() => {
    if (stage !== 'exam') return;
    timer.current = setInterval(() => {
      setLeft((t) => {
        if (t <= 1) {
          clearInterval(timer.current!);
          setStage('result');
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [stage]);

  const start = () => {
    setIdx(0);
    setAnswers({});
    setLeft(CBT_DURATION_SECONDS);
    setStage('exam');
  };

  const demoFill = () => {
    setAnswers(Object.fromEntries(cbtQuestions.map((q) => [q.id, q.answer])));
    onToast('Demo answers filled — all 10 questions answered correctly.');
  };

  if (stage === 'intro') {
    return (
      <div className="animate-pop rounded-2xl border border-slate-200 bg-white shadow-lg shadow-navy-950/5 overflow-hidden">
        <div className="bg-navy-950 px-5 py-5 text-center">
          <span className="mx-auto grid place-items-center w-12 h-12 rounded-xl bg-gold-400/15 text-gold-400">
            <MonitorPlay width={22} height={22} />
          </span>
          <p className="mt-3 text-lg font-serif font-bold text-white">CBT Practice Portal</p>
          <p className="text-[11px] text-white/50 mt-0.5">Computer-Based Test • Term 1 Practice</p>
        </div>
        <div className="p-5">
          <div className="grid grid-cols-3 gap-2 text-center">
            {[
              ['10', 'Questions'],
              ['5 min', 'Time Limit'],
              ['JSS 2', 'Level'],
            ].map(([v, l]) => (
              <div key={l} className="rounded-xl bg-slate-50 border border-slate-100 py-3">
                <p className="text-lg font-extrabold text-navy-950">{v}</p>
                <p className="text-[10px] font-medium text-slate-400">{l}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-xl bg-slate-50 border border-slate-100 px-4 py-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Subjects</p>
            <p className="mt-1 text-[12.5px] text-slate-600">{subjects.join(' • ')}</p>
          </div>
          <button
            onClick={start}
            className="mt-4 w-full rounded-xl bg-navy-950 py-3.5 text-[13px] font-bold text-white hover:bg-navy-800 active:scale-[0.99] transition-all"
          >
            Start Practice Exam
          </button>
        </div>
      </div>
    );
  }

  if (stage === 'exam') {
    const q = cbtQuestions[idx];
    return (
      <div className="animate-fade space-y-3">
        <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Question {idx + 1} of {cbtQuestions.length}
            </p>
            <p className="text-[13px] font-extrabold text-navy-950">{q.subject}</p>
          </div>
          <span className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-extrabold tabular-nums ${
            left < 60 ? 'bg-red-50 text-red-600' : 'bg-navy-950 text-gold-400'
          }`}>
            <AlarmClock width={13} height={13} /> {fmt(left)}
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-[15px] font-semibold text-navy-950 leading-relaxed">{q.question}</p>
          <div className="mt-4 space-y-2">
            {q.options.map((opt, i) => {
              const selected = answers[q.id] === i;
              return (
                <button
                  key={opt}
                  onClick={() => setAnswers((a) => ({ ...a, [q.id]: i }))}
                  className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-[13.5px] font-medium transition-all active:scale-[0.99] ${
                    selected
                      ? 'border-navy-700 bg-navy-950 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-navy-300 hover:bg-navy-50/50'
                  }`}
                >
                  <span className={`grid place-items-center w-6 h-6 rounded-lg text-[11px] font-extrabold ${
                    selected ? 'bg-gold-400 text-navy-950' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setIdx((i) => Math.max(0, i - 1))}
            disabled={idx === 0}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-[12px] font-bold text-slate-600 hover:bg-slate-50 transition-all disabled:opacity-40"
          >
            <ArrowLeft width={14} height={14} /> Prev
          </button>
          <div className="flex-1 flex items-center justify-center gap-1">
            {cbtQuestions.map((qq, i) => (
              <button
                key={qq.id}
                onClick={() => setIdx(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === idx ? 'bg-navy-950 w-4' : answers[qq.id] !== undefined ? 'bg-emerald-400' : 'bg-slate-300'
                }`}
                aria-label={`Go to question ${i + 1}`}
              />
            ))}
          </div>
          {idx < cbtQuestions.length - 1 ? (
            <button
              onClick={() => setIdx((i) => i + 1)}
              className="flex items-center gap-1.5 rounded-xl bg-navy-950 px-4 py-3 text-[12px] font-bold text-white hover:bg-navy-800 transition-all"
            >
              Next <ArrowRight width={14} height={14} />
            </button>
          ) : (
            <button
              onClick={() => setStage('result')}
              className="rounded-xl bg-emerald-600 px-4 py-3 text-[12px] font-bold text-white hover:bg-emerald-500 transition-all"
            >
              Submit
            </button>
          )}
        </div>

        <button
          onClick={demoFill}
          className="w-full flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gold-400 bg-gold-50 py-2.5 text-[12px] font-bold text-gold-800 hover:bg-gold-100 transition-all"
        >
          <Sparkles width={14} height={14} /> Demo: Auto-Answer All Questions
        </button>
      </div>
    );
  }

  return (
    <div className="animate-pop space-y-3">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg shadow-navy-950/5">
        <div className="bg-navy-950 px-5 py-6 text-center">
          <span className="mx-auto grid place-items-center w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-400/30">
            {percent >= 50 ? (
              <Award width={24} height={24} className="text-gold-400" />
            ) : (
              <X width={24} height={24} className="text-red-400" />
            )}
          </span>
          <p className="mt-3 font-serif text-xl font-bold text-white">
            {percent >= 70 ? 'Excellent!' : percent >= 50 ? 'Good effort!' : 'Keep practising!'}
          </p>
          <p className="text-[11px] text-white/50 mt-0.5">
            {DEMO_STUDENT.name} • {DEMO_STUDENT.klass} CBT Practice
          </p>
        </div>
        <div className="grid grid-cols-3 divide-x divide-slate-100 border-b border-slate-100">
          {[
            [`${score}/${cbtQuestions.length}`, 'Correct'],
            [`${cbtQuestions.length - score}`, 'Wrong'],
            [`${percent}%`, 'Score'],
          ].map(([v, l]) => (
            <div key={l} className="py-4 text-center">
              <p className="text-xl font-extrabold text-navy-950">{v}</p>
              <p className="text-[10px] font-medium text-slate-400 mt-0.5">{l}</p>
            </div>
          ))}
        </div>
        <div className="p-4 space-y-2">
          {subjects.map((s) => {
            const qs = cbtQuestions.filter((q) => q.subject === s);
            const correct = qs.filter((q) => answers[q.id] === q.answer).length;
            return (
              <div key={s} className="flex items-center gap-3 rounded-xl bg-slate-50 border border-slate-100 px-4 py-2.5">
                <CheckCircle2 width={14} height={14} className="text-emerald-500 shrink-0" />
                <p className="flex-1 text-[12.5px] font-semibold text-slate-700">{s}</p>
                <p className="text-[12px] font-bold text-navy-950 tabular-nums">
                  {correct}/{qs.length}
                </p>
              </div>
            );
          })}
          <button
            onClick={start}
            className="mt-2 w-full rounded-xl bg-navy-950 py-3.5 text-[13px] font-bold text-white hover:bg-navy-800 active:scale-[0.99] transition-all"
          >
            Practise Again
          </button>
        </div>
      </div>
    </div>
  );
}
