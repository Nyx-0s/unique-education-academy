import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { brand, menu } from "../brand";
import { ArrowUpRight, Phone } from "./Icons";
import { IconCap, IconChat, IconExam, IconGlobe, IconHome, IconMail, IconPin } from "./LineIcons";

/**
 * The phone shell.
 *
 * Below 820px the site stops being a squeezed desktop page: the primary
 * sections move into a fixed bottom bar (thumb reach), and everything else
 * lives in a full-height sheet opened from "More". The desktop header and its
 * tab strip are hidden at the same width, so the two layouts never mix.
 */

const tabItems = [
  { to: "/", label: "Home", Icon: IconHome },
  { to: "/education", label: "Education", Icon: IconCap },
  { to: "/immigration", label: "Immigration", Icon: IconGlobe },
  { to: "/exams", label: "Exams", Icon: IconExam },
] as const;

const sheetPages = [
  { to: "/", label: "Home", note: "The academy in one page" },
  { to: "/education", label: "Education", note: "Class 10 to PhD" },
  { to: "/immigration", label: "Immigration", note: "Study, work, family, visitor" },
  { to: "/exams", label: "Exam preparation", note: "Eight government exam families" },
  ...menu.map((m) => ({ to: m.to, label: m.label, note: m.note })),
  { to: "/contact", label: "Contact us", note: "Bahadurgarh · Mon – Sat" },
] as const;

function MoreIcon({ open }: { open: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="none">
      {open ? (
        <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      ) : (
        <>
          <path d="M3 6h14M3 10h14M3 14h9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export function MobileNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);

  const { contact } = brand;

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <nav className="mnav" aria-label="Quick links">
        {tabItems.map(({ to, label, Icon }) => (
          <Link
            key={to}
            to={to}
            className={`mnav__link ${isActive(to) ? "is-active" : ""}`.trim()}
            aria-current={isActive(to) ? "page" : undefined}
          >
            <Icon size={21} />
            <span>{label}</span>
          </Link>
        ))}
        <button
          type="button"
          className={`mnav__link mnav__more ${open ? "is-active" : ""}`.trim()}
          aria-expanded={open}
          aria-controls="mobile-sheet"
          onClick={() => setOpen((v) => !v)}
        >
          <MoreIcon open={open} />
          <span>Menu</span>
        </button>
      </nav>

      <div
        id="mobile-sheet"
        className={`msheet ${open ? "is-open" : ""}`.trim()}
        role="dialog"
        aria-modal="true"
        aria-label="All pages and contact details"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="msheet__top">
          <div>
            <p className="msheet__eyebrow">{brand.fullName}</p>
            <p className="msheet__place">Bahadurgarh · Haryana</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="msheet__close"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <MoreIcon open />
          </button>
        </div>

        <div className="msheet__scroll">
          <ul className="msheet__pages">
            {sheetPages.map((page, i) => (
              <li key={page.to}>
                <Link
                  to={page.to}
                  className={`msheet__page ${isActive(page.to) ? "is-active" : ""}`.trim()}
                  aria-current={isActive(page.to) ? "page" : undefined}
                >
                  <span className="msheet__num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="msheet__label">
                    {page.label}
                    <em>{page.note}</em>
                  </span>
                  <ArrowUpRight size={16} />
                </Link>
              </li>
            ))}
          </ul>

          <div className="msheet__contact">
            <a href={contact.phoneHref} className="msheet__row">
              <Phone size={17} />
              <span>{contact.phone}</span>
            </a>
            <a href={contact.emailHref} className="msheet__row">
              <IconMail size={17} />
              <span>{contact.email}</span>
            </a>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${brand.fullName}, ${contact.address}`,
              )}`}
              target="_blank"
              rel="noreferrer"
              className="msheet__row"
            >
              <IconPin size={17} />
              <span>{contact.address}</span>
            </a>
          </div>
        </div>

        <div className="msheet__actions">
          <a className="btn btn--lime" href={contact.phoneHref}>
            <Phone size={16} />
            <span>Call the academy</span>
          </a>
          <Link className="btn msheet__ghost" to="/contact">
            <IconChat size={16} />
            <span>Book a consultation</span>
          </Link>
        </div>
      </div>
    </>
  );
}
