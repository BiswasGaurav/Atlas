"use client";

import { useEffect, useState } from "react";
import Reveal from "./Reveal";

/**
 * "Pull the plug": a pocket-sized version of ChaosArchitect.
 * Click a service to kill it, then watch the failure spread tick by tick.
 * Every tick depends only on the one before it, so the same click always
 * plays out the same way, and turning on circuit breakers lets you compare.
 */

type Status = "ok" | "slow" | "down";
type Id = "gateway" | "auth" | "orders" | "search" | "db" | "payments" | "cache";
type State = Record<Id, Status>;

/** hard: the caller can't work without it. soft: the caller limps along. */
const NODES: { id: Id; label: string; x: number; y: number; hard: Id[]; soft: Id[] }[] = [
  { id: "gateway", label: "Gateway", x: 190, y: 190, hard: ["auth"], soft: ["orders", "search"] },
  { id: "auth", label: "Auth", x: 360, y: 80, hard: ["db"], soft: [] },
  { id: "orders", label: "Orders", x: 360, y: 190, hard: ["db", "payments"], soft: [] },
  { id: "search", label: "Search", x: 360, y: 300, hard: [], soft: ["cache"] },
  { id: "db", label: "Database", x: 540, y: 120, hard: [], soft: [] },
  { id: "payments", label: "Payments", x: 540, y: 220, hard: [], soft: [] },
  { id: "cache", label: "Cache", x: 540, y: 310, hard: [], soft: [] },
];
const H = 40;

/** Left-to-right map for wide screens, top-to-bottom for phones (same graph, readable text). */
type Layout = { viewBox: string; w: number; users: { x: number; y: number }; at: Partial<Record<Id, { x: number; y: number }>>; vertical: boolean };
const WIDE: Layout = { viewBox: "0 40 620 310", w: 104, users: { x: 50, y: 190 }, at: {}, vertical: false };
const TALL: Layout = {
  viewBox: "0 0 340 420", w: 96, users: { x: 170, y: 34 }, vertical: true,
  at: {
    gateway: { x: 170, y: 120 },
    auth: { x: 60, y: 240 }, orders: { x: 170, y: 240 }, search: { x: 280, y: 240 },
    db: { x: 60, y: 370 }, payments: { x: 170, y: 370 }, cache: { x: 280, y: 370 },
  },
};
const MAX_TICKS = 8;

const fresh = (): State => ({ gateway: "ok", auth: "ok", orders: "ok", search: "ok", db: "ok", payments: "ok", cache: "ok" });
const name = (id: Id) => NODES.find((n) => n.id === id)!.label;

/** One tick of the simulation. Pure: same input, same output. */
function step(prev: State, killed: Set<Id>, breakers: boolean): { next: State; log: string[] } {
  const next = { ...prev };
  const log: string[] = [];

  for (const n of NODES) {
    if (killed.has(n.id)) { next[n.id] = "down"; continue; }
    let s: Status = "ok";
    let why = "";

    // Cache stampede: every request that used to hit the cache now hits the database.
    if (n.id === "db" && prev.cache === "down") {
      s = prev.db === "ok" ? "slow" : "down";
      why = s === "slow" ? "Database load ×9, cache stampede" : "Database overloaded, down";
    } else {
      const hardDown = n.hard.find((d) => prev[d] === "down");
      const hardSlow = n.hard.find((d) => prev[d] === "slow");
      const softBad = n.soft.find((d) => prev[d] !== "ok");
      if (hardDown) {
        if (breakers) { s = "slow"; why = `${n.label} trips its breaker on ${name(hardDown)}, fails fast`; }
        else if (prev[n.id] === "ok") { s = "slow"; why = `${n.label} piling up timeouts on ${name(hardDown)}`; }
        else { s = "down"; why = `${n.label} out of threads, down`; }
      } else if (hardSlow) { s = "slow"; why = `${n.label} slowed by ${name(hardSlow)}`; }
      else if (softBad) { s = "slow"; why = `${n.label} degraded without ${name(softBad)}`; }
    }

    next[n.id] = s;
    if (s !== prev[n.id] && why) log.push(why);
  }
  return { next, log };
}

/** Share of user requests that still succeed: account, orders and search pages. */
function successRate(s: State) {
  const v = (x: Status) => (x === "ok" ? 1 : x === "slow" ? 0.5 : 0);
  const front = Math.min(v(s.gateway), v(s.auth));
  const routes = [front, Math.min(front, v(s.orders)), Math.min(front, v(s.search))];
  return Math.round((routes.reduce((a, b) => a + b, 0) / routes.length) * 100);
}

export default function Cascade() {
  const [killed, setKilled] = useState<Set<Id>>(new Set());
  const [breakers, setBreakers] = useState(false);
  const [state, setState] = useState<State>(fresh);
  const [tick, setTick] = useState(0);
  const [log, setLog] = useState<{ t: number; text: string }[]>([]);
  const [running, setRunning] = useState(false);
  const [L, setL] = useState<Layout>(WIDE);

  useEffect(() => {
    const mq = matchMedia("(max-width: 600px)");
    const set = () => setL(mq.matches ? TALL : WIDE);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => {
      const { next, log: lines } = step(state, killed, breakers);
      const changed = NODES.some((n) => next[n.id] !== state[n.id]);
      if (!changed || tick >= MAX_TICKS) {
        setRunning(false);
        const r = successRate(state);
        setLog((l) => [...l, { t: tick, text: `Settled: ${r}% of requests still succeed${breakers ? " (breakers on)" : ""}` }]);
        return;
      }
      setState(next);
      setTick(tick + 1);
      setLog((l) => [...l, ...lines.map((text) => ({ t: tick + 1, text }))]);
    }, 750);
    return () => clearTimeout(id);
  }, [running, state, killed, breakers, tick]);

  const kill = (id: Id) => {
    if (killed.has(id)) return;
    const k = new Set(killed).add(id);
    setKilled(k);
    setState((s) => ({ ...s, [id]: "down" }));
    setLog((l) => [...l, { t: tick, text: `You pulled the plug on ${name(id)}` }]);
    setRunning(true);
  };

  /** Replay the same failures from a clean start, e.g. after toggling breakers. */
  const replay = (k: Set<Id>, b: boolean) => {
    const s = fresh();
    k.forEach((id) => (s[id] = "down"));
    setState(s);
    setTick(0);
    setLog(k.size ? [{ t: 0, text: `Replaying with breakers ${b ? "on" : "off"}` }] : []);
    setRunning(k.size > 0);
  };

  const toggleBreakers = () => { const b = !breakers; setBreakers(b); replay(killed, b); };
  const reset = () => { setKilled(new Set()); replay(new Set(), breakers); };

  const rate = successRate(state);
  const W = L.w;
  const pos = (id: Id) => L.at[id] ?? NODES.find((n) => n.id === id)!;
  const edges: { from: { x: number; y: number }; users?: boolean; to: Id; src: Status }[] = [
    { from: L.users, users: true, to: "gateway", src: "ok" },
    ...NODES.flatMap((n) => [...n.hard, ...n.soft].map((d) => ({ from: pos(n.id), to: d, src: state[n.id] }))),
  ];
  /** A smooth curve from the edge of one box to the edge of the next. */
  const curve = (e: (typeof edges)[number]) => {
    const t = pos(e.to);
    if (L.vertical) {
      const y1 = e.from.y + (e.users ? 24 : H / 2);
      const y2 = t.y - H / 2 - 6;
      const mid = (y1 + y2) / 2;
      return `M${e.from.x} ${y1} C${e.from.x} ${mid} ${t.x} ${mid} ${t.x} ${y2}`;
    }
    const x1 = e.from.x + (e.users ? 26 : W / 2);
    const x2 = t.x - W / 2 - 6;
    const mid = (x1 + x2) / 2;
    return `M${x1} ${e.from.y} C${mid} ${e.from.y} ${mid} ${t.y} ${x2} ${t.y}`;
  };

  return (
    <section className="cascade" aria-labelledby="cascade-title">
      <div className="cascade-text">
        <Reveal as="span" className="label">Try a tiny version</Reveal>
        <Reveal as="h2" className="cascade-title" delay={60}>
          <span id="cascade-title">Pull the <em>plug</em></span>
        </Reveal>
        <Reveal as="p" className="cascade-copy" delay={120}>
          The same idea, in miniature. Click any service to kill it and watch the failure spread, one tick at a
          time. Then switch on circuit breakers and replay the same outage to see how much survives.
        </Reveal>
        <Reveal className="cascade-controls" delay={180}>
          <button type="button" className={`cascade-toggle${breakers ? " on" : ""}`} aria-pressed={breakers} onClick={toggleBreakers}>
            <span className="cascade-switch" aria-hidden="true"><i /></span>Circuit breakers
          </button>
          <button type="button" className="cascade-reset" onClick={reset} disabled={killed.size === 0}>Reset</button>
        </Reveal>
      </div>

      <Reveal className="cascade-board" delay={100}>
        <div className="cascade-stats">
          <span className="label">Tick <b>t+{tick}</b></span>
          <span className="label">Requests succeeding <b className={rate < 100 ? "bad" : ""}>{rate}%</b></span>
        </div>

        <svg viewBox={L.viewBox} className="cascade-svg" role="group" aria-label="Service map. Choose a service to take it down.">
          <defs>
            <marker id="cz-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0 0 8 4 0 8z" fill="currentColor" />
            </marker>
          </defs>
          {edges.map((e, i) => {
            const dead = state[e.to] === "down" || e.src === "down";
            const slow = !dead && (state[e.to] === "slow" || e.src === "slow");
            return (
              <path
                key={i}
                d={curve(e)}
                className={`cz-edge${dead ? " dead" : slow ? " slow" : ""}`}
                markerEnd="url(#cz-arrow)"
              />
            );
          })}

          <g className="cz-users" transform={`translate(${L.users.x} ${L.users.y})`}>
            <circle r="24" />
            <text y="4">Users</text>
          </g>

          {NODES.map((n) => {
            const s = state[n.id];
            const { x, y } = pos(n.id);
            return (
              <g
                key={n.id}
                className={`cz-node ${s}`}
                transform={`translate(${x - W / 2} ${y - H / 2})`}
                role="button"
                tabIndex={0}
                aria-label={`${n.label}: ${s === "ok" ? "healthy" : s === "slow" ? "degraded" : "down"}. ${killed.has(n.id) ? "" : "Press to take it down."}`}
                onClick={() => kill(n.id)}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); kill(n.id); } }}
              >
                <rect width={W} height={H} rx="10" />
                <circle cx={L.vertical ? 13 : 16} cy={H / 2} r="3.5" className="cz-dot" />
                <text x={L.vertical ? 23 : 28} y={H / 2 + 4.5}>{n.label}</text>
              </g>
            );
          })}
        </svg>

        <ol className="cascade-log" aria-live="polite">
          {log.length === 0 && <li className="hint">Click a service to take it down</li>}
          {log.slice(-4).map((l, i) => (
            <li key={log.length - 4 + i}><span>t+{l.t}</span>{l.text}</li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
