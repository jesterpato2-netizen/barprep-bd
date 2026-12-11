"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { QUESTIONS, SUBJECTS, scoreExam } from "@/lib/data";
import { getSession, saveResult } from "@/lib/store";

const DURATION = 60 * 60; // 1 hour, real exam duration (demo has 5 questions)

export default function ExamPage() {
  const params = useParams();
  const subjectId = String(params.subject);
  const subject = SUBJECTS.find((s) => s.id === subjectId);
  const questions = useMemo(() => QUESTIONS[subjectId] || [], [subjectId]);
  const router = useRouter();
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [seconds, setSeconds] = useState(DURATION);
  const [done, setDone] = useState(false);
  const savedRef = useRef(false);

  useEffect(() => {
    const s = getSession();
    if (!s || s.role !== "student") router.replace("/login");
  }, [router]);

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => setSeconds((v) => Math.max(0, v - 1)), 1000);
    return () => clearInterval(t);
  }, [done]);

  function submit() {
    if (done || !subject) return;
    const r = scoreExam(answers, questions);
    const s = getSession();
    if (s && !savedRef.current) {
      savedRef.current = true;
      saveResult({ id: `r-${Date.now()}`, studentId: s.id, subjectId, subjectBn: subject.nameBn, ...r, date: new Date().toISOString().slice(0, 10) });
    }
    setDone(true);
  }
  useEffect(() => { if (seconds === 0 && !done) submit(); }, [seconds]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!subject) return <main className="p-8 text-center">বিষয়টি পাওয়া যায়নি। <Link href="/dashboard" className="underline">ড্যাশবোর্ডে ফিরুন</Link></main>;
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");
  const q = questions[idx];

  if (done) {
    const r = scoreExam(answers, questions);
    return (
      <main className="mx-auto min-h-screen max-w-3xl px-5 py-6">
        <div className="card p-6 text-center">
          <p className={`text-5xl font-extrabold ${r.passed ? "text-green-700" : "text-red-700"}`}>{r.score}%</p>
          <p className="mt-1 text-lg font-bold">{r.passed ? "✅ পাস করেছেন!" : "❌ পাস হয়নি — আবার চেষ্টা করুন"}</p>
          <p className="text-sm text-slate-500">{subject.nameBn} • সঠিক {r.correct} • ভুল {r.wrong} • উত্তর দেননি {r.skipped} • ভুল উত্তরে −০.২৫ করে কাটা হয়েছে</p>
          <div className="mt-4 flex gap-3"><Link href="/dashboard" className="btn btn-outline">ড্যাশবোর্ড</Link><Link href="/results" className="btn">আমার রেজাল্ট</Link></div>
        </div>
        <h2 className="mt-6 text-lg font-bold">উত্তর পর্যালোচনা (Review)</h2>
        <div className="mt-3 space-y-3">
          {questions.map((qq, i) => (
            <div key={i} className="card p-4">
              <p className="font-bold">{i + 1}. {qq.q}</p>
              <p className="mt-2 text-sm">আপনার উত্তর: <b className={answers[i] === qq.answer ? "text-green-700" : "text-red-700"}>{answers[i] === null ? "উত্তর দেননি" : qq.options[answers[i]]}</b></p>
              <p className="text-sm">সঠিক উত্তর: <b className="text-green-700">{qq.options[qq.answer]}</b> <span className="text-xs text-slate-500">({qq.ref})</span></p>
            </div>
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 py-6">
      <header className="flex items-center justify-between gap-3">
        <div><p className="font-bold">{subject.nameBn}</p><p className="text-xs text-slate-500">{subject.nameEn} • ডেমো: ৫টি প্রশ্ন</p></div>
        <span className={`badge px-3 py-1.5 text-sm ${seconds < 300 ? "bg-red-600 text-white" : "bg-[#0b3d2e] text-white"}`}>⏱ {mm}:{ss}</span>
      </header>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200">
        <div className="h-full bg-[#0b3d2e]" style={{ width: `${((idx + 1) / questions.length) * 100}%` }} />
      </div>
      <p className="mt-2 text-sm text-slate-500">প্রশ্ন {idx + 1} / {questions.length}</p>
      <div className="card mt-3 p-5">
        <h1 className="text-lg font-bold leading-snug">{q.q}</h1>
        <div className="mt-4 space-y-2">
          {q.options.map((opt, i) => (
            <button key={i} onClick={() => setAnswers((a) => { const n = [...a]; n[idx] = i; return n; })}
              className={`w-full rounded-xl border p-3 text-left ${answers[idx] === i ? "border-[#0b3d2e] bg-green-50 font-bold" : "border-slate-200 bg-white"}`}>
              {["ক", "খ", "গ", "ঘ"][i]}. {opt}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4 flex gap-3">
        <button className="btn btn-outline" disabled={idx === 0} onClick={() => setIdx(idx - 1)}>← আগেরটি</button>
        {idx < questions.length - 1
          ? <button className="btn" onClick={() => setIdx(idx + 1)}>পরেরটি →</button>
          : <button className="btn !bg-green-700" onClick={submit}>জমা দিন (Submit)</button>}
      </div>
      <p className="mt-3 text-center text-xs text-slate-400">সময় শেষ হলে উত্তর নিজে নিজে জমা হয়ে যাবে। ভুল উত্তরে −০.২৫ নম্বর।</p>
    </main>
  );
}
