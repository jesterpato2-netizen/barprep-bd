// BarPrep BD — demo data. Sample MCQs only (5 per subject). Real exam: 100 marks, 1 hour, pass 50, -0.25 per wrong answer.
export type Subject = {
  id: string;
  nameBn: string;
  nameEn: string;
  marks: number;
  color: string;
};

export const SUBJECTS: Subject[] = [
  { id: "cpc", nameBn: "দেওয়ানি কার্যবিধি", nameEn: "Code of Civil Procedure, 1908", marks: 20, color: "#0b3d2e" },
  { id: "crpc", nameBn: "ফৌজদারি কার্যবিধি", nameEn: "Code of Criminal Procedure, 1898", marks: 20, color: "#14532d" },
  { id: "penal", nameBn: "দণ্ডবিধি", nameEn: "Penal Code, 1860", marks: 20, color: "#166534" },
  { id: "evidence", nameBn: "সাক্ষ্য আইন", nameEn: "Evidence Act, 1872", marks: 15, color: "#1e40af" },
  { id: "sra", nameBn: "সুনির্দিষ্ট প্রতিকার আইন", nameEn: "Specific Relief Act, 1877", marks: 10, color: "#7c2d12" },
  { id: "limitation", nameBn: "তামাদি আইন", nameEn: "Limitation Act, 1908", marks: 10, color: "#713f12" },
  { id: "ethics", nameBn: "পেশাগত নৈতিকতা ও বার কাউন্সিল", nameEn: "Professional Ethics, Bar Council Order & Rules", marks: 5, color: "#581c87" },
];

export type Question = { q: string; options: string[]; answer: number; ref: string };

export const QUESTIONS: Record<string, Question[]> = {
  cpc: [
    { q: "Res judicata (পূর্ব-বিচার্য বিষয়) কোন ধারায় আলোচিত হয়েছে?", options: ["ধারা ৯", "ধারা ১০", "ধারা ১১", "ধারা ১২"], answer: 2, ref: "CPC ধারা ১১" },
    { q: "দেওয়ানি প্রকৃতির মামলা (suit of civil nature) কোন ধারায় সংজ্ঞায়িত?", options: ["ধারা ৮", "ধারা ৯", "ধারা ১০", "ধারা ১১"], answer: 1, ref: "CPC ধারা ৯" },
    { q: "ডিক্রি (decree) বলতে কী বোঝায় — এটি কোন ধারায় সংজ্ঞায়িত?", options: ["ধারা ২(২)", "ধারা ২(৯)", "ধারা ২(১৪)", "ধারা ২(১৭)"], answer: 0, ref: "CPC ধারা ২(২)" },
    { q: "আরজি খারিজ (rejection of plaint) কোন আদেশের কোন নিয়মে হয়?", options: ["Order 6, Rule 1", "Order 7, Rule 11", "Order 8, Rule 1", "Order 9, Rule 2"], answer: 1, ref: "CPC Order 7, Rule 11" },
    { q: "অস্থায়ী নিষেধাজ্ঞা (temporary injunction) কোন আদেশের অধীনে দেওয়া হয়?", options: ["Order 38", "Order 39", "Order 40", "Order 41"], answer: 1, ref: "CPC Order 39, Rules 1–2" },
  ],
  crpc: [
    { q: "এজাহার (FIR) কোন ধারার অধীনে লিপিবদ্ধ করা হয়?", options: ["ধারা ১৫৪", "ধারা ১৫৫", "ধারা ১৫৬", "ধারা ১৬১"], answer: 0, ref: "CrPC ধারা ১৫৪" },
    { q: "পুলিশ বিনা পরোয়ানায় গ্রেপ্তার করতে পারে কোন ধারার অধীনে?", options: ["ধারা ৪৬", "ধারা ৫৪", "ধারা ৬১", "ধারা ১৫১"], answer: 1, ref: "CrPC ধারা ৫৪" },
    { q: "ম্যাজিস্ট্রেট অপরাধ আমলে নেন (takes cognizance) কোন ধারার অধীনে?", options: ["ধারা ১৯০", "ধারা ১৯১", "ধারা ২০০", "ধারা ২০৪"], answer: 0, ref: "CrPC ধারা ১৯০" },
    { q: "পুলিশ রিপোর্ট (চার্জশিট/ফাইনাল রিপোর্ট) দাখিল হয় কোন ধারার অধীনে?", options: ["ধারা ১৫৪", "ধারা ১৬১", "ধারা ১৭৩", "ধারা ১৯০"], answer: 2, ref: "CrPC ধারা ১৭৩" },
    { q: "জামিনযোগ্য অপরাধে জামিন পাওয়া আসামির অধিকার — কোন ধারায়?", options: ["ধারা ৪৯৬", "ধারা ৪৯৭", "ধারা ৪৯৮", "ধারা ৪৩৯"], answer: 0, ref: "CrPC ধারা ৪৯৬" },
  ],
  penal: [
    { q: "চুরি (theft) কোন ধারায় সংজ্ঞায়িত?", options: ["ধারা ৩৭৮", "ধারা ৩৭৯", "ধারা ৩৮০", "ধারা ৩৮৩"], answer: 0, ref: "Penal Code ধারা ৩৭৮" },
    { q: "খুন (murder) কোন ধারায় সংজ্ঞায়িত?", options: ["ধারা ২৯৯", "ধারা ৩০০", "ধারা ৩০২", "ধারা ৩০৪"], answer: 1, ref: "Penal Code ধারা ৩০০" },
    { q: "নরহত্যা (culpable homicide) কোন ধারায় সংজ্ঞায়িত?", options: ["ধারা ২৯৯", "ধারা ৩০০", "ধারা ৩০৪ক", "ধারা ৩০৫"], answer: 0, ref: "Penal Code ধারা ২৯৯" },
    { q: "প্রতারণা (cheating) কোন ধারায় সংজ্ঞায়িত?", options: ["ধারা ৪১৫", "ধারা ৪২০", "ধারা ৪০৫", "ধারা ৪২৫"], answer: 0, ref: "Penal Code ধারা ৪১৫" },
    { q: "অনিষ্ট (mischief) কোন ধারায় সংজ্ঞায়িত?", options: ["ধারা ৪০৫", "ধারা ৪১৫", "ধারা ৪২৫", "ধারা ৪৪১"], answer: 2, ref: "Penal Code ধারা ৪২৫" },
  ],
  evidence: [
    { q: "প্রমাণের ভার (burden of proof) কোন ধারায় আলোচিত?", options: ["ধারা ১০১", "ধারা ১০২", "ধারা ১০৩", "ধারা ১০৫"], answer: 0, ref: "Evidence Act ধারা ১০১" },
    { q: "মৃত্যুকালীন ঘোষণা (dying declaration) প্রাসঙ্গিক হয় কোন ধারার অধীনে?", options: ["ধারা ৩২(১)", "ধারা ৩৩", "ধারা ৩৫", "ধারা ৪৫"], answer: 0, ref: "Evidence Act ধারা ৩২(১)" },
    { q: "পুলিশের কাছে দেওয়া স্বীকারোক্তি (confession to police) প্রমাণে গ্রহণযোগ্য নয় — কোন ধারা?", options: ["ধারা ২৪", "ধারা ২৫", "ধারা ২৬", "ধারা ২৭"], answer: 1, ref: "Evidence Act ধারা ২৫" },
    { q: "বিশেষজ্ঞের মতামত (opinion of experts) প্রাসঙ্গিক হয় কোন ধারার অধীনে?", options: ["ধারা ৪৫", "ধারা ৪৬", "ধারা ৪৭", "ধারা ৫০"], answer: 0, ref: "Evidence Act ধারা ৪৫" },
    { q: "প্রাথমিক সাক্ষ্য (primary evidence) বলতে কী বোঝায় — কোন ধারায়?", options: ["ধারা ৬২", "ধারা ৬৩", "ধারা ৬৪", "ধারা ৬৫"], answer: 0, ref: "Evidence Act ধারা ৬২" },
  ],
  sra: [
    { q: "চুক্তির সুনির্দিষ্ট সম্পাদন (specific performance) প্রয়োগ করা যায় কোন ধারার অধীনে?", options: ["ধারা ৮", "ধারা ১০", "ধারা ১২", "ধারা ২১"], answer: 2, ref: "Specific Relief Act ধারা ১২" },
    { q: "স্থাবর সম্পত্তির দখল পুনরুদ্ধার (recovery of possession) কোন ধারায়?", options: ["ধারা ৮", "ধারা ৯", "ধারা ১০", "ধারা ১২"], answer: 0, ref: "Specific Relief Act ধারা ৮" },
    { q: "স্থায়ী নিষেধাজ্ঞা (perpetual injunction) দেওয়া যায় কোন ধারার অধীনে?", options: ["ধারা ৫২", "ধারা ৫৩", "ধারা ৫৪", "ধারা ৫৫"], answer: 2, ref: "Specific Relief Act ধারা ৫৪" },
    { q: "দলিল বাতিল (cancellation of instrument) কোন ধারায়?", options: ["ধারা ৩৫", "ধারা ৩৯", "ধারা ৪২", "ধারা ৪৫"], answer: 1, ref: "Specific Relief Act ধারা ৩৯" },
    { q: "ঘোষণামূলক ডিক্রি (declaratory decree) কোন ধারার অধীনে পাওয়া যায়?", options: ["ধারা ৩৯", "ধারা ৪০", "ধারা ৪২", "ধারা ৪৪"], answer: 2, ref: "Specific Relief Act ধারা ৪২" },
  ],
  limitation: [
    { q: "নির্ধারিত সময়ের বর্ধিতকরণ (condonation of delay) কোন ধারায়?", options: ["ধারা ৩", "ধারা ৪", "ধারা ৫", "ধারা ৬"], answer: 2, ref: "Limitation Act ধারা ৫" },
    { q: "তামাদির মেয়াদ শেষে দায়ের করা মামলা খারিজ হয় — কোন ধারায়?", options: ["ধারা ৩", "ধারা ৪", "ধারা ৫", "ধারা ৮"], answer: 0, ref: "Limitation Act ধারা ৩" },
    { q: "আইনগত অক্ষমতা (legal disability) থাকলে তামাদির নিয়ম কোন ধারায়?", options: ["ধারা ৫", "ধারা ৬", "ধারা ৭", "ধারা ৮"], answer: 1, ref: "Limitation Act ধারা ৬" },
    { q: "প্রতারণার প্রভাব (effect of fraud) তামাদির ক্ষেত্রে কোন ধারায়?", options: ["ধারা ১৭", "ধারা ১৮", "ধারা ১৯", "ধারা ২০"], answer: 1, ref: "Limitation Act ধারা ১৮" },
    { q: "ঋণ স্বীকার (acknowledgment of debt) তামাদির নতুন মেয়াদ শুরু করে — কোন ধারায়?", options: ["ধারা ১৮", "ধারা ১৯", "ধারা ২০", "ধারা ২১"], answer: 1, ref: "Limitation Act ধারা ১৯" },
  ],
  ethics: [
    { q: "বাংলাদেশ লিগ্যাল প্র্যাকটিশনার্স অ্যান্ড বার কাউন্সিল অর্ডার কোন সালে প্রণীত হয়?", options: ["১৯৭১", "১৯৭২", "১৯৭৩", "১৯৭৪"], answer: 1, ref: "Bar Council Order, 1972" },
    { q: "পেশাগত আচরণবিধি (Canons of Professional Conduct) অনুযায়ী আইনজীবীর প্রধান কর্তব্য কার প্রতি?", options: ["মক্কেলের প্রতি", "আদালতের প্রতি", "বার কাউন্সিলের প্রতি", "নিজের প্রতি"], answer: 1, ref: "Canons of Professional Conduct" },
    { q: "বাংলাদেশ বার কাউন্সিল কোন আদেশের অধীনে প্রতিষ্ঠিত?", options: ["১৯৭২ সালের অর্ডার", "১৯৭৩ সালের আইন", "১৯৭৪ সালের অর্ডিন্যান্স", "সংবিধানের ১০২ অনুচ্ছেদ"], answer: 0, ref: "Bar Council Order, 1972" },
    { q: "আইনজীবীর পেশাগত অসদাচরণের (professional misconduct) বিচার করে কোন সংস্থা?", options: ["সুপ্রিম কোর্ট", "বার কাউন্সিল ট্রাইব্যুনাল", "আইন মন্ত্রণালয়", "জেলা জজ"], answer: 1, ref: "Bar Council Order — Tribunal" },
    { q: "মক্কেলের গোপন তথ্য প্রকাশ না করা আইনজীবীর কোন ধরনের কর্তব্য?", options: ["আদালতের প্রতি কর্তব্য", "মক্কেলের প্রতি কর্তব্য", "সহকর্মীর প্রতি কর্তব্য", "জনসাধারণের প্রতি কর্তব্য"], answer: 1, ref: "Canons — Duty to Client" },
  ],
};

export type DemoStudent = { id: string; name: string; batch: string };
export const DEMO_STUDENTS: DemoStudent[] = [
  { id: "Student-001", name: "Student-001", batch: "ব্যাচ ২০২৬-এ" },
  { id: "Student-002", name: "Student-002", batch: "ব্যাচ ২০২৬-এ" },
  { id: "Student-003", name: "Student-003", batch: "ব্যাচ ২০২৬-বি" },
  { id: "Student-004", name: "Student-004", batch: "ব্যাচ ২০২৬-বি" },
  { id: "Student-005", name: "Student-005", batch: "ব্যাচ ২০২৬-সি" },
  { id: "demo123", name: "demo123 (ডেমো শিক্ষার্থী)", batch: "ডেমো" },
];

// Seeded demo results (visibly demo data) for the admin result sheet.
export type ExamResult = {
  id: string; studentId: string; subjectId: string; subjectBn: string;
  correct: number; wrong: number; skipped: number; total: number;
  score: number; percent: number; passed: boolean; date: string;
};
export const SEEDED_RESULTS: ExamResult[] = [
  { id: "r1", studentId: "Student-001", subjectId: "cpc", subjectBn: "দেওয়ানি কার্যবিধি", correct: 4, wrong: 1, skipped: 0, total: 5, score: 3.75, percent: 75, passed: true, date: "2026-12-10" },
  { id: "r2", studentId: "Student-001", subjectId: "penal", subjectBn: "দণ্ডবিধি", correct: 3, wrong: 2, skipped: 0, total: 5, score: 2.5, percent: 50, passed: true, date: "2026-12-10" },
  { id: "r3", studentId: "Student-002", subjectId: "crpc", subjectBn: "ফৌজদারি কার্যবিধি", correct: 2, wrong: 3, skipped: 0, total: 5, score: 1.25, percent: 25, passed: false, date: "2026-12-09" },
  { id: "r4", studentId: "Student-003", subjectId: "evidence", subjectBn: "সাক্ষ্য আইন", correct: 5, wrong: 0, skipped: 0, total: 5, score: 5, percent: 100, passed: true, date: "2026-12-09" },
  { id: "r5", studentId: "Student-004", subjectId: "limitation", subjectBn: "তামাদি আইন", correct: 3, wrong: 1, skipped: 1, total: 5, score: 2.75, percent: 55, passed: true, date: "2026-12-08" },
  { id: "r6", studentId: "Student-002", subjectId: "ethics", subjectBn: "পেশাগত নৈতিকতা", correct: 4, wrong: 0, skipped: 1, total: 5, score: 4, percent: 80, passed: true, date: "2026-12-08" },
];

export const EXAM_RULES = { totalMarks: 100, durationMinutes: 60, passMarks: 50, negative: -0.25 };

// Demo accounts (demo only — replace with real auth + hashed passwords in production).
export const DEMO_ACCOUNTS = {
  student: { id: "demo123", password: "1234" },
  admin: { id: "admin", password: "admin123" },
};

export function scoreExam(answers: (number | null)[], questions: Question[]) {
  let correct = 0, wrong = 0, skipped = 0;
  answers.forEach((a, i) => {
    if (a === null || a === undefined) skipped++;
    else if (a === questions[i].answer) correct++;
    else wrong++;
  });
  // Demo exam: 5 questions, each worth 20 marks (100 total). Negative: -0.25 per wrong answer, scaled to 5 marks per wrong answer.
  const score = Math.max(0, correct * 20 - wrong * 5);
  return { correct, wrong, skipped, total: questions.length, score, percent: score, passed: score >= 50 };
}
