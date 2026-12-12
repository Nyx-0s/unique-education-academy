export const examsHero = {
  eyebrow: "Government exam preparation",
  title: "Prepared for the hall,",
  accent: "not just the syllabus.",
  intro:
    "Small-batch coaching for India's public service, defence, banking and teaching examinations — with weekly assessment, evaluated answer writing and mentorship that continues to the interview stage.",
  meta: [
    { k: "Batches", v: "12 – 35 learners" },
    { k: "Formats", v: "Classroom & live online" },
    { k: "Stages", v: "Prelims → Interview" },
  ],
};

export type ExamFamily = {
  code: string;
  title: string;
  body: string;
  exams: string[];
  duration: string;
};

export const examFamilies: ExamFamily[] = [
  {
    code: "EX-01",
    title: "Civil Services",
    body: "The full arc — foundation, optional subject guidance, answer writing and a mock interview panel.",
    exams: ["UPSC CSE", "State PSC (UP, MP, Bihar, Rajasthan, Haryana)", "UPSC CAPF"],
    duration: "9 – 12 months",
  },
  {
    code: "EX-02",
    title: "Banking & Insurance",
    body: "Speed, accuracy and exam temperament, built through daily practice and sectional mock analysis.",
    exams: ["IBPS PO & Clerk", "SBI PO & Clerk", "RBI Grade B", "LIC AAO"],
    duration: "5 – 8 months",
  },
  {
    code: "EX-03",
    title: "SSC & Staff Selection",
    body: "Tier-wise strategy for graduate and matric-level recruitments, with negative-marking discipline.",
    exams: ["SSC CGL", "SSC CHSL", "SSC MTS", "SSC GD Constable"],
    duration: "4 – 6 months",
  },
  {
    code: "EX-04",
    title: "Railways",
    body: "Technical and non-technical streams, with subject refreshers and high-volume practice.",
    exams: ["RRB NTPC", "RRB Group D", "RRB ALP & Technician"],
    duration: "4 – 6 months",
  },
  {
    code: "EX-05",
    title: "Defence & police",
    body: "Written examination plus physical and interview readiness, planned around recruitment cycles.",
    exams: ["NDA & CDS", "AFCAT", "SSC GD / State Police", "CAPF AC"],
    duration: "5 – 9 months",
  },
  {
    code: "EX-06",
    title: "Teaching & research",
    body: "Pedagogy, subject mastery and paper-wise practice for eligibility and recruitment tests.",
    exams: ["CTET & State TET", "UGC-NET", "KVS / NVS", "DSSSB"],
    duration: "3 – 8 months",
  },
  {
    code: "EX-07",
    title: "State & clerical",
    body: "State-specific recruitment notifications, local current affairs and clerical skill tests.",
    exams: ["State Secretariat", "Patwari / Revenue", "LDC & UDC", "Clerical typing tests"],
    duration: "3 – 6 months",
  },
  {
    code: "EX-08",
    title: "Foundation",
    body: "An early start for Classes 6–10: concepts first, competitive thinking alongside the school syllabus.",
    exams: ["CBSE & ICSE support", "Olympiad & NTSE style", "Study-habit coaching"],
    duration: "11 months",
  },
];

export const examFeatures = [
  {
    title: "Weekly assessed writing",
    copy: "Answer scripts are evaluated against actual marking patterns, with a written note on what to change next week.",
  },
  {
    title: "Test series with analysis",
    copy: "Sectional and full-length mocks, followed by a review session rather than a score sheet alone.",
  },
  {
    title: "Current affairs, edited",
    copy: "A monthly compendium and daily briefings tied to the syllabus, not an endless news feed.",
  },
  {
    title: "Interview & personality",
    copy: "Mock panels with serving and retired officers, recorded for self-review before the real board.",
  },
  {
    title: "One mentor per learner",
    copy: "A named faculty member tracks your progress, attendance and test scores through the programme.",
  },
  {
    title: "Scholarship seats",
    copy: "A limited number of fee concessions each intake, awarded on a diagnostic test and an interview.",
  },
];

export const examTimetable = [
  ["07:30", "Current affairs briefing"],
  ["09:30", "General Studies seminar"],
  ["12:00", "Optional subject tutorial"],
  ["15:00", "Answer-writing review"],
  ["17:30", "Doubt desk"],
  ["19:00", "Test discussion (online)"],
];

export const examNotes = [
  "Selections depend on your preparation and on the examining body's cut-offs. We do not advertise guaranteed results.",
  "Batch sizes are capped, and admission follows a diagnostic test and a counselling conversation.",
  "Schedules are published per intake. Recordings are available for revision, but classroom attendance is expected.",
];
