# BarPrep BD — Bar Council Exam App (Web-based / PWA)

বার কাউন্সিল এনরোলমেন্ট পরীক্ষার প্রস্তুতির জন্য ওয়েব-বেসড এক্সাম অ্যাপ। মোবাইল-ফার্স্ট, বাংলা UI, PWA — ফোনে "Add to Home Screen" করলে অ্যাপের মতো চলে।

## Features

- **আলাদা লগইন পেজ** — শিক্ষার্থী: `/login`, অ্যাডমিন: `/admin/login` (এক পেজে নয়)
- **৭টি বিষয়** — CPC (২০), CrPC (২০), Penal Code (২০), Evidence (১৫), Specific Relief (১০), Limitation (১০), Ethics & Bar Council (৫) = মোট ১০০ নম্বর
- **MCQ পরীক্ষা** — একবারে একটি প্রশ্ন, Next/Previous, ১ ঘণ্টার টাইমার, সময় শেষে অটো-সাবমিট
- **সাথে সাথে রেজাল্ট** — স্কোর, শতাংশ, পাস/ফেল, সঠিক/ভুল রিভিউ; ভুল উত্তরে −০.২৫
- **অ্যাডমিন প্যানেল** — ড্যাশবোর্ড, শিক্ষার্থী তৈরি, রেজাল্ট শিট (বিষয়/তারিখ ফিল্টার), প্রশ্ন ব্যাংক
- **PWA** — manifest + service worker, `display: standalone`
- **ডেমো ডেটা** — প্রতি বিষয়ে ৫টি করে যাচাই করা নমুনা MCQ; শিক্ষার্থী ID যেমন `Student-001` (কোনো আসল নাম ব্যবহার করা হয়নি)

## Demo logins

| Role | ID | Password |
|---|---|---|
| Student | `demo123` | `1234` |
| Admin | `admin` | `admin123` |

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
npm start
```

## Database (Prisma)

- **ডেমো (ডিফল্ট):** SQLite — কোনো সেটআপ লাগে না। অ্যাপের ডেমো রেজাল্ট ব্রাউজারে (localStorage) থাকে, তাই Vercel-এ ডেপ্লয় করলেই চলে।
- **প্রোডাকশন:** `prisma/schema.prisma`-তে provider `postgresql` করুন, ফ্রি Neon/Supabase-এর connection string `DATABASE_URL`-এ বসান (দেখুন `.env.example`), তারপর:
  ```bash
  npm run db:generate
  npm run db:push
  npm run db:seed
  ```

## Deploy to Vercel (GitHub থেকে)

1. এই রিপো GitHub-এ push করুন (নিচে দেখুন)।
2. [vercel.com](https://vercel.com) → **Add New → Project** → `barprep-bd` রিপো Import করুন।
3. Framework: **Next.js** (অটো-ডিটেক্ট হয়), Build Command: `npm run build`।
4. Environment Variable: `DATABASE_URL` = `file:./dev.db` (ডেমোর জন্য; প্রোডাকশন DB হলে PostgreSQL URL দিন)।
5. **Deploy** চাপুন — লাইভ URL পেয়ে যাবেন।

## Push to GitHub

```bash
git init
git add .
git commit -m "BarPrep BD: full exam app"
git branch -M main
git remote add origin https://github.com/jesterpato2-netizen/barprep-bd.git
git push -u origin main
```

## Security note

ডেমো লগইন ক্লায়েন্ট-সাইডে চেক করা হয় — এটি শুধু ডেমোর জন্য। আসল ব্যবহারের আগে সার্ভার-সাইড auth (NextAuth/সেশন + হ্যাশ করা পাসওয়ার্ড) ও Prisma ডেটাবেস লগইন বাধ্যতামূলক।
