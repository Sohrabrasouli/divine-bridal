"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

type Service = "gown" | "custom" | "alterations";

export function AppointmentForm({ initialService = "" }: { initialService?: Service | "" }) {
  const [service, setService] = useState<Service | "">(initialService);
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
        <p className="eyebrow">Sample complete</p>
        <h2>Your request was prepared, not sent.</h2>
        <p>
          Private sample only. No appointment request was sent. In the finished
          website, Divine Bridal will review the request and contact the bride directly.
        </p>
        <button className="text-link reset-button" type="button" onClick={() => {
          setSubmitted(false);
          setAttempted(false);
        }}>
          Return to the sample form <span aria-hidden="true">→</span>
        </button>
      </section>
    );
  }

  return (
    <form className="appointment-form" onSubmit={submit} noValidate={false}>
      <div className="form-intro">
        <p className="eyebrow">Your starting point</p>
        <h2>Tell us what kind of help you need.</h2>
        <p>
          This private sample does not send or save information. It demonstrates
          the questions a future appointment request could ask.
        </p>
      </div>
      {attempted && <p className="form-note" role="status">Please complete the required fields below.</p>}
      <div className="form-grid">
        <label>
          <span>Full name *</span>
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          <span>Email or phone *</span>
          <input name="contact" autoComplete="email" required />
        </label>
        <label>
          <span>What would you like help with? *</span>
          <select name="service" required value={service} onChange={(event) => setService(event.target.value as Service | "")}>
            <option value="">Choose one</option>
            <option value="gown">Find a gown</option>
            <option value="custom">Create a custom gown</option>
            <option value="alterations">Alter a dress</option>
          </select>
        </label>
        <label>
          <span>Wedding or event date</span>
          <input name="eventDate" type="date" />
        </label>
        <label>
          <span>Preferred timing</span>
          <select name="timing">
            <option value="">Choose one</option>
            <option>Weekday morning</option>
            <option>Weekday afternoon</option>
            <option>Weekend</option>
            <option>I am flexible</option>
          </select>
        </label>
        <label className="form-wide">
          <span>What would you like Divine Bridal to know?</span>
          <textarea name="note" rows={5} placeholder={service ? `Tell us more about: ${serviceLabel}` : "A short note is enough."} />
        </label>
        <label className="consent form-wide">
          <input name="consent" type="checkbox" required />
          <span>I give permission to be contacted about this request. *</span>
        </label>
      </div>
      <div className="form-submit">
        <button className="button button-primary" type="submit">Complete the private sample</button>
        <p>No information leaves this page.</p>
      </div>
    </form>
  );
}
