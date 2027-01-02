import { resolve } from "node:path";
import sharp from "sharp";

/**
 * Pixel dimensions of every file in a photo stack, in the same order as `files`, read from
 * each file's header at build time. The lightbox uses them to size the image box before the
 * large file arrives, so the thumbnail placeholder shows at once for every photo in a stack,
 * not only the cover. Originals are already orientation-corrected by copy-exif.
 *
 * @param {string} photoDir folder holding the files
 * @param {readonly string[]} files file names in stack order
 * @returns {Promise<[number, number][]>} `[width, height]` per file
 */
export async function photoDims(photoDir, files) {
  return Promise.all(
    files.map(async (f) => {
      const { width, height } = await sharp(resolve(photoDir, f)).metadata();
      return /** @type {[number, number]} */ ([width, height]);
    }),
  );
}
