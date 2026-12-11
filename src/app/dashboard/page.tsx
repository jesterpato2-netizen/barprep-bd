"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SUBJECTS, EXAM_RULES } from "@/lib/data";
import { getSession, setSession, getResults } from "@/lib/store";

export default function Dashboard() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [sid, setSid] = useState("");
  const [taken, setTaken] = useState<Record<string, number>>({});

  useEffect(() => {
    const s = getSession();
    if (!s || s.role !== "student") { router.replace("/login"); return; }
    setSid(s.id);
    const map: Record<string, number> = {};
    getResults().filter((r) => r.studentId === s.id).forEach((r) => { map[r.subjectId] = r.score; });
    setTaken(map);
    setReady(true);
  }, [router]);

  if (!ready) return <main className="p-8 text-center text-slate-500">লোড হচ্ছে…</main>;
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 py-6">
      <header className="flex items-center justify-between">
        <div><p className="font-bold text-[#0b3d2e]">⚖️ BarPrep BD</p><p className="text-xs text-slate-500">Bar Council Preparation</p></div>
        <button className="text-sm font-bold text-red-700 underline" onClick={() => { setSession(null); router.push("/login"); }}>লগআউট</button>
      </header>
      <h1 className="mt-6 text-2xl font-extrabold">আসসালামু আলাইকুম, {sid} 👋</h1>
      <p className="text-sm text-slate-500">একটি বিষয় বেছে পরীক্ষা দিন। মোট ১০০ নম্বর • ১ ঘণ্টা • পাস {EXAM_RULES.passMarks} • ভুল উত্তরে −০.২৫</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {SUBJECTS.map((s) => (
          <Link key={s.id} href={`/exam/${s.id}`} className="card p-4 hover:shadow-md">
            <div className="flex justify-between gap-2">
              <div><p className="font-bold">{s.nameBn}</p><p className="text-xs text-slate-500">{s.nameEn}</p></div>
              <span className="badge bg-[#0b3d2e] text-white">{s.marks} নম্বর</span>
            </div>
            <p className="mt-3 text-sm">
              {taken[s.id] !== undefined
                ? <>সর্বশেষ স্কোর: <b className={taken[s.id] >= 50 ? "text-green-700" : "text-red-700"}>{taken[s.id]}%</b> — আবার দিতে পারেন</>
                : "ডেমোতে ৫টি নমুনা প্রশ্ন • আসল অ্যাপে পূর্ণ সেট"}
            </p>
            <span className="mt-2 inline-block text-sm font-bold text-[#0b3d2e]">পরীক্ষা দিন →</span>
          </Link>
        ))}
      </div>
      <Link href="/results" className="btn btn-outline mt-5">আমার রেজাল্ট দেখুন</Link>
      <p className="mt-6 text-center text-xs text-slate-400">© 2026 BarPrep BD • ডেমো সংস্করণ — নমুনা প্রশ্ন, আসল পরীক্ষার প্রশ্নপত্র নয়</p>
    </main>
  );
}
