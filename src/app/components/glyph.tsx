import type { Work } from "../content";

export function Glyph({ name }: { name: Work["glyph"] }) {
  return (
    <svg aria-hidden="true" className="glyph" viewBox="0 0 40 40">
      {name === "star" && (
        <path d="M20 3v34M3 20h34M8 8l24 24M32 8 8 32" fill="none" stroke="currentColor" strokeWidth="4" />
      )}
      {name === "arrow" && (
        <path d="M7 33 32 8M10 8h22v22" fill="none" stroke="currentColor" strokeWidth="5" />
      )}
      {name === "corner" && (
        <path d="M5 5h13v13H5zM22 5h13v30H22zM5 22h13v13H5z" fill="currentColor" />
      )}
      {name === "discs" && (
        <g fill="currentColor">
          <path d="M9 11a9 9 0 0 0 0 18zM20 11a9 9 0 0 0 0 18z" />
          <circle cx="31" cy="20" r="9" />
        </g>
      )}
    </svg>
  );
}

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" className="arrow" viewBox="0 0 20 20" fill="none">
      <path d={diagonal ? "M5 15 15 5M7 5h8v8" : "M2 10h15m-6-6 6 6-6 6"} stroke="currentColor" />
    </svg>
  );
}
