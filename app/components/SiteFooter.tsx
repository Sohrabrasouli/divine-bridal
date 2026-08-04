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
          <p>Designer-led bridal in Richmond, Virginia.</p>
        </div>
        <div>
          <h2>Explore</h2>
          <Link href="/gowns/">Gowns</Link>
          <Link href="/custom/">Custom</Link>
          <Link href="/alterations/">Alterations</Link>
          <Link href="/maliah/">Meet Maliah</Link>
        </div>
        <div>
          <h2>Visit</h2>
          <p>9550 Midlothian Turnpike<br />Suite 102<br />Richmond, VA 23235</p>
          <a href="tel:+18043201415">(804) 320-1415</a>
          <small>Contact details require owner confirmation before release.</small>
        </div>
        <div className="footer-action">
          <h2>Begin privately</h2>
          <p>Tell Divine Bridal what kind of support you need.</p>
          <Link className="button button-light" href="/appointment/">Request an appointment</Link>
        </div>
      </div>
      <div className="page-shell footer-bottom">
        <p>Private design sample. No appointment request is transmitted.</p>
        <p>© 2026 Divine Bridal Co.</p>
      </div>
    </footer>
  );
}

