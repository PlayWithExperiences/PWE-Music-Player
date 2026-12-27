import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("index.html wires Option A PWE Artifacts split topbar and matrix assets", () => {
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert.match(html, /<link\s+rel="stylesheet"\s+href="brand\/pwe-matrix\.css">/);
  assert.match(html, /<script\s+src="brand\/pwe-matrix\.js"\s+defer><\/script>/);
  assert.match(html, /class="brand pwe-subbrand pwe-subbrand-split"/);
  assert.match(html, /data-pwe-matrix-trigger="music"/);
  assert.match(html, /class="pwe-subbrand-parent">PWE<\/span>/);
  assert.match(html, /class="brand-sep pwe-subbrand-sep"/);
  assert.match(html, /class="pwe-subbrand-home"/);
  assert.match(html, /class="pwe-subbrand-name"/);
});

test("service worker APP_SHELL caches matrix assets and every listed file exists", () => {
  const sw = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
  const match = sw.match(/const APP_SHELL = \[([\s\S]*?)\];/);
  assert.ok(match, "APP_SHELL array must exist in sw.js");
  const entries = [...match[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);

  assert.ok(entries.includes("./brand/pwe-matrix.css"), "APP_SHELL must include brand/pwe-matrix.css");
  assert.ok(entries.includes("./brand/pwe-matrix.js"), "APP_SHELL must include brand/pwe-matrix.js");
  assert.ok(entries.includes("./brand/compact-on-dark.svg"), "APP_SHELL must include brand/compact-on-dark.svg");

  for (const entry of entries) {
    if (entry === "./") continue;
    const rel = entry.replace(/^\.\//, "");
    assert.equal(fs.existsSync(path.join(ROOT, rel)), true, `APP_SHELL entry missing on disk: ${rel}`);
  }
});
