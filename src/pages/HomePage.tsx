import { Link } from "@tanstack/react-router";
import { brand } from "../brand";
import { commitments, method, pillars, stats } from "../content/site";
import { featuredDestinations, otherDestinations } from "../content/destinations";
import { examFamilies } from "../content/exams";
import { photos } from "../content/photos";
import { ArrowUpRight } from "../components/Icons";
import { IconCap, IconChat, IconGlobe, IconPlane, IconShield, IconUsers } from "../components/LineIcons";
import { ConsultationBand, SectionHead } from "../components/sections";
import { HeroSlider, type HeroSlide } from "../components/HeroSlider";
import { Counter, Reveal, usePageMeta } from "../components/primitives";

const slides: HeroSlide[] = [
  {
    eyebrow: "Study abroad · Admissions 2026",
    lines: ["Your future abroad", "starts here in Bahadurgarh."],
    copy: "University admissions from Class 10 through doctoral study — with the recognition, the intake and the real cost checked before a name reaches your shortlist.",
    primary: { label: "Explore education", to: "/education" },
    secondary: { label: "Book a consultation", to: "/contact" },
    facts: [
      { k: "destinations", v: "18" },
      { k: "levels", v: "Class 10 – PhD" },
      { k: "intakes", v: "Sep · Jan · May" },
    ],
    badge: { value: "18", label: "Countries" },
    card: ["Recognition verified first", "Costs quoted in writing", "One advisor per file"],
    photo: {
      src: photos.homeCampus.src,
      alt: "Students on a campus walkway between lectures",
      caption: "On campus · the years between school and a career",
    },
  },
  {
    eyebrow: "Immigration · Visas & residency",
    lines: ["Visas are decided", "on evidence, not luck."],
    copy: "Study, work, family and visitor visas, plus permanent-residency planning. Eligibility is assessed honestly before a file is opened — and we say when a route will not hold.",
    primary: { label: "Explore immigration", to: "/immigration" },
    secondary: { label: "Talk to an advisor", to: "/contact" },
    facts: [
      { k: "routes", v: "Six" },
      { k: "prep", v: "IELTS · PTE" },
      { k: "advice", v: "Written plan" },
    ],
    badge: { value: "6", label: "Visa routes" },
    card: ["Documents read as an officer reads them", "Financial evidence prepared properly", "Interview practice included"],
    photo: {
      src: photos.passport.src,
      alt: "A passport and travel documents laid out before a visa appointment",
      caption: "Documents first · the file that decides the route",
    },
  },
  {
    eyebrow: "Language lab · IELTS & PTE",
    lines: ["Band 7 is taught", "one paper at a time."],
    copy: "Small batches with the same faculty in classroom and live-online, weekly mocks marked against the official band descriptors, and a written feedback sheet after every test.",
    primary: { label: "See the language lab", to: "/language" },
    secondary: { label: "Book a level test", to: "/contact" },
    facts: [
      { k: "batch size", v: "6 – 12" },
      { k: "mocks", v: "Weekly" },
      { k: "formats", v: "Classroom · Online" },
    ],
    badge: { value: "7", label: "Target band" },
    card: ["Four skills, marked separately", "Writing corrected by a trainer", "Speaking under exam conditions"],
    photo: {
      src: photos.study.src,
      alt: "Students reading at long tables in a library hall",
      caption: "Reading hall · the weeks before a test",
    },
  },
  {
    eyebrow: "Public service · Exam coaching",
    lines: ["A government post", "needs a plan, not hope."],
    copy: "UPSC and State PSC, SSC, banking, railways, defence and teaching — foundation batches through to evaluated answer writing and interview-stage mentoring.",
    primary: { label: "Explore exam coaching", to: "/exams" },
    secondary: { label: "Request a timetable", to: "/contact" },
    facts: [
      { k: "families", v: "Eight" },
      { k: "assessment", v: "Weekly" },
      { k: "stages", v: "Prelims → Interview" },
    ],
    badge: { value: "8", label: "Exam families" },
    card: ["Batches of 12 – 35 learners", "Answer scripts evaluated", "Mentoring to the interview"],
    photo: {
      src: photos.examHall.src,
      alt: "Candidates seated at desks in a large examination hall",
      caption: "Examination hall · prepared, not hopeful",
    },
  },
  {
    eyebrow: "Eighteen destinations · One desk",
    lines: ["Wherever you are", "headed, we have looked."],
    copy: "Canada, the UK, Australia and Germany lead the list, with fourteen more behind them. Each route is checked for recognition, funds evidence and what happens after you graduate.",
    primary: { label: "Compare destinations", to: "/destinations" },
    secondary: { label: "Book a consultation", to: "/contact" },
    facts: [
      { k: "countries", v: "18" },
      { k: "support", v: "Until you land" },
      { k: "guidance", v: "Shortlist → arrival" },
    ],
    badge: { value: "18", label: "Destinations" },
    card: ["Profile first, country second", "Post-study routes mapped", "Arrival planned before departure"],
    photo: {
      src: photos.graduation.src,
      alt: "Graduates in gowns throwing caps into the air",
      caption: "Convocation · the file closes, the next stage opens",
    },
  },
];

const pillarPhotos: Record<string, { src: string; alt: string }> = {
  Education: { src: photos.university.src, alt: photos.university.alt },
  Immigration: { src: photos.flight.src, alt: photos.flight.alt },
  "Exam Preparation": { src: photos.officers.src, alt: photos.officers.alt },
  Exams: { src: photos.officers.src, alt: photos.officers.alt },
};

/* The four visa families the reference site leads with — each one gets a
   photograph, a hover lift and a single line of plain language. */
const visaRoutes = [
  {
    title: "Tourist visa",
    note: "Short visits, family events and holidays",
    copy: "Itinerary, funds and a return plan that reads as a genuine visit rather than an attempt to stay.",
    photo: photos.gate,
  },
  {
    title: "Family visa",
    note: "Spouses, children and parents",
    copy: "Relationship evidence assembled properly — the part most applications get wrong.",
    photo: photos.familyBeach,
  },
  {
    title: "Study visa",
    note: "Admission to arrival",
    copy: "Offer, tuition, living funds and the interview, prepared in the order the officer reads them.",
    photo: photos.studyAbroad,
  },
  {
    title: "Skilled work visa",
    note: "Employer-backed routes",
    copy: "Eligibility checked against the occupation list before an employer ever sees the file.",
    photo: photos.advice,
  },
];

const featureIcons = [IconShield, IconUsers, IconChat, IconCap];

const features = [
  {
    title: "Verified guidance",
    copy: "Recognition, affiliation and course structure checked at the source — never assumed.",
  },
  {
    title: "One advisor, start to finish",
    copy: "The person who assesses your case also answers your calls. No call centres.",
  },
  {
    title: "Costs in writing",
    copy: "Tuition, government and embassy charges shown separately from our fee, before you commit.",
  },
  {
    title: "Small batches",
    copy: "Twelve to thirty-five learners, taught by faculty who know your weakest topic.",
  },
];

const countries = [
  ...featuredDestinations.map((d) => ({
    code: d.code,
    name: d.country,
    note: d.intakes,
  })),
  ...otherDestinations.map((d) => ({ code: d.code, name: d.country, note: d.note })),
];

export function HomePage() {
  usePageMeta(
    `${brand.fullName} — Education, Immigration & Exam Preparation`,
    "Unique Education Academy guides learners from Class 10 to PhD, supports study, work, family and visitor visas, and prepares candidates for India's government examinations.",
  );

  return (
    <>
      <HeroSlider slides={slides} />

      <section className="feature-bar" aria-label="Why families choose the academy">
        <div className="shell">
          <div className="feature-bar__grid">
            {features.map((f, i) => {
              const Icon = featureIcons[i] ?? IconCap;
              return (
                <div className="feature-cell" key={f.title}>
                  <span className="feature-cell__icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <h3>{f.title}</h3>
                  <p>{f.copy}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section shell" id="services">
        <SectionHead
          eyebrow="What we do"
          title={
            <>
              Three services. <em>One standard.</em>
            </>
          }
          side="Whether you are choosing a degree, filing a visa or preparing for an examination, the work begins the same way — with an honest read of where you stand."
        />
        <div className="pillars">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 70}>
              <Link to={pillar.to} className="pillar">
                <span className="pillar__media">
                  <img
                    src={pillarPhotos[pillar.title].src}
                    alt={pillarPhotos[pillar.title].alt}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <div className="pillar__top">
                  <span className="pillar__num">{pillar.num}</span>
                  <span className="pillar__arrow" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
                <h3 className="pillar__title">{pillar.title}</h3>
                <p className="pillar__copy">{pillar.copy}</p>
                <ul className="pillar__points">
                  {pillar.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <span className="pillar__link">
                  View {pillar.title.toLowerCase()}
                  <ArrowUpRight size={12} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section visa-strip" id="visas">
        <div className="shell">
          <SectionHead
            eyebrow="Visa services"
            title={
              <>
                Four ways across <em>a border.</em>
              </>
            }
            side="Every route starts with eligibility, not paperwork. Pick the one that matches your reason for travelling and we will tell you what it needs."
          />
          <div className="visa-grid">
            {visaRoutes.map((v, i) => (
              <Reveal key={v.title} delay={i * 70}>
                <Link to="/immigration" className="visa-card">
                  <span className="visa-card__media">
                    <img src={v.photo.src} alt={v.photo.alt} loading="lazy" decoding="async" />
                  </span>
                  <span className="visa-card__body">
                    <span className="visa-card__note">{v.note}</span>
                    <h3>{v.title}</h3>
                    <p>{v.copy}</p>
                    <span className="visa-card__link">
                      See the route
                      <ArrowUpRight size={12} />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="about-band section" id="about">
        <div className="shell about-band__grid">
          <Reveal>
            <p className="eyebrow">About the academy</p>
            <p className="about-band__statement">
              Most advice is confident. <strong>Very little of it is verified.</strong>
            </p>
          </Reveal>
          <div className="about-band__side">
            <p>
              Unique Education Academy began with a counselling desk in Bahadurgarh and one recurring
              problem: families were arriving with too much information, very little of it checked,
              and nobody willing to say plainly what a route would cost or demand.
            </p>
            <p>
              Admissions guidance, visa advisory and coaching for government examinations now sit
              under one roof — three services, one standard of honesty about the odds.
            </p>
            <div className="about-band__cards">
              <div className="about-band__card">
                <strong>18</strong>
                <span>Study destinations</span>
              </div>
              <div className="about-band__card">
                <strong>Class 10 – PhD</strong>
                <span>Study levels advised</span>
              </div>
              <div className="about-band__card">
                <strong>6</strong>
                <span>Visa categories</span>
              </div>
              <div className="about-band__card">
                <strong>8</strong>
                <span>Exam families taught</span>
              </div>
            </div>
            <Link to="/about" className="btn">
              <span>How we work</span>
              <ArrowUpRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="shell">
          <div className="stats-band">
            <div className="stats">
              {stats.map((s) => (
                <div className="stat" key={s.label}>
                  <div className="stat__value">
                    {typeof s.value === "number" ? (
                      <Counter value={s.value} suffix={s.suffix} />
                    ) : (
                      <span>{s.value}</span>
                    )}
                  </div>
                  <div className="stat__label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section shell" style={{ paddingTop: 0 }} id="destinations">
        <SectionHead
          eyebrow="Where our students go"
          title={
            <>
              Eighteen routes, <em>each one checked.</em>
            </>
          }
          side="The right destination depends on your marks, your budget, your language score and how soon you need to move. Start with the country, then read what it actually asks of you."
          action={{ label: "Compare all destinations", to: "/destinations" }}
        />
        <div className="country-grid">
          {countries.map((c) => (
            <Link to="/destinations" className="country-card" key={`${c.code}-${c.name}`}>
              <span className="country-card__code">{c.code}</span>
              <span className="country-card__name">{c.name}</span>
              <span className="country-card__note">{c.note}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section shell" style={{ paddingTop: 0 }} id="how">
        <SectionHead
          eyebrow="How it works"
          title={
            <>
              A plan you can <em>actually follow.</em>
            </>
          }
          side="Four stages, each with a named advisor and a date attached. No stage ends without something written down."
        />
        <div className="method">
          {method.map((m, i) => (
            <Reveal className="method__item" key={m.num} delay={i * 60}>
              <span className="method__num">{m.num}</span>
              <h3 className="method__title">{m.title}</h3>
              <p className="method__copy">{m.copy}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="band-dark section">
        <div className="shell">
          <SectionHead
            eyebrow="What you can expect"
            title={
              <>
                Promises we can <em>actually keep.</em>
              </>
            }
            side="No guarantees about results or visas — those rest with universities and governments. These four things rest with us."
          />
          <div className="voice-grid">
            {commitments.map((item, i) => (
              <Reveal key={item.title} delay={i * 60}>
                <figure className="voice">
                  <blockquote>{item.title}</blockquote>
                  <figcaption>
                    <span>{item.copy}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell">
        <SectionHead
          eyebrow="Programmes"
          title={
            <>
              Eight examination families, <em>one timetable.</em>
            </>
          }
          side="Foundation batches run alongside the school and college year. Every batch receives its own timetable at induction."
          action={{ label: "See the full exam list", to: "/exams" }}
        />
        <div className="country-grid">
          {examFamilies.map((f) => (
            <Link to="/exams" className="country-card" key={f.code}>
              <span className="country-card__code">{f.code}</span>
              <span className="country-card__name">{f.title}</span>
              <span className="country-card__note">{f.duration}</span>
            </Link>
          ))}
        </div>
      </section>

      <div className="shell" id="start">
        <ConsultationBand
          eyebrow="Admissions & advising"
          title={
            <>
              Begin with a conversation, <em>not a brochure.</em>
            </>
          }
          note="A forty-five minute consultation, free of charge. Bring your marks, your budget and your questions — we will tell you what is realistic."
        />
      </div>

      <section className="section--tight">
        <div className="shell">
          <div className="why-strip">
            <div>
              <IconGlobe size={22} />
              <span>18 study destinations</span>
            </div>
            <div>
              <IconCap size={22} />
              <span>Class 10 to doctoral study</span>
            </div>
            <div>
              <IconPlane size={22} />
              <span>Visas, filings, arrivals</span>
            </div>
            <div>
              <IconShield size={22} />
              <span>Verified before recommended</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
