import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { JSDOM } from "jsdom";

const dist = new URL("../dist/", import.meta.url);

test("only blog posts include the image viewer", (t) => {
  if (!existsSync(dist)) return t.skip("Run pnpm build first");

  for (const path of readdirSync(dist, { recursive: true })) {
    if (!path.endsWith("index.html")) continue;
    const { document } = new JSDOM(readFileSync(new URL(path, dist), "utf8"))
      .window;
    const isPost = path.startsWith("blog/") && path !== "blog/index.html";
    assert.equal(!!document.querySelector("#image-viewer"), isPost, path);
  }
});
