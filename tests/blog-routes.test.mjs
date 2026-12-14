import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

const dist = new URL("../dist/", import.meta.url);

test("the build generates blog pages only for published posts", (t) => {
  if (!existsSync(dist)) return t.skip("Run pnpm build first");

  const archive = JSON.parse(
    readFileSync(new URL("search-index.json", dist), "utf8"),
  );
  const published = archive
    .map(({ url }) => new URL(url).pathname)
    .filter((path) => path.startsWith("/blog/"));
  const pages = readdirSync(new URL("blog/", dist), { recursive: true })
    .filter((path) => path.endsWith("/index.html"))
    .map((path) => `/blog/${path.replace(/index\.html$/, "")}`);

  assert.deepEqual(pages.sort(), published.sort());
});
