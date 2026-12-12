import { useEffect, useState } from "react";
import { brand } from "../brand";
import { BrandMark } from "./Icons";

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("uea-preload") === "1";
    if (reduced || seen) {
      setDone(true);
      document.body.classList.remove("is-loading");
      return;
    }
    document.body.classList.add("is-loading");
    document.body.style.overflow = "hidden";

    const start = performance.now();
    const duration = 360;
    let frame = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) frame = requestAnimationFrame(tick);
      else {
        setLeaving(true);
        window.setTimeout(() => {
          setDone(true);
          document.body.classList.remove("is-loading");
          document.body.style.overflow = "";
          sessionStorage.setItem("uea-preload", "1");
        }, 150);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      document.body.classList.remove("is-loading");
      document.body.style.overflow = "";
    };
  }, []);

  if (done) return null;

  return (
    <div className={`preloader ${leaving ? "is-leaving" : ""}`.trim()} aria-hidden="true">
      <div className="preloader__inner">
        <div className="preloader__mark">
          {brand.logo ? (
            <img src={brand.logo} alt="" width={62} height={62} />
          ) : (
            <BrandMark size={54} />
          )}
        </div>
        <p className="preloader__name">{brand.name}</p>
        <p className="preloader__desc">
          {brand.descriptor.split(" · ").map((part) => (
            <span key={part}>{part}</span>
          ))}
        </p>
        <div className="preloader__bar">
          <span style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
        <div className="preloader__row">
          <span>Loading the academy</span>
          <span className="preloader__pct">{String(progress).padStart(3, "0")}</span>
        </div>
      </div>
    </div>
  );
}
