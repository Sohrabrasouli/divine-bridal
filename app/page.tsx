import type { Metadata } from "next";
import Link from "next/link";
import { EditorialImage } from "./components/EditorialImage";

export const metadata: Metadata = {
  title: { absolute: "Divine Bridal Co. | Richmond Bridal Appointments" },
  description:
    "Explore bridal gowns, custom possibilities, and thoughtful fitting support at Divine Bridal Co. in Richmond, Virginia.",
};

const paths = [
  {
    number: "01",
    title: "I want to find my gown",
    copy: "Let’s explore shape, fabric, and feeling until something begins to feel like you.",
    href: "/gowns/",
    cta: "Explore gowns",
  },
  {
    number: "02",
    title: "I have a gown in mind",
    copy: "Bring the idea, the inspiration, or the detail you have not been able to find.",
    href: "/custom/",
    cta: "Talk about custom",
  },
  {
    number: "03",
    title: "I need help with fit",
    copy: "Tell us about the dress, your date, and what you want to feel more comfortable in.",
    href: "/alterations/",
    cta: "Ask about alterations",
  },
];

export default function Home() {
  return (
    <main id="main-content">
      <section className="home-hero page-shell" aria-labelledby="home-title">
        <div className="hero-copy reveal">
          <p className="eyebrow">Welcome, bride-to-be</p>
          <h1 id="home-title">You&apos;ve imagined the moment. Let&apos;s find what feels like you.</h1>
          <p className="hero-lede">
            Come with a clear vision, a few saved pictures, or no idea where to
            begin. We&apos;ll listen first, then help you explore wedding gowns,
            custom bridal, and thoughtful alterations in Richmond.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/appointment/">
              Plan my visit
            </Link>
            <a className="text-link" href="#begin">
              Choose my starting point <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div className="hero-art reveal reveal-delay" aria-label="A wedding gown being carefully shaped in a bridal atelier">
          <EditorialImage priority position="center" />
        </div>
      </section>

      <section className="detail-strip" aria-label="Divine Bridal overview">
        <div className="page-shell detail-strip-inner">
          <p><span>Come as you are</span> You do not need every answer</p>
          <p><span>Begin with</span> Gowns · custom · alterations</p>
          <p><span>Visit us in</span> Richmond, Virginia</p>
        </div>
      </section>

      <section className="path-section page-shell" id="begin" aria-labelledby="begin-title">
        <div className="section-intro">
          <p className="eyebrow">Where would you like to begin?</p>
          <h2 id="begin-title">Your visit should begin with you.</h2>
          <p>
            This is a special decision, but it does not have to feel intimidating.
            Choose the sentence that sounds most like where you are today.
          </p>
        </div>
        <div className="path-list">
          {paths.map((path) => (
            <article className="path-row" key={path.number}>
              <span className="path-number" aria-hidden="true">{path.number}</span>
              <div>
                <h3>{path.title}</h3>
                <p>{path.copy}</p>
              </div>
              <Link className="circle-link" href={path.href} aria-label={`${path.cta}: ${path.title}`}>
                <span>{path.cta}</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="story-section">
        <div className="page-shell story-grid">
          <div className="story-art">
            <EditorialImage
              src="/images/atelier-lace-detail.jpg"
              alt="Designer hands attending to the lace and beadwork of an ivory wedding gown"
              className="story-photo"
            />
          </div>
          <div className="story-copy">
            <p className="eyebrow">Care lives in the details</p>
            <h2>We want you to feel seen before you feel decided.</h2>
            <p>
              Your wedding is not an ordinary day, and this should not feel like an
              ordinary shopping trip. At Divine Bridal, the conversation begins with
              your celebration, your comfort, and the way you hope to feel when the
              room turns to see you.
            </p>
            <Link className="text-link" href="/maliah/">
              Meet Maliah <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="social-proof-section page-shell" aria-labelledby="social-title">
        <div className="social-proof-copy">
          <p className="eyebrow">From the Richmond boutique</p>
          <h2 id="social-title">Wedding gowns. Custom bridal. Alterations and fit.</h2>
          <p>
            These are the services Divine Bridal shares publicly with Richmond brides.
            Visit the Instagram page for recent gowns and moments from the boutique.
          </p>
          <a className="text-link" href="https://www.instagram.com/divine_bridalco/" target="_blank" rel="noreferrer">
            See @divine_bridalco <span aria-hidden="true">↗</span>
          </a>
        </div>
        <EditorialImage
          src="/images/gown-collection.jpg"
          alt="A carefully curated row of ivory wedding gowns in a warm bridal boutique"
          position="right"
          className="social-proof-image"
        />
      </section>

      <section className="visit-promise page-shell" aria-labelledby="visit-promise-title">
        <div className="section-intro compact">
          <p className="eyebrow">What we want for your visit</p>
          <h2 id="visit-promise-title">Less pressure. More possibility.</h2>
        </div>
        <div className="promise-list">
          <p><span>01</span>Time to tell us about you</p>
          <p><span>02</span>Space to notice what feels right</p>
          <p><span>03</span>A clear and honest next step</p>
        </div>
      </section>

      <section className="closing-cta">
        <div className="page-shell closing-cta-inner">
          <div>
            <p className="eyebrow light">Your first step can be simple</p>
            <h2>Tell us about the moment you are preparing for.</h2>
          </div>
          <div>
            <p>
              Share your date, where you would like to begin, and anything you want
              us to understand before you arrive. You do not need to have the rest
              figured out yet.
            </p>
            <Link className="button button-light" href="/appointment/">
              Plan my visit
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
