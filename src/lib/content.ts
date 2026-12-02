import "server-only";

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { cacheLife } from "next/cache";

/**
 * MDX content loaders. Files live in /content/{work,notes}/*.mdx with YAML
 * frontmatter. Everything here is "use cache" so pages prerender at build.
 */

const CONTENT_DIR = path.join(process.cwd(), "content");

export type CaseStudyMeta = {
  slug: string;
  title: string;
  summary: string;
  /** Lower sorts first on the home page. */
  order: number;
  year?: string;
  role?: string;
  stack: string[];
  url?: string;
  /** Optional warning label, e.g. "paper trading / experimental". */
  label?: string;
};

export type NoteMeta = {
  slug: string;
  title: string;
  summary: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  draft?: boolean;
};

type Collection = "work" | "notes";

async function listSlugs(collection: Collection): Promise<string[]> {
  const files = await readdir(path.join(CONTENT_DIR, collection));
  return files.filter((f) => f.endsWith(".mdx")).map((f) => f.replace(/\.mdx$/, ""));
}

async function readSource(collection: Collection, slug: string) {
  // Slugs only ever come from listSlugs/generateStaticParams, but be strict anyway.
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  try {
    const raw = await readFile(path.join(CONTENT_DIR, collection, `${slug}.mdx`), "utf8");
    return matter(raw);
  } catch {
    return null;
  }
}

function toDateString(value: unknown): string {
  // YAML parses bare dates into Date objects.
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value ?? "");
}

export async function getCaseStudies(): Promise<CaseStudyMeta[]> {
  "use cache";
  cacheLife("max");
  const slugs = await listSlugs("work");
  const items = await Promise.all(slugs.map((slug) => getCaseStudy(slug)));
  return items
    .filter((i): i is NonNullable<typeof i> => i !== null)
    .map((i) => i.meta)
    .sort((a, b) => a.order - b.order);
}

export async function getCaseStudy(slug: string) {
  "use cache";
  cacheLife("max");
  const file = await readSource("work", slug);
  if (!file) return null;
  const d = file.data;
  const meta: CaseStudyMeta = {
    slug,
    title: String(d.title),
    summary: String(d.summary ?? ""),
    order: Number(d.order ?? 99),
    year: d.year ? String(d.year) : undefined,
    role: d.role ? String(d.role) : undefined,
    stack: Array.isArray(d.stack) ? d.stack.map(String) : [],
    url: d.url ? String(d.url) : undefined,
    label: d.label ? String(d.label) : undefined,
  };
  return { meta, body: file.content };
}

export async function getNotes(): Promise<NoteMeta[]> {
  "use cache";
  cacheLife("max");
  const slugs = await listSlugs("notes");
  const items = await Promise.all(slugs.map((slug) => getNote(slug)));
  return items
    .filter((i): i is NonNullable<typeof i> => i !== null && !i.meta.draft)
    .map((i) => i.meta)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getNote(slug: string) {
  "use cache";
  cacheLife("max");
  const file = await readSource("notes", slug);
  if (!file) return null;
  const d = file.data;
  const meta: NoteMeta = {
    slug,
    title: String(d.title),
    summary: String(d.summary ?? ""),
    date: toDateString(d.date),
    draft: Boolean(d.draft),
  };
  return { meta, body: file.content };
}
