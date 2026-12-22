/**
 * Small helpers shared by the interactive demos: SVG drawing, a seeded
 * random generator, the handful of statistics the demos need, and number
 * formatting. No dependencies — every demo stays vanilla JS.
 */

export const SVG_NS = 'http://www.w3.org/2000/svg';

export function el(tag: string, attrs: Record<string, string | number> = {}, text?: string) {
  const e = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  if (text !== undefined) e.textContent = text;
  return e;
}

/** Linear map from [d0, d1] to [r0, r1] */
export const scale = (d0: number, d1: number, r0: number, r1: number) => (v: number) =>
  r0 + ((v - d0) / (d1 - d0)) * (r1 - r0);

/** Re-render when the SVG's on-screen width changes; draws at that width so text stays legible on phones */
export function onWidth(svg: SVGSVGElement, height: number, render: (width: number) => void) {
  let last = 0;
  const run = () => {
    const w = Math.round(Math.min(680, Math.max(300, svg.clientWidth || 640)));
    if (w === last) return;
    last = w;
    svg.setAttribute('viewBox', `0 0 ${w} ${height}`);
    render(w);
  };
  new ResizeObserver(run).observe(svg);
  run();
  return () => render(last);
}

// Deterministic PRNG (mulberry32) + Box–Muller, so every reader sees the same data
export function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const gauss = (r: () => number) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());

export const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
/** Population standard deviation (divide by n), the same formula as Prometheus's stddev_over_time */
export const pstdev = (xs: number[]) => {
  const m = mean(xs);
  return Math.sqrt(xs.reduce((a, x) => a + (x - m) ** 2, 0) / xs.length);
};
export function median(xs: number[]) {
  const s = [...xs].sort((a, b) => a - b), h = s.length >> 1;
  return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2;
}
export const mad = (xs: number[]) => {
  const m = median(xs);
  return median(xs.map((x) => Math.abs(x - m)));
};

/** Standard normal CDF Φ(z), via Abramowitz & Stegun 7.1.26 (|error| < 1.5e-7) */
export function normalCdf(z: number) {
  const x = Math.abs(z) / Math.SQRT2, t = 1 / (1 + 0.3275911 * x);
  const erfc = t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-x * x);
  return z >= 0 ? 1 - erfc / 2 : erfc / 2;
}
export const normalPdf = (x: number, mu = 0, sd = 1) =>
  Math.exp(-0.5 * ((x - mu) / sd) ** 2) / (sd * Math.sqrt(2 * Math.PI));

export const fmtMs = (v: number) =>
  v >= 1000 ? `${(v / 1000).toFixed(v >= 10000 ? 1 : 2)} s` : `${v >= 100 ? Math.round(v) : v.toFixed(1)} ms`;

/** Percentages with enough digits to be honest at both ends (99.73%, 0.135%) */
export function fmtPct(p: number) {
  const v = p * 100;
  if (v >= 90) return `${v.toFixed(2)}%`;
  if (v >= 10) return `${v.toFixed(1)}%`;
  if (v >= 1) return `${v.toFixed(2)}%`;
  return `${v.toPrecision(3).replace(/0+$/, '').replace(/\.$/, '')}%`;
}

export const fmtNum = (v: number, digits = 1) => v.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits });

/** Round "up" to 1, 2 or 5 × 10^n, for axis maxima and tick steps */
export function niceStep(raw: number) {
  const p = 10 ** Math.floor(Math.log10(raw)), f = raw / p;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p;
}
