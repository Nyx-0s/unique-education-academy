import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { allPages, brand, menu, nav } from "../brand";
import { ArrowUpRight, BrandMark, Instagram, Phone, YouTube } from "./Icons";

const socialIcon = {
  IG: Instagram,
  YT: YouTube,
} as const;

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMoreOpen(false), [pathname]);

  useEffect(() => {
    if (!moreOpen) return;
    const onPointer = (e: PointerEvent) => {
      if (!moreRef.current?.contains(e.target as Node)) setMoreOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMoreOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [moreOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);

  return (
    <header className={`site-head ${scrolled ? "is-scrolled" : ""}`.trim()}>
      <div className="shell">
        <div className="head-main">
          <Link to="/" className="brand" aria-label={`${brand.fullName} — home`}>
            {brand.logo ? (
              <img className="brand__logo" src={brand.logo} alt="" width={44} height={44} />
            ) : (
              <BrandMark className="brand__mark" size={38} />
            )}
            <span className="brand__text">
              <span className="brand__name">{brand.fullName}</span>
              <span className="brand__sub">Bahadurgarh · Haryana</span>
            </span>
          </Link>

          <nav className="nav" aria-label="Primary">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`nav__link ${isActive(item.to) ? "is-active" : ""}`.trim()}
                aria-current={isActive(item.to) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}

            <div className={`nav-more ${moreOpen ? "is-open" : ""}`.trim()} ref={moreRef}>
              <button
                type="button"
                className={`nav__link nav-more__trigger ${menu.some((m) => isActive(m.to)) ? "is-active" : ""}`.trim()}
                aria-expanded={moreOpen}
                aria-controls="more-menu"
                onClick={() => setMoreOpen((v) => !v)}
              >
                More
                <svg width="9" height="6" viewBox="0 0 9 6" aria-hidden="true">
                  <path d="M1 1l3.5 3.5L8 1" fill="none" stroke="currentColor" strokeWidth="1.3" />
                </svg>
              </button>
              <div className="nav-more__panel" id="more-menu" hidden={!moreOpen}>
                <ul>
                  {menu.map((item) => (
                    <li key={item.to}>
                      <Link to={item.to} className="nav-more__item">
                        <span>{item.label}</span>
                        <em>{item.note}</em>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </nav>

          <div className="head-actions">
            <a className="head-phone" href={brand.contact.phoneHref}>
              {brand.contact.phone}
            </a>

            <div className="head-socials">
              {brand.socials.map((s) => {
                const Icon = socialIcon[s.short as keyof typeof socialIcon];
                if (!s.href || !Icon) return null;
                return (
                  <a
                    key={s.label}
                    className="head-social"
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${brand.shortName} on ${s.label}`}
                    title={`${s.label} — ${s.handle ?? "open profile"}`}
                  >
                    <Icon size={15} />
                  </a>
                );
              })}
            </div>

            <Link to="/contact" className="btn head-cta">
              <span>Talk to an advisor</span>
              <ArrowUpRight />
            </Link>
          </div>
        </div>
      </div>

      <div className="tabbar-wrap">
        <div className="shell tabbar-shell">
          <nav className="tabbar" aria-label="Sections">
            {allPages.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`tabbar__link ${isActive(item.to) ? "is-active" : ""}`.trim()}
                aria-current={isActive(item.to) ? "page" : undefined}
              >
                {item.short}
              </Link>
            ))}
          </nav>
          <a
            className="head-call"
            href={brand.contact.phoneHref}
            aria-label={`Call ${brand.fullName} on ${brand.contact.phone}`}
            title={`Call ${brand.contact.phone}`}
          >
            <Phone size={18} />
          </a>
        </div>
      </div>
    </header>
  );
}
