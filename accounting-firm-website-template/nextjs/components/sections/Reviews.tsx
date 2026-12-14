import type { CSSProperties } from 'react';

/** reviews: four client reviews on sheets that stack as you scroll (animation: scene:reviews) */
export default function Reviews() {
  return (
    <section id="reviews" className="rv" data-8b-section="reviews">
      <h2 className="m-text-2 rv-h">
        <span className="l-a">What our</span>
        <span className="l-b">clients say.</span>
      </h2>
      <ol className="rv-stack" data-8b-items=":scope > li">
        <li className="rv-sheet m-surface" style={{ '--i': "0" } as CSSProperties}>
          <blockquote>
            <p className="m-text-4 rv-quote">“Three years in, I have never once wondered whether my VAT went in. That is the whole review.”</p>
          </blockquote>
          <p className="m-text-3 rv-who">
            <span>Priya Nair</span>
            <span>Fern Street Flowers</span>
          </p>
        </li>
        <li className="rv-sheet m-surface-2" style={{ '--i': "1" } as CSSProperties}>
          <blockquote>
            <p className="m-text-4 rv-quote">“They found four thousand pounds of expenses my old accountant never asked about. Then they filed a month early.”</p>
          </blockquote>
          <p className="m-text-3 rv-who">
            <span>Dan Cole</span>
            <span>Cole &amp; Pike Joinery</span>
          </p>
        </li>
        <li className="rv-sheet m-surface" style={{ '--i': "2" } as CSSProperties}>
          <blockquote>
            <p className="m-text-4 rv-quote">“I send photos of receipts from the van. On the 22nd I get one page that tells me how we are doing.”</p>
          </blockquote>
          <p className="m-text-3 rv-who">
            <span>Lewis Marsh</span>
            <span>Redland Motors</span>
          </p>
        </li>
        <li className="rv-sheet m-surface-2" style={{ '--i': "3" } as CSSProperties}>
          <blockquote>
            <p className="m-text-4 rv-quote">“Payroll for nine people, and I have not thought about it once since the day we switched.”</p>
          </blockquote>
          <p className="m-text-3 rv-who">
            <span>Hana Wells</span>
            <span>Second Shot Coffee</span>
          </p>
        </li>
      </ol>
    </section>
  );
}
