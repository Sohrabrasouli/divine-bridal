"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navigation = [
  ["Home", "/"],
  ["Gowns", "/gowns/"],
  ["Custom", "/custom/"],
  ["Alterations", "/alterations/"],
  ["Meet Maliah", "/maliah/"],
  ["Visit & FAQ", "/visit/"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className="site-header">
      <div className="page-shell header-inner">
        <Link className="wordmark" href="/" aria-label="Divine Bridal Co. home">
          <span>Divine</span>
          <small>Bridal Co.</small>
        </Link>
        <button
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <i aria-hidden="true" />
        </button>
        <nav
          className={`primary-navigation ${open ? "is-open" : ""}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          {navigation.map(([label, href]) => (
            <Link href={href} key={href} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <Link className="nav-appointment" href="/appointment/" onClick={() => setOpen(false)}>
            Request an appointment
          </Link>
        </nav>
      </div>
    </header>
  );
}

