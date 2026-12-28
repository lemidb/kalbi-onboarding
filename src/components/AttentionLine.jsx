const STEADY = "M0 12H120";

/* A calm mind is a straight line; `sway` (0 to 14) is how far it wanders. */
export default function AttentionLine({ sway }) {
  const up = 12 - sway;
  const down = 12 + sway;
  const d =
    sway === undefined
      ? STEADY
      : `M0 12 C10 ${up} 20 ${up} 30 12 S50 ${down} 60 12 S80 ${up} 90 12 S110 ${down} 120 12`;

  return (
    <svg className="attention-line" viewBox="0 0 120 24" preserveAspectRatio="none" aria-hidden="true">
      <path d={d} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
