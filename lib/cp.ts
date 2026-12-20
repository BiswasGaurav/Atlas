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
  live: boolean;
};

const DAY = 86400;
/** Fresh options per request: the timeout signal starts counting when it is created. */
const opts = () => ({ next: { revalidate: DAY }, signal: AbortSignal.timeout(8000) });

/** Handle is the last part of the profile URL, e.g. .../profile/OneBased */
const handleOf = (href: string) => href.replace(/\/+$/, "").split("/").pop()!;

const cap = (s: string) => s.replace(/\b\w/g, (c) => c.toUpperCase());

async function codeforces(handle: string) {
  const [info, rating] = await Promise.all([
    fetch(`https://codeforces.com/api/user.info?handles=${handle}`, opts()).then((r) => r.json()),
    fetch(`https://codeforces.com/api/user.rating?handle=${handle}`, opts()).then((r) => r.json()),
  ]);
  if (info.status !== "OK" || rating.status !== "OK") throw new Error("codeforces");
  const u = info.result[0];
  return {
    rank: cap(u.maxRank),
    rating: String(u.maxRating),
    note: "peak",
    history: rating.result.map((c: { newRating: number }) => c.newRating),
  };
}

async function leetcode(handle: string) {
  const query = `query($u: String!) {
    userContestRanking(username: $u) { rating topPercentage badge { name } }
    userContestRankingHistory(username: $u) { attended rating }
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
  return { rank: `${stars}★`, rating: String(max), note: "max", history };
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
