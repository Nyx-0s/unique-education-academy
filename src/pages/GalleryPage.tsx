import { galleryCarousel, galleryGroups, photos } from "../content/photos";
import { PhotoCarousel } from "../components/Carousel";
import { GalleryTile, PhotoCredits } from "../components/Photo";
import { ConsultationBand, PageHero, SectionHead } from "../components/sections";
import { Reveal, usePageMeta } from "../components/primitives";

const sections = galleryGroups.map((group) => ({
  ...group,
  photos: group.items.map((key) => photos[key]),
}));

const used = [
  ...galleryCarousel.map((key) => photos[key]),
  ...sections.flatMap((group) => group.photos),
];

export function GalleryPage() {
  usePageMeta(
    "Gallery — Unique Education Academy",
    "Classrooms, reading rooms, laboratories and the journey abroad — a look at the places and moments behind the academy's work.",
  );

  return (
    <>
      <PageHero
        crumb="Gallery"
        eyebrow="Inside the academy"
        title={
          <>
            The rooms, the rhythm, <em>the work.</em>
          </>
        }
        side="Teaching rooms, reading halls and the points where a file becomes a journey. Photographs are library images, credited at the foot of the page."
      />

      <section className="shell">
        <div className="photo-lead">
          <PhotoCarousel items={galleryCarousel.map((key) => photos[key])} label="Photographs from the academy's work" />
        </div>
      </section>

      {sections.map((group, gi) => (
        <section className="section shell" key={group.key} style={gi === 0 ? { paddingTop: 0 } : undefined}>
          <SectionHead
            eyebrow={`0${gi + 1} — ${group.label}`}
            title={
              <>
                {group.key === "learning" ? (
                  <>
                    Where the teaching <em>actually happens.</em>
                  </>
                ) : group.key === "campus" ? (
                  <>
                    Rooms built for <em>long hours.</em>
                  </>
                ) : (
                  <>
                    The journey, <em>one document at a time.</em>
                  </>
                )}
              </>
            }
            side={
              group.key === "learning"
                ? "Small batches, a teacher at the board, and students who are asked questions rather than read to."
                : group.key === "campus"
                  ? "Hostels, lawns and departmental buildings — the ordinary furniture of an academic year."
                  : "Passports, departures and convocation days. The stages every applicant passes through."
            }
          />
          <div className="tile-grid tile-grid--pair">
            {group.photos.map((photo, i) => (
              <Reveal key={photo.src} delay={i * 40} className="tile-grid__cell">
                <GalleryTile photo={photo} tall={i === 0} />
              </Reveal>
            ))}
          </div>
        </section>
      ))}

      <div className="shell">
        <PhotoCredits items={used} />
      </div>

      <div className="shell">
        <ConsultationBand
          eyebrow="Visit us"
          title={
            <>
              Come and see <em>the rooms.</em>
            </>
          }
          note="Campus visits are by appointment so the right advisor is free. Call a day ahead and we will keep the files you want to see on the table."
        />
      </div>
    </>
  );
}
