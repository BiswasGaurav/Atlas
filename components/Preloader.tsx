"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

/** Intro counter + curtain. Plays once per browser session. */
export default function Preloader() {
  const [gone, setGone] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (html.classList.contains("no-loader")) { setGone(true); return; }

    const duration = 1700;
    const start = performance.now();
    let raf = 0;
    const ease = (t: number) => 1 - Math.pow(1 - t, 3);

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const v = Math.round(ease(t) * 100);
      if (num.current) num.current.textContent = String(v).padStart(3, "0");
      if (bar.current) bar.current.style.transform = `scaleX(${ease(t)})`;
      if (t < 1) { raf = requestAnimationFrame(tick); return; }

      root.current?.classList.add("out");
      html.classList.remove("loading");
      html.classList.add("ready");
      try { sessionStorage.setItem("seen", "1"); } catch {}
      setTimeout(() => setGone(true), 1300);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (gone) return null;

  return (
    <div ref={root} className="loader" aria-hidden="true">
      <div className="loader-top">
        <span>{site.name}</span>
        <span>{site.role}</span>
      </div>
      <div className="loader-bottom">
        <span className="loader-bar"><span ref={bar} /></span>
        <span ref={num} className="loader-num">000</span>
      </div>
    </div>
  );
}
