type Node = { label: string; note?: string };

type Props = {
  title: string;
  nodes: Node[];
};

const W = 400;
const BOX_W = 344;
const BOX_H = 56;
const GAP = 34;
const X = (W - BOX_W) / 2;

/**
 * A simple top-to-bottom flow diagram rendered as inline SVG.
 * Vertical so it stays legible on a phone. Usage in MDX:
 *
 *   <Diagram title="..." nodes={[{ label: "SMS", note: "..." }, ...]} />
 */
export function Diagram({ title, nodes }: Props) {
  const height = nodes.length * BOX_H + (nodes.length - 1) * GAP + 2;
  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const description = nodes.map((n) => n.label).join(" → ");

  return (
    <figure className="my-8 rounded-lg border border-border bg-surface/70 px-4 py-6">
      <svg
        role="img"
        aria-labelledby={`${id}-title ${id}-desc`}
        viewBox={`0 0 ${W} ${height}`}
        className="mx-auto block h-auto w-full max-w-[400px]"
      >
        <title id={`${id}-title`}>{title}</title>
        <desc id={`${id}-desc`}>{description}</desc>
        <defs>
          <marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" fill="#6cb6ff" />
          </marker>
        </defs>
        {nodes.map((node, i) => {
          const y = 1 + i * (BOX_H + GAP);
          const last = i === nodes.length - 1;
          return (
            <g key={node.label}>
              <rect
                x={X}
                y={y}
                width={BOX_W}
                height={BOX_H}
                rx="6"
                fill="#0e141b"
                stroke={last ? "#4fd1a5" : "#243142"}
                strokeWidth="1.5"
              />
              <text
                x={W / 2}
                y={y + (node.note ? 23 : 33)}
                textAnchor="middle"
                fill="#d7dee7"
                style={{ fontFamily: "var(--font-mono)" }}
                fontSize="16"
              >
                {node.label}
              </text>
              {node.note ? (
                <text x={W / 2} y={y + 43} textAnchor="middle" fill="#8a98a8" style={{ fontFamily: "var(--font-sans)" }} fontSize="14">
                  {node.note}
                </text>
              ) : null}
              {!last ? (
                <line
                  x1={W / 2}
                  y1={y + BOX_H + 3}
                  x2={W / 2}
                  y2={y + BOX_H + GAP - 5}
                  stroke="#6cb6ff"
                  strokeWidth="1.5"
                  markerEnd={`url(#${id}-arrow)`}
                />
              ) : null}
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-4 text-center font-mono text-xs text-muted">{title}</figcaption>
    </figure>
  );
}
