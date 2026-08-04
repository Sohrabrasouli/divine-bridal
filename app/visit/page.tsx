import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Visit and FAQ",
  description: "Publicly observed location details and questions to prepare for a Divine Bridal visit.",
};

const faqs = [
  ["How do I begin?", "Choose the kind of help you need and share your event date. This website review does not send requests yet, so please call Divine Bridal at (804) 320-1415 to confirm your visit."],
  ["May I bring guests?", "Ask when your visit is confirmed so Divine Bridal can explain the current guest policy and help you plan a comfortable appointment."],
  ["What sizes and price ranges are available?", "The gown selection can change. Call ahead if you need guidance about current sizes, styles, or price ranges before you visit."],
  ["How early should I begin?", "The right timing depends on whether you are looking for a gown, discussing custom bridal, or asking about alterations. Share your date as early as you can."],
  ["What should I bring?", "Bring any inspiration that helps, your event date, and an open mind. Divine Bridal can tell you if anything more specific is needed when your visit is confirmed."],
];

export default function VisitPage() {
  return (
    <main id="main-content">
      <section className="visit-hero page-shell">
        <div>
          <p className="eyebrow">Visit Divine Bridal in Richmond</p>
          <h1>When you&apos;re ready, we&apos;ll be here.</h1>
          <p>Come to talk about wedding gowns, custom bridal, or the fit of a dress you already love. Start with the visit planner, then call the boutique to confirm the details.</p>
          <div className="visit-actions">
            <Link className="button button-primary" href="/appointment/">Plan my visit</Link>
            <a className="text-link" href="tel:+18043201415">Call Divine Bridal</a>
          </div>
        </div>
        <address className="address-panel">
          <span>Richmond, Virginia</span>
          <strong>9550 Midlothian Turnpike<br />Suite 102<br />Richmond, VA 23235</strong>
          <a href="tel:+18043201415">(804) 320-1415</a>
          <a className="address-directions" href="https://www.google.com/maps/search/?api=1&query=9550+Midlothian+Turnpike+Suite+102+Richmond+VA+23235" target="_blank" rel="noreferrer">Open directions ↗</a>
        </address>
      </section>
      <section className="faq-section page-shell" aria-labelledby="faq-title">
        <div className="section-intro compact">
          <p className="eyebrow">Before you arrive</p>
          <h2 id="faq-title">A few questions you may already be carrying.</h2>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <details key={question}>
              <summary><span>{String(index + 1).padStart(2, "0")}</span>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
