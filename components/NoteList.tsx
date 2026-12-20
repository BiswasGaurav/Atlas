import Link from "next/link";
import { formatDate, type Note } from "@/lib/notes";
import Reveal from "./Reveal";

/** Rows of notes: date, title + summary, reading time. Used on the home page and /notes. */
export default function NoteList({ notes }: { notes: Note[] }) {
  return (
    <ul className="notes">
      {notes.map((n, i) => (
        <Reveal as="li" key={n.slug} delay={i * 80}>
          <Link href={`/notes/${n.slug}`} className="note-row" data-cursor="Read">
            <time className="note-date" dateTime={n.date}>{formatDate(n.date)}</time>
            <span className="note-main">
              <span className="note-title">{n.title}</span>
              <span className="note-summary">{n.summary}</span>
            </span>
            <span className="note-time">{n.minutes} min read <span className="arrow">→</span></span>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
