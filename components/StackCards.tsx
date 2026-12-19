"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import type { Project } from "@/content/site";
import Media from "./Media";

/** Project cards that pin and stack on top of each other while scrolling. */
export default function StackCards({ projects }: { projects: Project[] }) {
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = Array.from(list.current!.querySelectorAll<HTMLElement>(".stack-item"));
    const cards = items.map((it) => it.querySelector<HTMLElement>(".card")!);
    let raf = 0;

    const loop = () => {
      items.forEach((item, i) => {
        const next = items[i + 1];
        if (!next) return;
        const top = parseFloat(getComputedStyle(item).top) || 0;
        const h = cards[i].offsetHeight;
        const dist = next.getBoundingClientRect().top - top;
        const p = Math.min(Math.max(1 - dist / h, 0), 1);
        cards[i].style.transform = `scale(${1 - p * 0.07})`;
        cards[i].style.setProperty("--dim", String(p * 0.65));
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div ref={list} className="stack">
      {projects.map((p, i) => (
        <div key={p.slug} className="stack-item" style={{ "--i": i } as React.CSSProperties}>
          <Link href={`/work/${p.slug}`} className="card" data-cursor="View">
            <div className="card-head">
              <span className="card-num">{String(i + 1).padStart(2, "0")}</span>
              <div className="card-titles">
                <h3 className="card-title">{p.title}</h3>
                <p className="card-summary">{p.summary}</p>
              </div>
              <span className="card-year">{p.year}</span>
            </div>
            <div className="card-media">
              <Media src={p.cover} focus={p.coverFocus} alt={p.title} tint={p.tint} label={p.title} sizes="(max-width: 1400px) 100vw, 1400px" />
            </div>
            <div className="card-foot">
              <ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
              <span className="card-cta">View project <span className="arrow">→</span></span>
            </div>
            <span className="card-dim" aria-hidden="true" />
          </Link>
        </div>
      ))}
    </div>
  );
}
