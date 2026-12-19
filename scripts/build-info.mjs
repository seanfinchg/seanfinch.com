// Build info for the footer and /version.json: release version, commit, context, build time.
// Never fails the build: every git call is guarded, and missing values fall back to null.
//   version  exact release tag on HEAD; on a production build without one yet, the number
//            release.yml is about to tag (it runs on the same prod push, often after Netlify
//            starts); otherwise null.
//   commit   BUILD_COMMIT (Docker build arg), COMMIT_REF (Netlify) or git rev-parse HEAD.
//   context  BUILD_CONTEXT or Netlify's CONTEXT, mapped to production | preview | <branch> | local.
//   branch   BUILD_BRANCH (Docker build arg), BRANCH (Netlify) or the checked-out branch.
//   label    what the footer shows beside the commit: the branch on production (prod), else context.
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { nextVersion } from "./release-version.mjs";

const RELEASE_TAG = /^[0-9]{4}\.[0-9]{2}\.[1-9][0-9]*$/;

/**
 * @typedef {{ version: string | null, commit: string | null, context: string, branch: string | null, label: string, builtAt: string }} BuildInfo
 * @typedef {(args: string[]) => string | null} Git
 */

/** @type {Git} */
const runGit = (args) => {
  const result = spawnSync("git", args, {
    encoding: "utf8",
    timeout: 15_000,
    env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
  });
  return result.status === 0 ? result.stdout.trim() : null;
};

// Netlify CONTEXT -> the label shown beside the version. Production shows no label.
/**
 * @param {string | undefined} context
 * @param {string | null} branch
 */
export const contextLabel = (context, branch) => {
  if (context === "production") return "production";
  if (context === "deploy-preview") return "preview";
  if (context === "branch-deploy") return branch ?? "branch";
  return context || "local";
};

// The footer label: production names the branch it was built from, so a prod merge commit
// (titled "Merge pull request #N from .../stage" on GitHub) still reads as prod.
/**
 * @param {string} context
 * @param {string | null} branch
 */
export const stampLabel = (context, branch) =>
  context === "production" ? branch || "production" : context;

// Release tags pointing at `sha`, from `git ls-remote --tags` output ("<sha>\trefs/tags/<name>[^{}]").
/**
 * @param {string} lsRemote
 * @returns {{ name: string, sha: string }[]}
 */
export const parseRemoteTags = (lsRemote) =>
  lsRemote
    .split(/\r?\n/)
    .map((line) => {
      const [sha = "", ref = ""] = line.split("\t");
      return { sha, name: ref.replace(/^refs\/tags\//, "").replace(/\^\{\}$/, "") };
    })
    .filter((tag) => RELEASE_TAG.test(tag.name));

/**
 * @param {{ sha: string | null, production: boolean, tags: { name: string, sha: string }[], now: Date }} input
 */
export const resolveVersion = ({ sha, production, tags, now }) => {
  const exact = sha ? tags.find((tag) => tag.sha === sha) : undefined;
  if (exact) return exact.name;
  if (production)
    return nextVersion(
      now,
      tags.map((tag) => tag.name),
    );
  return null;
};

/**
 * @param {{ env?: NodeJS.ProcessEnv, git?: Git, now?: Date }} [options]
 * @returns {BuildInfo}
 */
export const getBuildInfo = ({ env = process.env, git = runGit, now = new Date() } = {}) => {
  const commit = env["BUILD_COMMIT"] || env["COMMIT_REF"] || git(["rev-parse", "HEAD"]) || null;
  const branch =
    env["BUILD_BRANCH"] || env["BRANCH"] || git(["rev-parse", "--abbrev-ref", "HEAD"]) || null;
  const context = contextLabel(env["BUILD_CONTEXT"] || env["CONTEXT"], branch);
  const pinned = env["BUILD_VERSION"];
  let version = pinned && RELEASE_TAG.test(pinned) ? pinned : null;
  if (!version) {
    // Remote tags first (Netlify's clone may not have them); local tags as a fallback.
    const remote = git(["ls-remote", "--tags", "origin"]);
    let tags = remote === null ? [] : parseRemoteTags(remote);
    if (remote === null) {
      const local = git(["tag", "--list"]) ?? "";
      const here = new Set((git(["tag", "--points-at", "HEAD"]) ?? "").split(/\r?\n/));
      tags = local
        .split(/\r?\n/)
        .filter((name) => RELEASE_TAG.test(name))
        .map((name) => ({ name, sha: here.has(name) && commit ? commit : "" }));
    }
    // No tags at all means git failed: don't guess a number.
    const production = context === "production" && tags.length > 0;
    version = resolveVersion({ sha: commit, production, tags, now });
  }
  const label = stampLabel(context, branch);
  return { version, commit, context, branch, label, builtAt: now.toISOString() };
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.stdout.write(`${JSON.stringify(getBuildInfo(), null, 2)}\n`);
}
