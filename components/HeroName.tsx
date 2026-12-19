"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Giant name that fills the width. Each letter's weight reacts to the
 * cursor; when idle the letters breathe in a slow wave.
 */
export default function HeroName({ name }: { name: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [stacked, setStacked] = useState(false);
  const lines = stacked ? name.split(" ") : [name];

  // One line on wide screens, one word per line on narrow ones.
  useEffect(() => {
    const mq = matchMedia("(max-width: 720px)");
    const set = () => setStacked(mq.matches && name.includes(" "));
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, [name]);

  // Fit each line exactly to the container width.
  useEffect(() => {
    const box = wrap.current!;
    const fit = () => {
      const width = box.clientWidth;
      box.querySelectorAll<HTMLElement>(".hn-line").forEach((line) => {
        line.style.fontSize = "100px";
        line.classList.add("measure");
        const w = line.scrollWidth;
        line.classList.remove("measure");
        // Fill ~70% of the width on desktop; stacked words on phones get a bit more.
        const fill = width <= 720 ? 0.82 : 0.7;
        line.style.fontSize = `${(100 * width * fill) / w}px`;
      });
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    return () => ro.disconnect();
  }, [stacked]);

  // Weight animation.
  useEffect(() => {
    const box = wrap.current!;
    const letters = Array.from(box.querySelectorAll<HTMLElement>(".hn-l"));
    // Resting weight, and the boldest a letter gets right under the cursor.
    const BASE = 300;
    const MAX = 600;
    const current = letters.map(() => BASE);
    const FAR = -1e5;
    const mouse = { x: FAR, y: FAR };   // real cursor
    const glide = { x: FAR, y: FAR };   // smoothed cursor that trails behind
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();

    const onMove = (e: MouseEvent) => {
      if (glide.x === FAR) { glide.x = e.clientX; glide.y = e.clientY; }
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = (e: MouseEvent) => {
      if (!e.relatedTarget) { mouse.x = FAR; mouse.y = FAR; glide.x = FAR; glide.y = FAR; }
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseout", onLeave);

    const loop = (t: number) => {
      // Frame-rate independent easing (same feel on 60Hz and 120Hz screens).
      const dt = Math.min(t - last, 64) / 16.667;
      last = t;
      const follow = 1 - Math.pow(1 - 0.14, dt);
      const settle = 1 - Math.pow(1 - 0.09, dt);

      if (mouse.x !== FAR) {
        glide.x += (mouse.x - glide.x) * follow;
        glide.y += (mouse.y - glide.y) * follow;
      }

      const size = parseFloat(letters[0]?.parentElement?.parentElement?.style.fontSize || "200");
      const radius = Math.max(size * 1.15, 140);

      letters.forEach((el, i) => {
        let target = BASE;
        if (glide.x !== FAR) {
          const r = el.getBoundingClientRect();
          const d = Math.hypot(glide.x - (r.left + r.width / 2), glide.y - (r.top + r.height / 2));
          const k = Math.max(0, 1 - d / radius);
          const soft = k * k * (3 - 2 * k); // smoothstep: soft edge, no hard cut-off
          target = BASE + (MAX - BASE) * soft;
        }
        let next = current[i] + (target - current[i]) * settle;
        if (Math.abs(target - next) < 0.6) next = target; // land exactly, then stop updating
        if (Math.abs(next - current[i]) > 0.05) {
          current[i] = next;
          el.style.fontVariationSettings = `"wght" ${next.toFixed(1)}, "opsz" 144, "SOFT" 50`;
        }
      });

      // Gentle parallax as you scroll away.
      const y = window.scrollY;
      if (y < window.innerHeight * 1.2) box.style.transform = `translate3d(0, ${y * 0.25}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    if (!reduce) raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseout", onLeave);
    };
  }, [stacked]);

  let n = 0;
  return (
    <div ref={wrap} className="hero-name">
      <h1 aria-label={name}>
        {lines.map((line, li) => (
          <span key={li} className="hn-line" aria-hidden="true">
            {Array.from(line).map((ch, ci) => {
              const i = n++;
              return (
                <span key={ci} className="hn-mask">
                  <span className="hn-l" style={{ "--i": i } as React.CSSProperties}>
                    {ch === " " ? "\u00A0" : ch}
                  </span>
                </span>
              );
            })}
          </span>
        ))}
      </h1>
    </div>
  );
}
