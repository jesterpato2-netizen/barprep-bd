"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ExamResult } from "@/lib/data";
import { getSession, getResults } from "@/lib/store";

export default function MyResults() {
  const router = useRouter();
  const [rows, setRows] = useState<ExamResult[]>([]);
  useEffect(() => {
    const s = getSession();
    if (!s || s.role !== "student") { router.replace("/login"); return; }
    setRows(getResults().filter((r) => r.studentId === s.id));
  }, [router]);
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 py-6">
      <h1 className="text-2xl font-extrabold">আমার রেজাল্ট</h1>
      <p className="text-sm text-slate-500">পাস মার্ক ৫০% • ভুল উত্তরে −০.২৫</p>
      {rows.length === 0 ? (
        <div className="card mt-5 p-6 text-center text-slate-500">এখনো কোনো পরীক্ষা দেননি। <Link href="/dashboard" className="font-bold text-[#0b3d2e] underline">পরীক্ষা দিন →</Link></div>
      ) : (
        <div className="mt-5 space-y-3">
          {rows.map((r) => (
            <div key={r.id} className="card flex items-center justify-between gap-3 p-4">
              <div><p className="font-bold">{r.subjectBn}</p><p className="text-xs text-slate-500">{r.date} • সঠিক {r.correct} • ভুল {r.wrong} • উত্তর দেননি {r.skipped}</p></div>
              <div className="text-right"><p className={`text-xl font-extrabold ${r.passed ? "text-green-700" : "text-red-700"}`}>{r.score}%</p><span className={`badge ${r.passed ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>{r.passed ? "পাস" : "ফেল"}</span></div>
            </div>
          ))}
        </div>
      )}
      <Link href="/dashboard" className="btn btn-outline mt-5">← ড্যাশবোর্ডে ফিরুন</Link>
    </main>
  );
}
