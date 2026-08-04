import type { Metadata } from "next";
import { Suspense } from "react";
import { AppointmentForm } from "../components/AppointmentForm";

export const metadata: Metadata = {
  title: "Request an Appointment",
  description: "Private appointment-request experience for Divine Bridal Co.",
};

export default function AppointmentPage() {
  return (
    <main id="main-content" className="appointment-page">
      <div className="page-shell appointment-layout">
        <aside className="appointment-aside">
          <p className="eyebrow light">Your visit begins here</p>
          <h1>Tell us a little about your day.</h1>
          <p>
            You do not need perfect answers. A few thoughtful details help Divine
            Bridal understand what you are celebrating and where you would like to begin.
          </p>
          <ol>
            <li><span>01</span>Choose your starting point.</li>
            <li><span>02</span>Share your date and what matters to you.</li>
            <li><span>03</span>Call the boutique to confirm your visit.</li>
          </ol>
        </aside>
        <Suspense fallback={<div className="appointment-form" aria-live="polite">Preparing your visit planner…</div>}>
          <AppointmentForm />
        </Suspense>
      </div>
    </main>
  );
}
