"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navigation = [
  ["Home", "/"],
  ["Our gowns", "/gowns/"],
  ["Custom bridal", "/custom/"],
  ["Alterations", "/alterations/"],
  ["Meet Maliah", "/maliah/"],
  ["Visit", "/visit/"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const handleScroll = () => setScrolled(window.scrollY > 24);

    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`site-header ${isHome ? "site-header-home" : ""} ${scrolled ? "is-scrolled" : ""} ${open ? "has-open-menu" : ""}`}
    >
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
            Plan my visit
          </Link>
        </nav>
      </div>
    </header>
  );
}
