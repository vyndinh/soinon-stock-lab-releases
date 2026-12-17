import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";

const guide = new URL("../../docs/user-guide/", import.meta.url);

test("current lessons and screenshots use stable paths", async () => {
  const index = await readFile(new URL("README.md", guide), "utf8");
  for (const chapter of ["getting-started", "first-paper-trade", "market", "paper", "ai-consent"]) {
    assert.ok(index.includes(`](${chapter}.md)`), `Missing ${chapter} from the guide`);
  }
  for (const name of await readdir(guide)) {
    if (!name.endsWith(".md")) continue;
    assert.doesNotMatch(name, /^rc\d+-/i);
    const text = await readFile(new URL(name, guide), "utf8");
    assert.doesNotMatch(text, /\]\(images\/rc\d+\//i, name);
  }
});

test("guide, archive and website links resolve locally", async () => {
  const documents = ["../../README.md", "../../site/index.html"];
  for (const name of await readdir(guide, { recursive: true })) {
    if (name.endsWith(".md")) documents.push(name);
  }
  const cache = new Map();
  function read(url) {
    if (!cache.has(url.href)) cache.set(url.href, readFile(url, "utf8"));
    return cache.get(url.href);
  }
  for (const name of documents) {
    const file = new URL(name, guide);
    const text = (await read(file)).replace(/^```[\s\S]*?^```/gm, "");
    const links = name.endsWith(".html")
      ? text.matchAll(/href="https:\/\/github\.com\/vyndinh\/soinon-stock-lab-releases\/blob\/main\/docs\/user-guide\/([^"]+)"/g)
      : text.matchAll(/\]\(([^)\s]+)\)/g);
    for (const [, link] of links) {
      const target = new URL(link, name.endsWith(".html") ? guide : file);
      if (target.protocol !== "file:") continue;
      const anchor = decodeURIComponent(target.hash.slice(1));
      target.hash = "";
      await access(target);
      if (!anchor) continue;
      const body = await read(target);
      const headings = [...body.matchAll(/^#+ (.+)$/gm)].map(([, title]) =>
        title.trim().toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, "").replaceAll(" ", "-"));
      assert.ok(headings.includes(anchor) || body.includes(`id="${anchor}"`), `${name} → ${link}`);
    }
  }
});
