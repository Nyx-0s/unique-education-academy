import { Link } from "@tanstack/react-router";
import { brand } from "../brand";
import { approach, story, values } from "../content/site";
import { ArrowUpRight } from "../components/Icons";
import { ConsultationBand, PageHero, SectionHead } from "../components/sections";
import { Reveal, usePageMeta } from "../components/primitives";
import { TeamCard, leadership } from "../components/TeamCard";
import { photos } from "../content/photos";

function BlueprintArt() {
  return (
    <div className="about-hero__art" aria-hidden="true">
      <svg viewBox="0 0 560 470" fill="none" preserveAspectRatio="xMidYMid meet">
        <g stroke="rgba(22,19,15,.16)">
          <path d="M0 90h560M0 180h560M0 270h560M0 360h560M70 0v470M160 0v470M250 0v470M340 0v470M430 0v470M520 0v470" />
        </g>
        <g stroke="rgba(22,19,15,.55)">
          <path d="M150 400V232a130 130 0 0 1 260 0v168" strokeWidth="1.4" />
          <path d="M186 400V232a94 94 0 0 1 188 0v168" strokeWidth="1.1" />
          <path d="M222 400V232a58 58 0 0 1 116 0v168" strokeWidth="1.1" />
          <path d="M150 400h260" strokeWidth="1.4" />
          <path d="M280 400v-72" strokeWidth="1.1" />
        </g>
        <circle cx="280" cy="232" r="30" stroke="#a8451f" strokeWidth="1.2" />
        <circle cx="280" cy="232" r="6" fill="#a8451f" />
        <path d="M280 202v-28M280 262v28M250 232h-28M310 232h28" stroke="#a8451f" strokeWidth="1" opacity="0.6" />
        <path d="M76 436h408" stroke="rgba(22,19,15,.35)" strokeDasharray="2 6" />
        <g fill="rgba(22,19,15,.55)" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="1.6">
          <text x="76" y="64">PLAN 01 — THE ACADEMY</text>
          <text x="76" y="454">SCALE 1:100</text>
          <text x="424" y="200">ARCH / GATEWAY</text>
          <text x="424" y="214">SHEET 01 / 01</text>
        </g>
        <path d="M150 420v10M410 420v10M150 425h263" stroke="rgba(22,19,15,.4)" />
      </svg>
      <span className="about-hero__tag">
        <span>●</span> {brand.contact.addressLine2}
      </span>
    </div>
  );
}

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
            <BlueprintArt />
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
              Two people, <em>one desk.</em>
            </>
          }
          side="Appointments are taken by the leadership, not a call centre. Ask for either name when you book."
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
