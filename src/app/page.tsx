import Link from "next/link";
import { Changelog } from "@/components/changelog";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { NoteList } from "@/components/note-list";
import { SectionHeading } from "@/components/section-heading";
import { WorkCards } from "@/components/work-cards";
import { getCaseStudies, getNotes } from "@/lib/content";

export default async function Home() {
  const [work, notes] = await Promise.all([getCaseStudies(), getNotes()]);

  return (
    <div className="mx-auto max-w-read px-5">
      <Hero />

      <section aria-labelledby="changelog" className="mt-28">
        <SectionHeading id="changelog" index="01" title="changelog" command="git log --releases" />
        <Changelog />
      </section>

      <section aria-labelledby="work" className="mt-28">
        <SectionHeading id="work" index="02" title="work" command="ls ./case-studies" />
        <WorkCards items={work} />
      </section>

      <section aria-labelledby="notes" className="mt-28">
        <SectionHeading id="notes" index="03" title="notes" command="tail ./notes" />
        <NoteList notes={notes.slice(0, 3)} />
        <Link href="/notes" className="mt-6 inline-block font-mono text-xs text-accent-2 hover:underline">
          → all notes
        </Link>
      </section>

      <section aria-labelledby="contact" className="mt-28">
        <SectionHeading id="contact" index="04" title="contact" command="open ./contact" />
        <Contact />
      </section>
    </div>
  );
}
