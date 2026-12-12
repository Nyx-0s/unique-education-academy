import { Link } from "@tanstack/react-router";
import {
  destinationNotes,
  destinationSteps,
  featuredDestinations,
  otherDestinations,
} from "../content/destinations";
import { photos } from "../content/photos";
import { ArrowUpRight, Check } from "../components/Icons";
import { PhotoCredits } from "../components/Photo";
import { ConsultationBand, PageHero, SectionHead } from "../components/sections";
import { Reveal, usePageMeta } from "../components/primitives";

export function DestinationsPage() {
  usePageMeta(
    "Study Destinations — Unique Education Academy",
    "Study in Canada, the UK, Australia, Germany and more. Compare intakes, language requirements and post-study routes before you commit to an application.",
  );

  return (
    <>
      <PageHero
        crumb="Destinations"
        eyebrow="Study destinations"
        title={
          <>
            Eighteen countries. <em>One honest file.</em>
          </>
        }
        side="The right destination depends on your marks, your budget, your language score and how quickly you need to move. These are the routes we handle most, with what each one actually asks of you."
      />

      <section className="shell">
        <div className="page-meta-strip">
          <div>
            <span>Countries</span>
            <strong>18 destinations</strong>
          </div>
          <div>
            <span>Intakes</span>
            <strong>Sep · Jan · Feb · Jul</strong>
          </div>
          <div>
            <span>Guidance</span>
            <strong>Shortlist → arrival</strong>
          </div>
        </div>
      </section>

      <section className="section shell">
        <SectionHead
          eyebrow="Where our students go"
          title={
            <>
              Four routes, <em>read properly.</em>
            </>
          }
          side="Every figure below is indicative and confirmed again in writing before you pay a fee. We would rather tell you a route is closed than take a file that cannot succeed."
        />

        <div className="dest-grid">
          {featuredDestinations.map((d, i) => (
            <Reveal key={d.code} delay={i * 60}>
              <article className="dest-card">
                <div className="dest-card__media">
                  <img
                    src={photos[d.photo].src}
                    width={photos[d.photo].width}
                    height={photos[d.photo].height}
                    alt={photos[d.photo].alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="dest-card__code">{d.code}</span>
                  <span className="dest-card__flag" aria-hidden="true">
                    {d.flag}
                  </span>
                </div>
                <div className="dest-card__body">
                  <h3>
                    {d.country} <em>{d.headline}</em>
                  </h3>
                  <p>{d.copy}</p>
                  <dl>
                    {d.facts.map((f) => (
                      <div key={f.k}>
                        <dt>{f.k}</dt>
                        <dd>{f.v}</dd>
                      </div>
                    ))}
                  </dl>
                  <Link to="/contact" className="link-underline">
                    Ask about {d.country}
                    <ArrowUpRight size={12} />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section--tight">
        <div className="shell">
          <div className="destinations">
            <div className="destinations__head">
              <p className="eyebrow">Also advised</p>
              <h2 className="h2" style={{ marginTop: "1rem" }}>
                Beyond the <em>first four.</em>
              </h2>
              <p className="destinations__note">
                The same file discipline applies. If a country is not listed, ask — the list grows
                with demand, and we will say honestly when we are not the right advisor for it.
              </p>
            </div>
            <div className="destinations__grid">
              {otherDestinations.map((d) => (
                <div className="dest" key={d.code}>
                  <span className="dest__flag">{d.code}</span>
                  <span className="dest__name">{d.country}</span>
                  <span className="dest__note">{d.note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section shell">
        <SectionHead
          eyebrow="How we choose"
          title={
            <>
              Country second. <em>Profile first.</em>
            </>
          }
          side="A destination is a means, not a goal. These four stages decide whether the plan holds up when a visa officer reads it."
        />
        <div className="step-grid">
          {destinationSteps.map((step, i) => (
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
          <p className="eyebrow eyebrow--plain">Before you choose</p>
          <ul>
            {destinationNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <Link to="/immigration" className="link-underline">
            Read the visa routes
            <ArrowUpRight />
          </Link>
        </div>
      </section>

      <section className="shell" style={{ paddingBottom: "clamp(2rem,4vw,3rem)" }}>
        <div className="duo-note">
          <div>
            <p className="eyebrow eyebrow--plain">Course recognition</p>
            <p>
              A degree that is not recognised for the job you want is an expensive detour. We check
              the awarding body, the mode of study and the accreditation reference before a name
              reaches your shortlist.
            </p>
          </div>
          <ul>
            {["Awarding body verified", "Mode of study confirmed", "Post-study route checked", "Fees in writing"].map((point) => (
              <li key={point}>
                <Check size={12} />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="shell">
        <PhotoCredits items={featuredDestinations.map((d) => photos[d.photo])} />
      </div>

      <div className="shell">
        <ConsultationBand
          eyebrow="Study abroad · 2026"
          title={
            <>
              Pick the country <em>that fits.</em>
            </>
          }
          note="Bring your marks, budget and language score. We will map two realistic destinations and one stretch option, with the dates each one needs from you."
        />
      </div>
    </>
  );
}
