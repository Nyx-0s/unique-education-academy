import { Link } from "@tanstack/react-router";
import {
  examFamilies,
  examFeatures,
  examNotes,
  examsHero,
  examTimetable,
} from "../content/exams";
import { ArrowUpRight } from "../components/Icons";
import { Figure, PhotoCredits, PhotoStrip } from "../components/Photo";
import { ConsultationBand, PageHero, SectionHead } from "../components/sections";
import { Reveal, usePageMeta } from "../components/primitives";
import { photos } from "../content/photos";

export function ExamsPage() {
  usePageMeta(
    "Exam Preparation — Unique Education Academy",
    "Small-batch coaching for UPSC, State PSC, SSC, banking, railways, defence and teaching examinations, with weekly assessment and mentorship.",
  );

  return (
    <>
      <PageHero
        crumb="Exam Preparation"
        eyebrow={examsHero.eyebrow}
        title={
          <>
            {examsHero.title} <em>{examsHero.accent}</em>
          </>
        }
        side={examsHero.intro}
      />

      <section className="shell">
        <div className="page-meta-strip">
          {examsHero.meta.map((m) => (
            <div key={m.k}>
              <span>{m.k}</span>
              <strong>{m.v}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="shell">
        <div className="photo-lead">
          <Figure photo={photos.examHall} priority />
        </div>
      </section>

      <section className="section shell">
        <SectionHead
          eyebrow="Examinations"
          title={
            <>
              The families <em>we teach.</em>
            </>
          }
          side="Eight examination families, each with a defined syllabus arc, assessment rhythm and faculty team. If an exam is not listed, ask — the list grows with demand."
        />
        <div className="exam-grid">
          {examFamilies.map((family, i) => (
            <Reveal key={family.code} delay={i * 40}>
              <article className="exam-card">
                <div className="exam-card__top">
                  <span className="exam-card__code">{family.code}</span>
                  <span className="exam-card__duration">{family.duration}</span>
                </div>
                <h3>{family.title}</h3>
                <p>{family.body}</p>
                <ul>
                  {family.exams.map((exam) => (
                    <li key={exam}>{exam}</li>
                  ))}
                </ul>
                <Link to="/contact" className="exam-card__cta">
                  Batch details
                  <ArrowUpRight size={12} />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="band-dark section">
        <div className="shell">
          <div className="exam-band">
            <div>
              <p className="eyebrow">A day in the batch</p>
              <h2 className="h2" style={{ marginTop: "1rem" }}>
                Teaching, then <em>practice.</em>
              </h2>
              <p className="exam-band__copy">
                A sample general studies day. Every batch receives its own timetable at induction, and
                every test is followed by a discussion rather than a score sheet alone.
              </p>
              <Link to="/contact" className="btn btn--light" style={{ marginTop: "1.8rem" }}>
                <span>Request a timetable</span>
                <ArrowUpRight />
              </Link>
            </div>
            <dl className="timetable">
              {examTimetable.map(([time, label]) => (
                <div className="timetable__row" key={time}>
                  <dt>{time}</dt>
                  <dd>{label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section shell">
        <SectionHead
          eyebrow="What is included"
          title={
            <>
              Beyond the <em>lecture hall.</em>
            </>
          }
          side="Coaching is the floor, not the ceiling. The difference between a serious attempt and a wasted year is usually feedback."
        />
        <div className="feature-grid">
          {examFeatures.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 50}>
              <div className="feature-cell">
                <span className="feature-cell__idx">0{i + 1}</span>
                <h3>{feature.title}</h3>
                <p>{feature.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <PhotoStrip items={[photos.physical, photos.officers, photos.railway]} />
      </section>

      <section className="shell" style={{ paddingBottom: "clamp(2rem,4vw,3rem)" }}>
        <div className="note-strip">
          <p className="eyebrow eyebrow--plain">Before you join</p>
          <ul>
            {examNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <Link to="/contact" className="link-underline">
            Ask about the next intake
            <ArrowUpRight />
          </Link>
        </div>
      </section>

      <div className="shell">
        <PhotoCredits
          items={[photos.examHall, photos.physical, photos.officers, photos.railway]}
        />
      </div>

      <div className="shell">
        <ConsultationBand
          eyebrow="Coaching · 2026 intake"
          title={
            <>
              Batches stay small <em>on purpose.</em>
            </>
          }
          note="Admission follows a diagnostic test and a short conversation. Seats are released batch by batch, and we will tell you honestly if a later intake suits you better."
        />
      </div>
    </>
  );
}
