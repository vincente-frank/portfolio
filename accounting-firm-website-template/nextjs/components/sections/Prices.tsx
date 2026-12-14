import type { CSSProperties } from 'react';

/** prices: fee table: four plans in hairline rows with who each is for, what is included and the monthly fee */
export default function Prices() {
  return (
    <section id="prices" className="pr" data-8b-section="prices">
      <h2 className="m-text-2 pr-h">
        <span className="pr-l1"><span className="l-left">Fixed</span>fees,</span>
        <span className="l-a">paid monthly.</span>
      </h2>
      <div className="pr-table">
        <div className="l-ledger pr-cols m-text-3" aria-hidden="true">
          <span>Plan</span>
          <span>For</span>
          <span>What is in it</span>
          <span>Fee</span>
        </div>
        <ul className="pr-plans" data-8b-items=":scope > li">
          <li className="l-ledger pr-plan">
            <h3 className="m-text-4 pr-name">Sole trader</h3>
            <p className="m-text pr-for">Freelancers and one-person trades</p>
            <ul className="pr-items" data-8b-items=":scope > li">
              <li className="m-text">Monthly bookkeeping</li>
              <li className="m-text">Self-assessment return</li>
              <li className="m-text">VAT returns, if registered</li>
            </ul>
            <p className="m-text-4 pr-fee" data-8b-motion="post" data-post="right" style={{ '--post-translate-x-from': "36px", '--post-delay': "0.12s" } as CSSProperties} data-8b-enter="90%">£60<span className="m-text-3">a month</span></p>
            {" "}
            <span className="pr-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
          </li>
          <li className="l-ledger pr-plan">
            <h3 className="m-text-4 pr-name">Small company</h3>
            <p className="m-text pr-for">Limited companies up to £500k turnover</p>
            <ul className="pr-items" data-8b-items=":scope > li">
              <li className="m-text">Monthly bookkeeping</li>
              <li className="m-text">VAT returns</li>
              <li className="m-text">Payroll for up to five</li>
              <li className="m-text">Year-end accounts and corporation tax</li>
            </ul>
            <p className="m-text-4 pr-fee" data-8b-motion="post" data-post="right" style={{ '--post-translate-x-from': "36px", '--post-delay': "0.12s" } as CSSProperties} data-8b-enter="90%">£140<span className="m-text-3">a month</span></p>
            {" "}
            <span className="pr-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
          </li>
          <li className="l-ledger pr-plan">
            <h3 className="m-text-4 pr-name">Growing team</h3>
            <p className="m-text pr-for">Companies with staff and stock</p>
            <ul className="pr-items" data-8b-items=":scope > li">
              <li className="m-text">Everything in Small company</li>
              <li className="m-text">Payroll for up to twenty-five</li>
              <li className="m-text">A monthly call about the numbers</li>
            </ul>
            <p className="m-text-4 pr-fee" data-8b-motion="post" data-post="right" style={{ '--post-translate-x-from': "36px", '--post-delay': "0.12s" } as CSSProperties} data-8b-enter="90%">£260<span className="m-text-3">a month</span></p>
            {" "}
            <span className="pr-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
          </li>
          <li className="l-ledger pr-plan">
            <h3 className="m-text-4 pr-name">Catch-up</h3>
            <p className="m-text pr-for">Books a year or more behind</p>
            <ul className="pr-items" data-8b-items=":scope > li">
              <li className="m-text">One clean-up of the missing years</li>
              <li className="m-text">Every overdue return filed</li>
            </ul>
            <p className="m-text-4 pr-fee" data-8b-motion="post" data-post="right" style={{ '--post-translate-x-from': "36px", '--post-delay': "0.12s" } as CSSProperties} data-8b-enter="90%">from £480<span className="m-text-3">once</span></p>
            {" "}
            <span className="pr-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
          </li>
        </ul>
        <p className="m-text pr-note l-b">Prices exclude VAT. No set-up fee and no notice period — leave in any month and we hand everything over.</p>
      </div>
    </section>
  );
}
