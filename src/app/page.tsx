import Image from "next/image";
import { Film, FilmLink, filmsLink } from "./components/film";
import { Arrow, Glyph } from "./components/glyph";
import { LocalTime } from "./components/local-time";
import { Menu } from "./components/menu";
import { Motion } from "./components/motion";
import { FilmReel } from "./components/film-reel";
import { Words } from "./components/words";
import {
  beliefs,
  capabilities,
  faqs,
  instagramUrl,
  navLinks,
  phone,
  photoRows,
  practice,
  processSteps,
  waysToWork,
  works,
} from "./content";

const external = { href: instagramUrl, target: "_blank", rel: "noreferrer" };
const marquee = [
  ...works.map(({ glyph }, index) => ({
    glyph,
    label: ["Composition", "Lighting", "Camera movement", "Mood"][index],
  })),
  { glyph: "star" as const, label: "Shot planning" },
  { glyph: "corner" as const, label: "Collaboration" },
];

export default function Home() {
  return (
    <>
      <div className="loader" aria-hidden="true">
        <span className="loader__bar" />
        <p className="loader__name">Priyabrata Sahu</p>
        <p className="loader__words">
          <span>Light</span>
          <span>Frame</span>
          <span>Feeling</span>
        </p>
      </div>

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="veil" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <header className="site-header">
        <nav className="site-nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <Menu />
        <a className="site-brand" href="#top" aria-label="Priyabrata Sahu, back to top">
          Priyabrata Sahu
        </a>
      </header>

      <Motion />

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <Film name="hero" />
          <FilmLink />
          <h1 id="hero-title">Priyabrata Sahu</h1>
          <p className="hero__line">
            I shoot commercial films – Light. Frame. Feeling. That is my way.
          </p>
          <div className="hero__status">
            <p>
              Local time <LocalTime />
            </p>
            <p>
              <i aria-hidden="true" /> Open for new collabs
            </p>
          </div>
        </section>

        <section className="tiles" aria-label="Four selected films">
          {works.map((work) => (
            <a className="tile" {...filmsLink} key={work.film}>
              <Film name={work.film} />
              <span className="tile__label" data-rise>
                <small>{work.kind}</small>
                <Glyph name={work.glyph} />
                {work.glyph === "arrow" && <b>{work.title}</b>}
                {work.glyph !== "arrow" && <span className="sr-only">{work.title}</span>}
              </span>
            </a>
          ))}
        </section>

        <FilmReel />

        <section className="statement" id="about" aria-label="About">
          <div data-lines="32">
            <p>
              <Words>
                I started by watching movies. Then I started to see the angles, the light and the feeling an image can leave.
              </Words>
            </p>
            <p>
              <Words>
                Now I make commercial films as a freelance cinematographer, working with directors to shape ideas into images.
              </Words>
            </p>
            <p>
              <Words>Light. Frame. Feeling. That is how I work.</Words>
            </p>
          </div>
        </section>

        <section className="brands" aria-label="What shapes every frame">
          <p className="label" data-rise>
            What shapes every frame
          </p>
          <div className="brands__window">
            <div className="brands__track">
              {[0, 1, 2, 3].map((copy) => (
                <ul aria-hidden={copy > 0 || undefined} key={copy}>
                  {marquee.map((item) => (
                    <li key={item.label}>
                      <Glyph name={item.glyph} />
                      {item.label}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>

        <section className="reached" aria-label="At a glance">
          <p className="label" data-rise>
            Where I am now
          </p>
          <div className="reached__grid">
            <p className="reached__text" data-lines="4">
              <Words>
                Curiosity, composition and care for the emotion inside a frame, one shoot at a time, have brought me here.
              </Words>
            </p>
            <div className="stat stat--big">
              <strong className="shine">
                <span data-count="2">2</span>+
              </strong>
              <span>Years behind the camera</span>
            </div>
            <div className="reached__side">
              <div className="stat">
                <strong className="shine">
                  <span data-count="6">6</span>
                </strong>
                <span>Areas of practice</span>
              </div>
              <div className="stat">
                <strong className="shine">
                  <span data-count="33">33</span>MP
                </strong>
                <span>Sony A7 IV</span>
              </div>
              <div className="stat">
                <strong className="shine">
                  <span data-count="35">35</span>mm
                </strong>
                <span>Full frame</span>
              </div>
            </div>
          </div>
          <a className="text-link" href="#process" data-rise>
            How I work <Arrow diagonal />
          </a>
        </section>

        <section className="works" id="works" aria-labelledby="works-title">
          <h2 className="shine" id="works-title" data-rise>
            Works I have made
          </h2>
          <div className="works__grid">
            {works.map((work) => (
              <a className="work" {...filmsLink} key={work.film}>
                <Film name={work.film} />
                <h3>
                  {work.title} <Arrow />
                </h3>
                <p>{work.kind}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="photos" id="photos" aria-labelledby="photos-title">
          <h2 className="shine" id="photos-title" data-rise>
            Photos I have made
          </h2>
          {photoRows.map((row) => (
            <div className="photos__row" key={row[0].src}>
              {row.map((photo) => (
                <figure data-rise data-wide={photo.wide} key={photo.src}>
                  <Image
                    alt={photo.alt}
                    fill
                    sizes={
                      photo.wide
                        ? "(max-width: 760px) 100vw, 50vw"
                        : "(max-width: 760px) 50vw, 23vw"
                    }
                    src={`/photo/${photo.src}.jpg`}
                  />
                  <FilmLink />
                </figure>
              ))}
            </div>
          ))}
          <a className="text-link" {...filmsLink} data-rise>
            See more on Google Drive <Arrow diagonal />
          </a>
        </section>

        <section className="practice" aria-labelledby="practice-title">
          <h2 className="shine" id="practice-title" data-rise>
            Practice
          </h2>
          <ol>
            {practice.map((item) => (
              <li data-rise key={item.title}>
                <b>{item.when}</b>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
                <a aria-hidden="true" tabIndex={-1} {...filmsLink}>
                  <Film name={item.film} />
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section className="what" aria-labelledby="what-title">
          <Film name="drive" />
          <FilmLink />
          <h2 className="shine" id="what-title">
            What I do
          </h2>
          <ul>
            <li>Commercial films</li>
            <li>Cinematography &amp; composition</li>
            <li>Lighting &amp; camera movement</li>
            <li>Working with directors</li>
          </ul>
        </section>

        <section className="process" id="process" aria-labelledby="process-title">
          <h2 className="shine" id="process-title" data-rise>
            My process
          </h2>
          <ol>
            {processSteps.map((step, index) => (
              <li data-rise key={step.title}>
                <h3>
                  {index + 1} – {step.title}
                </h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="capabilities" aria-labelledby="capabilities-title">
          <h2 className="shine" id="capabilities-title" data-rise>
            Capabilities
          </h2>
          <p data-rise>What the practice covers.</p>
          <div className="capabilities__grid">
            {capabilities.map((item) => (
              <article data-rise key={item.title}>
                <Film name={item.film} />
                <FilmLink />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="ways" aria-labelledby="ways-title">
          <h2 className="shine" id="ways-title" data-rise>
            Work with me
          </h2>
          <div className="ways__grid">
            {waysToWork.map((way) => (
              <article data-rise key={way.label}>
                <Film name={way.film} />
                <FilmLink />
                <p className="ways__label">{way.label}</p>
                <h3>{way.title}</h3>
                <small>{way.note}</small>
                <p className="ways__text">{way.text}</p>
                <ul>
                  {way.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <a className="text-link" {...external}>
                  Message on Instagram <Arrow diagonal />
                </a>
              </article>
            ))}
          </div>
          <p className="ways__note" data-rise>
            Every project starts with a conversation.
          </p>
        </section>

        <section className="beliefs" aria-labelledby="beliefs-title">
          <h2 id="beliefs-title" data-rise>
            How I see it
          </h2>
          <div className="beliefs__rows">
            {[0, 2, 4].map((offset, row) => (
              <div className="beliefs__track" key={offset} aria-hidden={row > 0 || undefined}>
                {[0, 1].map((copy) => (
                  <div aria-hidden={copy > 0 || undefined} key={copy}>
                    {beliefs.map((_, index) => {
                      const belief = beliefs[(index + offset) % beliefs.length];
                      return (
                        <figure key={belief.topic}>
                          <blockquote>{belief.text}</blockquote>
                          <figcaption>
                            Dablu <small>{belief.topic}</small>
                          </figcaption>
                        </figure>
                      );
                    })}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section className="faq" id="faq" aria-labelledby="faq-title">
          <h2 className="shine" id="faq-title" data-rise>
            FAQ
          </h2>
          {faqs.map((item) => (
            <details data-rise key={item.q} name="faq">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </section>

        <section className="reach" id="contact" aria-labelledby="reach-title">
          <h2 className="shine" id="reach-title" data-rise>
            Let’s make something felt.
          </h2>
          <a {...external} data-rise>
            @_prriiyoo_ <span className="sr-only">on Instagram</span> <Arrow />
          </a>
          <a href={phone.href} data-rise>
            {phone.label} <Arrow />
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer__top" data-rise>
          <nav aria-label="Sitemap">
            <h2>Sitemap</h2>
            {navLinks.map((link) => (
              <a href={link.href} key={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <p>
            <a {...external}>Instagram</a>
            <a href={phone.href}>{phone.label}</a>
          </p>
        </div>
        <div className="site-footer__notes" data-rise>
          <p>Dablu – Cinematographer</p>
          <p>© 2026 Priyabrata Sahu</p>
          <div>
            <p>Freelance cinematographer working on commercial films.</p>
            <p>
              One day, I hope to build a creative production house focused on commercials and brand
              films, bringing thoughtful images and meaningful stories together.
            </p>
          </div>
        </div>
        <a className="site-footer__name shine" href="#top" aria-label="Back to top">
          Priyabrata Sahu
        </a>
      </footer>
    </>
  );
}
