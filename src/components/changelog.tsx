import Link from "next/link";
import { experience, type ChangeType } from "@content/experience";

const badge: Record<ChangeType, string> = {
  added: "text-accent border-accent/40",
  shipped: "text-accent border-accent/40",
  changed: "text-accent-2 border-accent-2/40",
  migrated: "text-warn border-warn/40",
  fixed: "text-muted border-border",
};

export function Changelog() {
  return (
    <ol className="relative space-y-12 border-l border-border pl-6 sm:pl-8">
      {experience.map((release, i) => (
        <li key={release.version} className="relative">
          <span
            aria-hidden="true"
            className={`absolute top-1.5 -left-[calc(1.5rem+5px)] size-[9px] rounded-full border-2 sm:-left-[calc(2rem+5px)] ${
              i === 0 ? "border-accent bg-accent" : "border-border bg-bg"
            }`}
          />
          <article aria-labelledby={`rel-${release.version}`}>
            <header className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="rounded border border-accent-2/40 px-1.5 py-0.5 font-mono text-xs text-accent-2">
                {release.version}
              </span>
              <h3 id={`rel-${release.version}`} className="font-semibold text-white">
                {release.org}
              </h3>
              <p className="ml-auto font-mono text-xs text-muted">{release.period}</p>
            </header>
            <p className="mt-1.5 text-sm text-muted">
              {release.title}
              {release.location ? <> · {release.location}</> : null}
            </p>
            <ul className="mt-4 space-y-2.5">
              {release.changes.map((change) => (
                <li key={change.text} className="flex gap-3 text-[0.95rem] leading-relaxed">
                  <span
                    className={`mt-[3px] h-fit w-[9ch] shrink-0 rounded border px-1.5 text-center font-mono text-[11px] leading-5 ${badge[change.type]}`}
                  >
                    {change.type}
                  </span>
                  <span>{change.text}</span>
                </li>
              ))}
            </ul>
            {release.caseStudy ? (
              <Link
                href={`/work/${release.caseStudy}`}
                className="mt-4 inline-block font-mono text-xs text-accent-2 hover:underline"
              >
                → case study<span className="sr-only">: {release.org}</span>
              </Link>
            ) : null}
          </article>
        </li>
      ))}
    </ol>
  );
}
