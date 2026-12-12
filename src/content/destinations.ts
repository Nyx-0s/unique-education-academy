import type { PhotoKey } from "./photos";

export type Destination = {
  code: string;
  country: string;
  flag: string;
  photo: PhotoKey;
  headline: string;
  copy: string;
  facts: { k: string; v: string }[];
  intakes: string;
};

/** Photograph-backed destinations. The remaining countries sit in the table. */
export const featuredDestinations: Destination[] = [
  {
    code: "CA",
    country: "Canada",
    flag: "🇨🇦",
    photo: "toronto",
    headline: "Study, then stay",
    copy: "Colleges and universities across Ontario, British Columbia and the Atlantic provinces. The study permit file is decided on funds and intent, so both are prepared properly.",
    facts: [
      { k: "Intakes", v: "September · January · May" },
      { k: "Language", v: "IELTS 6.0 – 6.5" },
      { k: "After study", v: "Post-graduation work permit" },
    ],
    intakes: "Sep · Jan · May",
  },
  {
    code: "UK",
    country: "United Kingdom",
    flag: "🇬🇧",
    photo: "london",
    headline: "One-year masters",
    copy: "A taught masters usually runs twelve months, which keeps total cost down. We shortlist providers whose sponsorship licence and course recognition are both current.",
    facts: [
      { k: "Intakes", v: "September · January" },
      { k: "Language", v: "IELTS 6.5 (6.0 each band)" },
      { k: "After study", v: "Graduate route" },
    ],
    intakes: "Sep · Jan",
  },
  {
    code: "AU",
    country: "Australia",
    flag: "🇦🇺",
    photo: "sydney",
    headline: "Work while you study",
    copy: "Student visas carry defined work limits, and course duration drives the post-study route. We map the two together before you accept an offer.",
    facts: [
      { k: "Intakes", v: "February · July" },
      { k: "Language", v: "IELTS 6.0 – 6.5" },
      { k: "After study", v: "Temporary graduate visa" },
    ],
    intakes: "Feb · Jul",
  },
  {
    code: "DE",
    country: "Germany",
    flag: "🇩🇪",
    photo: "frankfurt",
    headline: "Low tuition, high proof",
    copy: "Public universities charge little, but the file is strict about qualification equivalence, blocked-account funds and language level. Preparation starts a year out.",
    facts: [
      { k: "Intakes", v: "October · April" },
      { k: "Language", v: "German B2 or IELTS 6.5" },
      { k: "After study", v: "18-month job-seeking permit" },
    ],
    intakes: "Oct · Apr",
  },
];

export const otherDestinations = [
  { code: "US", country: "United States", note: "F-1 study, OPT routes" },
  { code: "IE", country: "Ireland", note: "Masters, stay-back permit" },
  { code: "NZ", country: "New Zealand", note: "Study to work visa" },
  { code: "AE", country: "Dubai / UAE", note: "Work and dependent visas" },
  { code: "SG", country: "Singapore", note: "Private and public routes" },
  { code: "FR", country: "France", note: "English-taught masters" },
  { code: "NL", country: "Netherlands", note: "Research universities" },
  { code: "EU", country: "Other Schengen states", note: "Ask about your case" },
];

export const destinationSteps = [
  {
    num: "01",
    title: "Profile, then country",
    copy: "Marks, budget, language score and how soon you need to leave decide the shortlist — not a brochure.",
  },
  {
    num: "02",
    title: "Check the route",
    copy: "Course recognition, provider licence, funds evidence and post-study work are verified before an application is filed.",
  },
  {
    num: "03",
    title: "Build the file",
    copy: "Offer letter, financial documents, statements and medicals are assembled in the order the decision-maker reads them.",
  },
  {
    num: "04",
    title: "Prepare for arrival",
    copy: "Visa interview practice, accommodation, travel dates and the first week on campus are planned before departure.",
  },
];

export const destinationNotes = [
  "Requirements change with policy, provider and course. The figures above are indicative; we confirm the current rule in writing before you commit money.",
  "We do not claim partnerships we do not hold. Where we work through an authorised partner, that is stated before an application is submitted.",
  "Funds must be genuinely available and documented. Short-term borrowed balances are a common reason for refusal.",
];
