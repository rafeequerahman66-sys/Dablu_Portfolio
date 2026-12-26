"use client";

import { useEffect, useRef, useState } from "react";
import { works } from "../content";
import { Film } from "./film";
import { Glyph } from "./glyph";

/** Pinned full-screen reel: scroll distance picks the slide and fills the bar. */
export function FilmReel() {
  const sectionRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      if (!section) return;
      const { top, height } = section.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -top / (height - window.innerHeight)));
      if (barRef.current) barRef.current.style.scale = `${progress} 1`;
      setActive(Math.min(works.length - 1, Math.floor(progress * works.length)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <section className="reel" id="films" aria-label="Selected films" ref={sectionRef}>
      {/* Scroll positions where each film is on screen, for links to land on. */}
      {works.map((work, index) => (
        <span
          className="reel__stop"
          id={`film-${work.film}`}
          key={work.film}
          style={{ top: `${index * 100 + 40}vh` }}
        />
      ))}
      <div className="reel__pin">
        <div className="reel__media">
          {works.map((work, index) => (
            <div className="reel__film" data-active={index === active || undefined} key={work.film}>
              <Film name={work.film} />
            </div>
          ))}
        </div>
        <p className="reel__eyebrow">Selected films</p>
        {works.map((work, index) => (
          <div className="reel__copy" data-active={index === active || undefined} key={work.film}>
            <h2>{work.title}</h2>
            <p>{work.description}</p>
            <div className="reel__next" aria-hidden="true">
              <span>Next film</span>
              <Glyph name={works[(index + 1) % works.length].glyph} />
            </div>
          </div>
        ))}
        <span className="reel__track" aria-hidden="true">
          <span ref={barRef} />
        </span>
      </div>
    </section>
  );
}
