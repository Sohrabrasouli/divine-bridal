import type { Metadata } from "next";
import Link from "next/link";
import { RouteHero } from "../components/RouteHero";

export const metadata: Metadata = {
  title: "Alterations Inquiry",
  description: "Ask Divine Bridal about fit, timing, and alteration support for a dress you already love.",
};

export default function AlterationsPage() {
  return (
    <main id="main-content">
      <RouteHero
        eyebrow="Alterations and fit"
        title="The gown is yours. Now let&apos;s help it feel like yours."
        copy="Tell us where the dress feels right, where it does not, and how you want to move through your day. With the gown and your event date in mind, Divine Bridal can confirm the best next step."
        service="alterations"
        imagePosition="center"
        imageSrc="/images/atelier-hero.png"
        imageAlt="A wedding gown being carefully adjusted by hand on a dress form"
      />
      <section className="question-section page-shell" aria-labelledby="questions-title">
        <div className="section-intro compact">
          <p className="eyebrow">Before we talk about the fit</p>
          <h2 id="questions-title">Three things help us understand what you need.</h2>
        </div>
        <div className="question-grid">
          <article><span>01</span><h3>Bring the dress</h3><p>Let the gown show us its structure, fabric, and current fit.</p></article>
          <article><span>02</span><h3>Bring your timing</h3><p>Your event date helps Divine Bridal understand what can realistically be considered.</p></article>
          <article><span>03</span><h3>Tell us how it should feel</h3><p>Describe the comfort, movement, or detail you want to change in your own words.</p></article>
        </div>
      </section>
      <section className="quiet-cta page-shell">
        <p className="eyebrow">A calm place to begin</p>
        <h2>You do not need to diagnose the dress.</h2>
        <p>Tell us what you notice and when you need it. Divine Bridal will listen, look carefully, and confirm whether the request is the right fit.</p>
        <Link className="button button-primary" href="/appointment/?service=alterations">Tell us about my dress</Link>
      </section>
    </main>
  );
}
