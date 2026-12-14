import type { CSSProperties } from 'react';
import ContactForm from '@/components/ui/ContactForm';

/** contact: opening hours set large in brackets with a small photo, phone, email, address and a call-booking form (placeholders) */
export default function Contact() {
  return (
    <section id="contact" className="ct" data-8b-section="contact">
      <p className="m-text-2 ct-clock">
        <span aria-hidden="true">(</span>
        <span>08:30</span>
        <span className="sr-only"> to </span>
        <span className="ct-frame">
          <img className="m-photo" src="https://images.unsplash.com/photo-1602529079830-c217d8f2eda5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8b2ZmaWNlJTIwa2V5c3xlbnwxfDF8fHwxNzkxMzY1Nzk2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=150&amp;q=60" alt="A key in the lock of our office door" width="1600" height="2400" loading="lazy" />
        </span>
        <span>17:30</span>
        <span aria-hidden="true">)</span>
      </p>
      <p className="m-text-3 ct-days">Open Monday to Friday · 1 Example Street, Bristol</p>
      <div className="ct-grid">
        <span className="l-rule ct-rule" aria-hidden="true" />
        {" "}
        <dl className="ct-lines" data-8b-items=":scope > div">
          <div data-8b-motion="post" style={{ '--post-translate-x-from': "-36px", '--post-delay': "0s" } as CSSProperties} data-8b-enter="90%">
            <dt className="m-text-3">Phone</dt>
            <dd className="m-text">
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441170000000">0117 000 0000</a>
            </dd>
          </div>
          <div data-8b-motion="post" style={{ '--post-translate-x-from': "-36px", '--post-delay': "0s" } as CSSProperties} data-8b-enter="90%">
            <dt className="m-text-3">Email</dt>
            <dd className="m-text">
              <a data-8b-placeholder="email" className="m-link" href="mailto:hello@evenkeel.example">hello@evenkeel.example</a>
            </dd>
          </div>
          <div data-8b-motion="post" style={{ '--post-translate-x-from': "-36px", '--post-delay': "0s" } as CSSProperties} data-8b-enter="90%">
            <dt className="m-text-3">Office</dt>
            <dd className="m-text">1 Example Street, Bristol BS1 0ZZ</dd>
          </div>
          <div data-8b-motion="post" style={{ '--post-translate-x-from': "-36px", '--post-delay': "0s" } as CSSProperties} data-8b-enter="90%">
            <dt className="m-text-3">First call</dt>
            <dd className="m-text">Twenty minutes, free, with the accountant who would keep your books.</dd>
          </div>
        </dl>
        <div className="ct-right">
          <h2 className="m-text-2 ct-h"><span>Book a free</span> <span className="ct-h2">first call.</span></h2>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
