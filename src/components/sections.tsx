import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { brand } from "../brand";
import { ArrowUpRight } from "./Icons";

export function SectionHead({
  eyebrow,
  title,
  side,
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  side?: ReactNode;
  action?: { label: string; to: string };
}) {
  return (
    <div className="section-head">
      <div className="section-head__text">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="h2" style={{ marginTop: "1rem" }}>
          {title}
        </h2>
      </div>
      <div className="section-head__side">
        {side}
        {action ? (
          <Link
            to={action.to}
            className="link-underline"
            style={{ marginTop: side ? "1.1rem" : 0, color: "var(--ink)" }}
          >
            {action.label}
            <ArrowUpRight />
          </Link>
        ) : null}
      </div>
    </div>
  );
}

export function PageHero({
  crumb,
  title,
  side,
  eyebrow,
  photo,
}: {
  crumb: string;
  title: ReactNode;
  side: ReactNode;
  eyebrow: string;
  /** Optional photograph that sits behind the blue wash. */
  photo?: { src: string; alt: string };
}) {
  return (
    <header className={`page-hero ${photo ? "page-hero--photo" : ""}`.trim()}>
      {photo ? (
        <span className="page-hero__photo">
          <img src={photo.src} alt="" aria-hidden="true" loading="eager" decoding="async" />
        </span>
      ) : null}
      <div className="shell page-hero__inner">
        <div>
          <div className="page-hero__crumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>{crumb}</span>
          </div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display page-hero__title">{title}</h1>
        </div>
        <div className="page-hero__side">
          <p>{side}</p>
        </div>
      </div>
    </header>
  );
}

export function ConsultationBand({
  eyebrow = "Admissions · 2026",
  title,
  note,
}: {
  eyebrow?: string;
  title?: ReactNode;
  note?: string;
}) {
  return (
    <section className="cta-close" id="consult">
      <div className="shell cta-close__inner">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="cta-close__title" style={{ marginTop: "1.2rem" }}>
            {title ?? (
              <>
                Start with a conversation, <em>not a brochure.</em>
              </>
            )}
          </h2>
        </div>
        <div className="cta-close__side">
          <p>
            {note ??
              "Forty-five minutes, no obligation. Tell us where you are and we will tell you honestly what the route looks like."}
          </p>
          <Link to="/contact" className="btn">
            <span>Book a consultation</span>
            <ArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function HeroArt() {
  return (
    <div className="hero__art">
      <div className="arch">
        <svg
          className="arch__lines"
          viewBox="0 0 400 540"
          fill="none"
          preserveAspectRatio="xMidYMax slice"
          aria-hidden="true"
        >
          <g stroke="#f4efe6" strokeOpacity="0.24">
            <path d="M28 540V268a172 172 0 0 1 344 0v272" />
            <path d="M66 540V268a134 134 0 0 1 268 0v272" />
            <path d="M104 540V268a96 96 0 0 1 192 0v272" />
            <path d="M142 540V268a58 58 0 0 1 116 0v272" />
          </g>
          <path
            d="M60 500C130 448 108 382 188 344c62-30 94-104 132-176"
            stroke="#f0d8ae"
            strokeOpacity="0.7"
            strokeWidth="1.2"
            strokeDasharray="3 8"
          />
          <circle cx="60" cy="500" r="3.4" fill="#f0d8ae" />
          <circle cx="188" cy="344" r="3.4" fill="#f0d8ae" />
          <circle cx="320" cy="168" r="4.6" fill="#f0d8ae" />
        </svg>
        <span className="arch__sun" aria-hidden="true" />
        <div className="arch__caption">
          <p>Where you are, to where you are going.</p>
          <span>{brand.map.lat.toFixed(4)}° N · {brand.map.lng.toFixed(4)}° E</span>
        </div>
      </div>
      <div className="hero__badge" aria-hidden="true">
        <div>
          <strong>2026</strong>
          <span>Cohort open</span>
        </div>
      </div>
    </div>
  );
}

export function CrumbLink({ label, to }: { label: string; to: string }) {
  return (
    <Link to={to} className="link-underline">
      {label}
      <ArrowUpRight />
    </Link>
  );
}
