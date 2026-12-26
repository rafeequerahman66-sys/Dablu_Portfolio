import { MobileMenu } from "./components/mobile-menu";
import { ScrollReveal } from "./components/scroll-reveal";

const instagramUrl = "https://www.instagram.com/_prriiyoo_/";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="arrow-icon" viewBox="0 0 20 20" fill="none">
      <path d="M4 10h12m-5-5 5 5-5 5" />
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
            <span className="brand__name">Dablu</span>
            <span className="brand__divider" aria-hidden="true" />
            <span className="brand__descriptor">Cinematographer</span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#approach">Approach</a>
            <a href="#vision">Vision</a>
            <a href="#contact">Contact <span aria-hidden="true">↗</span></a>
          </nav>

          <MobileMenu />
          <a className="header-signature" href="#top" aria-label="Priyabrata Sahu, home">
            Priyabrata Sahu
          </a>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero__atmosphere" aria-hidden="true">
            <span className="hero__light hero__light--one" />
            <span className="hero__light hero__light--two" />
            <span className="hero__horizon" />
          </div>
          <div className="hero__inner">
            <div className="hero__topline">
              <span>Independent image-maker</span>
              <span>Commercial films</span>
            </div>

            <div className="hero__copy">
              <p className="hero__overline" data-reveal>
                Light / Frame / Feeling
              </p>
              <h1 id="hero-title" data-reveal>
                <span>Priyabrata</span>
                <span>Sahu<span className="hero__period">.</span></span>
              </h1>
              <div className="hero__caption" data-reveal data-reveal-delay="1">
                <p>
                  Cinematography shaped by curiosity, composition, and the
                  emotion inside a frame.
                </p>
                <a className="hero__scroll" href="#about">
                  <span className="scroll-mark" aria-hidden="true" />
                  Scroll to explore
                </a>
              </div>
            </div>

            <div className="hero__foot">
              <span>Freelance cinematographer</span>
              <span className="hero__foot-center" aria-hidden="true">●</span>
              <span>Sony A7 IV</span>
            </div>
          </div>
        </section>

        <section className="manifesto" aria-label="Creative point of view">
          <p className="eyebrow" data-reveal>01 / A way of seeing</p>
          <h2 data-reveal>
            A frame can do more than show a story.
            <span> It can make you feel it.</span>
          </h2>
          <span className="manifesto__marker" aria-hidden="true">✳</span>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="section-head">
            <p className="eyebrow" data-reveal>02 / About</p>
            <span className="section-head__note" data-reveal>Behind the camera</span>
          </div>

          <div className="about-layout">
            <h2 id="about-title" data-reveal>
              First, I watched.
              <br />
              Then I started to see.
            </h2>
            <div className="about-copy" data-reveal data-reveal-delay="1">
              <p>
                Movies made me curious about what happens beyond the story:
                the camera angles, the light, and the feeling a single image
                can leave behind.
              </p>
              <p>
                That curiosity became a practice. I make commercial films as a
                freelance cinematographer, working with directors to shape
                ideas into images.
              </p>
            </div>
          </div>

          <dl className="facts-strip" aria-label="Cinematography at a glance">
            <div data-reveal>
              <dt>Experience</dt>
              <dd>2 years</dd>
            </div>
            <div data-reveal data-reveal-delay="1">
              <dt>Practice</dt>
              <dd>Commercial films</dd>
            </div>
            <div data-reveal data-reveal-delay="2">
              <dt>Camera</dt>
              <dd>Sony A7 IV</dd>
            </div>
          </dl>
        </section>

        <section className="approach-section" id="approach" aria-labelledby="approach-title">
          <div className="section-head">
            <p className="eyebrow" data-reveal>03 / On set</p>
            <span className="section-head__note" data-reveal>The craft behind the image</span>
          </div>

          <div className="approach-intro" data-reveal>
            <h2 id="approach-title">Make the feeling visible.</h2>
            <p>
              A considered frame starts with listening, then finding the right
              way to see the story.
            </p>
          </div>

          <div className="approach-list">
            <article className="approach-item" data-reveal>
              <span className="approach-item__number">01</span>
              <h3>Find the frame</h3>
              <p>Composition and shot planning give every image its point of view.</p>
              <span className="approach-item__arrow" aria-hidden="true">↗</span>
            </article>
            <article className="approach-item" data-reveal data-reveal-delay="1">
              <span className="approach-item__number">02</span>
              <h3>Shape the light</h3>
              <p>Lighting sets the atmosphere and draws the eye through a scene.</p>
              <span className="approach-item__arrow" aria-hidden="true">↗</span>
            </article>
            <article className="approach-item" data-reveal data-reveal-delay="2">
              <span className="approach-item__number">03</span>
              <h3>Move with purpose</h3>
              <p>Camera movement and collaboration bring the director’s vision into focus.</p>
              <span className="approach-item__arrow" aria-hidden="true">↗</span>
            </article>
          </div>
        </section>

        <section className="vision-section" id="vision" aria-labelledby="vision-title">
          <p className="eyebrow" data-reveal>04 / Looking ahead</p>
          <div className="vision-content">
            <span className="vision-content__mark" aria-hidden="true">D.</span>
            <div>
              <h2 id="vision-title" data-reveal>
                A production house
                <br />
                built around stories.
              </h2>
              <p data-reveal data-reveal-delay="1">
                One day, I hope to build a creative production house focused
                on commercials and brand films—bringing thoughtful images
                and meaningful stories together.
              </p>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <p className="eyebrow" data-reveal>05 / Get in touch</p>
          <div className="contact-content" data-reveal>
            <p className="contact-content__lead">For commercial projects &amp; creative collaborations</p>
            <h2 id="contact-title">
              Let’s make
              <br />
              something felt.
            </h2>
            <a
              className="contact-link"
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span>Find me on Instagram</span>
              <ArrowIcon />
            </a>
          </div>
          <span className="contact-section__light" aria-hidden="true" />
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer__meta">
          <a href="#top">Dablu / Priyabrata Sahu</a>
          <span>Cinematographer</span>
          <a href={instagramUrl} target="_blank" rel="noreferrer">
            Instagram <span aria-hidden="true">↗</span>
          </a>
        </div>
        <a className="footer-wordmark" href="#top" aria-label="Back to top">
          DABLU
        </a>
      </footer>
    </>
  );
}
