import { Link } from "@tanstack/react-router";
import { bands, batchPlan, compareRows, languageHero, languageNotes } from "../content/language";
import { languagePrep } from "../content/immigration";
import { photos } from "../content/photos";
import { ArrowUpRight } from "../components/Icons";
import { BandScale } from "../components/Graphics";
import { Figure, PhotoCredits } from "../components/Photo";
import { ConsultationBand, PageHero, SectionHead } from "../components/sections";
import { Reveal, usePageMeta } from "../components/primitives";

export function LanguagePage() {
  usePageMeta(
    "IELTS & PTE Preparation — Unique Education Academy",
    "Small-batch IELTS and PTE preparation with weekly mocks, written feedback and band targets checked against your university shortlist.",
  );

  return (
    <>
      <PageHero
        crumb="Language Lab"
        eyebrow={languageHero.eyebrow}
        title={
          <>
            {languageHero.title} <em>{languageHero.accent}</em>
          </>
        }
        side={languageHero.intro}
      />

      <section className="shell">
        <div className="page-meta-strip">
          {languageHero.meta.map((m) => (
            <div key={m.k}>
              <span>{m.k}</span>
              <strong>{m.v}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="section shell">
        <SectionHead
          eyebrow="Know the target"
          title={
            <>
              A band is a number <em>a university sets.</em>
            </>
          }
          side="Before you book a test, find out what the course actually asks for. Preparing for 7.0 when the offer needs 6.5 wastes six weeks and a test fee."
        />
        <div className="band-split">
          <BandScale />
          <div className="band-cards">
            {bands.map((b, i) => (
              <Reveal key={b.target} delay={i * 60}>
                <div className="band-card">
                  <span className="band-card__target">{b.target}</span>
                  <div>
                    <h3>{b.label}</h3>
                    <p>{b.copy}</p>
                    <span className="band-card__hours">{b.hours}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band-dark section">
        <div className="shell">
          <SectionHead
            eyebrow="Batches"
            title={
              <>
                Taught here, <em>marked here.</em>
              </>
            }
            side="Six to twelve learners. Every writing task is marked by a trainer, and every mock comes back with a written feedback sheet."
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
          eyebrow="IELTS or PTE"
          title={
            <>
              Two tests, <em>different habits.</em>
            </>
          }
          side="Universities usually accept either. The right choice depends on how you speak under pressure, how quickly you need a result and which country you are applying to."
        />
        <div className="compare">
          <div className="compare__head">
            <span />
            <span>IELTS</span>
            <span>PTE Academic</span>
          </div>
          {compareRows.map((row, i) => (
            <Reveal key={row.k} delay={i * 40}>
              <div className="compare__row">
                <span className="compare__key">{row.k}</span>
                <span data-label="IELTS">{row.ielts}</span>
                <span data-label="PTE">{row.pte}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section shell" style={{ paddingTop: 0 }}>
        <SectionHead
          eyebrow="The nine weeks"
          title={
            <>
              What a batch <em>actually looks like.</em>
            </>
          }
          side="No filler modules. Each stage has a deliverable you can hold — a marked paper, a feedback sheet, a booked test date."
        />
        <ol className="week-list">
          {batchPlan.map((w) => (
            <li key={w.week}>
              <span className="week-list__week">{w.week}</span>
              <h3>{w.title}</h3>
              <p>{w.copy}</p>
            </li>
          ))}
        </ol>

        <div className="photo-strip photo-strip--2" style={{ marginTop: "clamp(2rem,4vw,3rem)" }}>
          <Figure photo={photos.study} />
          <Figure photo={photos.seminar} />
        </div>
      </section>

      <section className="shell" style={{ paddingBottom: "clamp(2rem,4vw,3rem)" }}>
        <div className="note-strip">
          <p className="eyebrow eyebrow--plain">Please read</p>
          <ul>
            {languageNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <Link to="/contact" className="link-underline">
            Book a free diagnostic
            <ArrowUpRight />
          </Link>
        </div>
      </section>

      <div className="shell">
        <PhotoCredits items={[photos.study, photos.seminar]} />
      </div>

      <div className="shell">
        <ConsultationBand
          eyebrow="Language lab · 2026 batches"
          title={
            <>
              Take the test <em>once.</em>
            </>
          }
          note="A free diagnostic places you on the band scale before you pay for a course. If your current score is within reach, we will say so and save you the fee."
        />
      </div>
    </>
  );
}
