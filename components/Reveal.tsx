"use client";

import { useEffect, useRef } from "react";

/** Fades/slides its content in when scrolled into view. */
export default function Reveal({
  children, delay = 0, as: Tag = "div", className = "",
}: {
  children: React.ReactNode; delay?: number; as?: React.ElementType; className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } },
      { rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ "--d": `${delay}ms` } as React.CSSProperties}>
      {children}
    </Tag>
  );
}
