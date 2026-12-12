import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "../content/photos";
import { ArrowLeft, ArrowRight } from "./Icons";

type CarouselProps = {
  items: Photo[];
  label: string;
  /** Auto-advance every few seconds when the block is on screen. */
  autoplay?: boolean;
};

/**
 * One slide at a time, moved with a transform so scrolling and the animation
 * never touch layout. Drag, arrows, dots and arrow keys all work.
 */
export function PhotoCarousel({ items, label, autoplay = true }: CarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; active: boolean }>({ x: 0, active: false });
  const count = items.length;

  const go = useCallback(
    (next: number) => setIndex(((next % count) + count) % count),
    [count],
  );

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!autoplay || paused || !visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => go(index + 1), 5600);
    return () => window.clearTimeout(id);
  }, [autoplay, paused, visible, index, go]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1);
    }
  };

  return (
    <div
      className="carousel"
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="carousel__viewport"
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, active: true };
        }}
        onPointerUp={(e) => {
          if (!drag.current.active) return;
          const dx = e.clientX - drag.current.x;
          drag.current.active = false;
          if (Math.abs(dx) > 42) go(dx < 0 ? index + 1 : index - 1);
        }}
        onPointerCancel={() => {
          drag.current.active = false;
        }}
      >
        <div
          className="carousel__track"
          style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
        >
          {items.map((photo, i) => (
            <figure
              className="carousel__slide"
              key={photo.src}
              aria-hidden={i !== index}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
            >
              <img
                src={photo.src}
                width={photo.width}
                height={photo.height}
                alt={photo.alt}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                draggable={false}
              />
              <figcaption className="carousel__cap">
                <span className="carousel__count">
                  {String(i + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                </span>
                <span className="carousel__text">{photo.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="carousel__bar">
        <div className="carousel__dots" role="tablist" aria-label={`${label} slides`}>
          {items.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              role="tab"
              className={`carousel__dot ${i === index ? "is-active" : ""}`.trim()}
              aria-selected={i === index}
              aria-label={`Show slide ${i + 1}: ${photo.caption}`}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <div className="carousel__arrows">
          <button type="button" className="carousel__arrow" onClick={() => go(index - 1)} aria-label="Previous photograph">
            <ArrowLeft size={16} />
          </button>
          <button type="button" className="carousel__arrow" onClick={() => go(index + 1)} aria-label="Next photograph">
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
