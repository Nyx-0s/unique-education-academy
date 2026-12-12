/**
 * Post-build finishing step.
 *
 *  1. Copies dist/index.html to dist/404.html so static hosts that do not
 *     rewrite unknown paths (GitHub Pages, plain S3) still boot the app on a
 *     deep link such as /education.
 *  2. When SITE_URL is set, adds og:url, absolute social images,
 *     sitemap.xml and the robots Sitemap line. Per-route canonical URLs
 *     are set in the app itself (see usePageMeta), because this is an SPA.
 *
 * Usage:
 *   SITE_URL=https://uniqueeducationacademy.in bun run build
 */
import { copyFile, readFile, writeFile, stat } from "node:fs/promises";
import path from "node:path";

const dist = path.resolve("dist");
const ROUTES = [
  "/",
  "/education",
  "/immigration",
  "/exams",
  "/destinations",
  "/language",
  "/gallery",
  "/contact",
  "/about",
];

const rawUrl = (process.env.SITE_URL || "").trim().replace(/\/+$/, "");
let siteUrl = "";
if (rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    if (!/^https?:$/.test(parsed.protocol)) throw new Error("protocol");
    siteUrl = parsed.origin;
  } catch {
    console.warn(`[postbuild] SITE_URL is not a valid URL: ${rawUrl} — skipping absolute URLs.`);
  }
}

const indexPath = path.join(dist, "index.html");
let html = await readFile(indexPath, "utf8");

if (siteUrl) {
  const absolute = (value) => (value.startsWith("/") ? siteUrl + value : value);

  html = html.replace(/<meta property="og:image" content="([^"]*)"\s*\/?>/i, (m, value) =>
    m.replace(value, absolute(value)),
  );
  html = html.replace(/<meta name="twitter:image" content="([^"]*)"\s*\/?>/i, (m, value) =>
    m.replace(value, absolute(value)),
  );

  // Canonical + og:url are set per route at runtime (SPA), so only the
  // absolute share image and the static og:url fallback belong here.
  if (!/property="og:url"/i.test(html)) {
    html = html.replace("</head>", `  <meta property="og:url" content="${siteUrl}/" />\n  </head>`);
  }

  await writeFile(indexPath, html);

  const today = new Date().toISOString().slice(0, 10);
  const urls = ROUTES.map((route) => {
    const loc = route === "/" ? `${siteUrl}/` : `${siteUrl}${route}`;
    const priority =
      route === "/" ? "1.0" : route === "/contact" || route === "/about" ? "0.7" : "0.9";
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  }).join("\n");

  await writeFile(
    path.join(dist, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );

  await writeFile(
    path.join(dist, "robots.txt"),
    `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n\n# Unique Education Academy, Bahadurgarh, Haryana\n`,
  );
}

// Deep links on hosts without SPA rewrites.
await copyFile(indexPath, path.join(dist, "404.html"));

const sizes = await Promise.all(
  ["index.html", "404.html", ...(siteUrl ? ["sitemap.xml"] : [])].map(async (file) => {
    const info = await stat(path.join(dist, file));
    return `${file} ${(info.size / 1024).toFixed(1)}kB`;
  }),
);

console.log(`[postbuild] ${sizes.join(" · ")}${siteUrl ? ` · site ${siteUrl}` : " · no SITE_URL (absolute URLs skipped)"}`);
