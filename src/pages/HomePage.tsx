import type { CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { brand } from "../brand";
import { commitments, method, pillars, stats, whyUs } from "../content/site";
import { photos } from "../content/photos";
import { ArrowUpRight } from "../components/Icons";
import { ConsultationBand, HeroArt, SectionHead } from "../components/sections";
import { PhotoCarousel } from "../components/Carousel";
import { PhotoStrip } from "../components/Photo";
import { Counter, Reveal, usePageMeta } from "../components/primitives";

const marquee = [
  "University admissions",
  "Study abroad",
  "Study visa",
  "Work visa",
  "Permanent residency",
  "IELTS",
  "PTE",
  "UPSC",
  "State PSC",
  "SSC",
  "Banking",
  "Railways",
];

export function HomePage() {
  usePageMeta(
    `${brand.fullName} — Education, Immigration & Exam Preparation`,
    "Unique Education Academy guides learners from Class 10 to PhD, supports study, work, family and visitor visas, and prepares candidates for India's government examinations.",
  );

  return (
    <>
      <section className="hero">
        <div className="shell hero__grid">
          <div>
            <p className="eyebrow">{brand.descriptor}</p>
            <h1 className="display hero__title">
              <span className="line">
                <span style={{ "--d": "0ms" } as CSSProperties}>One academy for</span>
              </span>
              <span className="line">
                <span style={{ "--d": "60ms" } as CSSProperties}>wherever you are</span>
              </span>
              <span className="line">
                <span style={{ "--d": "120ms" } as CSSProperties}>
                  <em>headed.</em>
                </span>
              </span>
            </h1>
            <p className="hero__intro">
              A university seat, a visa, a government post. Three different ambitions, one place to
              begin — with verified options, small classes and advice that tells you the truth about
              the odds.
            </p>
            <div className="hero__actions">
              <Link to="/contact" className="btn">
                <span>Book a consultation</span>
                <ArrowUpRight />
              </Link>
              <Link to="/education" className="btn btn--ghost">
                <span>Explore services</span>
              </Link>
            </div>
            <dl className="hero__meta">
              <div>
                <dt>Campus</dt>
                <dd>Bahadurgarh, Haryana</dd>
              </div>
              <div>
                <dt>Pathways</dt>
                <dd>Education · Visas · Exams</dd>
              </div>
              <div>
                <dt>Languages</dt>
                <dd>IELTS · PTE</dd>
              </div>
            </dl>
          </div>
          <HeroArt />
        </div>
      </section>

      <div className="marquee" aria-label="Services and examinations">
        <div className="marquee__track">
          {[0, 1].map((group) => (
            <div className="marquee__group" key={group} aria-hidden={group === 1}>
              {marquee.map((item) => (
                <span className="marquee__item" key={`${group}-${item}`}>
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="section shell">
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
            <Reveal key={pillar.title} delay={i * 80}>
              <Link to={pillar.to} className="pillar">
                <div className="pillar__top">
                  <span className="pillar__num">{pillar.num}</span>
                  <span className="pillar__arrow" aria-hidden="true">
                    <ArrowUpRight size={16} />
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

      <section className="section shell" style={{ paddingTop: 0 }}>
        <SectionHead
          eyebrow="Inside the academy"
          title={
            <>
              The work, <em>up close.</em>
            </>
          }
          side="Teaching rooms, reading halls, laboratories and the departure lounge. A look at the places this work actually happens in."
          action={{ label: "Open the gallery", to: "/gallery" }}
        />
        <PhotoCarousel
          items={[
            photos.lecture,
            photos.classroom,
            photos.library,
            photos.lab,
            photos.students,
            photos.examHall,
            photos.graduation,
          ]}
          label="Photographs from the academy's work"
        />
      </section>

      <section className="section--tight">
        <div className="shell">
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
      </section>

      <section className="section shell">
        <div className="split-intro">
          <Reveal>
            <p className="eyebrow">Why families stay</p>
            <p className="split-intro__statement" style={{ marginTop: "1.2rem" }}>
              Most advice is confident. <em className="serif-em">Very little of it is verified.</em>
            </p>
          </Reveal>
          <div className="split-intro__body">
            {whyUs.map((item, i) => (
              <Reveal key={item.title} delay={i * 60}>
                <div className="why-row">
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell" style={{ paddingTop: 0 }}>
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
            <Reveal className="method__item" key={m.num} delay={i * 70}>
              <span className="method__num">{m.num}</span>
              <h3 className="method__title">{m.title}</h3>
              <p className="method__copy">{m.copy}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell" style={{ paddingBottom: 0 }}>
        <PhotoStrip items={[photos.teacher, photos.study, photos.airport]} />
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

      <div className="shell">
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
    </>
  );
}
