import { cacheLife } from "next/cache";
import { compileMDX } from "next-mdx-remote/rsc";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Diagram } from "@/components/diagram";

function Callout({ children, tone = "info" }: { children: ReactNode; tone?: "info" | "warn" }) {
  const styles =
    tone === "warn" ? "border-warn/50 bg-warn/10 [&_strong]:text-warn" : "border-accent-2/40 bg-accent-2/5";
  return (
    <aside className={`rounded-md border px-4 py-3 text-[0.95rem] leading-relaxed [&>p]:m-0 ${styles}`}>
      {children}
    </aside>
  );
}

function A({ href = "", ...props }: ComponentProps<"a">) {
  if (href.startsWith("/")) return <Link href={href} {...props} />;
  return <a href={href} {...props} />;
}

const components = { Callout, Diagram, a: A };

/** Compiles and renders MDX on the server. Cached, so it runs at build time. */
export async function Mdx({ source }: { source: string }) {
  "use cache";
  cacheLife("max");
  // Content is first-party (it lives in this repo), so allow JS expressions in
  // props like <Diagram nodes={[...]} />. blockDangerousJS stays on.
  const { content } = await compileMDX({ source, components, options: { blockJS: false } });
  return <div className="prose">{content}</div>;
}
