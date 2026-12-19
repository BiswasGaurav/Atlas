"use client";

import { useEffect, useRef } from "react";

/** Words brighten one by one as the paragraph scrolls through view. */
export default function ScrollText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current!;
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>(".st-w"));
    let raf = 0;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(Math.max((vh * 0.9 - r.top) / (r.height + vh * 0.5), 0), 1);
      const lit = p * spans.length;
      spans.forEach((s, i) => {
        const o = Math.min(Math.max(lit - i, 0), 1);
        s.style.opacity = String(0.14 + o * 0.86);
      });
      raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <p ref={ref} className="statement">
      {words.map((w, i) => (
        <span key={i} className="st-w">{w} </span>
      ))}
    </p>
  );
}
