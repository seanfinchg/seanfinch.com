import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, describe, it } from "node:test";
import sharp from "sharp";
import { photoBox } from "../src/lib/photo-box.ts";
import { photoDims } from "./photo-dims.mjs";

// Synthetic images only: a landscape cover and a portrait non-cover version in one stack.
/** @type {string} */
let dir;
const files = ["TEST_0001.webp", "TEST_0001_edit.webp"];

before(async () => {
  // Windows cannot delete the temp folder while sharp caches open file handles.
  sharp.cache(false);
  dir = mkdtempSync(join(tmpdir(), "photo-dims-"));
  const solid = (/** @type {number} */ width, /** @type {number} */ height) =>
    sharp({ create: { width, height, channels: 3, background: "#808080" } }).webp();
  await solid(60, 40).toFile(join(dir, files[0] ?? ""));
  await solid(30, 45).toFile(join(dir, files[1] ?? ""));
});

after(() => {
  rmSync(dir, { recursive: true, force: true });
});

describe("photoDims", () => {
  it("records dimensions for every file in a stack, not only the cover", async () => {
    assert.deepEqual(await photoDims(dir, files), [
      [60, 40],
      [30, 45],
    ]);
  });

  it("gives a non-cover photo a placeholder box", async () => {
    const [, nonCover] = await photoDims(dir, files);
    assert.deepEqual(photoBox(nonCover), {
      aspectRatio: "30 / 45",
      width: `min(100%, calc((100dvh - 9rem) * ${30 / 45}))`,
    });
  });
});

describe("photoBox", () => {
  it("returns nothing without usable dimensions", () => {
    assert.equal(photoBox(undefined), undefined);
    assert.equal(photoBox([0, 10]), undefined);
  });
});

describe("Photography lightbox", () => {
  const page = readFileSync(new URL("../src/pages/Photography.tsx", import.meta.url), "utf8");

  it("sizes every version from its own dimensions, not only the cover", () => {
    assert.match(page, /\.\.\.photoBox\(currentDims\)/);
    assert.doesNotMatch(page, /currentFile === coverFile\(currentStack\)/);
  });

  it("keeps the grid tile fade short", () => {
    assert.doesNotMatch(page, /duration-500/);
  });
});
