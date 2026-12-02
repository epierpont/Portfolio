import Link from "next/link";
import type { NoteMeta } from "@/lib/content";

export function NoteList({ notes }: { notes: NoteMeta[] }) {
  if (notes.length === 0) {
    return <p className="font-mono text-sm text-muted">no notes yet.</p>;
  }
  return (
    <ul className="divide-y divide-border/70">
      {notes.map((note) => (
        <li key={note.slug} className="py-4 first:pt-0">
          <Link href={`/notes/${note.slug}`} className="group grid gap-1 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
            <time dateTime={note.date} className="font-mono text-xs leading-6 text-muted">
              {note.date}
            </time>
            <span>
              <span className="font-medium text-white group-hover:text-accent">{note.title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">{note.summary}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
