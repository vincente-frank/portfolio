/** switch: three steps of moving from another accountant, each tile completing with a closing red ring (animation: scene:switch) */
export default function Switch() {
  return (
    <section id="switch" className="sw" data-8b-section="switch">
      <div className="sw-stage">
        <h2 className="m-text-2 sw-h">
          <span className="l-a">Moving to us</span>
          <span className="l-b">takes one</span>
          <span className="l-b">afternoon.</span>
        </h2>
        <div className="sw-body">
          <span className="l-rule sw-rule" aria-hidden="true" />
          {" "}
          <div className="sw-old">
            <p className="m-text-3">From your old accountant</p>
            <p className="m-text">You sign one letter. We do the asking, the chasing and the moving, and tell you when it is done.</p>
          </div>
          <ol className="sw-tiles" data-8b-items=":scope > li">
            <li className="sw-tile m-surface-3">
              <svg className="sw-ring" viewBox="0 0 40 40" aria-hidden="true">
                <circle className="sw-ring__track" cx="20" cy="20" r="17" />
                <circle className="sw-ring__arc" cx="20" cy="20" r="17" pathLength="1" />
              </svg>
              <h3 className="m-text-4">Sign one letter</h3>
              <p className="m-text sw-text">A letter of authority, signed on your phone in a minute.</p>
            </li>
            <li className="sw-tile m-surface-3">
              <svg className="sw-ring" viewBox="0 0 40 40" aria-hidden="true">
                <circle className="sw-ring__track" cx="20" cy="20" r="17" />
                <circle className="sw-ring__arc" cx="20" cy="20" r="17" pathLength="1" />
              </svg>
              <h3 className="m-text-4">We ask for the files</h3>
              <p className="m-text sw-text">Last year's accounts and papers, straight from your old firm.</p>
            </li>
            <li className="sw-tile m-surface-3">
              <svg className="sw-ring" viewBox="0 0 40 40" aria-hidden="true">
                <circle className="sw-ring__track" cx="20" cy="20" r="17" />
                <circle className="sw-ring__arc" cx="20" cy="20" r="17" pathLength="1" />
              </svg>
              <h3 className="m-text-4">Your feeds connect</h3>
              <p className="m-text sw-text">Bank, payroll and tax accounts linked by the end of the day.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
