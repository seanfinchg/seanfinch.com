// Fails when the Node or pnpm pins disagree between files. Run by `pnpm run check:versions` and CI.
//   Node: mise.toml must match NODE_VERSION in netlify.toml and every `FROM node:` line in the
//         Dockerfile, for whichever of those files exist.
//   pnpm: mise.toml must match package.json "packageManager".
import { existsSync, readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
/** @param {string} file @returns {string} */
const read = (file) => readFileSync(new URL(file, root), "utf8");

/** @param {string} text @param {RegExp} pattern @param {string} what @returns {string} */
const match = (text, pattern, what) => {
  const found = pattern.exec(text)?.[1];
  if (found === undefined) throw new Error(`Could not find ${what}`);
  return found;
};

const mise = read("mise.toml");
const node = match(mise, /^node\s*=\s*"([^"]+)"/m, "node in mise.toml");
const pnpm = match(mise, /^pnpm\s*=\s*"([^"]+)"/m, "pnpm in mise.toml");

const pins = [
  {
    tool: "pnpm",
    mise: pnpm,
    other: match(read("package.json"), /"packageManager":\s*"pnpm@([^"]+)"/, "packageManager"),
    otherFile: "package.json packageManager",
  },
];
if (existsSync(new URL("netlify.toml", root))) {
  pins.push({
    tool: "node",
    mise: node,
    other: match(
      read("netlify.toml"),
      /^\s*NODE_VERSION\s*=\s*"([^"]+)"/m,
      "NODE_VERSION in netlify.toml",
    ),
    otherFile: "netlify.toml NODE_VERSION",
  });
}
if (existsSync(new URL("Dockerfile", root))) {
  const froms = [...read("Dockerfile").matchAll(/^FROM node:([^\s@-]+)/gm)].map((m) => m[1] ?? "");
  if (froms.length === 0) throw new Error("Could not find FROM node:<version> in Dockerfile");
  for (const other of froms)
    pins.push({ tool: "node", mise: node, other, otherFile: "Dockerfile FROM" });
}

const problems = pins
  .filter((pin) => pin.mise !== pin.other)
  .map(
    (pin) =>
      `${pin.tool}: mise.toml has ${pin.mise} but ${pin.otherFile} has ${pin.other}. Make them match in this PR.`,
  );

if (problems.length > 0) {
  process.stderr.write(`Version pins disagree:\n  ${problems.join("\n  ")}\n`);
  process.exit(1);
}
process.stdout.write(`Version pins agree: node ${node}, pnpm ${pnpm}\n`);
