import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { photoAlignSchema } from "../src/data/schemas.ts";
import { beforeLayerBox, beforeLayerStyle, projectOriginalPoint } from "../src/lib/photo-align.ts";

// Synthetic geometry: a 6000x4000 original and crops of it.
const W = 6000;
const H = 4000;

/** @typedef {import("../src/lib/photo-align.ts").PhotoAlign} PhotoAlign */

/**
 * Where original pixel (px, py) sits in the edit, in pixels of a box `boxW` wide.
 * @param {PhotoAlign} align @param {number} px @param {number} py @param {number} boxW
 * @returns {[number, number]}
 */
function expected(align, px, py, boxW) {
  const { x, y, w, h, rotate = 0 } = align;
  const cw = w * W;
  const ch = h * H;
  const cx = (x + w / 2) * W;
  const cy = (y + h / 2) * H;
  const t = (-rotate * Math.PI) / 180;
  const dx = px - cx;
  const dy = py - cy;
  const k = boxW / cw;
  return [
    (cw / 2 + dx * Math.cos(t) - dy * Math.sin(t)) * k,
    (ch / 2 + dx * Math.sin(t) + dy * Math.cos(t)) * k,
  ];
}

/** @param {[number, number]} a @param {[number, number]} b @param {string} msg */
const close = (a, b, msg) => {
  assert.ok(
    Math.abs(a[0] - b[0]) < 1e-6 && Math.abs(a[1] - b[1]) < 1e-6,
    `${msg}: ${a.join(",")} vs ${b.join(",")}`,
  );
};

describe("photo-align", () => {
  it("leaves an uncropped edit as a plain overlay", () => {
    assert.deepEqual(beforeLayerStyle(undefined), {
      left: "0%",
      top: "0%",
      width: "100%",
      height: "100%",
    });
  });

  it("scales and offsets the original for a plain crop", () => {
    const b = beforeLayerBox({ x: 0.25, y: 0.1, w: 0.5, h: 0.8 });
    assert.equal(b.width, 200);
    assert.equal(b.height, 125);
    assert.equal(b.left, -50);
    assert.equal(b.top, -12.5);
    assert.equal(b.rotate, 0);
  });

  for (const align of /** @type {PhotoAlign[]} */ ([
    { x: 0.1, y: 0.05, w: 0.8, h: 0.8 },
    { x: 0.1443, y: 0.0953, w: 0.7975, h: 0.7975, rotate: -0.54 },
    { x: 0.2, y: 0, w: 0.6, h: 0.9, rotate: 3 },
  ])) {
    for (const boxW of [1280, 390]) {
      it(`lines features up at ${boxW}px for ${JSON.stringify(align)}`, () => {
        const boxH = (boxW * (align.h * H)) / (align.w * W);
        for (const [px, py] of /** @type {[number, number][]} */ ([
          [(align.x + align.w / 2) * W, (align.y + align.h / 2) * H],
          [1234, 2345],
          [5000, 700],
        ])) {
          close(
            projectOriginalPoint(align, px / W, py / H, boxW, boxH),
            expected(align, px, py, boxW),
            `pixel ${px},${py}`,
          );
        }
      });
    }
  }

  it("has a valid entry for every edit it names", () => {
    const db = photoAlignSchema.parse(
      JSON.parse(readFileSync(new URL("../src/data/photo-align.json", import.meta.url), "utf8")),
    );
    for (const [file, a] of Object.entries(db)) {
      assert.ok(existsSync(new URL(`../public/photography/${file}`, import.meta.url)), file);
      assert.ok(a.w > 0 && a.w <= 1.01 && a.h > 0 && a.h <= 1.01, `${file} size`);
      assert.ok(
        a.x >= -0.01 && a.y >= -0.01 && a.x + a.w <= 1.01 && a.y + a.h <= 1.01,
        `${file} bounds`,
      );
    }
  });
});
