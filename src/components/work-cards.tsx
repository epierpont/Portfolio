import Link from "next/link";
import type { CaseStudyMeta } from "@/lib/content";

export function WorkCards({ items }: { items: CaseStudyMeta[] }) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.slug}>
          <Link
            href={`/work/${item.slug}`}
            className="group block rounded-lg border border-border bg-surface/70 p-5 transition-colors hover:border-accent/50 sm:p-6"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <h3 className="font-semibold text-white group-hover:text-accent">{item.title}</h3>
              {item.label ? <WarnLabel>{item.label}</WarnLabel> : null}
            </div>
            <p className="mt-2 leading-relaxed text-muted">{item.summary}</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <StackList stack={item.stack} />
              <span aria-hidden="true" className="font-mono text-xs text-accent-2">
                read →
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function StackList({ stack }: { stack: string[] }) {
  return (
    <ul aria-label="Stack" className="flex flex-wrap gap-1.5">
      {stack.map((s) => (
        <li key={s} className="rounded border border-border px-1.5 py-0.5 font-mono text-[11px] text-muted">
          {s}
        </li>
      ))}
    </ul>
  );
}

export function WarnLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded border border-warn/50 bg-warn/10 px-1.5 py-0.5 font-mono text-[11px] text-warn">
      {children}
    </span>
  );
}
