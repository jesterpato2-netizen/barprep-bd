"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { DEMO_STUDENTS, QUESTIONS, SUBJECTS, type ExamResult } from "@/lib/data";
import { getSession, setSession, getResults, getStudents, addStudent } from "@/lib/store";

type Tab = "dashboard" | "students" | "results" | "questions";

export default function AdminPanel() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState<Tab>("dashboard");
  const [results, setResults] = useState<ExamResult[]>([]);
  const [students, setStudents] = useState<{ id: string; batch: string }[]>([]);
  const [filterSubject, setFilterSubject] = useState("all");
  const [filterDate, setFilterDate] = useState("");
  const [newId, setNewId] = useState("");
  const [newBatch, setNewBatch] = useState("ব্যাচ ২০২৬-এ");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const s = getSession();
    if (!s || s.role !== "admin") { router.replace("/admin/login"); return; }
    setResults(getResults());
    setStudents([...DEMO_STUDENTS.map((d) => ({ id: d.id, batch: d.batch })), ...getStudents()]);
    setReady(true);
  }, [router]);

  const stats = useMemo(() => {
    const avg = results.length ? Math.round(results.reduce((a, r) => a + r.score, 0) / results.length) : 0;
    return { students: students.length, exams: results.length, avg, passed: results.filter((r) => r.passed).length };
  }, [results, students]);

  const filtered = results.filter((r) =>
    (filterSubject === "all" || r.subjectId === filterSubject) && (!filterDate || r.date === filterDate));

  if (!ready) return <main className="p-8 text-center text-slate-500">লোড হচ্ছে…</main>;
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-5 py-6">
      <header className="flex items-center justify-between">
        <div><p className="font-bold text-[#0b3d2e]">⚖️ BarPrep BD — অ্যাডমিন প্যানেল</p><p className="text-xs text-slate-500">Management Panel • ডেমো সংস্করণ</p></div>
        <button className="text-sm font-bold text-red-700 underline" onClick={() => { setSession(null); router.push("/admin/login"); }}>লগআউট</button>
      </header>

      <nav className="mt-5 flex gap-2 overflow-x-auto">
        {(["dashboard", "students", "results", "questions"] as Tab[]).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-full px-4 py-2 text-sm font-bold whitespace-nowrap ${tab === t ? "bg-[#0b3d2e] text-white" : "bg-white border"}`}>
            {t === "dashboard" ? "ড্যাশবোর্ড" : t === "students" ? "শিক্ষার্থী" : t === "results" ? "রেজাল্ট শিট" : "প্রশ্ন ব্যাংক"}
          </button>
        ))}
      </nav>

      {tab === "dashboard" && (
        <section className="mt-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="card p-4"><p className="text-2xl font-extrabold">{stats.students}</p><p className="text-sm text-slate-500">মোট শিক্ষার্থী</p></div>
            <div className="card p-4"><p className="text-2xl font-extrabold">{stats.exams}</p><p className="text-sm text-slate-500">পরীক্ষা দেওয়া হয়েছে</p></div>
            <div className="card p-4"><p className="text-2xl font-extrabold">{stats.avg}%</p><p className="text-sm text-slate-500">গড় স্কোর</p></div>
            <div className="card p-4"><p className="text-2xl font-extrabold">{stats.passed}</p><p className="text-sm text-slate-500">পাস করেছে</p></div>
          </div>
          <div className="card mt-4 p-5">
            <h2 className="font-bold">সাম্প্রতিক রেজাল্ট</h2>
            <div className="mt-3 space-y-2">
              {results.slice(0, 5).map((r) => (
                <p key={r.id} className="flex justify-between text-sm"><span>{r.studentId} — {r.subjectBn} ({r.date})</span><b className={r.passed ? "text-green-700" : "text-red-700"}>{r.score}% {r.passed ? "পাস" : "ফেল"}</b></p>
              ))}
            </div>
          </div>
        </section>
      )}

      {tab === "students" && (
        <section className="mt-5">
          <div className="card p-5">
            <h2 className="font-bold">নতুন শিক্ষার্থী তৈরি করুন</h2>
            <p className="text-sm text-slate-500">প্রতিটি শিক্ষার্থীর নিজের ID ও পাসওয়ার্ড থাকবে। ডেমোতে ID-ই পরিচয় — আসল নাম লেখা হয়নি।</p>
            <form className="mt-3 flex flex-col gap-2 sm:flex-row" onSubmit={(e) => {
              e.preventDefault();
              if (!newId.trim()) return;
              if (addStudent(newId.trim(), newBatch)) {
                setStudents((s) => [...s, { id: newId.trim(), batch: newBatch }]);
                setMsg(`✅ ${newId.trim()} তৈরি হয়েছে।`); setNewId("");
              } else setMsg("⚠️ এই ID-টি আগেই আছে।");
            }}>
              <input className="input" placeholder="Student ID, যেমন Student-006" value={newId} onChange={(e) => setNewId(e.target.value)} />
              <input className="input" placeholder="ব্যাচ" value={newBatch} onChange={(e) => setNewBatch(e.target.value)} />
              <button className="btn sm:!w-auto" type="submit">+ যোগ করুন</button>
            </form>
            {msg && <p className="mt-2 text-sm">{msg}</p>}
          </div>
          <div className="card mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead><tr className="border-b bg-slate-50"><th className="p-3">Student ID</th><th className="p-3">ব্যাচ</th><th className="p-3">পরীক্ষা দিয়েছে</th></tr></thead>
              <tbody>{students.map((s) => (
                <tr key={s.id} className="border-b"><td className="p-3 font-bold">{s.id}</td><td className="p-3">{s.batch}</td><td className="p-3">{results.filter((r) => r.studentId === s.id).length}টি</td></tr>
              ))}</tbody>
            </table>
          </div>
        </section>
      )}

      {tab === "results" && (
        <section className="mt-5">
          <div className="card p-5">
            <h2 className="font-bold">রেজাল্ট শিট</h2>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <select className="input" value={filterSubject} onChange={(e) => setFilterSubject(e.target.value)}>
                <option value="all">সব বিষয়</option>
                {SUBJECTS.map((s) => <option key={s.id} value={s.id}>{s.nameBn}</option>)}
              </select>
              <input className="input" type="date" value={filterDate} onChange={(e) => setFilterDate(e.target.value)} />
              <button className="btn btn-outline sm:!w-auto" onClick={() => { setFilterSubject("all"); setFilterDate(""); }}>ফিল্টার মুছুন</button>
            </div>
          </div>
          <div className="card mt-4 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead><tr className="border-b bg-slate-50"><th className="p-3">Student ID</th><th className="p-3">বিষয়</th><th className="p-3">সঠিক</th><th className="p-3">ভুল</th><th className="p-3">স্কোর</th><th className="p-3">ফলাফল</th><th className="p-3">তারিখ</th></tr></thead>
              <tbody>{filtered.map((r) => (
                <tr key={r.id} className="border-b">
                  <td className="p-3 font-bold">{r.studentId}</td><td className="p-3">{r.subjectBn}</td>
                  <td className="p-3">{r.correct}/{r.total}</td><td className="p-3">{r.wrong}</td>
                  <td className="p-3 font-bold">{r.score}%</td>
                  <td className="p-3"><span className={`badge ${r.passed ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>{r.passed ? "পাস" : "ফেল"}</span></td>
                  <td className="p-3">{r.date}</td>
                </tr>
              ))}</tbody>
            </table>
            {filtered.length === 0 && <p className="p-4 text-center text-slate-500">এই ফিল্টারে কোনো রেজাল্ট নেই।</p>}
          </div>
        </section>
      )}

      {tab === "questions" && (
        <section className="mt-5 space-y-4">
          <p className="text-sm text-slate-500">প্রশ্ন ব্যাংক — ডেমোতে প্রতি বিষয়ে ৫টি নমুনা প্রশ্ন। আসল অ্যাপে এখান থেকে প্রশ্ন যোগ/সম্পাদনা করা যাবে।</p>
          {SUBJECTS.map((s) => (
            <div key={s.id} className="card p-5">
              <h3 className="font-bold">{s.nameBn} <span className="text-sm font-normal text-slate-500">({s.nameEn} — {s.marks} নম্বর)</span></h3>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm">
                {QUESTIONS[s.id].map((q, i) => (
                  <li key={i}>{q.q} <span className="text-green-700 font-bold">→ {q.options[q.answer]}</span> <span className="text-xs text-slate-400">({q.ref})</span></li>
                ))}
              </ol>
            </div>
          ))}
        </section>
      )}
    </main>
  );
}
