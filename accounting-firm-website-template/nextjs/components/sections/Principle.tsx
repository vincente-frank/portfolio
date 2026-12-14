/** principle: one large staggered quote on the rule, ending in a red full stop (animation: scene:principle) */
export default function Principle() {
  return (
    <section id="principle" className="pc" data-8b-section="principle">
      <p className="m-text-3 pc-cap l-b">The one rule we have kept since 2009</p>
      <blockquote className="m-text-2 pc-q">
        <span className="pc-l l-a" data-8b-motion="weigh" data-8b-enter="69%">Every business</span>
        {" "}
        <span className="pc-l l-b" data-8b-motion="weigh" data-8b-enter="69%">that lasts</span>
        {" "}
        <span className="pc-l l-a" data-8b-motion="weigh" data-8b-enter="69%">first kept</span>
        {" "}
        <span className="pc-l l-b pc-in" data-8b-motion="weigh" data-8b-enter="69%">its receipts<span className="pc-dot">.</span></span>
      </blockquote>
    </section>
  );
}
