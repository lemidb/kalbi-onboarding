// Small inline SVG icons, stroke-based to match the app's Lucide-style set.
const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" };

export const ArrowRight = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" {...s} /></svg>
);
export const Windows = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path d="M2 4.1 8.2 3v6H2V4.1Zm7.2-1.3L18 1.5V9H9.2V2.8ZM2 10.2h6.2v6L2 15.1v-4.9Zm7.2 0H18v7.5l-8.8-1.3v-6.2Z" />
  </svg>
);
export const Download = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v9m0 0 3.2-3.2M10 12 6.8 8.8M4 14v2.5h12V14" {...s} /></svg>
);
export const Shield = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M10 2.3 16 4.5v4.7c0 3.6-2.4 6.7-6 8.5-3.6-1.8-6-4.9-6-8.5V4.5l6-2.2Z" {...s} strokeWidth="1.4" />
    <path d="m7.2 9.8 1.8 1.8 3.9-4" {...s} />
  </svg>
);
export const ShieldAlert = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M10 2.5 16 4.7v4.6c0 3.6-2.4 6.6-6 8.2-3.6-1.6-6-4.6-6-8.2V4.7l6-2.2Z" {...s} strokeWidth="1.4" />
    <path d="M10 7v3m0 2v.2" {...s} />
  </svg>
);
export const Target = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4.5h12v11H4zM7 8h6M7 11h4" {...s} strokeWidth="1.4" /></svg>
);
export const Eye = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M2.5 10s2.7-4.5 7.5-4.5 7.5 4.5 7.5 4.5-2.7 4.5-7.5 4.5S2.5 10 2.5 10Z" {...s} strokeWidth="1.4" />
    <circle cx="10" cy="10" r="2" {...s} strokeWidth="1.4" />
  </svg>
);
export const Clock = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v7l4 2M17 10a7 7 0 1 1-2-4.9" {...s} /></svg>
);
