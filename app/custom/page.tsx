import type { Metadata } from "next";
import Link from "next/link";
import { RouteHero } from "../components/RouteHero";

export const metadata: Metadata = {
  title: "Custom Gown Conversation",
  description: "Begin a custom gown conversation with Divine Bridal Co.",
};

const steps = [
  ["01", "Share the vision", "Bring the feeling, references, event context, and questions that matter to you."],
  ["02", "Begin the design conversation", "Talk through the direction and let Divine Bridal understand what you are hoping to create."],
  ["03", "Confirm the plan", "Divine Bridal confirms whether the request is a fit and explains the approved next step."],
];

export default function CustomPage() {
  return (
    <main id="main-content">
      <RouteHero
        eyebrow="Create a custom gown"
        title="A personal gown begins with a real conversation."
        copy="Start with the idea, the celebration, and what you have not been able to find. The first step is understanding the vision before promising the plan."
        service="custom"
        imagePosition="center"
      />
      <section className="process-section page-shell" aria-labelledby="process-title">
        <div className="section-intro compact">
          <p className="eyebrow">A careful beginning</p>
          <h2 id="process-title">Three stages before anything is promised.</h2>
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
            <p className="eyebrow light">What this sample does not promise</p>
            <h2>Honesty belongs at the beginning.</h2>
          </div>
          <div>
            <p>
              Materials, pricing, timing, fittings, revisions, and delivery belong
              in a confirmed plan with Divine Bridal. This preview does not invent them.
            </p>
            <Link className="button button-light" href="/appointment/?service=custom">Begin the conversation</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

