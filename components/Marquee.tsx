"use client";

import { useEffect, useRef } from "react";

/** Endless ticker. Speeds up and follows the direction you scroll. */
export default function Marquee({ items }: { items: string[] }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current!;
    let x = 0, dir = -1, lastY = window.scrollY, raf = 0, boost = 0;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const loop = () => {
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      if (dy !== 0) dir = dy > 0 ? -1 : 1;
      boost += (Math.min(Math.abs(dy), 60) * 0.12 - boost) * 0.1;
      x += dir * (0.6 + boost);
      const half = el.scrollWidth / 2;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      el.style.transform = `translate3d(${x}px,0,0)`;
      raf = requestAnimationFrame(loop);
    };
    if (!reduce) raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const row = items.map((t, i) => (
    <span key={i} className="mq-item">{t}<span className="mq-sep" aria-hidden="true" /></span>
  ));

  return (
    <div className="marquee" aria-label={items.join(", ")}>
      <div ref={track} className="mq-track" aria-hidden="true">{row}{row}</div>
    </div>
  );
}
