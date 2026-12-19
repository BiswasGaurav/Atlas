"use client";

import { useEffect, useRef } from "react";

/** A glass pill that follows the mouse over elements with data-cursor="Label". */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = ref.current!;
    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      const hit = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      if (hit) {
        if (label.current) label.current.textContent = hit.dataset.cursor ?? "";
        el.classList.add("on");
      } else {
        el.classList.remove("on");
      }
    };
    const loop = () => {
      pos.x += (target.x - pos.x) * 0.18;
      pos.y += (target.y - pos.y) * 0.18;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={ref} className="cursor" aria-hidden="true">
      <span className="cursor-dot">
        <span className="cursor-label" ref={label} />
        <span className="cursor-arrow">
          <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12 12 4M5.5 4H12v6.5" />
          </svg>
        </span>
      </span>
    </div>
  );
}
