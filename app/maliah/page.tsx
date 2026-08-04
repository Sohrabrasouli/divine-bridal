import type { Metadata } from "next";
import Link from "next/link";
import { EditorialImage } from "../components/EditorialImage";

export const metadata: Metadata = {
  title: "Meet Maliah",
  description: "Meet the designer named in Divine Bridal Co.'s public profile.",
};

export default function MaliahPage() {
  return (
    <main id="main-content">
      <section className="profile-hero page-shell">
        <EditorialImage
          src="/images/atelier-lace-detail.jpg"
          alt="Close view of careful lace and beadwork on an ivory bridal gown"
          position="center"
          className="profile-image"
        />
        <div className="profile-copy">
          <p className="eyebrow">Meet Maliah Sultan</p>
          <h1>Welcome. I&apos;m glad you&apos;re here.</h1>
          <p className="profile-lede">
            I&apos;m the fashion designer at Divine Bridal. Our work brings together
            wedding gowns, custom bridal, alterations, fit, and finish—but your
            visit begins with something more personal: how you want to feel.
          </p>
          <p>
            You are welcome to arrive with a clear idea, a folder full of inspiration,
            or simply a feeling you cannot yet put into words. We will slow down,
            listen carefully, and begin with the next step that makes sense for you.
          </p>
          <Link className="button button-primary" href="/appointment/">Plan my visit</Link>
        </div>
      </section>
      <section className="belief-section">
        <div className="page-shell belief-inner">
          <p className="eyebrow light">Our welcome to every bride</p>
          <blockquote>Bring the vision you have—or simply bring yourself. We can begin there.</blockquote>
        </div>
      </section>
    </main>
  );
}
