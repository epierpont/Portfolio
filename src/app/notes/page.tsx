import type { Metadata } from "next";
import { NoteList } from "@/components/note-list";
import { getNotes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Notes",
  description: "Notes on building and running websites.",
  alternates: { canonical: "/notes" },
};

export default async function NotesIndex() {
  const notes = await getNotes();
  return (
    <div className="mx-auto max-w-read px-5 pt-12 sm:pt-16">
      <header className="mb-10">
        <h1 className="font-mono text-sm font-medium text-text">
          <span className="text-muted">~/</span>notes
        </h1>
        <p className="mt-2 text-muted">
          Notes on building and running websites.{" "}
          <a href="/notes/rss.xml" className="font-mono text-xs text-accent-2 hover:underline">
            rss
          </a>
        </p>
      </header>
      <NoteList notes={notes} />
    </div>
  );
}
