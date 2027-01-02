/**
 * Lines up the original under a cropped (and slightly rotated) edit in the before/after slider.
 *
 * src/data/photo-align.json gives, per edited file, where the edit's frame sits inside the
 * original: `x`, `y`, `w`, `h` are fractions of the original's width and height (the crop
 * rectangle before rotation, as in Lightroom), and `rotate` is how far that rectangle is turned,
 * in degrees clockwise. The values come from matching features between the two files locally.
 *
 * The slider box is the edit, so the original is laid out relative to it: scaled by 1/w and 1/h,
 * shifted so the crop's top-left lands on the box's top-left, then turned back by `rotate` about
 * the crop's centre. Everything is a percentage of the box, so it holds at any width.
 */
export interface PhotoAlign {
  x: number;
  y: number;
  w: number;
  h: number;
  rotate?: number;
}

/** The original layer's box, in percent of the slider box, and its rotation in degrees. */
export interface LayerBox {
  left: number;
  top: number;
  width: number;
  height: number;
  /** Rotation origin, in percent of the layer itself (the crop's centre). */
  originX: number;
  originY: number;
  rotate: number;
}

const IDENTITY: PhotoAlign = { x: 0, y: 0, w: 1, h: 1 };

export function beforeLayerBox(align: PhotoAlign | undefined): LayerBox {
  const { x, y, w, h, rotate = 0 } = align && align.w > 0 && align.h > 0 ? align : IDENTITY;
  return {
    left: (-x / w) * 100,
    top: (-y / h) * 100,
    width: 100 / w,
    height: 100 / h,
    originX: (x + w / 2) * 100,
    originY: (y + h / 2) * 100,
    rotate: rotate === 0 ? 0 : -rotate,
  };
}

/** Inline style for the original layer. */
export interface LayerStyle {
  left: string;
  top: string;
  width: string;
  height: string;
  transformOrigin?: string;
  transform?: string;
}

export function beforeLayerStyle(align: PhotoAlign | undefined): LayerStyle {
  const b = beforeLayerBox(align);
  const style: LayerStyle = {
    left: `${b.left}%`,
    top: `${b.top}%`,
    width: `${b.width}%`,
    height: `${b.height}%`,
  };
  if (b.rotate !== 0) {
    style.transformOrigin = `${b.originX}% ${b.originY}%`;
    style.transform = `rotate(${b.rotate}deg)`;
  }
  return style;
}

/**
 * Where a point of the original (u, v as fractions of the original) is drawn, in pixels inside a
 * slider box of `boxW` x `boxH`, following the same layout the browser applies to the style above.
 */
export function projectOriginalPoint(
  align: PhotoAlign | undefined,
  u: number,
  v: number,
  boxW: number,
  boxH: number,
): [number, number] {
  const b = beforeLayerBox(align);
  const lw = (b.width / 100) * boxW;
  const lh = (b.height / 100) * boxH;
  const lx = (b.left / 100) * boxW;
  const ly = (b.top / 100) * boxH;
  const ox = lx + (b.originX / 100) * lw;
  const oy = ly + (b.originY / 100) * lh;
  const px = lx + u * lw - ox;
  const py = ly + v * lh - oy;
  const t = (b.rotate * Math.PI) / 180;
  return [ox + px * Math.cos(t) - py * Math.sin(t), oy + px * Math.sin(t) + py * Math.cos(t)];
}
