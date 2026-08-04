import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Meet Maliah",
  description: "Meet the designer named in Divine Bridal Co.'s public profile.",
};

export default function MaliahPage() {
  return (
    <main id="main-content">
      <section className="profile-hero page-shell">
        <div className="profile-mark" aria-hidden="true">
          <span>M</span>
          <i />
        </div>
        <div className="profile-copy">
          <p className="eyebrow">Meet Maliah</p>
          <h1>Design begins with paying attention.</h1>
          <p className="profile-lede">
            The public Divine Bridal profile names Maliah Sultan as its fashion
            designer and presents the boutique around gowns, custom bridal, fit,
            and finish.
          </p>
          <p>
            A complete biography, portrait, credentials, and design story will be
            added only after they are confirmed and approved by the owner.
          </p>
          <Link className="button button-primary" href="/appointment/">Request a private appointment</Link>
        </div>
      </section>
      <section className="belief-section">
        <div className="page-shell belief-inner">
          <p className="eyebrow light">The experience we are building</p>
          <blockquote>“Understand the bride first. Then help her see the right next step.”</blockquote>
          <p className="sample-disclosure light-text">Working website principle, not a quotation attributed to Maliah.</p>
        </div>
      </section>
    </main>
  );
}

