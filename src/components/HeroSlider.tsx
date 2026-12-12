import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "./Icons";

export type HeroSlide = {
  eyebrow: string;
  lines: [string, string];
  copy: string;
  primary: { label: string; to: string };
  secondary: { label: string; to: string } | null;
  facts: { k: string; v: string }[];
  badge: { value: string; label: string };
  card: string[];
  photo: { src: string; alt: string; caption: string };
};

const ROTATE_MS = 7000;

export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const go = useCallback(
    (next: number) => setIndex((next + slides.length) % slides.length),
    [slides.length],
  );

  useEffect(() => {
    if (paused || reduced.current) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), ROTATE_MS);
    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  const slide = slides[index];

  return (
    <section
      className="hero-slider"
      aria-roledescription="carousel"
      aria-label="What the academy does"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
    >
      <span className="hero-slider__mobile-bg" aria-hidden="true">
        <img
          key={slide.photo.src}
          src={slide.photo.src}
          alt=""
          loading={index === 0 ? "eager" : "lazy"}
          decoding="async"
        />
      </span>

      <span className="hero-slider__orb hero-slider__orb--a" aria-hidden="true" />
      <span className="hero-slider__orb hero-slider__orb--b" aria-hidden="true" />

      <div className="shell hero-slider__inner">
        <div className="hero-slide" key={slide.eyebrow}>
          <p className="eyebrow">{slide.eyebrow}</p>
          <h1 className="hero-slider__title">
            <span>{slide.lines[0]}</span>
            <span className="accent">{slide.lines[1]}</span>
          </h1>
          <p className="hero-slider__lead">{slide.copy}</p>

          <div className="hero-slider__actions">
            <Link to={slide.primary.to} className="btn btn--lime">
              <span>{slide.primary.label}</span>
              <ArrowRight />
            </Link>
            {slide.secondary ? (
              <Link to={slide.secondary.to} className="btn btn--outline">
                <span>{slide.secondary.label}</span>
              </Link>
            ) : null}
          </div>

          <ul className="hero-slider__facts">
            {slide.facts.map((f) => (
              <li key={f.k}>
                <strong>{f.v}</strong>
                {f.k}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-art">
          <span className="hero-art__ring hero-art__ring--1" aria-hidden="true" />
          <span className="hero-art__ring hero-art__ring--2" aria-hidden="true" />
          <figure className="hero-art__frame">
            <img
              key={slide.photo.src}
              src={slide.photo.src}
              alt={slide.photo.alt}
              width={960}
              height={720}
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
            />
            <figcaption className="hero-art__caption">
              <span className="hero-art__caption-note">{slide.photo.caption}</span>
              <ul className="hero-art__list">
                {slide.card.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </figcaption>
          </figure>
          <div className="hero-art__disc" aria-hidden="true">
            <strong>{slide.badge.value}</strong>
            <span>{slide.badge.label}</span>
          </div>
        </div>
      </div>

      <div className="shell hero-slider__bar">
        <div className="hero-dots" role="tablist" aria-label="Choose a slide">
          {slides.map((s, i) => (
            <button
              key={s.eyebrow}
              type="button"
              role="tab"
              aria-current={i === index}
              aria-label={`Slide ${i + 1}: ${s.eyebrow}`}
              onClick={() => go(i)}
            />
          ))}
        </div>

        <div className="hero-slider__nav">
          <p className="hero-count" aria-live="polite">
            <b>{String(index + 1).padStart(2, "0")}</b> / {String(slides.length).padStart(2, "0")}
          </p>
          <div className="hero-arrows">
            <button type="button" onClick={() => go(index - 1)} aria-label="Previous slide">
              <ArrowLeft size={16} />
            </button>
            <button type="button" onClick={() => go(index + 1)} aria-label="Next slide">
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
