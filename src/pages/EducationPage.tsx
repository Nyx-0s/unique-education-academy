import { Link } from "@tanstack/react-router";
import {
  admissionSteps,
  educationHero,
  educationNotes,
  levels,
  modes,
  universities,
} from "../content/education";
import { ArrowUpRight, Check } from "../components/Icons";
import { Figure, PhotoCredits, PhotoStrip } from "../components/Photo";
import { ConsultationBand, PageHero, SectionHead } from "../components/sections";
import { Reveal, usePageMeta } from "../components/primitives";
import { photos } from "../content/photos";

export function EducationPage() {
  usePageMeta(
    "Education — Unique Education Academy",
    "University guidance from Class 10 to PhD: regular, online and distance programmes with recognition verified before shortlisting.",
  );

  return (
    <>
      <PageHero
        crumb="Education"
        eyebrow={educationHero.eyebrow}
        title={
          <>
            {educationHero.title} <em>{educationHero.accent}</em>
          </>
        }
        side={educationHero.intro}
      />

      <section className="shell">
        <div className="page-meta-strip">
          {educationHero.meta.map((m) => (
            <div key={m.k}>
              <span>{m.k}</span>
              <strong>{m.v}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="shell">
        <div className="photo-lead">
          <Figure photo={photos.classroom} priority />
        </div>
      </section>

      <section className="section shell">
        <SectionHead
          eyebrow="Levels"
          title={
            <>
              Every stage, <em>thought through.</em>
            </>
          }
          side="From board selection to a doctoral proposal, the choice at each stage narrows the next. We plan two steps ahead, not one."
        />
        <div className="level-list">
          {levels.map((level, i) => (
            <Reveal key={level.code} delay={i * 60}>
              <article className="level-row">
                <span className="level-row__code">{level.code}</span>
                <div className="level-row__head">
                  <h3>{level.title}</h3>
                  <span className="level-row__range">{level.range}</span>
                </div>
                <p className="level-row__copy">{level.copy}</p>
                <ul className="level-row__points">
                  {level.points.map((p) => (
                    <li key={p}>
                      <Check size={11} />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell" style={{ paddingBottom: "clamp(1rem,2vw,2rem)" }}>
        <PhotoStrip items={[photos.teacher, photos.students]} />
      </section>

      <section className="band-dark section">
        <div className="shell">
          <SectionHead
            eyebrow="Study formats"
            title={
              <>
                Regular, online, <em>or distance.</em>
              </>
            }
            side="Flexibility is useful only when the qualification is recognised for what you plan to do next. We check that before recommending a format."
          />
          <div className="mode-grid">
            {modes.map((mode, i) => (
              <Reveal key={mode.name} delay={i * 70}>
                <div className="mode-card">
                  <span className="mode-card__note">{mode.note}</span>
                  <h3>{mode.name}</h3>
                  <p>{mode.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell">
        <SectionHead
          eyebrow="Institutions"
          title={
            <>
              Verified, <em>not merely listed.</em>
            </>
          }
          side="Recognition sits with the programme as much as the university. We confirm approval status, mode and accreditation before a name reaches your shortlist."
          action={{ label: "Talk to an advisor", to: "/contact" }}
        />
        <div className="uni-table">
          {universities.map((u, i) => (
            <Reveal key={u.name} delay={i * 40}>
              <div className="uni-row">
                <span className="uni-row__idx">0{i + 1}</span>
                <span className="uni-row__name">{u.name}</span>
                <span className="uni-row__type">{u.type}</span>
                <span className="uni-row__note">{u.note}</span>
                <span className="uni-row__check" aria-label="Recognition verified">
                  <Check size={12} />
                </span>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="fine-note">
          Named institution types are illustrative of the categories we advise on. Specific
          universities are shared with each applicant, along with the recognition reference for the
          programme in question.
        </p>
      </section>

      <section className="section shell" style={{ paddingTop: 0 }}>
        <SectionHead
          eyebrow="Admissions support"
          title={
            <>
              From shortlist <em>to enrolment.</em>
            </>
          }
          side="A single advisor carries the file, so nothing is lost between form-filling, document checks and fee deadlines."
        />
        <div className="step-grid">
          {admissionSteps.map((step, i) => (
            <Reveal key={step.num} delay={i * 60}>
              <div className="step">
                <span className="step__num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell" style={{ paddingBottom: "clamp(2rem,4vw,3rem)" }}>
        <div className="note-strip">
          <p className="eyebrow eyebrow--plain">Before you apply</p>
          <ul>
            {educationNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <Link to="/contact" className="link-underline">
            Ask about a specific university
            <ArrowUpRight />
          </Link>
        </div>
      </section>

      <div className="shell">
        <PhotoCredits items={[photos.classroom, photos.teacher, photos.students]} />
      </div>

      <div className="shell">
        <ConsultationBand
          eyebrow="Admissions · 2026"
          title={
            <>
              A shortlist you can <em>defend.</em>
            </>
          }
          note="Tell us the degree, the budget and the timeline. We will map the realistic options — in India and abroad — and say plainly where a plan will not work."
        />
      </div>
    </>
  );
}
