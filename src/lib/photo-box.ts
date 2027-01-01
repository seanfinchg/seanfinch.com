/** Inline size for the lightbox image before it has loaded. */
export interface PhotoBox {
  aspectRatio: string;
  width: string;
}

/**
 * Sizes the lightbox image from its known pixel dimensions, so the box (and the thumbnail
 * placeholder painted as its background) shows immediately instead of collapsing to 0x0 while
 * the large file loads. Fits the same bounds as the loaded image: the available width and
 * `maxHeight` (the image's max-height class).
 */
export function photoBox(
  dims: readonly [number, number] | undefined,
  maxHeight = "100dvh - 9rem",
): PhotoBox | undefined {
  if (!dims) return undefined;
  const [w, h] = dims;
  if (!(w > 0 && h > 0)) return undefined;
  return { aspectRatio: `${w} / ${h}`, width: `min(100%, calc((${maxHeight}) * ${w / h}))` };
}
