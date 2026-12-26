"use client";

import { useEffect } from "react";

const LINE_GAP = 380;
const WORD_GAP = 70;
const COUNT_DURATION = 1500;

/** Page-wide motion: reveals, masked lines, counters, footage and cursor. */
export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [];

    function observe(
      targets: Iterable<Element>,
      rootMargin: string,
      onEnter: (element: HTMLElement) => void,
    ) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            // Also reveal anything already scrolled past (anchor jumps).
            const passed = entry.boundingClientRect.bottom < 0;
            if (!entry.isIntersecting && !passed) continue;
            observer.unobserve(entry.target);
            onEnter(entry.target as HTMLElement);
          }
        },
        { rootMargin },
      );
      for (const target of targets) observer.observe(target);
      cleanups.push(() => observer.disconnect());
    }

    observe(document.querySelectorAll("[data-rise]"), "0px 0px -6% 0px", (element) =>
      element.classList.add("is-in"),
    );

    // Lines rise one after another, words staggered inside each line.
    for (const block of document.querySelectorAll<HTMLElement>("[data-lines]")) {
      const words = [...block.querySelectorAll<HTMLElement>(".word")];
      let nextStart = 0;
      observe(words, `0px 0px -${block.dataset.lines}% 0px`, (word) => {
        if (word.classList.contains("is-in")) return;
        const now = performance.now();
        const start = Math.max(now, nextStart);
        nextStart = start + LINE_GAP;
        words
          .filter((other) => other.offsetTop === word.offsetTop)
          .forEach((other, index) => {
            other.style.setProperty("--delay", `${start - now + index * WORD_GAP}ms`);
            other.classList.add("is-in");
          });
      });
    }

    const frames = new Set<number>();
    cleanups.push(() => frames.forEach((id) => cancelAnimationFrame(id)));
    if (!still) {
      observe(document.querySelectorAll("[data-count]"), "0px 0px -4% 0px", (element) => {
        const target = Number(element.dataset.count);
        const began = performance.now();
        element.classList.add("is-counting");
        const step = (now: number) => {
          const progress = Math.min(1, (now - began) / COUNT_DURATION);
          element.textContent = String(Math.round(target * (1 - (1 - progress) ** 3)));
          if (progress < 1) frames.add(requestAnimationFrame(step));
        };
        frames.add(requestAnimationFrame(step));
      });
    }

    // Footage only decodes while it is on screen.
    if (!still) {
      const films = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const film = entry.target as HTMLVideoElement;
            if (entry.isIntersecting) film.play().catch(() => {});
            else film.pause();
          }
        },
        { rootMargin: "15% 0px" },
      );
      document.querySelectorAll("[data-film]").forEach((film) => films.observe(film));
      cleanups.push(() => films.disconnect());
    }

    const onScroll = () => root.toggleAttribute("data-scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", onScroll));

    const dot = document.querySelector<HTMLElement>(".cursor");
    if (dot && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const onMove = (event: PointerEvent) => {
        root.setAttribute("data-cursor", "");
        dot.style.translate = `${event.clientX}px ${event.clientY}px`;
        dot.toggleAttribute(
          "data-active",
          event.target instanceof Element && !!event.target.closest("a, button, summary"),
        );
      };
      const onLeave = () => root.removeAttribute("data-cursor");
      window.addEventListener("pointermove", onMove, { passive: true });
      root.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        window.removeEventListener("pointermove", onMove);
        root.removeEventListener("pointerleave", onLeave);
        onLeave();
      });
    }

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return <span aria-hidden="true" className="cursor" />;
}
