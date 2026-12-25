import { MobileMenu } from "./components/mobile-menu";
import { ScrollReveal } from "./components/scroll-reveal";

const instagramUrl = "https://www.instagram.com/_prriiyoo_/";

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3 10h13m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <ScrollReveal />

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="site-header__inner">
          <a className="brand" href="#top" aria-label="Dablu, back to top">
            <span className="brand__mark" aria-hidden="true">
              D
            </span>
            <span className="brand__name">
              <strong>Dablu</strong>
              <span>Priyabrata Sahu</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#approach">Approach</a>
            <a href="#vision">Vision</a>
            <a className="nav-contact" href="#contact">
              Contact <ArrowIcon diagonal />
            </a>
          </nav>

          <MobileMenu />
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero__inner">
            <div className="hero__eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              <span>Freelance cinematographer</span>
              <span className="hero__eyebrow-divider" aria-hidden="true">
                /
              </span>
              <span>Commercial advertisements</span>
            </div>

            <div className="hero__composition">
              <div className="hero__copy">
                <p className="hero__overline">Light / Frame / Feeling</p>
                <h1 id="hero-title">
                  <span>Priyabrata</span>
                  <span>
                    Sahu<span className="hero__period">.</span>
                  </span>
                </h1>
                <p className="hero__statement">
                  Cinematography shaped by curiosity, composition, and the
                  emotion inside a frame.
                </p>

                <div className="hero__actions">
                  <a className="text-link" href="#about">
                    Read my story <ArrowIcon />
                  </a>
                  <a
                    className="text-link text-link--muted"
                    href={instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Instagram <ArrowIcon diagonal />
                  </a>
                </div>
              </div>

              <div className="viewfinder" aria-hidden="true">
                <div className="viewfinder__halo" />
                <svg
                  className="viewfinder__graphic"
                  viewBox="0 0 520 520"
                  fill="none"
                >
                  <circle cx="260" cy="260" r="239" />
                  <circle cx="260" cy="260" r="201" />
                  <circle cx="260" cy="260" r="137" />
                  <path d="M260 153 353 206.5v107L260 367l-93-53.5v-107L260 153Z" />
                  <path d="m260 183 67 38.5v77L260 337l-67-38.5v-77L260 183Z" />
                  <path d="M260 21v72m0 334v72M21 260h72m334 0h72" />
                  <path d="M260 226v68m-34-34h68" />
                  <circle className="viewfinder__core" cx="260" cy="260" r="8" />
                </svg>
                <span className="viewfinder__label">A study in seeing</span>
              </div>
            </div>

            <div className="hero__foot">
              <span>Stories beyond words</span>
              <a href="#about" aria-label="Scroll to about Priyabrata">
                <span className="scroll-mark" aria-hidden="true" />
                Scroll to explore
              </a>
              <span>Camera / Light / Frame</span>
            </div>
          </div>
        </section>

        <section
          className="section about-section"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="section__inner about-layout">
            <div className="section-aside" data-reveal>
              <p className="eyebrow">01 / The beginning</p>
              <span className="aside-rule" aria-hidden="true" />
              <p className="aside-note">A personal way into filmmaking.</p>
            </div>

            <div className="about-copy">
              <h2 id="about-title" data-reveal>
                First, I watched.
                <br />
                Then I started to see.
              </h2>
              <div className="about-copy__body">
                <p data-reveal>
                  Watching movies made me look beyond the story: at the camera
                  angles, the light, and the way an image could create a
                  feeling. That curiosity led me to filmmaking.
                </p>
                <p data-reveal data-reveal-delay="1">
                  I began by making personal videos and experimenting with
                  cameras and visual styles. Over two years of freelance
                  commercial work, that practice has grown into hands-on
                  cinematography—working with directors to shape their ideas
                  into images.
                </p>
              </div>

              <dl className="profile-facts">
                <div data-reveal>
                  <dt>Practice</dt>
                  <dd>Commercial cinematography</dd>
                </div>
                <div data-reveal data-reveal-delay="1">
                  <dt>On set</dt>
                  <dd>Freelance</dd>
                </div>
                <div data-reveal data-reveal-delay="2">
                  <dt>Camera</dt>
                  <dd>Sony A7 IV</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section
          className="section approach-section"
          id="approach"
          aria-labelledby="approach-title"
        >
          <div className="section__inner">
            <div className="section-heading" data-reveal>
              <div>
                <p className="eyebrow">02 / On set</p>
                <h2 id="approach-title">Making a feeling visible.</h2>
              </div>
              <p className="section-heading__note">
                The craft, from the first shot plan to the final frame.
              </p>
            </div>

            <div className="approach-list">
              <article className="approach-item" data-reveal>
                <span className="approach-item__number">01</span>
                <div>
                  <h3>Frame with intention</h3>
                  <p>
                    Composition, framing, and shot planning give each image
                    its point of view.
                  </p>
                </div>
                <span className="approach-item__symbol" aria-hidden="true">
                  <svg viewBox="0 0 56 56" fill="none">
                    <path d="M8 18V8h10M38 8h10v10M48 38v10H38M18 48H8V38" />
                    <circle cx="28" cy="28" r="8" />
                    <path d="M28 4v10m0 28v10M4 28h10m28 0h10" />
                  </svg>
                </span>
              </article>

              <article
                className="approach-item"
                data-reveal
                data-reveal-delay="1"
              >
                <span className="approach-item__number">02</span>
                <div>
                  <h3>Shape with light</h3>
                  <p>
                    Lighting setups help carry the atmosphere of a director’s
                    idea into the image.
                  </p>
                </div>
                <span className="approach-item__symbol" aria-hidden="true">
                  <svg viewBox="0 0 56 56" fill="none">
                    <circle cx="28" cy="28" r="10" />
                    <path d="M28 4v8m0 32v8M4 28h8m32 0h8M11 11l6 6m22 22 6 6m0-34-6 6m-22 22-6 6" />
                  </svg>
                </span>
              </article>

              <article
                className="approach-item"
                data-reveal
                data-reveal-delay="2"
              >
                <span className="approach-item__number">03</span>
                <div>
                  <h3>Move with the story</h3>
                  <p>
                    Camera movement and collaboration with the director bring
                    the intended vision into focus.
                  </p>
                </div>
                <span className="approach-item__symbol" aria-hidden="true">
                  <svg viewBox="0 0 56 56" fill="none">
                    <path d="M7 28h39m-12-12 12 12-12 12" />
                    <path d="M7 12v32" />
                  </svg>
                </span>
              </article>
            </div>
          </div>
        </section>

        <section
          className="vision-section"
          id="vision"
          aria-labelledby="vision-title"
        >
          <div className="vision-section__inner">
            <p className="eyebrow" data-reveal>
              03 / Looking ahead
            </p>
            <div className="vision-content">
              <span
                className="vision-content__mark"
                aria-hidden="true"
                data-reveal
              >
                D.
              </span>
              <div data-reveal data-reveal-delay="1">
                <h2 id="vision-title">
                  A creative production house,
                  <br />
                  built around stories.
                </h2>
                <p>
                  My long-term goal is to build a production house focused on
                  commercials and brand films—bringing thoughtful images and
                  meaningful stories together.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          className="section contact-section"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="section__inner contact-panel">
            <p className="eyebrow" data-reveal>
              04 / Let’s connect
            </p>
            <div className="contact-panel__body" data-reveal>
              <h2 id="contact-title">
                Have a story
                <br />
                worth telling?
              </h2>
              <p>
                For commercial projects and creative collaborations, reach me
                on Instagram.
              </p>
              <a
                className="contact-link"
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span>Connect on Instagram</span>
                <ArrowIcon diagonal />
              </a>
            </div>
            <span className="contact-panel__orbit" aria-hidden="true" />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer__inner" data-reveal>
          <a className="footer-brand" href="#top">
            Priyabrata Sahu <span>/ Dablu</span>
          </a>
          <p>Cinematographer · Visual storyteller</p>
          <a
            className="footer-social"
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
          >
            Instagram <ArrowIcon diagonal />
          </a>
        </div>
      </footer>
    </>
  );
}
