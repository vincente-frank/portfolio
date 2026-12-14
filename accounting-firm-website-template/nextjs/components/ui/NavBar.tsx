'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';

const LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#month', label: 'A month' },
  { href: '#clients', label: 'Clients' },
  { href: '#prices', label: 'Prices' },
  { href: '#team', label: 'Team' },
  { href: '#faq', label: 'Questions' },
  { href: '#contact', label: 'Contact' }
];

/** navigation: round logo mark top-left and a Menu button; full-screen menu with section links, address and phone */
export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  // The bar slides away while scrolling down and returns on scrolling up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 4) return;
      setHidden(y > last && y > 140);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Opening moves focus to the first link (the menu is visible only after the render).
  useEffect(() => {
    if (open) menu.current?.querySelector<HTMLElement>('a')?.focus();
  }, [open]);

  const show = () => {
    setOpen(true);
    window.motionKit?.wheel?.stop();
  };
  const shut = (focus = true) => {
    setOpen(false);
    window.motionKit?.wheel?.start();
    if (focus) button.current?.focus();
  };
  const go = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    event.nativeEvent.stopPropagation();
    shut(false);
    const lenis = (window as unknown as { lenis?: { scrollTo(target: Element): void } }).lenis;
    if (lenis) lenis.scrollTo(target); else target.scrollIntoView();
  };

  return (
    <header id="nav" className={hidden ? 'nav is-hidden' : 'nav'} data-8b-section="navigation" onFocus={() => setHidden(false)}>
      <a className="nav__logo" href="#opening">
        <span className="nav__mark" aria-hidden="true" />
        <span className="sr-only">Evenkeel, back to the top</span>
      </a>
      {" "}
      <button className="m-btn-3 nav__menu" type="button" aria-expanded={open} aria-controls="menu" ref={button} onClick={show}>
        <span className="m-btn-3__label">Menu</span>
      </button>
      {" "}
      <div className="menu" id="menu" hidden={!open} ref={menu} onKeyDown={event => { if (event.key === 'Escape') shut(); }}>
        <span className="menu__rule" aria-hidden="true" />
        {" "}
        <div className="menu__top">
          <button className="m-icon menu__close" type="button" aria-label="Close menu" onClick={() => shut()}>
            <svg className="m-icon__glyph" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>
        <nav aria-label="Main">
          <ul className="menu__list" data-8b-items=":scope > li">
            {LINKS.map(link => (
              <li key={link.href}>
                <a className="m-link-3" href={link.href} onClick={event => go(event, link.href)}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu__foot">
          <p className="m-text-3">1 Example Street, Bristol BS1 0ZZ</p>
          <p className="m-text-3">
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441170000000">0117 000 0000</a>
          </p>
        </div>
      </div>
    </header>
  );
}
