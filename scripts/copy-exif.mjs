import sharp from "sharp";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const SRC = "C:\\Users\\seanf\\Downloads\\Portfolio Pics";
// Resolved from this script so it keeps working if the repo moves.
const DEST = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "photography");

const srcFiles = fs.readdirSync(SRC);

let converted = 0;
let skipped = 0;
let failed = 0;

for (const file of srcFiles) {
  const ext = path.extname(file).toLowerCase();
  if (ext !== ".jpg" && ext !== ".jpeg") continue;

  const base = path.basename(file, path.extname(file));
  const srcPath = path.join(SRC, file);
  const destPath = path.join(DEST, base + ".webp");

  if (!fs.existsSync(destPath)) {
    console.log(`  SKIP (no matching webp): ${file}`);
    skipped++;
    continue;
  }

  try {
    await sharp(srcPath)
      .rotate() // Apply EXIF orientation to pixels, then strip orientation tag
      .webp({ quality: 85 })
      .withMetadata() // Keep all other EXIF (aperture, ISO, shutter, date, etc.)
      .toFile(destPath + ".tmp");

    fs.renameSync(destPath + ".tmp", destPath);
    console.log(`  OK: ${file} → ${base}.webp`);
    converted++;
  } catch (err) {
    console.error(`  FAIL: ${file} — ${err instanceof Error ? err.message : String(err)}`);
    if (fs.existsSync(destPath + ".tmp")) fs.unlinkSync(destPath + ".tmp");
    failed++;
  }
}

console.log(`\nDone: ${converted} converted, ${skipped} skipped, ${failed} failed`);

// .withMetadata() above preserves EVERY source tag, including camera/lens
// serials, Nikon MakerNotes (ShutterCount, PowerUpTime) and the Adobe XMP
// block (RawFileName, document UUIDs, editing OS). Sanitize before committing.
if (converted > 0) {
  console.log("");
  console.log("NEXT: run `pnpm run photos:sanitize` before committing.");
  console.log("      Strips identifying metadata; keeps camera/lens/exposure.");
}

// Spot-check: verify EXIF is readable in first output file
console.log("\n--- EXIF spot-check on first output file ---");
import exifr from "exifr";
const first = srcFiles.find(
  (f) => f.toLowerCase().endsWith(".jpg") || f.toLowerCase().endsWith(".jpeg"),
);
if (first) {
  const base = path.basename(first, path.extname(first));
  const check = path.join(DEST, base + ".webp");
  try {
    /** @type {unknown} */
    const data = await exifr.parse(check, {
      pick: ["Make", "Model", "FNumber", "ExposureTime", "ISO", "DateTimeOriginal", "FocalLength"],
    });
    if (typeof data === "object" && data !== null && Object.keys(data).length > 0) {
      console.log("EXIF found:", JSON.stringify(data, null, 2));
    } else {
      console.log("WARNING: No EXIF data found in output WebP — sharp may not be embedding it.");
    }
  } catch (e) {
    console.log("ERROR reading back EXIF:", e instanceof Error ? e.message : String(e));
  }
}
