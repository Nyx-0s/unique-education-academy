import { Link } from "@tanstack/react-router";
import { allPages, brand } from "../brand";
import { photos } from "../content/photos";
import { ArrowUpRight, Instagram, YouTube } from "./Icons";

const whatsappHref = "https://wa.me/917206760024?text=" + encodeURIComponent(
  "Hello Unique Education Academy, I would like to book a consultation.",
);

export function SiteFooter() {
  const { contact, socials } = brand;

  return (
    <footer className="site-foot">
      <div className="foot-banner">
        <img
          className="foot-banner__img"
          src={photos.procession.src}
          alt={photos.procession.alt}
          loading="lazy"
          decoding="async"
        />
        <div className="shell foot-banner__inner">
          <div>
            <p className="foot-banner__eyebrow">Nineteen years of files, one desk</p>
            <p className="foot-banner__title">
              Think Global, <em>Achieve More.</em>
            </p>
          </div>
          <a
            className="btn btn--lime foot-banner__cta"
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
          >
            <span>Chat on WhatsApp</span>
            <ArrowUpRight />
          </a>
        </div>
      </div>

      <div className="shell">
        <div className="foot-top">
          <div>
            <p className="eyebrow" style={{ color: "rgba(244,239,230,.45)" }}>
              {brand.descriptor}
            </p>
            <p className="foot-lede" style={{ marginTop: "1.2rem" }}>
              One academy for <em>wherever you are headed.</em>
            </p>
            <p className="foot-lede__note">
              Education, immigration and examination preparation — advised with verified options and
              a written plan.
            </p>
          </div>

          <div className="foot-cols">
            <div className="foot-col">
              <h4>Explore</h4>
              <ul>
                {allPages.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="foot-col">
              <h4>Services</h4>
              <ul>
                <li>
                  <Link to="/education">University admissions</Link>
                </li>
                <li>
                  <Link to="/education">Online & distance degrees</Link>
                </li>
                <li>
                  <Link to="/immigration">Study & work visas</Link>
                </li>
                <li>
                  <Link to="/language">IELTS & PTE preparation</Link>
                </li>
                <li>
                  <Link to="/exams">Government exams</Link>
                </li>
                <li>
                  <Link to="/destinations">Study destinations</Link>
                </li>
              </ul>
            </div>
            <div className="foot-col">
              <h4>Reach us</h4>
              <ul>
                <li>
                  <a href={contact.phoneHref}>{contact.phone}</a>
                </li>
                <li>
                  <a href={contact.emailHref}>{contact.email}</a>
                </li>
                <li>
                  <span>{contact.address}</span>
                </li>
                <li>
                  <span>{contact.addressLine2}</span>
                </li>
                <li>
                  <a href={contact.phoneAltHref}>{contact.phoneAlt}</a>
                </li>
                <li>
                  <a href={brand.map.directionsUrl} target="_blank" rel="noreferrer">
                    Get directions
                  </a>
                </li>
                <li>
                  <span className="foot-note">{contact.hours}</span>
                </li>
              </ul>
              <div className="foot-socials foot-socials--round">
                {/* Chips stay quiet until a profile URL is added in brand.ts. */}
                {socials.map((s) =>
                  s.href ? (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      title={s.label}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {s.label === "Instagram" ? (
                        <Instagram size={16} />
                      ) : s.label === "YouTube" ? (
                        <YouTube size={16} />
                      ) : (
                        s.short
                      )}
                    </a>
                  ) : (
                    <span key={s.label} className="social-soon" title={`${s.label} — link coming soon`}>
                      {s.short}
                    </span>
                  ),
                )}
                <a
                  href={whatsappHref}
                  aria-label="Chat with the academy on WhatsApp"
                  title="WhatsApp"
                  target="_blank"
                  rel="noreferrer"
                >
                  WA
                </a>
                <a href={contact.phoneHref} aria-label={`Call ${contact.phone}`} title="Call the academy">
                  ☎
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="foot-paths">
          <span className="foot-paths__label">What we advise on</span>
          {["Study visa", "Work visa", "Family visa", "Visitor visa", "Permanent residency", "IELTS · PTE"].map(
            (service) => (
              <Link key={service} to="/immigration">
                {service}
              </Link>
            ),
          )}
          <a href="#top">↑ Back to top</a>
        </div>

        <div className="foot-bottom">
          <span>
            © {new Date().getFullYear()} {brand.fullName}
          </span>
          <span className="foot-bottom__right">
            <a href={contact.emailHref}>Enquiries</a>
            <Link to="/contact">Appointments</Link>
            <span>Bahadurgarh · Haryana</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
