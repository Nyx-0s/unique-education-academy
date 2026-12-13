/**
 * The Director's section on the About page.
 *
 * This is deliberately not a card: the photograph keeps its native 3:4 frame
 * on the left and the Director's name, remit and principles run down the
 * right. The picture is never cropped, so the whole portrait is visible.
 */
const files = import.meta.glob("../assets/team/*.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

export function staffPhoto(slug: string) {
  const hit = Object.entries(files).find(([path]) => path.toLowerCase().includes(slug));
  return hit?.[1];
}

export type Person = {
  name: string;
  shortName: string;
  role: string;
  note: string;
  slug: string;
};

export const director: Person = {
  name: "Mr. Sandeep Sharma",
  shortName: "Mr. Sharma",
  role: "Director",
  note: "Oversees counselling, documentation and the day-to-day running of the academy.",
  slug: "sandeep",
};

export const principles = [
  {
    title: "Verify before advising",
    copy: "A university's recognition, a visa rule or a fee is checked at the source before it reaches a family's shortlist. Confidence is not evidence.",
  },
  {
    title: "Say the difficult part first",
    copy: "If a score is short, a budget will not stretch or a deadline has already gone, the applicant hears it at the first meeting — not after a fee has been paid.",
  },
  {
    title: "One file, one advisor",
    copy: "The person who reads the case answers the phone and signs the paperwork. No file is passed to a call centre or a second-hand agent.",
  },
  {
    title: "Nothing promised that is not in writing",
    copy: "Costs, timelines and conditions are given on paper, separated into tuition, government charges and the academy's own fee.",
  },
];

export function DirectorSection() {
  const src = staffPhoto(director.slug);
  const initials = director.name
    .replace(/^(Dr\.|Mr\.|Mrs\.|Ms\.)\s*/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <div className="director">
      <figure className="director__media">
        {src ? (
          <img
            src={src}
            alt={`${director.name}, ${director.role} of Unique Education Academy`}
            width={1100}
            height={1467}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span className="director__monogram" aria-hidden="true">
            {initials}
          </span>
        )}
        <figcaption>
          {director.shortName} at the desk where appointments are taken.
        </figcaption>
      </figure>

      <div className="director__body">
        <p className="director__role">{director.role}</p>
        <h3 className="director__name">{director.name}</h3>
        <p className="director__lead">{director.note}</p>

        <div className="director__principles">
          <h4 className="director__principles-title">What are the principles of our director?</h4>
          <p className="director__principles-intro">
            Four rules hold on this desk, whatever the case in front of it.
          </p>
          <ol className="director__list">
            {principles.map((principle, i) => (
              <li key={principle.title}>
                <span className="director__num">{String(i + 1).padStart(2, "0")}</span>
                <span className="director__principle">
                  <strong>{principle.title}</strong>
                  <span>{principle.copy}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
