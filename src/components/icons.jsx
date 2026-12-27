// Inline SVG icons, stroke-based to match the app's Lucide-style set.
const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" };

export const Windows = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path d="M2 2h7.4v7.4H2V2Zm8.6 0H18v7.4h-7.4V2ZM2 10.6h7.4V18H2v-7.4Zm8.6 0H18V18h-7.4v-7.4Z" />
  </svg>
);
export const Check = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4.5 10.5 3.5 3.5 7.5-8" {...s} strokeWidth="2.2" /></svg>
);
export const Send = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M17 3 9 11M17 3l-5 14-3-6-6-3 14-5Z" {...s} /></svg>
);
export const Play = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M6 3.5v13l11-6.500-11-6.500Z" /></svg>
);
