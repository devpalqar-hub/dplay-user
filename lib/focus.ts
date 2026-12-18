export type Focus = { x: number; y: number };

/**
 * Centre a zoomed image on a focus point (x/y are 0–1 within the frame), clamped so the
 * frame never shows empty space. Returns translate offsets in % of the frame for use with
 * `translate(x%, y%) scale(s)` and the default centre transform-origin.
 */
export function focusOffset(f: Focus, scale: number) {
  const lim = ((scale - 1) / 2) * 100;
  const clamp = (v: number) => Math.max(-lim, Math.min(lim, v));
  return { x: clamp(-scale * (f.x - 0.5) * 100), y: clamp(-scale * (f.y - 0.5) * 100) };
}

export function focusCss(f: Focus, scale: number) {
  if (scale <= 1) return undefined;
  const o = focusOffset(f, scale);
  return `translate(${o.x}%, ${o.y}%) scale(${scale})`;
}
