import Link from "next/link";
import { SUBJECTS } from "@/lib/data";

export default function Home() {
  return (
    <main className="min-h-screen">
      <header className="bg-[#0b3d2e] text-white">
        <div className="mx-auto max-w-5xl px-5 py-10 sm:py-14">
          <p className="text-xs font-bold tracking-widest text-[#d4af37]">⚖️ BARPREP BD</p>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-5xl">Bar Council<br />Exam Preparation</h1>
          <p className="mt-4 max-w-xl text-white/80">বার কাউন্সিল এনরোলমেন্ট পরীক্ষার প্রস্তুতি — ৭টি বিষয়ের MCQ পরীক্ষা, সাথে সাথে রেজাল্ট, আর অ্যাডমিন প্যানেলে পুরো রেজাল্ট শিট।</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:max-w-md">
            <Link href="/login" className="btn !bg-white !text-[#0b3d2e]">শিক্ষার্থী লগইন →</Link>
            <Link href="/admin/login" className="btn !bg-transparent border border-white/60">অ্যাডমিন লগইন</Link>
          </div>
          <p className="mt-4 text-sm text-white/60">📱 ফোনে অ্যাপের মতো চালাতে ব্রাউজার থেকে “Add to Home Screen” করুন।</p>
        </div>
      </header>
      <section className="mx-auto max-w-5xl px-5 py-8">
        <h2 className="text-lg font-bold">৭টি বিষয় — আসল পরীক্ষার নম্বর বিভাজন</h2>
        <p className="text-sm text-slate-500">মোট ১০০ নম্বর • ১ ঘণ্টা • পাস ৫০ • ভুল উত্তরে −০.২৫</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SUBJECTS.map((s) => (
            <Link key={s.id} href="/login" className="card p-4 hover:shadow-md">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-bold">{s.nameBn}</p>
                  <p className="text-xs text-slate-500">{s.nameEn}</p>
                </div>
                <span className="badge bg-[#0b3d2e] text-white">{s.marks} নম্বর</span>
              </div>
            </Link>
          ))}
          <div className="card p-4 bg-[#0b3d2e] text-white">
            <p className="font-bold">ডেমোতে প্রতি বিষয়ে ৫টি নমুনা প্রশ্ন</p>
            <p className="text-sm text-white/75">আসল অ্যাপে প্রতিটি বিষয়ের পূর্ণ প্রশ্ন সেট থাকবে।</p>
          </div>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-3 text-sm">
          <div className="card p-4"><b>✓ সাথে সাথে রেজাল্ট</b><p className="text-slate-500">পরীক্ষা শেষেই স্কোর, শতাংশ, পাস/ফেল আর সঠিক উত্তর দেখা যায়।</p></div>
          <div className="card p-4"><b>✓ নেগেটিভ মার্কিং</b><p className="text-slate-500">আসল পরীক্ষার মতো ভুল উত্তরে −০.২৫ নম্বর কাটা হয়।</p></div>
          <div className="card p-4"><b>✓ অ্যাডমিন প্যানেল</b><p className="text-slate-500">শিক্ষার্থী তৈরি, প্রশ্ন যোগ, আর সবার রেজাল্ট শিট এক জায়গায়।</p></div>
        </div>
        <p className="mt-8 text-center text-xs text-slate-400">© 2026 BarPrep BD — Bar Council Coaching Centre • ডেমো সংস্করণ</p>
      </section>
    </main>
  );
}
