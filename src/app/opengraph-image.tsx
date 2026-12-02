import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@config";
import { pipelineCommand, pipelineSteps } from "@/lib/pipeline";

export const alt = `${siteConfig.name}: deploy log, all steps ok, live`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const c = {
  bg: "#0e141b",
  surface: "#151d27",
  border: "#243142",
  text: "#d7dee7",
  muted: "#8a98a8",
  accent: "#4fd1a5",
  accent2: "#6cb6ff",
};

const [regular, bold] = await Promise.all([
  readFile(join(process.cwd(), "assets/jetbrains-mono-latin-400-normal.woff")),
  readFile(join(process.cwd(), "assets/jetbrains-mono-latin-700-normal.woff")),
]);

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "64px 80px",
          background: c.bg,
          backgroundImage: `linear-gradient(${c.border}55 1px, transparent 1px), linear-gradient(90deg, ${c.border}55 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
          fontFamily: "JetBrains Mono",
          color: c.text,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            border: `2px solid ${c.border}`,
            borderRadius: 14,
            background: c.surface,
            padding: "36px 40px",
            fontSize: 26,
            gap: 16,
          }}
        >
          <div style={{ display: "flex" }}>
            <span style={{ color: c.accent }}>$&nbsp;</span>
            <span>{pipelineCommand}</span>
          </div>
          {pipelineSteps.map((step, i) => {
            const live = i === pipelineSteps.length - 1;
            return (
              <div key={step.stage} style={{ display: "flex", alignItems: "center" }}>
                <svg width="34" height="14" viewBox="0 0 34 14">
                  <path d="M2 1 L12 7 L2 13 z" fill={c.accent2} />
                </svg>
                <span style={{ width: 140 }}>{step.stage}</span>
                <span style={{ color: c.muted, flex: 1 }}>{live ? step.text : step.text.split(":")[0]}</span>
                <span style={{ display: "flex", alignItems: "center", color: c.accent, fontWeight: live ? 700 : 400 }}>
                  {live ? (
                    <svg width="34" height="22" viewBox="0 0 34 22">
                      <path d="M3 11 L10 18 L24 3" fill="none" stroke={c.accent} strokeWidth="3.5" />
                    </svg>
                  ) : null}
                  {/* The latin font subset has no ✓ glyph; it's drawn above instead. */}
                  {step.status.replace("✓", "").trim()}
                </span>
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 48 }}>
          <span style={{ fontSize: 56, fontWeight: 700, color: "#fff" }}>{siteConfig.name}</span>
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 24,
              color: c.accent,
              border: `2px solid ${c.accent}66`,
              borderRadius: 999,
              padding: "8px 20px",
            }}
          >
            <span style={{ width: 14, height: 14, borderRadius: 999, background: c.accent }} />
            {siteConfig.availability.available ? siteConfig.availability.availableText : siteConfig.domain}
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "JetBrains Mono", data: regular, weight: 400, style: "normal" },
        { name: "JetBrains Mono", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
