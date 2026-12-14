/** faq: questions and answers (native <details>) */
export default function Faq() {
  return (
    <section id="faq" className="fq" data-8b-section="faq">
      <h2 className="m-text-2 fq-h">
        <span className="l-a">Questions</span>
        <span className="l-b">we hear</span>
        <span className="l-b">every week.</span>
      </h2>
      <div className="fq-list" data-8b-items=":scope > .fq-item">
        <div className="fq-item">
          <span className="fq-line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
          <details>
            <summary className="m-text-4 fq-q">
              <span>Do I need an accountant if I use bookkeeping software?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">The software records; it does not decide. We check what it has matched, fix what it guessed and file what it cannot.</p>
          </details>
        </div>
        <div className="fq-item">
          <span className="fq-line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
          <details>
            <summary className="m-text-4 fq-q">
              <span>Can you take over halfway through the year?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">Yes. Most clients join mid-year. We pick up from your last filed return and bring the books up to date in the first month.</p>
          </details>
        </div>
        <div className="fq-item">
          <span className="fq-line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
          <details>
            <summary className="m-text-4 fq-q">
              <span>What if my books are behind?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">We start with a catch-up at one fixed price, file every overdue return, and then move you onto a monthly plan.</p>
          </details>
        </div>
        <div className="fq-item">
          <span className="fq-line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
          <details>
            <summary className="m-text-4 fq-q">
              <span>Do you deal with HMRC for me?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">Yes. Once you sign the letter of authority, HMRC writes to us and we answer — you get a copy and a plain-English note.</p>
          </details>
        </div>
        <div className="fq-item">
          <span className="fq-line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
          <details>
            <summary className="m-text-4 fq-q">
              <span>Will I always talk to the same person?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">Yes. Every client has one named accountant and their direct number. Holidays are covered by someone who already knows your file.</p>
          </details>
        </div>
        <div className="fq-item">
          <span className="fq-line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
          <details>
            <summary className="m-text-4 fq-q">
              <span>Can I leave?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">In any month. There is no notice period; we hand your records to whoever comes next, tidy and complete.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
