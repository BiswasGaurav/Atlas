import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import { formatDate, getNote, getNotes } from "@/lib/notes";
import Markdown from "@/components/Markdown";
import Reveal from "@/components/Reveal";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getNotes().map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const n = getNote(slug);
  if (!n) return {};
  return {
    title: n.title,
    description: n.summary,
    openGraph: { type: "article", title: n.title, description: n.summary, publishedTime: n.date, authors: [site.name] },
  };
}

export default async function NotePage({ params }: Props) {
  const { slug } = await params;
  const notes = getNotes();
  const index = notes.findIndex((n) => n.slug === slug);
  if (index === -1) notFound();
  const n = notes[index];
  const next = notes[(index + 1) % notes.length];

  return (
    <article>
      <header className="wrap note-head">
        <Link href="/notes" className="back">← All notes</Link>
        <Reveal as="h1" className="note-h1">{n.title}</Reveal>
        <Reveal delay={100} className="note-meta">
          <span className="label"><time dateTime={n.date}>{formatDate(n.date)}</time></span>
          <span className="label">{n.minutes} min read</span>
        </Reveal>
      </header>

      <Reveal className="wrap">
        <div className="prose">
          <Markdown source={n.body} />
        </div>
      </Reveal>

      {next.slug !== n.slug && (
        <Link href={`/notes/${next.slug}`} className="next" data-cursor="Read">
          <div className="wrap">
            <span className="label">Next note</span>
            <p className="next-title">{next.title} <span className="arrow">→</span></p>
          </div>
        </Link>
      )}
    </article>
  );
}
