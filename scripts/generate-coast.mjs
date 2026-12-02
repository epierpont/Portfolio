/**
 * Generates public/maine-coast.svg, the site background.
 *
 * Source: US Census 2023 cartographic boundary file (public domain).
 *   curl -LO https://www2.census.gov/geo/tiger/GENZ2023/shp/cb_2023_us_state_500k.zip
 *   unzip cb_2023_us_state_500k.zip -d /tmp/cb
 *   node scripts/generate-coast.mjs /tmp/cb [tolerance=1.0] [minLength=10]
 *
 * Only Maine's shoreline is stroked (islands included, the NH land border
 * cut out). No land fill: a near-background fill under the page's fade mask
 * shows visible banding.
 */
import { writeFileSync } from "node:fs";
import shapefile from "shapefile";

const [cbDir, tolArg, minArg] = process.argv.slice(2);
if (!cbDir) {
  console.error("usage: node scripts/generate-coast.mjs <dir with cb_2023_us_state_500k.shp> [tolerance] [minLength]");
  process.exit(1);
}
const out = new URL("../public/maine-coast.svg", import.meta.url);

const [LON0, LON1, LAT0, LAT1] = [-71.0, -66.8, 42.95, 45.2];
const C = Math.cos((44 * Math.PI) / 180), K = 380;
const W = Math.round((LON1 - LON0) * C * K), H = Math.round((LAT1 - LAT0) * K);
const TOL = Number(tolArg ?? 1.0);
const MIN_LEN = Number(minArg ?? 10);
const pad = 0.05;
const inBox = ([lon, lat]) => lon > LON0 - pad && lon < LON1 + pad && lat > LAT0 - pad && lat < LAT1 + pad;
const px = ([lon, lat]) => [(lon - LON0) * C * K, (LAT1 - lat) * K];

function dp(pts, tol) {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop(); const [ax, ay] = pts[a], [bx, by] = pts[b];
    const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy);
    let max = 0, idx = -1;
    for (let i = a + 1; i < b; i++) {
      // Closed rings start and end on the same point: fall back to point distance.
      const d = len ? Math.abs(dy * pts[i][0] - dx * pts[i][1] + bx * ay - by * ax) / len : Math.hypot(pts[i][0] - ax, pts[i][1] - ay);
      if (d > max) { max = d; idx = i; }
    }
    if (max > tol) { keep[idx] = 1; stack.push([a, idx], [idx, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
const length = (p) => p.reduce((s, q, i) => (i ? s + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0), 0);
const toD = (lines, close) => lines.map((p) => "M" + p.map(([x, y]) => `${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}`).join("L") + (close ? "Z" : "")).join("");

// Shoreline: Maine's cartographic-boundary polygons (clipped to the shore,
// islands included). Rings are split wherever they leave the box or follow
// the New Hampshire land border, so only shoreline gets stroked.
const isBorder = ([lon, lat]) => lon < -70.75 && lat > 43.0;
const coast = [];
const st = await shapefile.open(`${cbDir}/cb_2023_us_state_500k.shp`, `${cbDir}/cb_2023_us_state_500k.dbf`);
for (let r = await st.read(); !r.done; r = await st.read()) {
  const abbr = r.value.properties.STUSPS;
  if (abbr !== "ME") continue;
  const g = r.value.geometry; const polys = g.type === "Polygon" ? [g.coordinates] : g.coordinates;
  for (const poly of polys) for (const ring of poly) {
    if (!ring.some(inBox)) continue;
    let run = [];
    for (const c of ring) { if (inBox(c) && !isBorder(c)) run.push(px(c)); else { if (run.length > 1) coast.push(run); run = []; } }
    if (run.length > 1) coast.push(run);
  }
}
const coastS = coast.map((l) => dp(l, TOL)).filter((l) => length(l) > MIN_LEN);

const coastD = toD(coastS, false);
const [pX, pY] = px([-70.2553, 43.6591]).map((v) => v.toFixed(1));
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">
<!-- Coast of Maine. Generated from US Census 2023 cartographic boundary file cb_2023_us_state_500k (public domain). Built by scripts/generate-coast.mjs. -->
<defs><path id="c" d="${coastD}"/></defs>
<g fill="none" stroke="#6cb6ff" stroke-linejoin="round" stroke-linecap="round">
<use href="#c" transform="translate(9 8)" stroke-opacity=".09" stroke-dasharray="2 6"/>
<use href="#c" transform="translate(22 19)" stroke-opacity=".06" stroke-dasharray="1 8"/>
<use href="#c" stroke-opacity=".30" stroke-width="1"/>
</g>
<circle cx="${pX}" cy="${pY}" r="18" fill="#4fd1a5" fill-opacity=".12"/>
<circle cx="${pX}" cy="${pY}" r="10" fill="none" stroke="#4fd1a5" stroke-opacity=".8" stroke-width="1.5"/>
<circle cx="${pX}" cy="${pY}" r="4" fill="#4fd1a5"/>
</svg>
`;
writeFileSync(out, svg);
console.error({ W, H, lines: coastS.length, pts: coastS.reduce((s, l) => s + l.length, 0), kb: (svg.length / 1024).toFixed(1) });
