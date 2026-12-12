import { brand } from "../brand";
import { ArrowUpRight } from "./Icons";

/**
 * A drawn map card — a street grid, the academy's exact pin and the walking
 * label. The button underneath is the real Google Maps link, so the graphic
 * is useful rather than decorative.
 */
export function ContactMap({ className = "" }: { className?: string }) {
  const { lat, lng } = brand.map;

  return (
    <aside className={`map-card ${className}`.trim()}>
      <div className="map-card__art" aria-hidden="true">
        <svg viewBox="0 0 520 340" preserveAspectRatio="xMidYMid slice" role="presentation">
          <defs>
            <pattern id="mapgrid" width="26" height="26" patternUnits="userSpaceOnUse">
              <path d="M26 0H0v26" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.22" />
            </pattern>
          </defs>
          <rect width="520" height="340" fill="url(#mapgrid)" />
          {/* Main Delhi–Rohtak Road */}
          <path d="M-20 232C90 214 150 176 236 150s146-38 300-92" fill="none" stroke="currentColor" strokeWidth="10" opacity="0.14" />
          <path d="M-20 232C90 214 150 176 236 150s146-38 300-92" fill="none" stroke="currentColor" strokeWidth="1.6" opacity="0.5" />
          {/* Cross streets */}
          <g stroke="currentColor" strokeWidth="1" opacity="0.28">
            <path d="M120 -10v360" />
            <path d="M318 -10v360" />
            <path d="M-10 92h540" />
            <path d="M-10 300h540" />
          </g>
          {/* Route dashes into the pin */}
          <path
            d="M52 312c46-32 44-76 92-96s70-14 96-42"
            fill="none"
            stroke="#c9a24a"
            strokeWidth="1.6"
            strokeDasharray="4 7"
          />
          <circle cx="52" cy="312" r="4" fill="#c9a24a" />
          <g transform="translate(240 168)">
            <circle r="30" fill="#c9a24a" opacity="0.16" />
            <circle r="18" fill="#c9a24a" opacity="0.24" />
            <path
              d="M0-13a9 9 0 0 0-9 9c0 7 9 17 9 17s9-10 9-17a9 9 0 0 0-9-9Z"
              fill="#191510"
            />
            <circle cy="-4" r="3.2" fill="#f8f4e9" />
          </g>
        </svg>
        <span className="map-card__street">Main Delhi–Rohtak Road</span>
        <span className="map-card__label">Jakhauda · Bahadurgarh</span>
      </div>

      <div className="map-card__foot">
        <div>
          <p className="mono">
            {lat.toFixed(4)}° N · {lng.toFixed(4)}° E
          </p>
          <p className="map-card__note">Opposite the Hanuman Mandir turning, on the main road.</p>
        </div>
        <a
          className="link-underline"
          href={brand.map.directionsUrl}
          target="_blank"
          rel="noreferrer"
        >
          Directions
          <ArrowUpRight size={12} />
        </a>
      </div>
    </aside>
  );
}

/**
 * IELTS band scale. Most programmes land between 6.0 and 6.5; the graphic
 * makes that range visible instead of burying it in a paragraph.
 */
export function BandScale() {
  const bands = [4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];
  const x = (band: number) => 22 + ((band - 4) / 5) * 456;

  return (
    <figure className="band-graphic">
      <svg viewBox="0 0 500 132" role="img" aria-label="IELTS bands from 4.0 to 9.0, with 6.0 to 6.5 marked as the common requirement">
        <rect x={x(6)} y="30" width={x(6.5) - x(6)} height="26" fill="#c9a24a" opacity="0.2" />
        <rect x={x(7)} y="30" width={x(7.5) - x(7)} height="26" fill="#8a6a1f" opacity="0.16" />
        <line x1="22" y1="43" x2="478" y2="43" stroke="currentColor" strokeWidth="1" opacity="0.35" />
        {bands.map((b) => {
          const major = Number.isInteger(b);
          return (
            <g key={b}>
              <line
                x1={x(b)}
                y1={major ? 36 : 39}
                x2={x(b)}
                y2={major ? 50 : 47}
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.55"
              />
              <text
                x={x(b)}
                y="70"
                textAnchor="middle"
                className={major ? "band-graphic__tick band-graphic__tick--major" : "band-graphic__tick band-graphic__tick--minor"}
                fontSize={major ? 11 : 9}
                fontFamily="JetBrains Mono, monospace"
                fill="currentColor"
                opacity={major ? 0.85 : 0.45}
              >
                {b.toFixed(1)}
              </text>
            </g>
          );
        })}
        <text x={x(6.25)} y="24" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#8a6a1f">
          COMMON FLOOR
        </text>
        <text x={x(7.25)} y="24" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#8a6a1f">
          COMPETITIVE
        </text>
        <text
          x="22"
          y="104"
          className="band-graphic__note band-graphic__note--wide"
          fontSize="9.5"
          fontFamily="JetBrains Mono, monospace"
          fill="currentColor"
          opacity="0.6"
        >
          MOST UNIVERSITY OFFERS: 6.0 – 6.5 · NURSING &amp; MEDICINE OFTEN 7.0
        </text>
        {/* Phones scale this SVG down, so the single long line would clip.
            Two short lines replace it at phone widths. */}
        <g
          className="band-graphic__note--narrow"
          fontFamily="JetBrains Mono, monospace"
          fill="currentColor"
          opacity="0.6"
        >
          <text x="22" y="98" fontSize="11.5">
            MOST UNIVERSITY OFFERS: 6.0 – 6.5
          </text>
          <text x="22" y="111" fontSize="11.5">
            NURSING &amp; MEDICINE OFTEN 7.0
          </text>
        </g>
        <line x1="22" y1="116" x2="478" y2="116" stroke="currentColor" strokeWidth="0.8" opacity="0.2" />
      </svg>
      <figcaption>
        Indicative requirements only. We check the exact band for every course before you book a
        test date.
      </figcaption>
    </figure>
  );
}
