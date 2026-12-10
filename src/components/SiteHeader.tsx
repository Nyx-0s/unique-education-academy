import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { brand, nav } from "../brand";
import { ArrowUpRight, BrandMark, Instagram, Phone, YouTube } from "./Icons";

const socialIcon = {
  IG: Instagram,
  YT: YouTube,
} as const;

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);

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
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`tabbar__link ${isActive(item.to) ? "is-active" : ""}`.trim()}
                aria-current={isActive(item.to) ? "page" : undefined}
              >
                {item.label}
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
