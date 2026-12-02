import { siteConfig } from "@config";

export function StatusBadge() {
  const { available, availableText, unavailableText } = siteConfig.availability;
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs ${
        available ? "border-accent/40 bg-accent/10 text-accent" : "border-warn/40 bg-warn/10 text-warn"
      }`}
    >
      <span aria-hidden="true" className="relative flex size-2">
        {available ? (
          <span className="absolute inline-flex size-full rounded-full bg-accent opacity-70 motion-safe:animate-ping" />
        ) : null}
        <span className={`relative inline-flex size-2 rounded-full ${available ? "bg-accent" : "bg-warn"}`} />
      </span>
      {available ? availableText : unavailableText}
    </p>
  );
}
