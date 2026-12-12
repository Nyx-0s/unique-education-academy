/**
 * ============================================================================
 *  BRAND & CONTACT — the only file you need to edit for identity details.
 * ============================================================================
 *  Everything below feeds the header, footer, preloader, contact page and the
 *  enquiry endpoint. Change a value once and it updates across the site.
 *
 *  To use your own logo artwork: drop the file into `src/assets/brand/`
 *  (png, jpg, webp or svg). It is picked up automatically on the next build —
 *  no code edit needed. While that folder is empty, the vector seal at
 *  `public/logo.svg` is used instead.
 * ============================================================================
 */

/**
 * Any image placed in `src/assets/brand/` becomes the logo automatically.
 * Vite resolves these at build time, so a dropped-in file simply works.
 */
const brandArt = import.meta.glob(
  [
    "./assets/brand/*.png",
    "./assets/brand/*.jpg",
    "./assets/brand/*.jpeg",
    "./assets/brand/*.webp",
    "./assets/brand/*.svg",
  ],
  { eager: true, query: "?url", import: "default" },
) as Record<string, string>;

const uploadedLogo = Object.keys(brandArt)
  .sort()
  .map((key) => brandArt[key])
  .find(Boolean);

export const brand = {
  name: "Unique Education Academy",
  shortName: "Unique Education",
  fullName: "Unique Education Academy",
  descriptor: "Education · Immigration · Public Service",
  tagline: "One academy for wherever you are headed.",
  /** No founding year is claimed until you confirm one. */
  established: null as string | null,

  logo: (uploadedLogo ?? "/logo.svg") as string | null,
  favicon: "/favicon.png",

  contact: {
    phone: "+91 72067 60024",
    phoneHref: "tel:+917206760024",
    phoneAlt: "+91 99919 74131",
    phoneAltHref: "tel:+919991974131",
    email: "services.uniqueeducation@gmail.com",
    emailHref: "mailto:services.uniqueeducation@gmail.com",
    address: "Main Delhi–Rohtak Road, near Hanuman Mandir",
    addressLine2: "Jakhauda, Bahadurgarh, Jhajjar, Haryana",
    addressFull:
      "Main Delhi–Rohtak Road, near Hanuman Mandir, Jakhauda, Bahadurgarh, Jhajjar, Haryana",
    hours: "Mon – Sat · 9:00 to 19:00",
  },

  /**
   * Paste the profile URL into `href` and the button becomes a live link.
   * While `href` is null the button shows as a quiet "soon" chip instead of a
   * dead link that goes nowhere.
   */
  socials: [
    {
      label: "Instagram",
      short: "IG",
      handle: "@unique_education.academy",
      href: "https://www.instagram.com/unique_education.academy/",
    },
    {
      label: "YouTube",
      short: "YT",
      handle: "@UniqueEducationAcademy",
      href: "https://www.youtube.com/@UniqueEducationAcademy",
    },
  ] as { label: string; short: string; handle?: string; href: string | null }[],

  map: {
    /** Exact pin for the academy, from the owner's Google Maps link. */
    lat: 28.7281773,
    lng: 76.8543066,
    zoom: 17,
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=28.7281773,76.8543066",
    placeUrl: "https://www.google.com/maps/search/?api=1&query=28.7281773,76.8543066",
  },
} as const;

export type Brand = typeof brand;

export const nav = [
  { label: "Home", short: "Home", to: "/" },
  { label: "Education", short: "Education", to: "/education" },
  { label: "Immigration", short: "Immigration", to: "/immigration" },
  { label: "Exams", short: "Exams", to: "/exams" },
  { label: "Contact Us", short: "Contact", to: "/contact" },
] as const;

/** Secondary pages, grouped behind the header's More menu. */
export const menu = [
  { label: "Study destinations", short: "Destinations", to: "/destinations", note: "18 countries" },
  { label: "Language lab", short: "Language", to: "/language", note: "IELTS · PTE" },
  { label: "Gallery", short: "Gallery", to: "/gallery", note: "Inside the academy" },
  { label: "About the academy", short: "About", to: "/about", note: "How we work" },
] as const;

/** Every page, in reading order — used by the mobile tab bar and footer. */
export const allPages = [
  nav[0],
  nav[1],
  nav[2],
  nav[3],
  menu[0],
  menu[1],
  menu[2],
  nav[4],
  menu[3],
] as const;
