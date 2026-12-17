import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("each illustrative tab controls one labelled desktop and mobile sample", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  const tabs = [...html.matchAll(/<button [^>]*data-preview-tab="([^"]+)"[^>]*>/g)];
  const panels = [...html.matchAll(/<pre [^>]*data-preview-panel="([^"]+)"[^>]*>(.*?)<\/pre>/gs)];
  assert.equal(tabs.length, 6);
  assert.equal(new Set(tabs.map(([, key]) => key)).size, tabs.length);
  assert.deepEqual(panels.map(([, key]) => key), tabs.map(([, key]) => key));
  for (const [i, [tab, key]] of tabs.entries()) {
    const [panel, , body] = panels[i];
    assert.ok(tab.includes(`id="tab-${key}"`) && tab.includes(`aria-controls="panel-${key}"`));
    assert.ok(panel.includes(`id="panel-${key}"`) && panel.includes(`aria-labelledby="tab-${key}"`));
    assert.ok(tab.includes(`aria-selected="${i === 0}"`));
    assert.equal(panel.includes(" hidden"), i !== 0);
    assert.match(body, /<code class="wide-screen">.+?<\/code>/s);
    assert.match(body, /<code class="compact-screen">.+?<\/code>/s);
  }
});
