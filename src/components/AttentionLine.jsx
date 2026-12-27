// The site's one recurring mark: attention as a line. Straight when steady, wavy when drifting
// (or, in the setup progress, when a step is still ahead).
const WAVE = "M0 12 C10 -2 20 -2 30 12 S50 26 60 12 S80 -2 90 12 S110 26 120 12";
const FLAT = "M0 12 C10 12 20 12 30 12 S50 12 60 12 S80 12 90 12 S110 12 120 12";

export default function AttentionLine({ wavy = false, className = "" }) {
  return (
    <svg
      className={`attention-line ${className}`}
      viewBox="0 0 120 24"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path style={{ d: `path("${wavy ? WAVE : FLAT}")` }} d={wavy ? WAVE : FLAT} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
