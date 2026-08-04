import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Visit and FAQ",
  description: "Publicly observed location details and questions to prepare for a Divine Bridal visit.",
};

const faqs = [
  ["Do I need an appointment?", "The current public profile invites brides to book. The final website will explain the confirmed appointment policy after owner review."],
  ["May I bring guests?", "The guest policy still needs to be confirmed by the owner before it is published."],
  ["What sizes and price ranges are available?", "Inventory, sizes, designers, and public price guidance remain pending owner confirmation."],
  ["How early should I begin?", "The right timing depends on the service and the confirmed boutique process. Share your event date when you request help."],
  ["What should I bring?", "The finished appointment confirmation will provide the preparation details approved by Divine Bridal."],
];

export default function VisitPage() {
  return (
    <main id="main-content">
      <section className="visit-hero page-shell">
        <div>
          <p className="eyebrow">Visit Divine Bridal</p>
          <h1>Know where to go. Understand what comes next.</h1>
          <p>Publicly observed location and phone details are shown for private review and require owner confirmation before release.</p>
          <Link className="button button-primary" href="/appointment/">Request a private appointment</Link>
        </div>
        <address className="address-panel">
          <span>Richmond, Virginia</span>
          <strong>9550 Midlothian Turnpike<br />Suite 102<br />Richmond, VA 23235</strong>
          <a href="tel:+18043201415">(804) 320-1415</a>
          <small>Owner confirmation required before publication.</small>
        </address>
      </section>
      <section className="faq-section page-shell" aria-labelledby="faq-title">
        <div className="section-intro compact">
          <p className="eyebrow">Questions before the visit</p>
          <h2 id="faq-title">The final website should answer these clearly.</h2>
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

