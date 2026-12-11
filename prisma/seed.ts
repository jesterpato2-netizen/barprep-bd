import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const subjects = [
  { id: "cpc", nameBn: "দেওয়ানি কার্যবিধি", nameEn: "Code of Civil Procedure, 1908", marks: 20 },
  { id: "crpc", nameBn: "ফৌজদারি কার্যবিধি", nameEn: "Code of Criminal Procedure, 1898", marks: 20 },
  { id: "penal", nameBn: "দণ্ডবিধি", nameEn: "Penal Code, 1860", marks: 20 },
  { id: "evidence", nameBn: "সাক্ষ্য আইন", nameEn: "Evidence Act, 1872", marks: 15 },
  { id: "sra", nameBn: "সুনির্দিষ্ট প্রতিকার আইন", nameEn: "Specific Relief Act, 1877", marks: 10 },
  { id: "limitation", nameBn: "তামাদি আইন", nameEn: "Limitation Act, 1908", marks: 10 },
  { id: "ethics", nameBn: "পেশাগত নৈতিকতা ও বার কাউন্সিল", nameEn: "Professional Ethics, Bar Council Order & Rules", marks: 5 },
];

async function main() {
  for (const s of subjects) await prisma.subject.upsert({ where: { id: s.id }, update: s, create: s });
  // Demo accounts only — replace with hashed passwords before production use.
  await prisma.student.upsert({ where: { id: "demo123" }, update: {}, create: { id: "demo123", password: "1234", batch: "ডেমো" } });
  for (let i = 1; i <= 5; i++) {
    await prisma.student.upsert({ where: { id: `Student-00${i}` }, update: {}, create: { id: `Student-00${i}`, password: "1234", batch: "ব্যাচ ২০২৬-এ" } });
  }
  console.log("Seeded 7 subjects + demo students.");
}
main().finally(() => prisma.$disconnect());
