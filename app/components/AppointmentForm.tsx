"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

type Service = "gown" | "custom" | "alterations";

const allowedServices: Service[] = ["gown", "custom", "alterations"];

export function AppointmentForm() {
  const searchParams = useSearchParams();
  const requestedService = searchParams.get("service") as Service | null;
  const routeService = requestedService && allowedServices.includes(requestedService) ? requestedService : "";
  const [chosenService, setChosenService] = useState<Service | "" | null>(null);
  const service = chosenService ?? routeService;
  const [submitted, setSubmitted] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const successRef = useRef<HTMLElement>(null);

  const serviceLabel = useMemo(() => ({
    gown: "Find a gown",
    custom: "Create a custom gown",
    alterations: "Alter a dress",
  }[service || "gown"]), [service]);

  useEffect(() => {
    if (!submitted) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    successRef.current?.scrollIntoView({
      block: "center",
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [submitted]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <section className="form-success" role="status" aria-live="polite" ref={successRef}>
        <span className="success-mark" aria-hidden="true">✓</span>
        <p className="eyebrow">Your notes are ready</p>
        <h2>You have everything you need to begin the conversation.</h2>
        <p>
          This website review does not send your information yet. Please call Divine
          Bridal at (804) 320-1415, and the boutique can help you confirm the next step.
        </p>
        <a className="button button-primary success-call" href="tel:+18043201415">Call Divine Bridal</a>
        <button className="text-link reset-button" type="button" onClick={() => {
          setSubmitted(false);
          setAttempted(false);
        }}>
          Change my answers <span aria-hidden="true">→</span>
        </button>
      </section>
    );
  }

  return (
    <form className="appointment-form" onSubmit={submit} noValidate={false}>
      <div className="form-intro">
        <p className="eyebrow">A few details are enough</p>
        <h2>What would make this visit feel helpful?</h2>
        <p>
          Take your time. Your answers stay on this page and are not sent or saved.
          When you are ready, call the boutique to continue.
        </p>
      </div>
      {attempted && <p className="form-note" role="status">Please complete the required fields below.</p>}
      <div className="form-grid">
        <label>
          <span>What should we call you? *</span>
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          <span>Your email or mobile number *</span>
          <input name="contact" autoComplete="email" required />
        </label>
        <label>
          <span>Where would you like to begin? *</span>
          <select name="service" required value={service} onChange={(event) => setChosenService(event.target.value as Service | "")}>
            <option value="">Choose my starting point</option>
            <option value="gown">I want to find my gown</option>
            <option value="custom">I have a custom gown in mind</option>
            <option value="alterations">I need help with the fit of my dress</option>
          </select>
        </label>
        <label>
          <span>Your wedding or event date</span>
          <input name="eventDate" type="date" />
        </label>
        <label>
          <span>When would you prefer to visit?</span>
          <select name="timing">
            <option value="">Choose one</option>
            <option>Weekday morning</option>
            <option>Weekday afternoon</option>
            <option>Weekend</option>
            <option>I am flexible</option>
          </select>
        </label>
        <label className="form-wide">
          <span>What would make this visit feel helpful?</span>
          <textarea name="note" rows={5} placeholder={service ? `Tell us a little more about: ${serviceLabel}` : "A few sentences are enough. You can tell us what you hope to find, feel, or change."} />
        </label>
        <label className="consent form-wide">
          <input name="consent" type="checkbox" required />
          <span>I understand this review form does not send my information yet. *</span>
        </label>
      </div>
      <div className="form-submit">
        <button className="button button-primary" type="submit">Prepare my visit notes</button>
        <p>Your answers remain in this browser only.</p>
      </div>
    </form>
  );
}
