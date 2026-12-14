import type { CSSProperties } from 'react';

/** footer: tagline, links, call/email/map icons, the full-width wordmark in two halves, copyright and the Design: 8B credit (animation: scene:footer) */
export default function Footer() {
  return (
    <footer id="footer" className="ft" data-8b-section="footer">
      <div className="ft-inner">
        <div className="ft-top">
          <p className="m-text-3 ft-tag">Evenkeel Accountants<br />Bookkeeping, tax and payroll for small businesses in Bristol</p>
          <nav aria-label="Footer">
            <ul className="ft-links m-text" data-8b-items=":scope > li">
              <li>
                <a className="m-link" href="#services">Services</a>
              </li>
              <li>
                <a className="m-link" href="#month">A month</a>
              </li>
              <li>
                <a className="m-link" href="#clients">Clients</a>
              </li>
              <li>
                <a className="m-link" href="#prices">Prices</a>
              </li>
              <li>
                <a className="m-link" href="#team">Team</a>
              </li>
              <li>
                <a className="m-link" href="#faq">Questions</a>
              </li>
              <li>
                <a className="m-link" href="#contact">Contact</a>
              </li>
            </ul>
          </nav>
          <ul className="ft-icons" data-8b-items=":scope > li">
            <li>
              <a data-8b-placeholder="phone" className="m-icon" href="tel:+441170000000" aria-label="Call us">
                <svg className="m-icon__glyph" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.5 3.5h3l1.5 4-2 1.3a10 10 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z" />
                </svg>
              </a>
            </li>
            <li>
              <a data-8b-placeholder="email" className="m-icon" href="mailto:hello@evenkeel.example" aria-label="Write to us">
                <svg className="m-icon__glyph" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3.5 6.5h17v11h-17z M3.5 7l8.5 6.5L20.5 7" />
                </svg>
              </a>
            </li>
            <li>
              <a data-8b-placeholder="map" className="m-icon" href="https://www.openstreetmap.org/search?query=Bristol" aria-label="Find the office on a map">
                <svg className="m-icon__glyph" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
                </svg>
              </a>
            </li>
          </ul>
        </div>
        <p className="m-text-2 ft-word" style={{ '--len': "8" } as CSSProperties}>
          <span className="ft-a">even</span>
          <span className="ft-b">keel</span>
        </p>
        <div className="ft-bottom m-text-3">
          <span>© 2026 Evenkeel Accountants Ltd · Company no. 00000000 · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
          <a className="m-link" href="#opening">Back to the top</a>
        </div>
      </div>
      <div className="ghost m-text-2" aria-hidden="true">
        <span className="ghost__a">even</span>
        <span className="ghost__b">keel</span>
      </div>
    </footer>
  );
}
