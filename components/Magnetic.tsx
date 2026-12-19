"use client";

import { useRef } from "react";

/** Pulls its child gently toward the cursor. */
export default function Magnetic({ children, strength = 0.35 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (e: React.MouseEvent) => {
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const leave = () => { ref.current!.style.transform = ""; };

  return (
    <div ref={ref} className="magnetic" onMouseMove={move} onMouseLeave={leave}>
      {children}
    </div>
  );
}
