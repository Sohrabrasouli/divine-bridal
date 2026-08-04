"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const beginnings = [
  {
    id: "gowns",
    label: "I’m searching",
    title: "Notice what feels like you.",
    copy: "You do not need to know every silhouette or fabric. Begin with the way you hope to feel, then give yourself time to notice what changes when a gown feels right.",
    action: "Explore the gown experience",
    href: "/gowns/",
    image: "/images/gown-collection.jpg",
    alt: "A warm editorial view of ivory wedding gowns arranged together",
  },
  {
    id: "custom",
    label: "I’m imagining",
    title: "Bring the idea you keep returning to.",
    copy: "A saved photograph, a neckline, a sleeve, a memory, or simply a feeling can be enough to begin a custom conversation.",
    action: "Explore custom bridal",
    href: "/custom/",
    image: "/images/atelier-hero.png",
    alt: "An editorial bridal atelier scene with an ivory gown and careful dressmaking",
  },
  {
    id: "alterations",
    label: "I need the fit to feel right",
    title: "Let the gown move with you.",
    copy: "If you already have your gown, tell us what feels unfinished, uncomfortable, or not quite yours yet. The conversation begins with fit, movement, and your wedding date.",
    action: "Explore alterations",
    href: "/alterations/",
    image: "/images/atelier-lace-detail.jpg",
    alt: "Close editorial detail of hands working with lace and beadwork on an ivory gown",
  },
] as const;

export function CinematicHome() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<(typeof beginnings)[number]["id"]>("gowns");
  const active = beginnings.find((item) => item.id === activeId) ?? beginnings[0];

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
      window.requestAnimationFrame(() => {
        videoRef.current?.pause();
        setPlaying(false);
      });
    }
  }, []);

  const toggleFilm = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      await video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <main id="main-content" className="cinematic-home">
      <section className="film-hero" aria-labelledby="home-title">
        <video
          ref={videoRef}
          className="film-hero-media"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={`${basePath}/media/bridal-fitting-poster.png`}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onLoadedData={(event) => setPlaying(!event.currentTarget.paused)}
          onTimeUpdate={(event) => {
            const video = event.currentTarget;
            setProgress(video.duration ? video.currentTime / video.duration : 0);
          }}
          aria-label="Editorial film of a bridal gown being carefully adjusted"
        >
          <source src={`${basePath}/media/bridal-fitting-pexels-29659874.mp4`} type="video/mp4" />
        </video>
        <div className="film-hero-shade" aria-hidden="true" />
        <div className="film-timeline">
          <span aria-hidden="true">01</span>
          <div className="film-timeline-track">
            <progress aria-label="Film progress" max="1" value={progress} />
          </div>
          <span aria-hidden="true">03</span>
        </div>
        <div className="film-hero-content page-shell">
          <h1 id="home-title"><span>This moment</span><span>is yours.</span></h1>
          <p className="film-lede">
            Come as you are. We&apos;ll begin with how you want to feel.
          </p>
          <Link className="film-action" href="/appointment/">
            Begin your visit
          </Link>
        </div>
        <div className="film-hero-meta page-shell">
          <div className="film-progress-wrap">
            <progress aria-label="Film progress" max="1" value={progress} />
            <p>Wedding gowns · Custom bridal · Thoughtful alterations</p>
            <p>Richmond, Virginia</p>
          </div>
          <button className="film-control" type="button" onClick={toggleFilm}>
            {playing ? "Pause film" : "Play film"}
          </button>
        </div>
      </section>

      <section className="arrival-section page-shell" aria-labelledby="arrival-title">
        <p className="cinematic-index">01 · Your arrival</p>
        <div className="arrival-copy">
          <h2 id="arrival-title">You do not need to arrive with every answer.</h2>
          <p>
            Bring the ideas you have, the questions you have not asked yet, and the
            people whose presence matters to you. Your first visit can begin with a
            conversation—not a decision.
          </p>
        </div>
        <Link className="cinematic-text-link" href="/visit/">
          See what to expect
        </Link>
      </section>

      <section className="beginning-experience" id="begin" aria-labelledby="beginning-title">
        <div
          className="beginning-image"
          id="beginning-panel"
          role="tabpanel"
          aria-live="polite"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={active.id}
            src={`${basePath}${active.image}`}
            alt={active.alt}
            loading="eager"
            decoding="async"
          />
          <div className="beginning-shade" aria-hidden="true" />
          <div className="beginning-copy page-shell">
            <p className="cinematic-index light">02 · Where are you today?</p>
            <h2 id="beginning-title">{active.title}</h2>
            <p>{active.copy}</p>
            <Link className="film-action" href={active.href}>
              {active.action}
            </Link>
          </div>
        </div>
        <div className="beginning-tabs page-shell" role="tablist" aria-label="Choose where you would like to begin">
          {beginnings.map((item, index) => (
            <button
              key={item.id}
              role="tab"
              type="button"
              aria-selected={activeId === item.id}
              aria-controls="beginning-panel"
              onClick={() => setActiveId(item.id)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item.label}
            </button>
          ))}
        </div>
      </section>

      <section className="craft-chapter page-shell" aria-labelledby="craft-title">
        <div className="craft-image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${basePath}/images/atelier-lace-detail.jpg`}
            alt="Close editorial detail of lace and beadwork being attended to by hand"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="craft-copy">
          <p className="cinematic-index">03 · The details</p>
          <h2 id="craft-title">The right gown should not ask you to disappear inside it.</h2>
          <p>
            Shape, fabric, movement, and fit all matter. But so does the person
            wearing them. We want the conversation to stay close to your comfort,
            your celebration, and what still feels like you.
          </p>
          <Link className="cinematic-text-link" href="/maliah/">
            Meet Maliah
          </Link>
        </div>
      </section>

      <section className="boutique-chapter" aria-labelledby="boutique-title">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${basePath}/images/gown-collection.jpg`}
          alt="An editorial view of ivory wedding gowns in a warm boutique setting"
          loading="lazy"
          decoding="async"
        />
        <div className="boutique-shade" aria-hidden="true" />
        <div className="boutique-copy page-shell">
          <p className="cinematic-index light">From Divine Bridal</p>
          <h2 id="boutique-title">See what has been happening in the boutique.</h2>
          <p>
            For recent gowns and moments shared publicly by Divine Bridal, visit
            the boutique&apos;s Instagram page.
          </p>
          <a
            className="film-action"
            href="https://www.instagram.com/divine_bridalco/"
            target="_blank"
            rel="noreferrer"
          >
            Visit @divine_bridalco
          </a>
        </div>
      </section>

      <section className="final-invitation page-shell" aria-labelledby="invitation-title">
        <p className="cinematic-index">04 · When you are ready</p>
        <h2 id="invitation-title">Tell us about the day you are preparing for.</h2>
        <p>
          Your date, where you would like to begin, and anything you want us to
          understand are enough for a first conversation.
        </p>
        <div className="final-actions">
          <Link className="button button-primary" href="/appointment/">
            Plan my visit
          </Link>
          <a className="cinematic-text-link" href="tel:+18043201415">
            Call (804) 320-1415
          </a>
        </div>
      </section>
    </main>
  );
}
