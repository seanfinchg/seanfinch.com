import { test } from "node:test";
import assert from "node:assert/strict";
import {
  contextLabel,
  getBuildInfo,
  parseRemoteTags,
  resolveVersion,
  stampLabel,
} from "./build-info.mjs";

const NOW = new Date("2026-12-17T18:00:00Z");
const SHA = "a1b2c3d4e5f60718293a4b5c6d7e8f9012345678";

test("contextLabel maps Netlify contexts", () => {
  assert.equal(contextLabel("production", "prod"), "production");
  assert.equal(contextLabel("deploy-preview", "feat/x"), "preview");
  assert.equal(contextLabel("branch-deploy", "dev"), "dev");
  assert.equal(contextLabel(undefined, null), "local");
});

test("stampLabel names the branch on production, else the context", () => {
  assert.equal(stampLabel("production", "prod"), "prod");
  assert.equal(stampLabel("production", null), "production");
  assert.equal(stampLabel("preview", "feat/x"), "preview");
  assert.equal(stampLabel("dev", "dev"), "dev");
});

test("parseRemoteTags keeps release tags and peels annotated ones", () => {
  const out = [
    `${SHA}\trefs/tags/2026.12.2`,
    `ffff\trefs/tags/2026.12.3`,
    `${SHA}\trefs/tags/2026.12.3^{}`,
    `eeee\trefs/tags/v1.0`,
  ].join("\n");
  assert.deepEqual(
    parseRemoteTags(out).map((t) => t.name),
    ["2026.12.2", "2026.12.3", "2026.12.3"],
  );
});

test("resolveVersion prefers the exact tag, predicts on production, else null", () => {
  const tags = [
    { name: "2026.12.1", sha: "old" },
    { name: "2026.12.2", sha: SHA },
  ];
  assert.equal(resolveVersion({ sha: SHA, production: false, tags, now: NOW }), "2026.12.2");
  const untagged = [{ name: "2026.12.2", sha: "old" }];
  assert.equal(
    resolveVersion({ sha: SHA, production: true, tags: untagged, now: NOW }),
    "2026.12.3",
  );
  assert.equal(resolveVersion({ sha: SHA, production: false, tags: untagged, now: NOW }), null);
});

test("getBuildInfo doesn't guess a production version without tags", () => {
  const info = getBuildInfo({ env: { CONTEXT: "production" }, git: () => null, now: NOW });
  assert.equal(info.version, null);
});

test("getBuildInfo survives git being unavailable", () => {
  const info = getBuildInfo({ env: {}, git: () => null, now: NOW });
  assert.deepEqual(info, {
    version: null,
    commit: null,
    context: "local",
    branch: null,
    label: "local",
    builtAt: NOW.toISOString(),
  });
});

test("getBuildInfo uses Netlify and Docker env values", () => {
  const info = getBuildInfo({
    env: { COMMIT_REF: SHA, CONTEXT: "production", BRANCH: "prod", BUILD_VERSION: "2026.12.4" },
    git: () => null,
    now: NOW,
  });
  assert.equal(info.version, "2026.12.4");
  assert.equal(info.commit, SHA);
  assert.equal(info.context, "production");
  assert.equal(info.branch, "prod");
  assert.equal(info.label, "prod");
});

test("getBuildInfo prefers BUILD_BRANCH from a Docker build", () => {
  const info = getBuildInfo({
    env: { BUILD_COMMIT: SHA, BUILD_CONTEXT: "production", BUILD_BRANCH: "prod" },
    git: () => "master",
    now: NOW,
  });
  assert.equal(info.branch, "prod");
  assert.equal(info.label, "prod");
});
