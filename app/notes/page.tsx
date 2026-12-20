import type { Metadata } from "next";
import Link from "next/link";
import { getNotes } from "@/lib/notes";
import Reveal from "@/components/Reveal";
import NoteList from "@/components/NoteList";

export const metadata: Metadata = {
  title: "Notes",
  description: "Short writing on engineering, reliability and competitive programming.",
};

export default function NotesPage() {
  const notes = getNotes();
  return (
    <section className="wrap notes-page">
      <Link href="/" className="back">← Home</Link>
      <Reveal as="h1" className="p-title">Notes</Reveal>
      <Reveal delay={100}>
        <p className="p-summary">Short writing on building reliable software, and what competitive programming taught me about it.</p>
      </Reveal>
      {notes.length > 0 ? <NoteList notes={notes} /> : <p className="notes-empty">Nothing here yet.</p>}
    </section>
  );
}
