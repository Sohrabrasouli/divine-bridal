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
    title: "Find my gown",
    copy: "Explore the bridal experience and prepare for your visit.",
    href: "/gowns/",
    cta: "Begin with gowns",
  },
  {
    number: "02",
    title: "Create a custom gown",
    copy: "Begin with your ideas, your celebration, and a design conversation.",
    href: "/custom/",
    cta: "Begin with a vision",
  },
  {
    number: "03",
    title: "Alter my dress",
    copy: "Ask about fit, timing, and the next step for a gown you already love.",
    href: "/alterations/",
    cta: "Begin with fit",
  },
];

export default function Home() {
  return (
    <main id="main-content">
      <section className="home-hero page-shell" aria-labelledby="home-title">
        <div className="hero-copy reveal">
          <p className="eyebrow">Divine Bridal Co. <span aria-hidden="true">/</span> Richmond, Virginia</p>
          <h1 id="home-title">A gown should feel like it was waiting for you.</h1>
          <p className="hero-lede">
            Explore bridal gowns, custom possibilities, and thoughtful fitting
            support at Divine Bridal Co.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/appointment/">
              Request a private appointment
            </Link>
            <a className="text-link" href="#begin">
              Choose where to begin <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div className="hero-art reveal reveal-delay" aria-label="Bridal atelier visual direction">
          <EditorialImage priority position="center" />
          <p className="image-note">Private visual direction sample</p>
        </div>
      </section>

      <section className="detail-strip" aria-label="Divine Bridal overview">
        <div className="page-shell detail-strip-inner">
          <p><span>Place</span> Richmond, Virginia</p>
          <p><span>Approach</span> Designer-led bridal</p>
          <p><span>Your first step</span> A private conversation</p>
        </div>
      </section>

      <section className="path-section page-shell" id="begin" aria-labelledby="begin-title">
        <div className="section-intro">
          <p className="eyebrow">Choose your beginning</p>
          <h2 id="begin-title">Three different needs. One thoughtful next step.</h2>
          <p>
            You do not need to know every answer before you visit. Start with the
            kind of help you are looking for.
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
          <div className="story-art" aria-hidden="true">
            <span className="monogram">D</span>
            <span className="orbit orbit-one" />
            <span className="orbit orbit-two" />
          </div>
          <div className="story-copy">
            <p className="eyebrow">The Divine Bridal approach</p>
            <h2>A designer&apos;s eye, a bride&apos;s experience.</h2>
            <p>
              Divine Bridal brings the gown, the design conversation, and the final
              fit into one thoughtful journey. The purpose of the first appointment
              is simple: understand what you need and help you take the right next step.
            </p>
            <Link className="text-link" href="/maliah/">
              Meet Maliah <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="visit-promise page-shell" aria-labelledby="visit-promise-title">
        <div className="section-intro compact">
          <p className="eyebrow">What your first visit should give you</p>
          <h2 id="visit-promise-title">Clarity before commitment.</h2>
        </div>
        <div className="promise-list">
          <p><span>01</span>A clear starting point</p>
          <p><span>02</span>Space to explore</p>
          <p><span>03</span>Honest next steps</p>
        </div>
      </section>

      <section className="closing-cta">
        <div className="page-shell closing-cta-inner">
          <div>
            <p className="eyebrow light">Before you visit</p>
            <h2>Tell us what kind of help you need.</h2>
          </div>
          <div>
            <p>
              Share the service you need, your wedding date or event timing, and
              how you would like us to contact you. Divine Bridal will confirm the
              next step directly.
            </p>
            <Link className="button button-light" href="/appointment/">
              Request an appointment
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
