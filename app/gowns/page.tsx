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
        eyebrow="Your gown appointment"
        title="You do not need to know the name of every silhouette."
        copy="Bring the feeling you want, the pictures you have saved, and the questions you have not been able to answer. We can begin there together."
        service="gown"
        imagePosition="right"
        imageSrc="/images/gown-collection.jpg"
        imageAlt="A warm, carefully curated row of ivory wedding gowns"
      />
      <section className="collection-section page-shell" aria-labelledby="collection-title">
        <div className="section-intro">
          <p className="eyebrow">What we will notice together</p>
          <h2 id="collection-title">The right gown is more than the first thing you see.</h2>
          <p>As you explore, notice what changes your posture, your expression, and the way you move.</p>
        </div>
        <div className="editorial-gallery">
          <figure>
            <EditorialImage
              src="/images/gown-collection.jpg"
              alt="Ivory wedding gowns showing different shapes and fabrics"
              position="left"
            />
            <figcaption><span>01</span><strong>Shape</strong>Notice what makes you stand a little taller.</figcaption>
          </figure>
          <figure className="gallery-raised">
            <EditorialImage
              src="/images/atelier-lace-detail.jpg"
              alt="Close view of lace and pearl beadwork on an ivory bridal gown"
              position="center"
            />
            <figcaption><span>02</span><strong>Detail</strong>See what lace, satin, and light bring forward.</figcaption>
          </figure>
          <figure>
            <EditorialImage position="right" />
            <figcaption><span>03</span><strong>Feeling</strong>Pay attention to comfort, movement, and ease.</figcaption>
          </figure>
        </div>
      </section>
      <section className="quiet-cta page-shell">
        <p className="eyebrow">Before you come</p>
        <h2>You can bring a vision—or simply bring yourself.</h2>
        <p>Tell us your date, what you have already tried, and anything you hope to feel or avoid. A short note is enough.</p>
        <Link className="button button-primary" href="/appointment/?service=gown">Plan my gown visit</Link>
      </section>
    </main>
  );
}
