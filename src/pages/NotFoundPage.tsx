import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "../components/Icons";
import { usePageMeta } from "../components/primitives";
import { brand } from "../brand";

export function NotFoundPage() {
  usePageMeta(`Page not found — ${brand.fullName}`);

  return (
    <section className="shell" style={{ paddingBlock: "clamp(8rem, 18vw, 12rem)" }}>
      <p className="eyebrow">404 · Off the map</p>
      <h1 className="display" style={{ marginTop: "1.2rem", maxWidth: "14ch" }}>
        This route <em>does not exist.</em>
      </h1>
      <p className="lead" style={{ marginTop: "1.5rem" }}>
        The page you were looking for has moved or never existed. The academy, however, is exactly
        where you left it.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "2rem" }}>
        <Link to="/" className="btn">
          <span>Back home</span>
          <ArrowUpRight />
        </Link>
        <Link to="/education" className="btn btn--ghost">
          <span>Explore education</span>
        </Link>
      </div>
    </section>
  );
}
