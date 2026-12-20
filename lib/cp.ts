import { site } from "@/content/site";

/**
 * Live competitive programming stats.
 *
 * Runs on the server when the home page is built, and again at most once a day
 * after that (see `revalidate` in app/page.tsx). If a platform can't be reached,
 * the numbers typed in content/site.ts are shown instead, so the site never breaks.
 */

export type LiveProfile = (typeof site.profiles)[number] & {
  /** Rating after each rated contest, oldest first. Empty when offline. */
  history: number[];
  /** Distinct problems solved on this platform, when known. */
  solved?: number;
  live: boolean;
};

const DAY = 86400;
/** Fresh options per request: the timeout signal starts counting when it is created. */
const opts = () => ({ next: { revalidate: DAY }, signal: AbortSignal.timeout(8000) });

/** Handle is the last part of the profile URL, e.g. .../profile/OneBased */
const handleOf = (href: string) => href.replace(/\/+$/, "").split("/").pop()!;

const cap = (s: string) => s.replace(/\b\w/g, (c) => c.toUpperCase());

/** Codeforces allows about one API call every 2 seconds, so calls go one at a time with a retry. */
async function cf(path: string) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(`https://codeforces.com/api/${path}`, opts()).then((r) => r.json());
    if (res.status === "OK") return res.result;
    await new Promise((r) => setTimeout(r, 2100));
  }
  throw new Error("codeforces");
}

/** Every accepted problem, read in pages so each response stays small enough to cache. */
async function cfSolved(handle: string) {
  const PAGE = 2000;
  const solved = new Set<string>();
  for (let from = 1; ; from += PAGE) {
    const subs: { verdict?: string; problem: { contestId?: number; name: string; index: string } }[] =
      await cf(`user.status?handle=${handle}&from=${from}&count=${PAGE}`);
    for (const s of subs) if (s.verdict === "OK") solved.add(`${s.problem.contestId ?? s.problem.name}-${s.problem.index}`);
    if (subs.length < PAGE) return solved.size;
  }
}

async function codeforces(handle: string) {
  const u = (await cf(`user.info?handles=${handle}`))[0];
  const rating = await cf(`user.rating?handle=${handle}`);
  const solved = await cfSolved(handle);
  return {
    rank: cap(u.maxRank),
    rating: String(u.maxRating),
    note: "peak",
    history: rating.map((c: { newRating: number }) => c.newRating),
    solved,
  };
}

async function leetcode(handle: string) {
  const query = `query($u: String!) {
    userContestRanking(username: $u) { rating topPercentage badge { name } }
    userContestRankingHistory(username: $u) { attended rating }
    matchedUser(username: $u) { submitStatsGlobal { acSubmissionNum { difficulty count } } }
  }`;
  const res = await fetch("https://leetcode.com/graphql", {
    ...opts(),
    method: "POST",
    headers: { "Content-Type": "application/json", Referer: "https://leetcode.com" },
    body: JSON.stringify({ query, variables: { u: handle } }),
  }).then((r) => r.json());
  const r = res.data?.userContestRanking;
  if (!r) throw new Error("leetcode");
  return {
    rank: r.badge?.name ?? "Knight",
    rating: String(Math.round(r.rating)),
    note: `top ${r.topPercentage}%`,
    history: (res.data.userContestRankingHistory as { attended: boolean; rating: number }[])
      .filter((c) => c.attended)
      .map((c) => Math.round(c.rating)),
    solved: (res.data.matchedUser?.submitStatsGlobal.acSubmissionNum as { difficulty: string; count: number }[] | undefined)
      ?.find((d) => d.difficulty === "All")?.count,
  };
}

/** CodeChef has no public API, but the profile page embeds the full rating history. */
async function codechef(handle: string) {
  const html = await fetch(`https://www.codechef.com/users/${handle}`, {
    ...opts(),
    headers: { "User-Agent": "Mozilla/5.0 (portfolio build)" },
  }).then((r) => r.text());
  const m = html.match(/var all_rating = (\[[\s\S]*?\]);/);
  if (!m) throw new Error("codechef");
  const history = (JSON.parse(m[1]) as { rating: string }[]).map((c) => Number(c.rating));
  if (history.length === 0) throw new Error("codechef");
  const max = Math.max(...history);
  // CodeChef stars: 1★ below 1400, then one more star every 200 points up to 7★ at 2500.
  const stars = max >= 2500 ? 7 : max >= 2200 ? 6 : Math.max(1, Math.floor((max - 1000) / 200));
  const solved = html.match(/Total Problems Solved:\s*(\d+)/);
  return { rank: `${stars}★`, rating: String(max), note: "max", history, solved: solved ? Number(solved[1]) : undefined };
}

const sources: Record<string, (handle: string) => Promise<Partial<LiveProfile>>> = {
  Codeforces: codeforces,
  LeetCode: leetcode,
  CodeChef: codechef,
};

export async function getProfiles(): Promise<LiveProfile[]> {
  return Promise.all(
    site.profiles.map(async (p) => {
      const source = sources[p.platform];
      if (source) {
        try {
          return { ...p, ...(await source(handleOf(p.href))), live: true } as LiveProfile;
        } catch {
          // Fall through to the typed-in values below.
        }
      }
      return { ...p, history: [], live: false };
    })
  );
}

/**
 * Total problems solved across all platforms (plus `otherSolved`), rounded down to the hundred ("2,800+").
 * Uses the typed-in `problemsSolved` from site.ts unless every platform reported a count.
 */
export function totalSolved(profiles: LiveProfile[]): string {
  if (profiles.length === 0 || profiles.some((p) => p.solved === undefined)) return site.problemsSolved;
  const total =
    profiles.reduce((sum, p) => sum + (p.solved ?? 0), 0) +
    site.otherSolved.reduce((sum, o) => sum + o.solved, 0);
  return `${(Math.floor(total / 100) * 100).toLocaleString("en-US")}+`;
}
