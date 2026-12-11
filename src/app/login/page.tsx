"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { DEMO_ACCOUNTS } from "@/lib/data";
import { setSession } from "@/lib/store";

export default function StudentLogin() {
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const router = useRouter();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (id.trim() === DEMO_ACCOUNTS.student.id && pw === DEMO_ACCOUNTS.student.password) {
      setSession({ role: "student", id: id.trim() });
      router.push("/dashboard");
    } else setErr("ভুল Student ID বা পাসওয়ার্ড। ডেমো: demo123 / 1234");
  }
  return (
    <main className="flex min-h-screen">
      <section className="hidden w-1/2 bg-[#0b3d2e] p-10 text-white sm:flex sm:flex-col sm:justify-between">
        <div><p className="font-bold">⚖️ BarPrep BD</p><p className="text-sm text-white/60">Bar Council Preparation</p></div>
        <div>
          <p className="text-xs font-bold tracking-widest text-[#d4af37]">BANGLADESH BAR COUNCIL • ENROLLMENT PREPARATION</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight">Start your journey in the legal profession with preparation.</h1>
          <p className="mt-4 text-white/75">Disciplined preparation, topic-based practice, and comprehensive model tests — a reliable companion for the Bar Council Enrollment Exam.</p>
        </div>
        <p className="text-xs text-white/50">© 2026 BarPrep BD • Bar Council Coaching Centre</p>
      </section>
      <section className="flex w-full flex-col justify-center bg-white px-6 py-10 sm:w-1/2 sm:px-12">
        <div className="mx-auto w-full max-w-md">
          <p className="text-sm font-bold tracking-widest text-slate-500 sm:hidden">⚖️ BARPREP BD</p>
          <p className="mt-2 text-xs font-bold tracking-widest text-slate-400">WELCOME BACK</p>
          <h1 className="mt-1 text-2xl font-extrabold">শিক্ষার্থী লগইন</h1>
          <p className="text-sm text-slate-500">Log in to continue testing and preparation.</p>
          <form onSubmit={submit} className="mt-6 space-y-4">
            <div><label className="label" htmlFor="sid">Student ID</label>
              <input id="sid" className="input" placeholder="আপনার Student ID লিখুন" value={id} onChange={(e) => setId(e.target.value)} required /></div>
            <div><label className="label" htmlFor="pw">Password</label>
              <input id="pw" type="password" className="input" placeholder="Enter password." value={pw} onChange={(e) => setPw(e.target.value)} required /></div>
            {err && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{err}</p>}
            <button className="btn" type="submit">Login securely →</button>
          </form>
          <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm">
            <b>Demo Login</b><br />Student: <code className="font-bold">demo123 / 1234</code>
            <p className="mt-1 text-xs text-slate-500">শিক্ষার্থীদের নিজ নিজ ID ও পাসওয়ার্ড থাকবে — অ্যাডমিন প্যানেল থেকে তৈরি করা হয়।</p>
          </div>
          <p className="mt-5 text-center text-sm text-slate-500">অ্যাডমিন? <Link href="/admin/login" className="font-bold text-[#0b3d2e] underline">অ্যাডমিন লগইন →</Link></p>
          <p className="mt-3 text-center text-xs text-slate-400">📱 ফোনে অ্যাপের মতো বসাতে হোম স্ক্রিনে যোগ করুন</p>
        </div>
      </section>
    </main>
  );
}
