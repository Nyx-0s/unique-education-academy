/**
 * Leadership cards. Drop a photograph into src/assets/team/ named after the
 * person (vikas.jpg, sandeep.jpg …) and it is picked up automatically; until
 * then the card shows a monogram so the layout never has a broken image.
 */
const files = import.meta.glob("../assets/team/*.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

function findPhoto(slug: string) {
  const hit = Object.entries(files).find(([path]) => path.toLowerCase().includes(slug));
  return hit?.[1];
}

export type Person = {
  name: string;
  role: string;
  note: string;
  slug: string;
};

export function TeamCard({ person, featured = false }: { person: Person; featured?: boolean }) {
  const src = findPhoto(person.slug);
  const initials = person.name
    .replace(/^(Dr\.|Mr\.|Mrs\.|Ms\.)\s*/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <article className={`person ${featured ? "person--featured" : ""}`.trim()}>
      <span className="person__media">
        {src ? (
          <img src={src} alt={`${person.name}, ${person.role}`} loading="lazy" decoding="async" />
        ) : (
          <span className="person__monogram" aria-hidden="true">
            {initials}
          </span>
        )}
      </span>
      <div className="person__body">
        <p className="person__role">{person.role}</p>
        <h3 className="person__name">{person.name}</h3>
        <p className="person__note">{person.note}</p>
      </div>
    </article>
  );
}

export const leadership: Person[] = [
  {
    name: "Dr. Vikas Gautam",
    role: "Managing Director",
    note: "Leads the academy's admissions and visa advisory work from the Bahadurgarh desk.",
    slug: "vikas",
  },
  {
    name: "Mr. Sandeep Kumar",
    role: "Director",
    note: "Oversees counselling, documentation and the day-to-day running of the academy.",
    slug: "sandeep",
  },
];
