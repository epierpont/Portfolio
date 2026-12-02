/**
 * Faint nautical-chart grid with a few depth contours. Decorative only.
 */
export function ChartBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_80%)]"
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMin slice" viewBox="0 0 1440 1000">
        <defs>
          <pattern id="chart-grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M60 0H0V60" fill="none" stroke="#243142" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="1440" height="1000" fill="url(#chart-grid)" opacity="0.45" />
        <g fill="none" stroke="#6cb6ff" strokeWidth="1" opacity="0.09">
          <path d="M-20 180 C 220 120, 380 260, 620 210 S 1020 90, 1460 170" />
          <path d="M-20 230 C 240 170, 400 320, 640 265 S 1040 150, 1460 225" />
          <path d="M-20 290 C 260 235, 430 385, 670 330 S 1060 215, 1460 290" strokeDasharray="4 6" />
          <path d="M-20 520 C 300 470, 520 620, 820 560 S 1200 470, 1460 540" />
          <path d="M-20 585 C 320 540, 540 690, 840 630 S 1220 545, 1460 610" />
          <path d="M1120 760 c 60 -40 170 -30 200 30 c 30 60 -40 110 -120 100 c -80 -10 -140 -90 -80 -130 z" />
          <path d="M1150 770 c 40 -24 110 -18 130 20 c 20 40 -26 70 -78 64 c -52 -6 -92 -58 -52 -84 z" />
        </g>
      </svg>
    </div>
  );
}
