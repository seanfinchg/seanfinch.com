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
 *
 * An edit with perspective correction (Lightroom's Upright or Transform) is not a rectangle in the
 * original, so it gives `quad` instead: the edit's four corners (top-left, top-right, bottom-right,
 * bottom-left) as fractions of the original. The original is then warped onto the box with a
 * projective matrix, which needs the box size in pixels (see quadLayerStyle).
 */
export interface PhotoCrop {
  x: number;
  y: number;
  w: number;
  h: number;
  rotate?: number;
}

export interface PhotoQuad {
  /** Four [u, v] corners of the edit inside the original: top-left, top-right, bottom-right, bottom-left. */
  quad: number[][];
}

export type PhotoAlign = PhotoCrop | PhotoQuad;

export const isQuad = (align: PhotoAlign | undefined): align is PhotoQuad =>
  align !== undefined && "quad" in align;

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

const IDENTITY: PhotoCrop = { x: 0, y: 0, w: 1, h: 1 };

export function beforeLayerBox(align: PhotoCrop | undefined): LayerBox {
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

export function beforeLayerStyle(align: PhotoCrop | undefined): LayerStyle {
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
  if (isQuad(align))
    return applyHomography(quadHomography(align.quad, boxW, boxH), u * boxW, v * boxH);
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

/** Row-major 3x3 matrix: [x', y', w'] = M [x, y, 1], then divide by w'. */
type Mat3 = [number, number, number, number, number, number, number, number, number];

const corner = (quad: number[][], i: number): [number, number] => [
  quad[i]?.[0] ?? 0,
  quad[i]?.[1] ?? 0,
];

/** Maps the unit square (0,0) (1,0) (1,1) (0,1) onto four points (Heckbert's closed form). */
function squareToQuad(p: [number, number][]): Mat3 {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = p as [
    [number, number],
    [number, number],
    [number, number],
    [number, number],
  ];
  const dx3 = x0 - x1 + x2 - x3;
  const dy3 = y0 - y1 + y2 - y3;
  if (Math.abs(dx3) < 1e-12 && Math.abs(dy3) < 1e-12) {
    return [x1 - x0, x2 - x1, x0, y1 - y0, y2 - y1, y0, 0, 0, 1];
  }
  const dx1 = x1 - x2;
  const dx2 = x3 - x2;
  const dy1 = y1 - y2;
  const dy2 = y3 - y2;
  const det = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / det;
  const h = (dx1 * dy3 - dx3 * dy1) / det;
  return [x1 - x0 + g * x1, x3 - x0 + h * x3, x0, y1 - y0 + g * y1, y3 - y0 + h * y3, y0, g, h, 1];
}

function invert(m: Mat3): Mat3 {
  const [a, b, c, d, e, f, g, h, i] = m;
  const A = e * i - f * h;
  const B = f * g - d * i;
  const C = d * h - e * g;
  const det = a * A + b * B + c * C;
  return [
    A / det,
    (c * h - b * i) / det,
    (b * f - c * e) / det,
    B / det,
    (a * i - c * g) / det,
    (c * d - a * f) / det,
    C / det,
    (b * g - a * h) / det,
    (a * e - b * d) / det,
  ];
}

export function applyHomography(m: Mat3, x: number, y: number): [number, number] {
  const w = m[6] * x + m[7] * y + m[8];
  return [(m[0] * x + m[1] * y + m[2]) / w, (m[3] * x + m[4] * y + m[5]) / w];
}

/**
 * The projective map from the original layer (laid out at 0,0 and stretched to the box) to the
 * box, in pixels: it sends each quad corner to the matching corner of the box.
 */
export function quadHomography(quad: number[][], boxW: number, boxH: number): Mat3 {
  const src = squareToQuad(
    [0, 1, 2, 3].map((i) => {
      const [u, v] = corner(quad, i);
      return [u * boxW, v * boxH];
    }),
  );
  const inv = invert(src);
  // unit square -> box is a plain scale, so scale the rows of the inverse.
  return [
    inv[0] * boxW,
    inv[1] * boxW,
    inv[2] * boxW,
    inv[3] * boxH,
    inv[4] * boxH,
    inv[5] * boxH,
    inv[6],
    inv[7],
    inv[8],
  ];
}

/** Inline style for the original layer of a perspective-corrected edit, for a box in pixels. */
export function quadLayerStyle(quad: number[][], boxW: number, boxH: number): LayerStyle {
  const m = quadHomography(quad, boxW, boxH).map((v, _i, all) => v / (all[8] ?? 1));
  const [a, b, tx, c, d, ty, g, h] = m.map((v) => +v.toPrecision(10));
  return {
    left: "0%",
    top: "0%",
    width: "100%",
    height: "100%",
    transformOrigin: "0 0",
    // CSS matrix3d is column-major.
    transform: `matrix3d(${a}, ${c}, 0, ${g}, ${b}, ${d}, 0, ${h}, 0, 0, 1, 0, ${tx}, ${ty}, 0, 1)`,
  };
}
