import type { CSSProperties } from 'react';

/** services: ledger of four services: what the client sends left of the rule, what the firm returns right of it, how often */
export default function Services() {
  return (
    <section id="services" className="sv" data-8b-section="services">
      <h2 className="m-text-2 sv-h">
        <span className="l-a">Four things</span>
        <span className="l-b">we keep</span>
        <span className="l-b sv-in">for you.</span>
      </h2>
      <div className="sv-ledger">
        <span className="l-rule sv-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" style={{ '--rule-from': "1 0", '--rule-origin': "50% 0%" } as CSSProperties} />
        {" "}
        <div className="l-ledger sv-head m-text-3" aria-hidden="true">
          <span>Service</span>
          <span>You send</span>
          <span>We return</span>
          <span>How often</span>
        </div>
        <ul className="sv-rows" data-8b-items=":scope > li">
          <li className="l-ledger sv-row">
            <h3 className="m-text-4 sv-name">Bookkeeping</h3>
            <p className="m-text sv-send" data-8b-motion="post" style={{ '--post-translate-x-from': "-36px", '--post-delay': "0s" } as CSSProperties} data-8b-enter="90%"><span className="sr-only">You send: </span>Receipts by photo, invoices by email, read-only access to your bank.</p>
            <p className="m-text sv-return" data-8b-motion="post" data-post="right" style={{ '--post-translate-x-from': "36px", '--post-delay': "0.12s" } as CSSProperties} data-8b-enter="90%"><span className="sr-only">We return: </span>Reconciled books every month and a one-page report you can read in two minutes.</p>
            <p className="m-text-3 sv-often">Monthly</p>
            {" "}
            <span className="sv-line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
          </li>
          <li className="l-ledger sv-row">
            <h3 className="m-text-4 sv-name">VAT &amp; tax returns</h3>
            <p className="m-text sv-send" data-8b-motion="post" style={{ '--post-translate-x-from': "-36px", '--post-delay': "0s" } as CSSProperties} data-8b-enter="90%"><span className="sr-only">You send: </span>Nothing new. We work from the books we already keep.</p>
            <p className="m-text sv-return" data-8b-motion="post" data-post="right" style={{ '--post-translate-x-from': "36px", '--post-delay': "0.12s" } as CSSProperties} data-8b-enter="90%"><span className="sr-only">We return: </span>VAT returns filed through Making Tax Digital, and your self-assessment filed by December.</p>
            <p className="m-text-3 sv-often">Quarterly</p>
            {" "}
            <span className="sv-line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
          </li>
          <li className="l-ledger sv-row">
            <h3 className="m-text-4 sv-name">Payroll</h3>
            <p className="m-text sv-send" data-8b-motion="post" style={{ '--post-translate-x-from': "-36px", '--post-delay': "0s" } as CSSProperties} data-8b-enter="90%"><span className="sr-only">You send: </span>Hours, starters and leavers by the 20th.</p>
            <p className="m-text sv-return" data-8b-motion="post" data-post="right" style={{ '--post-translate-x-from': "36px", '--post-delay': "0.12s" } as CSSProperties} data-8b-enter="90%"><span className="sr-only">We return: </span>Payslips, pensions and the HMRC submission, on the same day every month.</p>
            <p className="m-text-3 sv-often">Monthly</p>
            {" "}
            <span className="sv-line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
          </li>
          <li className="l-ledger sv-row">
            <h3 className="m-text-4 sv-name">Year-end accounts</h3>
            <p className="m-text sv-send" data-8b-motion="post" style={{ '--post-translate-x-from': "-36px", '--post-delay': "0s" } as CSSProperties} data-8b-enter="90%"><span className="sr-only">You send: </span>A short questionnaire in month eleven.</p>
            <p className="m-text sv-return" data-8b-motion="post" data-post="right" style={{ '--post-translate-x-from': "36px", '--post-delay': "0.12s" } as CSSProperties} data-8b-enter="90%"><span className="sr-only">We return: </span>Statutory accounts and corporation tax, signed off a month before the deadline.</p>
            <p className="m-text-3 sv-often">Yearly</p>
            {" "}
            <span className="sv-line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
          </li>
        </ul>
      </div>
    </section>
  );
}
