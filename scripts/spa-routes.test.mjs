import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

// Every client route in src/App.tsx needs a 200 rewrite in public/_redirects, because the
// catch-all returns 404 so unknown URLs are hard 404s, not soft ones (issue #57).
const app = readFileSync(new URL("../src/App.tsx", import.meta.url), "utf8");
const redirects = readFileSync(new URL("../public/_redirects", import.meta.url), "utf8");

const routes = [...app.matchAll(/<Route path="([^"]+)"/g)]
  .map((m) => m[1] ?? "")
  .filter((p) => p !== "*" && p !== "/");

/** @type {{ from: string; to: string; status: string }[]} */
const rules = redirects
  .split("\n")
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith("#"))
  .map((line) => {
    const [from = "", to = "", status = ""] = line.split(/\s+/);
    return { from, to, status };
  });

describe("public/_redirects", () => {
  it("finds the routes in App.tsx", () => {
    assert.ok(routes.length > 5, `only found ${routes.length} routes`);
  });

  it("ends with a 404 catch-all", () => {
    assert.deepEqual(rules.at(-1), { from: "/*", to: "/index.html", status: "404" });
  });

  it("has a 200 rule for every client route", () => {
    // Route params (":diagramName") may use any name in _redirects.
    /** @param {string} p */
    const norm = (p) => p.replace(/:[^/]+/g, ":param");
    const ok = new Set(rules.filter((r) => r.status === "200").map((r) => norm(r.from)));
    const missing = routes.filter((r) => !ok.has(norm(r)));
    assert.deepEqual(missing, []);
  });
});
