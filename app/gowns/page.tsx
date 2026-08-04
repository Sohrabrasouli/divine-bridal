import type { Metadata } from "next";
import Link from "next/link";
import { EditorialImage } from "../components/EditorialImage";
import { RouteHero } from "../components/RouteHero";

export const metadata: Metadata = {
  title: "Bridal Gowns",
  description: "Begin the Divine Bridal gown experience and prepare for a private appointment.",
};

export default function GownsPage() {
  return (
    <main id="main-content">
      <RouteHero
        eyebrow="Find my gown"
        title="Begin with how you want to feel."
        copy="The first visit is not about knowing every silhouette or fabric. It is a chance to explore, notice what feels right, and understand the next step."
        service="gown"
        imagePosition="right"
      />
      <section className="collection-section page-shell" aria-labelledby="collection-title">
        <div className="section-intro">
          <p className="eyebrow">An editorial preview</p>
          <h2 id="collection-title">Look closely at what changes the feeling.</h2>
          <p>These images demonstrate a visual direction, not current Divine Bridal inventory.</p>
        </div>
        <div className="editorial-gallery">
          <figure>
            <EditorialImage position="left" />
            <figcaption><span>01</span><strong>Silhouette</strong>Start with shape and movement.</figcaption>
          </figure>
          <figure className="gallery-raised">
            <EditorialImage position="center" />
            <figcaption><span>02</span><strong>Fabric</strong>Notice texture, structure, and light.</figcaption>
          </figure>
          <figure>
            <EditorialImage position="right" />
            <figcaption><span>03</span><strong>Fit</strong>Let the final feeling come from the details.</figcaption>
          </figure>
        </div>
        <p className="sample-disclosure">Private visual direction sample - final collection pending owner approval.</p>
      </section>
      <section className="quiet-cta page-shell">
        <p className="eyebrow">Your next step</p>
        <h2>Come with an open mind and a little context.</h2>
        <p>Share your event timing, what you have already tried, and anything you want to feel or avoid.</p>
        <Link className="button button-primary" href="/appointment/?service=gown">Request a gown appointment</Link>
      </section>
    </main>
  );
}

