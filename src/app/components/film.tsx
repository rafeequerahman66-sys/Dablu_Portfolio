import type { FilmName } from "../content";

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
