type Props = { id: string; index: string; title: string; command?: string };

/** Mono section heading: "02 / changelog" with an optional muted command line. */
export function SectionHeading({ id, index, title, command }: Props) {
  return (
    <header className="mb-8">
      <h2 id={id} className="font-mono text-sm font-medium tracking-wide text-text">
        <span className="text-muted">{index} /</span> {title}
      </h2>
      {command ? (
        <p aria-hidden="true" className="mt-1 font-mono text-xs text-muted">
          $ {command}
        </p>
      ) : null}
    </header>
  );
}
