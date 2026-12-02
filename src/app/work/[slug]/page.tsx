import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Mdx } from "@/components/mdx";
import { StackList, WarnLabel } from "@/components/work-cards";
import { getCaseStudies, getCaseStudy } from "@/lib/content";

export async function generateStaticParams() {
  const items = await getCaseStudies();
  return items.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const study = await getCaseStudy((await params).slug);
  if (!study) return {};
  const { title, summary, slug } = study.meta;
  return {
    title,
    description: summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { type: "article", title, description: summary, url: `/work/${slug}` },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const study = await getCaseStudy((await params).slug);
  if (!study) notFound();
  const { meta, body } = study;

  return (
    <article className="mx-auto max-w-read px-5 pt-12 sm:pt-16">
      <Link href="/#work" className="font-mono text-xs text-muted hover:text-text">
        ← work
      </Link>
      <header className="mt-6 border-b border-border pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{meta.title}</h1>
          {meta.label ? <WarnLabel>{meta.label}</WarnLabel> : null}
        </div>
        <p className="mt-3 text-lg leading-relaxed text-muted">{meta.summary}</p>
        <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 font-mono text-xs">
          {meta.role ? (
            <>
              <dt className="text-muted">role</dt>
              <dd>{meta.role}</dd>
            </>
          ) : null}
          {meta.year ? (
            <>
              <dt className="text-muted">year</dt>
              <dd>{meta.year}</dd>
            </>
          ) : null}
          {meta.url ? (
            <>
              <dt className="text-muted">live</dt>
              <dd>
                <a href={meta.url} className="text-accent-2 hover:underline">
                  {meta.url.replace(/^https?:\/\//, "")}
                </a>
              </dd>
            </>
          ) : null}
          <dt className="pt-0.5 text-muted">stack</dt>
          <dd>
            <StackList stack={meta.stack} />
          </dd>
        </dl>
      </header>
      <div className="mt-8">
        <Mdx source={body} />
      </div>
    </article>
  );
}
