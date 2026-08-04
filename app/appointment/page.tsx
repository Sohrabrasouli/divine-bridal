import type { Metadata } from "next";
import { AppointmentForm } from "../components/AppointmentForm";

export const metadata: Metadata = {
  title: "Request an Appointment",
  description: "Private appointment-request experience for Divine Bridal Co.",
};

const allowedServices = ["gown", "custom", "alterations"] as const;

export default async function AppointmentPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const initialService = allowedServices.includes(service as (typeof allowedServices)[number])
    ? (service as (typeof allowedServices)[number])
    : "";

  return (
    <main id="main-content" className="appointment-page">
      <div className="page-shell appointment-layout">
        <aside className="appointment-aside">
          <p className="eyebrow light">Private appointment</p>
          <h1>A quiet first step.</h1>
          <p>
            Share enough to help Divine Bridal understand the request. The finished
            service will confirm the next step directly instead of promising a time
            or price automatically.
          </p>
          <ol>
            <li><span>01</span>Choose the kind of help.</li>
            <li><span>02</span>Share your timing and context.</li>
            <li><span>03</span>Wait for a human confirmation.</li>
          </ol>
        </aside>
        <AppointmentForm initialService={initialService} />
      </div>
    </main>
  );
}
