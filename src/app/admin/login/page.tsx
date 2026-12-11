"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { DEMO_ACCOUNTS } from "@/lib/data";
import { setSession } from "@/lib/store";

export default function AdminLogin() {
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const router = useRouter();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (id.trim() === DEMO_ACCOUNTS.admin.id && pw === DEMO_ACCOUNTS.admin.password) {
      setSession({ role: "admin", id: id.trim() });
      router.push("/admin");
    } else setErr("ভুল Admin ID বা পাসওয়ার্ড। ডেমো: admin / admin123");
  }
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0b3d2e] px-5 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl sm:p-8">
        <p className="font-bold text-[#0b3d2e]">⚖️ BarPrep BD</p>
        <p className="mt-1 text-xs font-bold tracking-widest text-slate-400">ADMIN PANEL</p>
        <h1 className="mt-1 text-2xl font-extrabold">অ্যাডমিন লগইন</h1>
        <p className="text-sm text-slate-500">শুধুমাত্র কোচিং কর্তৃপক্ষের জন্য — শিক্ষার্থী, পরীক্ষা ও রেজাল্ট শিট পরিচালনা।</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div><label className="label" htmlFor="aid">Admin ID</label>
            <input id="aid" className="input" placeholder="Admin ID লিখুন" value={id} onChange={(e) => setId(e.target.value)} required /></div>
          <div><label className="label" htmlFor="apw">Password</label>
            <input id="apw" type="password" className="input" placeholder="Enter password." value={pw} onChange={(e) => setPw(e.target.value)} required /></div>
          {err && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{err}</p>}
          <button className="btn" type="submit">অ্যাডমিন প্যানেলে প্রবেশ →</button>
        </form>
        <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm">
          <b>Demo Login</b><br />Admin: <code className="font-bold">admin / admin123</code>
        </div>
        <p className="mt-5 text-center text-sm text-slate-500">শিক্ষার্থী? <Link href="/login" className="font-bold text-[#0b3d2e] underline">শিক্ষার্থী লগইন →</Link></p>
      </div>
    </main>
  );
}
