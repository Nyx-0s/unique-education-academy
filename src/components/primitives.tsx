import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "article" | "li";
};

export function Reveal({ children, delay = 0, className = "", as = "div" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Tag = as;
  return (
    <Tag
      ref={ref as never}
      className={`reveal ${inView ? "is-in" : ""} ${className}`.trim()}
      style={{ "--delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

export function useInView<T extends HTMLElement>(threshold = 0.35) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

export function Counter({
  value,
  suffix = "",
  duration = 1500,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.5);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, duration]);

  return (
    <span ref={ref}>
      {display.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

/** Social + canonical URLs must be absolute, so they follow the live origin. */
function setHeadTag(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector(selector);
  if (!el) {
    const tag = selector.startsWith("link") ? document.createElement("link") : document.createElement("meta");
    el = tag;
    document.head.appendChild(el);
  }
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
}

export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title;

    if (description) {
      setHeadTag('meta[name="description"]', { name: "description", content: description });
      setHeadTag('meta[property="og:description"]', { property: "og:description", content: description });
      setHeadTag('meta[name="twitter:description"]', { name: "twitter:description", content: description });
    }

    setHeadTag('meta[property="og:title"]', { property: "og:title", content: title });
    setHeadTag('meta[name="twitter:title"]', { name: "twitter:title", content: title });

    // Local previews keep no canonical URL; the live site gets one per route.
    const { hostname, origin, pathname } = window.location;
    if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(hostname)) return;

    const url = `${origin}${pathname === "/" ? "/" : pathname.replace(/\/+$/, "")}`;
    setHeadTag('link[rel="canonical"]', { rel: "canonical", href: url });
    setHeadTag('meta[property="og:url"]', { property: "og:url", content: url });

    // Scrapers need an absolute image URL; the build writes a relative one.
    for (const sel of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
      const el = document.head.querySelector(sel);
      const value = el?.getAttribute("content");
      if (el && value && value.startsWith("/")) el.setAttribute("content", origin + value);
    }
  }, [title, description]);
}
