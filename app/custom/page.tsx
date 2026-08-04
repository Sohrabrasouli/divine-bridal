import type { Metadata } from "next";
import Link from "next/link";
import { RouteHero } from "../components/RouteHero";

export const metadata: Metadata = {
  title: "Custom Gown Conversation",
  description: "Begin a custom gown conversation with Divine Bridal Co.",
};

const steps = [
  ["01", "Tell us about the moment", "Share the celebration, the feeling, and the ideas you keep returning to."],
  ["02", "Explore the direction together", "Talk through inspiration, shape, detail, and what has been missing from the gowns you have seen."],
  ["03", "Leave with a clear next step", "If the request is a fit, Divine Bridal will explain what can happen next before any commitment is made."],
];

export default function CustomPage() {
  return (
    <main id="main-content">
      <RouteHero
        eyebrow="Custom bridal"
        title="If the gown in your mind does not exist yet, tell us about it."
        copy="You do not need a finished sketch or the right design words. Bring the idea, the memory, or the detail you cannot stop thinking about. We will begin with the story behind it."
        service="custom"
        imagePosition="center"
        imageSrc="/images/atelier-lace-detail.jpg"
        imageAlt="Designer hands carefully attending to lace and beadwork on an ivory gown"
      />
      <section className="process-section page-shell" aria-labelledby="process-title">
        <div className="section-intro compact">
          <p className="eyebrow">How the conversation begins</p>
          <h2 id="process-title">Your idea deserves time before it becomes a plan.</h2>
        </div>
        <ol className="process-list">
          {steps.map(([number, title, copy]) => (
            <li key={number}>
              <span>{number}</span>
              <div><h3>{title}</h3><p>{copy}</p></div>
            </li>
          ))}
        </ol>
      </section>
      <section className="two-column-note">
        <div className="page-shell two-column-note-inner">
          <div>
            <p className="eyebrow light">A thoughtful next step</p>
            <h2>First we understand. Then we decide what is possible.</h2>
          </div>
          <div>
            <p>
              Custom work is personal, and the details matter. Materials, timing,
              fittings, pricing, and delivery are discussed only after Divine Bridal
              understands the request and can confirm the right plan with you.
            </p>
            <Link className="button button-light" href="/appointment/?service=custom">Share my idea</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
