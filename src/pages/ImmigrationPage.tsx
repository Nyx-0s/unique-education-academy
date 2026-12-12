import { Link } from "@tanstack/react-router";
import {
  destinations,
  immigrationHero,
  immigrationNotes,
  immigrationSteps,
  languagePrep,
  visaRoutes,
} from "../content/immigration";
import { ArrowUpRight, Check } from "../components/Icons";
import { Figure, PhotoCredits, PhotoStrip } from "../components/Photo";
import { ConsultationBand, PageHero, SectionHead } from "../components/sections";
import { Reveal, usePageMeta } from "../components/primitives";
import { photos } from "../content/photos";

export function ImmigrationPage() {
  usePageMeta(
    "Immigration & Visas — Unique Education Academy",
    "Study, work, family and visitor visas, permanent residency planning, and IELTS or PTE preparation with honest, verified advice.",
  );

  return (
    <>
      <PageHero
        crumb="Immigration"
        eyebrow={immigrationHero.eyebrow}
        title={
          <>
            {immigrationHero.title} <em>{immigrationHero.accent}</em>
          </>
        }
        side={immigrationHero.intro}
      />

      <section className="shell">
        <div className="page-meta-strip">
          {immigrationHero.meta.map((m) => (
            <div key={m.k}>
              <span>{m.k}</span>
              <strong>{m.v}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="shell">
        <div className="photo-lead">
          <Figure photo={photos.airport} priority />
        </div>
      </section>

      <section className="section shell">
        <SectionHead
          eyebrow="Visa routes"
          title={
            <>
              Six ways across <em>a border.</em>
            </>
          }
          side="Each route has its own evidence standard. We assess eligibility first, then build the file around what the decision-maker actually asks for."
        />
        <div className="visa-grid">
          {visaRoutes.map((route, i) => (
            <Reveal key={route.code} delay={i * 50}>
              <article className="visa-card">
                <div className="visa-card__top">
                  <span className="visa-card__code">{route.code}</span>
                  <span className="visa-card__arrow" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
                <h3>{route.title}</h3>
                <p>{route.copy}</p>
                <ul>
                  {route.points.map((p) => (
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
        <PhotoStrip items={[photos.passport, photos.advice, photos.gate]} />
      </section>

      <section className="section--tight">
        <div className="shell">
          <div className="destinations">
            <div className="destinations__head">
              <p className="eyebrow">Destinations</p>
              <h2 className="h2" style={{ marginTop: "1rem" }}>
                Eighteen countries. <em>One honest file.</em>
              </h2>
              <p className="destinations__note">
                We do not push a single country. The right destination depends on your qualification,
                language score, budget and how quickly you need to move.
              </p>
            </div>
            <div className="destinations__grid">
              {destinations.map((d) => (
                <div className="dest" key={d.country}>
                  <span className="dest__flag">{d.flag}</span>
                  <span className="dest__name">{d.country}</span>
                  <span className="dest__note">{d.note}</span>
                </div>
              ))}
              <div className="dest dest--more">
                <span className="dest__flag">+10</span>
                <span className="dest__name">Other destinations</span>
                <span className="dest__note">Ask about your country</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band-dark section">
        <div className="shell">
          <SectionHead
            eyebrow="Language preparation"
            title={
              <>
                The score that holds <em>the whole file.</em>
              </>
            }
            side="IELTS and PTE are taught here, not outsourced. Small batches, certified trainers, and mocks that are scored the way the real test is scored."
          />
          <div className="lang-grid">
            {languagePrep.map((course, i) => (
              <Reveal key={course.code} delay={i * 80}>
                <div className="lang-card">
                  <div className="lang-card__top">
                    <span className="mono">{course.code}</span>
                    <span className="lang-card__meta">
                      {course.duration} · {course.batch}
                    </span>
                  </div>
                  <h3>{course.title}</h3>
                  <p>{course.copy}</p>
                  <ul>
                    {course.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <Link to="/contact" className="link-underline" style={{ color: "var(--gold)" }}>
                    Request a batch calendar
                    <ArrowUpRight size={12} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell">
        <SectionHead
          eyebrow="How we work"
          title={
            <>
              Eligibility first. <em>Paperwork second.</em>
            </>
          }
          side="A refusal usually begins with a poorly evidenced file. The sequence below is designed to catch that before submission, not after."
        />
        <div className="step-grid">
          {immigrationSteps.map((step, i) => (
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
          <p className="eyebrow eyebrow--plain">Please read</p>
          <ul>
            {immigrationNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <Link to="/contact" className="link-underline">
            Request an eligibility review
            <ArrowUpRight />
          </Link>
        </div>
      </section>

      <div className="shell">
        <PhotoCredits items={[photos.airport, photos.passport, photos.advice, photos.gate]} />
      </div>

      <div className="shell">
        <ConsultationBand
          eyebrow="Immigration advisory"
          title={
            <>
              Know the route <em>before the fee.</em>
            </>
          }
          note="Bring your profile — age, qualification, experience, language score and dependants. We will tell you which routes are open, and which are not yet."
        />
      </div>
    </>
  );
}
