import type { Photo } from "../content/photos";

type FigureProps = {
  photo: Photo;
  /** The first image on a page loads eagerly so it lands with the layout. */
  priority?: boolean;
  className?: string;
};

export function Figure({ photo, priority = false, className = "" }: FigureProps) {
  return (
    <figure className={`photo ${className}`.trim()}>
      <div className="photo__frame">
        <img
          src={photo.src}
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
        />
      </div>
      <figcaption className="photo__cap">
        <span>{photo.caption}</span>
      </figcaption>
    </figure>
  );
}

/**
 * Two or three photographs in an editorial strip. The first frame is wider on
 * desktop; on a phone they stack in reading order.
 */
export function PhotoStrip({ items, className = "" }: { items: Photo[]; className?: string }) {
  return (
    <div className={`photo-strip photo-strip--${items.length} ${className}`.trim()}>
      {items.map((photo, i) => (
        <figure className="photo photo--strip" key={photo.src}>
          <div className="photo__frame">
            <img
              src={photo.src}
              width={photo.width}
              height={photo.height}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              fetchPriority="auto"
              style={{ objectPosition: i === 0 ? "center" : "center 55%" }}
            />
          </div>
          <figcaption className="photo__cap">
            <span>{photo.caption}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/**
 * A gallery tile: the photograph, a hover veil and the caption beneath.
 * The whole tile is a figure — no dead link, nothing to mis-click.
 */
export function GalleryTile({ photo, tall = false }: { photo: Photo; tall?: boolean }) {
  return (
    <figure className={`tile ${tall ? "tile--tall" : ""}`.trim()}>
      <div className="tile__frame">
        <img
          src={photo.src}
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
        />
        <span className="tile__veil" aria-hidden="true" />
      </div>
      <figcaption className="tile__cap">
        <span>{photo.caption}</span>
        <span className="tile__meta">{photo.licence}</span>
      </figcaption>
    </figure>
  );
}

/**
 * Attribution for the photographs above. CC BY and CC BY-SA both require the
 * author, the licence and a link to the source, so this stays visible.
 */
export function PhotoCredits({ items }: { items: Photo[] }) {
  return (
    <aside className="photo-credits" aria-label="Photography credits">
      <p className="eyebrow eyebrow--plain">Photography</p>
      <ul>
        {items.map((photo) => (
          <li key={photo.src}>
            <a href={photo.source} target="_blank" rel="noopener noreferrer">
              {photo.title}
            </a>
            <span> — {photo.author}, </span>
            <a href={photo.licenceUrl} target="_blank" rel="noopener noreferrer">
              {photo.licence}
            </a>
          </li>
        ))}
      </ul>
      <p className="photo-credits__note">
        Library images, shown to illustrate each service. They are not photographs of our own
        premises.
      </p>
    </aside>
  );
}
