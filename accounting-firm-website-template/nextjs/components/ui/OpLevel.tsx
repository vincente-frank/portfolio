'use client';

import { useEffect, useRef, useState } from 'react';

/** The level gauge of the opening: its looping animation pauses while it is off screen. */
export default function OpLevel() {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) setPaused(!entry.isIntersecting); });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <div className={paused ? 'op-level is-paused' : 'op-level'} aria-hidden="true" ref={ref}>
      <span className="op-level__bubble" />
    </div>
  );
}
