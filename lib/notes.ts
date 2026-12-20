import fs from "node:fs";
import path from "node:path";

/**
 * Notes (short articles) live in content/notes/<slug>.md, one file per note.
 * Each file starts with a small header between --- lines:
 *
 *   ---
 *   title: Why my chaos simulator is deterministic
 *   date: 2026-12-20
 *   summary: One or two sentences shown in lists and link previews.
 *   ---
 *
 * The file name (without .md) becomes the URL: /notes/<slug>.
 * Set `draft: true` in the header to hide a note while you're still writing it.
 */

export type Note = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  body: string;
  minutes: number;
};

const DIR = path.join(process.cwd(), "content", "notes");

function parse(file: string): Note | null {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8").replace(/\r\n/g, "\n");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(`content/notes/${file} is missing its --- header`);
  const meta: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  if (meta.draft === "true") return null;
  for (const key of ["title", "date", "summary"]) {
    if (!meta[key]) throw new Error(`content/notes/${file} needs a "${key}:" line in its header`);
  }
  const body = m[2].trim();
  const words = body.split(/\s+/).length;
  return {
    slug: file.replace(/\.md$/, ""),
    title: meta.title,
    date: meta.date,
    summary: meta.summary,
    body,
    minutes: Math.max(1, Math.round(words / 220)),
  };
}

/** All published notes, newest first. */
export function getNotes(): Note[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map(parse)
    .filter((n): n is Note => n !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getNote(slug: string): Note | undefined {
  return getNotes().find((n) => n.slug === slug);
}

/** "2026-12-20" -> "20 Dec 2026" */
export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  });
}
