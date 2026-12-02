import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Mdx } from "@/components/mdx";
import { getNote, getNotes } from "@/lib/content";

export async function generateStaticParams() {
  const notes = await getNotes();
  // Cache Components needs at least one param to validate the route.
  if (notes.length === 0) return [{ slug: "__placeholder__" }];
  return notes.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps<"/notes/[slug]">): Promise<Metadata> {
  const note = await getNote((await params).slug);
  if (!note || note.meta.draft) return {};
  const { title, summary, slug, date } = note.meta;
  return {
    title,
    description: summary,
    alternates: { canonical: `/notes/${slug}` },
    openGraph: { type: "article", title, description: summary, url: `/notes/${slug}`, publishedTime: date },
  };
}

export default async function NotePage({ params }: PageProps<"/notes/[slug]">) {
  const note = await getNote((await params).slug);
  if (!note || note.meta.draft) notFound();
  const { meta, body } = note;

  return (
    <article className="mx-auto max-w-read px-5 pt-12 sm:pt-16">
      <Link href="/notes" className="font-mono text-xs text-muted hover:text-text">
        ← notes
      </Link>
      <header className="mt-6 border-b border-border pb-8">
        <time dateTime={meta.date} className="font-mono text-xs text-muted">
          {meta.date}
        </time>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{meta.title}</h1>
        <p className="mt-3 text-lg leading-relaxed text-muted">{meta.summary}</p>
      </header>
      <div className="mt-8">
        <Mdx source={body} />
      </div>
    </article>
  );
}
