import { filmsUrl, type FilmName } from "../content";

export const filmsLink = { href: filmsUrl, target: "_blank", rel: "noreferrer" };

/**
 * Makes a whole video block open the films folder. Pointer only: the tiles and
 * works are the same link for keyboards and screen readers.
 */
export function FilmLink() {
  return <a aria-hidden="true" className="film-link" tabIndex={-1} {...filmsLink} />;
}

/** Decorative looping footage. Playback is driven by <Motion />. */
export function Film({ name, className = "" }: { name: FilmName; className?: string }) {
  return (
    <video
      aria-hidden="true"
      className={`film ${className}`}
      data-film
      loop
      muted
      playsInline
      poster={`/film/${name}.jpg`}
      preload="none"
      src={`/film/${name}.mp4`}
      tabIndex={-1}
    />
  );
}
