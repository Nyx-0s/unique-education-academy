export const immigrationHero = {
  eyebrow: "Immigration & overseas study",
  title: "A life abroad, planned",
  accent: "one document at a time.",
  intro:
    "Study, work, family and visitor visas, permanent residency planning, and the language scores that hold the whole file together. Advice that starts with eligibility — and says clearly when a route is not yet open to you.",
  meta: [
    { k: "Visas", v: "Study · Work · Family" },
    { k: "Residency", v: "PR pathways" },
    { k: "Language", v: "IELTS · PTE" },
  ],
};

export const visaRoutes = [
  {
    code: "IM-01",
    title: "Study visa",
    to: "Study",
    copy: "For students admitted to a recognised institution abroad — offer acceptance, financial documentation, and interview preparation.",
    points: ["Offer and CoE / I-20 review", "Proof of funds structuring", "Visa interview practice"],
  },
  {
    code: "IM-02",
    title: "Work visa",
    to: "Work",
    copy: "Skilled employment routes, employer sponsorship and points-based systems, assessed against your actual profile.",
    points: ["Eligibility and points review", "Sponsorship documentation", "Dependent applications"],
  },
  {
    code: "IM-03",
    title: "Permanent residency",
    to: "PR",
    copy: "Long-term settlement planning — Express Entry, provincial nomination, points-based and family-linked routes.",
    points: ["CRS / points calculation", "ECA & language planning", "Post-invitation document audit"],
  },
  {
    code: "IM-04",
    title: "Family & dependent visa",
    to: "Family",
    copy: "Spouse, child and parent applications, including dependency evidence and sponsorship documentation.",
    points: ["Relationship evidence", "Sponsor income review", "Minor consent documents"],
  },
  {
    code: "IM-05",
    title: "Visitor & tourist visa",
    to: "Visitor",
    copy: "Short-stay applications for tourism, family visits, conferences and medical travel — with itinerary and funding clarity.",
    points: ["Purpose and itinerary", "Funds and ties evidence", "Refusal review & re-application"],
  },
  {
    code: "IM-06",
    title: "Refusal review",
    to: "Review",
    copy: "A structured read of a refused application, the grounds cited, and whether a re-application or appeal is realistic.",
    points: ["Refusal letter analysis", "Evidence gap mapping", "Fresh application strategy"],
  },
];

export const destinations = [
  { country: "Canada", note: "Study, work & PR", flag: "CA" },
  { country: "United Kingdom", note: "Study & skilled work", flag: "UK" },
  { country: "Australia", note: "Study & skilled migration", flag: "AU" },
  { country: "Germany", note: "Study & opportunity card", flag: "DE" },
  { country: "United States", note: "Study & exchange", flag: "US" },
  { country: "New Zealand", note: "Study & skilled work", flag: "NZ" },
  { country: "Ireland", note: "Study & graduate routes", flag: "IE" },
  { country: "Dubai / UAE", note: "Work & dependent visas", flag: "AE" },
];

export const languagePrep = [
  {
    code: "LP-01",
    title: "IELTS Academic & General",
    duration: "8 weeks",
    batch: "Batch of 12",
    copy: "All four modules with certified trainers, weekly full mocks and individual speaking clinics.",
    points: ["Writing feedback within 24 hours", "Scored full-length mocks", "Band 7+ strategy"],
  },
  {
    code: "LP-02",
    title: "PTE Academic",
    duration: "6 weeks",
    batch: "Batch of 12",
    copy: "Test-engine familiarity, templates and pronunciation work, with unlimited practice attempts.",
    points: ["Machine-scored mocks", "Speaking & fluency drills", "Booking guidance"],
  },
];

export const immigrationSteps = [
  { num: "01", title: "Eligibility", copy: "A candid assessment of your profile against the route you have in mind — and against the ones that may fit better." },
  { num: "02", title: "Route & cost", copy: "A written comparison: timelines, government fees, proof-of-funds and our service fee, set out separately." },
  { num: "03", title: "Documentation", copy: "Checklists, attestation, translations and financial structuring, reviewed twice before filing." },
  { num: "04", title: "Filing & after", copy: "Submission, biometrics, interviews and pre-departure briefing, through to arrival." },
];

export const immigrationNotes = [
  "Visa and residency decisions are made solely by the authorities of the destination country. No advisor can guarantee an outcome, and we do not claim to.",
  "Our role is advisory and documentation support. Where a matter requires legal representation, we refer you to a qualified practitioner rather than acting beyond our remit.",
  "Government fees, processing times and policy change without notice. Figures quoted are current at the date of your consultation and confirmed again before filing.",
];
