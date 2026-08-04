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
        eyebrow="Alter my dress"
        title="The right fit begins with the right questions."
        copy="Tell Divine Bridal about the dress, the event date, and the kind of help you need. The boutique can then confirm whether the request is a fit and what should happen next."
        service="alterations"
        imagePosition="center"
      />
      <section className="question-section page-shell" aria-labelledby="questions-title">
        <div className="section-intro compact">
          <p className="eyebrow">Before a fitting</p>
          <h2 id="questions-title">A little context prevents a lot of uncertainty.</h2>
        </div>
        <div className="question-grid">
          <article><span>01</span><h3>What is the dress?</h3><p>Share the type of dress and what you believe needs attention.</p></article>
          <article><span>02</span><h3>When is the event?</h3><p>Timing helps Divine Bridal decide whether the request can be considered.</p></article>
          <article><span>03</span><h3>What should feel different?</h3><p>Describe the fit, comfort, movement, or concern in your own words.</p></article>
        </div>
      </section>
      <section className="quiet-cta page-shell">
        <p className="eyebrow">Ask before assuming</p>
        <h2>Let Divine Bridal confirm the service.</h2>
        <p>This private sample does not list services that the owner has not yet verified.</p>
        <Link className="button button-primary" href="/appointment/?service=alterations">Request alteration help</Link>
      </section>
    </main>
  );
}

