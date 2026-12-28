/* Where a letter or a day lands when it drifts, as CSS variables. Rounded so the
   prerendered page and the browser always agree. */
export const drift = (i, { x, y, r, lift = 0, unit }) => ({
  "--x": `${(Math.sin(i * 2.4) * x).toFixed(3)}${unit}`,
  "--y": `${(Math.cos(i * 1.7) * y + lift).toFixed(3)}${unit}`,
  "--r": `${(Math.sin(i * 3.1) * r).toFixed(3)}deg`,
});
