import { Link } from "@tanstack/react-router";
import { brand } from "../brand";
import { approach, story, values } from "../content/site";
import { ArrowUpRight } from "../components/Icons";
import { ConsultationBand, PageHero, SectionHead } from "../components/sections";
import { Reveal, usePageMeta } from "../components/primitives";
import { TeamCard, leadership } from "../components/TeamCard";
import { photos } from "../content/photos";

export function AboutPage() {
  usePageMeta(
    `About — ${brand.fullName}`,
    "How Unique Education Academy works: verified options, honest advice, small batches and one advisor from the first conversation to the final outcome.",
  );

  return (
    <>
      <PageHero
        photo={{ src: photos.mentor.src, alt: photos.mentor.alt }}
        crumb="About"
        eyebrow="The academy"
        title={
          <>
            Built on attention, <em>not volume.</em>
          </>
        }
        side="Not a factory for admissions or ranks. A place where a family gets a verified shortlist, a written plan and an advisor who tells them the difficult part early."
      />

      <section className="section shell">
        <div className="about-hero__grid">
          <Reveal>
            <p className="about-intro">
              We began with a counselling desk and a stack of prospectuses.{" "}
              <em className="serif-em">The standard has not changed.</em>
            </p>
            <div style={{ marginTop: "2rem", maxWidth: "48ch" }}>
              <p className="body-copy">{story[0]}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem", marginTop: "1.6rem" }}>
                <Link to="/contact" className="link-underline">
                  Meet an advisor
                  <ArrowUpRight />
                </Link>
                <Link to="/education" className="link-underline">
                  Explore services
                  <ArrowUpRight />
                </Link>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <figure className="about-photo">
              <img
                src={photos.advice.src}
                alt={photos.advice.alt}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <span className="about-photo__label">The counselling desk</span>
                <span className="about-photo__note">
                  One advisor, one file — Jakhauda, Bahadurgarh.
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="section shell" style={{ paddingTop: 0 }}>
        <div className="story">
          <div className="story__side">
            <Reveal>
              <p className="eyebrow">Our story</p>
              <div className="story__fact" style={{ marginTop: "1.2rem" }}>
                <strong>03</strong>
                <span>Service wings under one roof</span>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="story__fact">
                <strong>Class 10 → PhD</strong>
                <span>Education levels advised on</span>
              </div>
            </Reveal>
            <Reveal delay={160}>
              <div className="story__fact">
                <strong>IELTS · PTE</strong>
                <span>Language tests taught in-house</span>
              </div>
            </Reveal>
          </div>

          <div className="story__panels">
            {story.map((paragraph, i) => (
              <Reveal key={paragraph.slice(0, 24)} delay={i * 60}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell team-band" id="team">
        <SectionHead
          eyebrow="Who you will sit with"
          title={
            <>
              One person, <em>one desk.</em>
            </>
          }
          side="Appointments are taken by the Director himself, not a call centre. Every file is read and signed on this desk."
        />
        <div className="team-grid">
          {leadership.map((person, i) => (
            <Reveal key={person.slug} delay={i * 80}>
              <TeamCard person={person} featured={i === 0} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section shell" style={{ paddingTop: 0 }}>
        <SectionHead
          eyebrow="What we hold to"
          title={
            <>
              Four values, <em>practised daily.</em>
            </>
          }
          side="These are the questions we ask when a shortlist looks too easy, a deadline moves, or an applicant has been badly advised elsewhere."
        />
        <div className="values">
          {values.map((value, i) => (
            <Reveal key={value.title} className="value-card" delay={i * 60}>
              <span className="value-card__idx">0{i + 1}</span>
              <h3>{value.title}</h3>
              <p>{value.copy}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="band-dark section">
        <div className="shell">
          <SectionHead
            eyebrow="How we work"
            title={
              <>
                The same four steps, <em>every file.</em>
              </>
            }
            side="Whether it is a degree, a visa or an examination, the sequence does not change."
          />
          <div className="timeline">
            {approach.map((item) => (
              <div className="timeline__row" key={item.num}>
                <span className="timeline__year">{item.num}</span>
                <h3 className="timeline__title">{item.title}</h3>
                <p className="timeline__copy">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="shell">
        <ConsultationBand
          eyebrow="Visit the academy"
          title={
            <>
              See the rooms <em>before you decide.</em>
            </>
          }
          note="Sit in on a class, read a past batch's evaluated answer scripts, or walk through a visa file. Campus visits run by appointment."
        />
      </div>
    </>
  );
}
