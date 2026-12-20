---
title: Why my chaos simulator has no randomness in it
date: 2026-12-20
summary: Real outages feel random. The tool I built to rehearse them is deliberately not, and that one decision is what makes it useful.
---

When you build a tool that simulates outages, the obvious move is to add randomness. Real failures are messy, so why not roll some dice: a 5% chance the cache dies, a random spike in latency, a coin flip on whether a retry succeeds?

For [ChaosArchitect](/work/chaos-architect) I went the other way. The same architecture and the same failure always play out in exactly the same way. Here's why, and how.

## The whole point is comparison

The workflow ChaosArchitect is built for goes like this:

1. Break something and watch the failure spread.
2. Apply a fix: a circuit breaker, a fallback, a replica.
3. Run the exact same failure again.
4. Compare.

Step 4 only means something if step 3 is truly the same experiment. With randomness in the engine, a better result might be your fix working, or it might just be a luckier roll. You'd need to run each scenario hundreds of times and compare averages to tell the difference, and nobody does that when they're sketching an architecture.

With a deterministic engine, the difference between two runs is caused by the one thing you changed. Nothing else.

## Discrete ticks, one rule

The system is a graph: services are nodes, calls are edges. Time moves in discrete ticks, and there is exactly one rule that makes everything reproducible:

> Tick n+1 is computed only from tick n. Never from a half-updated tick n+1.

It sounds obvious, but it's the easiest rule to break. If you update nodes in place, a node processed later in the loop sees its neighbours' _new_ state while earlier nodes saw the _old_ one. The result then depends on the order you happen to loop over the nodes, which is randomness sneaking back in through the side door.

So every tick builds a fresh state from the previous one. A simplified sketch of the idea, not the real code:

```python
def step(prev, graph):
    """Compute the next tick. Reads only `prev`, never the state being built."""
    nxt = {}
    for name in graph.nodes:
        load = prev[name].base_load
        for caller in graph.predecessors(name):
            if prev[caller].retrying:
                load *= RETRY_AMPLIFICATION
        nxt[name] = prev[name].with_load(load)
    return nxt
```

## Realism comes from rules, not dice

Taking out the randomness doesn't make the simulation boring. The messiness of real outages mostly isn't random anyway. It comes from feedback loops:

- **Load spills over.** When a node dies, its traffic doesn't disappear. It lands on its neighbours.
- **Retries amplify.** A struggling service gets hit by callers retrying, which makes it struggle more.
- **Caches protect, until they don't.** Lose the cache and every request it used to absorb goes straight to the database. That's a cache stampede.

Each of these is a simple, deterministic rule. Chain a few together over eight ticks and you get cascades that look chaotic but can be replayed exactly.

## Even the AI part has a fallback

ChaosArchitect has a red-team agent that writes attack chains against your design. It uses an LLM when one is available, and LLMs are not deterministic. So the agent falls back to deterministic offline synthesis when there's no model to call. The demo always works, even without an API key, and the core engine never depends on a model's mood.

## What I took away

Determinism also pays off in testing: when the same input always gives the same output, tests can check exact results instead of "roughly right most of the time".

More generally: when a tool exists to compare before and after, every source of variation you don't control is noise you'll later have to explain. Take it out first.

You can try a tiny version of the engine on the [ChaosArchitect page](/work/chaos-architect). Kill the cache, then turn on circuit breakers and run the same outage again.
