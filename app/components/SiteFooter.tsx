import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-grid">
        <div>
          <Link className="wordmark footer-wordmark" href="/">
            <span>Divine</span>
            <small>Bridal Co.</small>
          </Link>
          <p>Wedding gowns, custom bridal, and thoughtful fitting support in Richmond, Virginia.</p>
        </div>
        <div>
          <h2>Explore</h2>
          <Link href="/gowns/">Our gowns</Link>
          <Link href="/custom/">Custom bridal</Link>
          <Link href="/alterations/">Alterations</Link>
          <Link href="/maliah/">Meet Maliah</Link>
        </div>
        <div>
          <h2>Visit</h2>
          <p>9550 Midlothian Turnpike<br />Suite 102<br />Richmond, VA 23235</p>
          <a href="tel:+18043201415">(804) 320-1415</a>
          <a href="https://www.instagram.com/divine_bridalco/" target="_blank" rel="noreferrer">@divine_bridalco</a>
        </div>
        <div className="footer-action">
          <h2>Your visit</h2>
          <p>Tell us what you are celebrating and where you would like to begin.</p>
          <Link className="button button-light" href="/appointment/">Plan my visit</Link>
        </div>
      </div>
      <div className="page-shell footer-bottom">
        <p>Website review · the appointment form does not send information yet.</p>
        <p>© 2026 Divine Bridal Co.</p>
      </div>
    </footer>
  );
}
