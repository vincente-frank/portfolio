/** month: a month drawn as a ruler: a red marker sweeps across and four dated tasks turn from grey to black (animation: scene:month) */
export default function Month() {
  return (
    <section id="month" className="mo" data-8b-section="month">
      <div className="mo-stage">
        <h2 className="m-text-2 mo-h">
          <span className="l-a">A month</span>
          <span className="l-b">on the books</span>
        </h2>
        <div className="mo-board">
          <div className="mo-scale" aria-hidden="true">
            <span className="mo-fill" />
          </div>
          <span className="mo-marker" aria-hidden="true" />
          {" "}
          <ol className="mo-tasks" data-8b-items=":scope > li">
            <li className="mo-task">
              <p className="m-text-3 mo-day">Day 1</p>
              <h3 className="m-text-4">Bank feeds in</h3>
              <p className="m-text">Last month's transactions arrive by themselves. You do nothing.</p>
            </li>
            <li className="mo-task">
              <p className="m-text-3 mo-day">Day 8</p>
              <h3 className="m-text-4">Receipts matched</h3>
              <p className="m-text">Every photo you sent is matched to a payment; we ask about the rest in one email.</p>
            </li>
            <li className="mo-task">
              <p className="m-text-3 mo-day">Day 15</p>
              <h3 className="m-text-4">Payroll checked</h3>
              <p className="m-text">Hours, starters and leavers checked before the run, so pay day never moves.</p>
            </li>
            <li className="mo-task">
              <p className="m-text-3 mo-day">Day 22</p>
              <h3 className="m-text-4">One page for you</h3>
              <p className="m-text">Profit, cash, tax set aside and what is due next, on a single page.</p>
            </li>
          </ol>
        </div>
        <p className="m-text-3 mo-note l-b">Every month, February included.</p>
      </div>
    </section>
  );
}
