import type { CSSProperties } from 'react';
import OpLevel from '@/components/ui/OpLevel';

/** opening: two screens: big type hung on a vertical hairline rule with a booking button, then a black screen with a statement, a paragraph and four photos (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" className="op" data-8b-section="opening">
      <div className="op-one">
        <span className="l-rule op-rule" aria-hidden="true" />
        {" "}
        <p className="m-text-3 op-where l-b">
          <span>Bristol, since 2009</span>
          <span>Accountants to 340 small firms</span>
        </p>
        <div className="op-head">
          <div className="op-name">
            <p className="m-text-3 op-what">Bookkeeping, tax returns &amp; payroll</p>
            <h1 className="m-text-2 op-h1"><span className="ln"><span className="ln__i">Evenkeel</span></span> <span className="ln"><span className="ln__i">Accountants</span></span></h1>
          </div>
          <p className="m-text-2 op-sub">
            <span className="ln l-a op-a">
              <span className="ln__i">Books kept</span>
            </span>
            {" "}
            <span className="ln l-a op-a">
              <span className="ln__i">level,</span>
            </span>
            {" "}
            <span className="ln l-b">
              <span className="ln__i">tax filed</span>
            </span>
            {" "}
            <span className="ln l-b op-in">
              <span className="ln__i">on time.</span>
            </span>
          </p>
          <div className="op-foot">
            <OpLevel />
            <div className="op-actions">
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Book a free call</span>
              </a>
              {" "}
              <a className="m-link" href="#prices">See our fixed fees</a>
            </div>
          </div>
        </div>
      </div>
      <div className="op-two">
        <ul className="op-tiles" data-8b-items=":scope > li" data-8b-fixed="4">
          <li className="op-tile" style={{ '--opening-li-op-tile-translate-from-2': "150px" } as CSSProperties}>
            <img className="m-photo" src="https://images.unsplash.com/photo-1649209979970-f01d950cc5ed?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cmVjZWlwdHMlMjBjYWxjdWxhdG9yfGVufDF8MHx8fDE3OTEzNjU3MjN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=360&amp;q=60" alt="Receipts, a cheque book and a calculator on a desk" width="1600" height="1254" loading="lazy" />
          </li>
          <li className="op-tile" style={{ '--opening-li-op-tile-translate-from-2': "240px" } as CSSProperties}>
            <img className="m-photo" src="https://images.unsplash.com/photo-1772588627342-5ec373e236d8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHJlY2VpcHRzJTIwY2FsY3VsYXRvcnxlbnwxfDB8fHwxNzkxMzY1NzIzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="Hands holding a tax form beside a calculator" width="1600" height="1067" loading="lazy" />
          </li>
          <li className="op-tile" style={{ '--opening-li-op-tile-translate-from-2': "190px" } as CSSProperties}>
            <img className="m-photo" src="https://images.unsplash.com/photo-1710776531873-fa1c10b7a68f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8cmVjZWlwdHMlMjBjYWxjdWxhdG9yfGVufDF8MHx8fDE3OTEzNjU3MjN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="A calculator resting on a sheet of figures" width="1600" height="1067" loading="lazy" />
          </li>
          <li className="op-tile" style={{ '--opening-li-op-tile-translate-from-2': "280px" } as CSSProperties}>
            <img className="m-photo" src="https://images.unsplash.com/photo-1632152133952-98b268dc4b86?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTl8fGFjY291bnRhbnQlMjBwYXBlcndvcmslMjBkZXNrfGVufDF8MHx8fDE3OTEzNjU3MjR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="Printed forms and a pen on a wooden table" width="1600" height="1067" loading="lazy" />
          </li>
        </ul>
        <p className="m-text op-para l-b">We keep the books of 340 shops, studios and trades in and around Bristol — every month the same way, on the same day, so nothing about your numbers ever surprises you. <a className="m-link-2" href="#month">See how a month goes</a></p>
        <p className="m-text-2 op-say">
          <span className="ln">
            <span className="ln__i l-left">the</span>
            <span className="ln__i">best</span>
          </span>
          {" "}
          <span className="ln l-a">
            <span className="ln__i">books are the</span>
          </span>
          {" "}
          <span className="ln l-a">
            <span className="ln__i">boring ones.</span>
          </span>
        </p>
      </div>
    </section>
  );
}
