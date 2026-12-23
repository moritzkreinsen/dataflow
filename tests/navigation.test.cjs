const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "../assets/js/app.js"), "utf8")
  .replace("  loadProject();", "  globalThis.navigationTest = { tabButton, renderWorkflowNavigation, setTab: (tab) => { activeTab = tab; } }; ");
const context = { window: {}, navigator: { languages: ["en"] }, document: { getElementById: () => ({}) }, console, Intl, URL, setTimeout, clearTimeout };
vm.runInNewContext(source, context, { filename: "app.js" });

const markup = context.navigationTest.tabButton("visualize", "2", "Visualisieren");
assert.match(markup, /aria-label="2 Visualisieren"/);
assert.match(markup, /title="Visualisieren"/);
assert.match(markup, /class="tab-step" aria-hidden="true">2/);
assert.match(markup, /class="tab-label" aria-hidden="true">Visualisieren/);
assert.match(context.navigationTest.tabButton("publish", "4", "A & B"), /aria-label="4 A &amp; B"/);
for (const [tab, previous, next] of [["upload", null, "visualize"], ["visualize", "upload", "annotate"], ["annotate", "visualize", "publish"], ["publish", "annotate", null]]) {
  context.navigationTest.setTab(tab);
  const nav = context.navigationTest.renderWorkflowNavigation();
  if (previous) assert.match(nav, new RegExp(`data-tab="${previous}"`));
  if (next) assert.match(nav, new RegExp(`data-tab="${next}"`));
  assert.equal((nav.match(/ disabled/g) || []).length, Number(!previous) + Number(!next));
}
console.log("Navigation accessibility tests passed.");
