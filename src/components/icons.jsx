// Inline SVG icons, stroke-based to match the app's Lucide-style set.
const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" };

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
export const Lock = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <rect x="4.5" y="8.5" width="11" height="8" rx="2" {...s} />
    <path d="M7 8.5V6.5a3 3 0 0 1 6 0v2" {...s} />
  </svg>
);
export const Target = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <circle cx="10" cy="10" r="7" {...s} /><circle cx="10" cy="10" r="3.4" {...s} /><circle cx="10" cy="10" r="0.6" {...s} />
  </svg>
);
export const Eye = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M2.5 10s2.7-4.5 7.5-4.5 7.5 4.5 7.5 4.5-2.7 4.5-7.5 4.5S2.5 10 2.5 10Z" {...s} strokeWidth="1.4" />
    <circle cx="10" cy="10" r="2" {...s} strokeWidth="1.4" />
  </svg>
);
export const Clock = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 5v5l3 2" {...s} /><circle cx="10" cy="10" r="7" {...s} /></svg>
);
export const Flame = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M10 2.5s4.5 3 4.5 7.5a4.5 4.5 0 0 1-9 0c0-1.3.5-2.3 1.2-3 .2 1 .9 1.6 1.6 1.6 1 0 1.4-1.1.9-2.4C8.3 5.8 9 3.8 10 2.5Z" {...s} />
  </svg>
);
export const Bolt = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M11 2 4 11h5l-1 7 7-9h-5l1-7Z" {...s} /></svg>
);
export const Layers = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="m10 3 7 3.5-7 3.5-7-3.5L10 3Z" {...s} /><path d="m3 10 7 3.5L17 10" {...s} /><path d="m3 13.5 7 3.5 7-3.5" {...s} />
  </svg>
);
export const Check = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4.5 10.5 3.5 3.5 7.5-8" {...s} strokeWidth="1.8" /></svg>
);
export const Sparkle = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5c.7 4 2.5 5.8 6.5 6.5-4 .7-5.8 2.5-6.5 6.5-.7-4-2.5-5.8-6.5-6.5 4-.7 5.8-2.5 6.5-6.5Z" {...s} /></svg>
);
export const Chrome = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <circle cx="10" cy="10" r="7.3" {...s} /><circle cx="10" cy="10" r="3" {...s} />
    <path d="M10 6.7h6.6M7.4 8.3 4.1 2.9M12 11.6 8.6 17.2" {...s} />
  </svg>
);
