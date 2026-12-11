import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BarPrep BD — Bar Council Exam Preparation",
  description: "বার কাউন্সিল এনরোলমেন্ট পরীক্ষার প্রস্তুতি — MCQ পরীক্ষা, সাথে সাথে রেজাল্ট, অ্যাডমিন প্যানেল।",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, statusBarStyle: "default", title: "BarPrep BD" },
};
export const viewport: Viewport = { themeColor: "#0b3d2e", width: "device-width", initialScale: 1, maximumScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn">
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body>
        {children}
        <script dangerouslySetInnerHTML={{ __html: `if('serviceWorker' in navigator){window.addEventListener('load',()=>{navigator.serviceWorker.register('/sw.js').catch(()=>{})})}` }} />
      </body>
    </html>
  );
}
