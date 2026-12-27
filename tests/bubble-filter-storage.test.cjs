const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { webcrypto } = require("node:crypto");

const source = fs.readFileSync(path.join(__dirname, "../assets/js/app.js"), "utf8")
  .replace("  loadProject();", "  globalThis.testStorage = { state, prepareProjectForSave, decryptRows, mergeDefaults, setPassword: (value) => { sessionPassword = value; } }; ");
const context = {
  window: { crypto: webcrypto, TextEncoder }, crypto: webcrypto, TextEncoder, TextDecoder,
  navigator: { languages: ["en"] }, document: { getElementById: () => ({}) },
  btoa, atob, console, Intl, URL, setTimeout, clearTimeout
};
vm.runInNewContext(source, context, { filename: "app.js" });

(async () => {
  const { state, prepareProjectForSave, decryptRows, setPassword, mergeDefaults } = context.testStorage;
  state.data.columns = ["Group", "Value"];
  state.data.rows = [{ Group: "fictional confidential value", Value: 7 }];
  state.data.bubbleFilters = [{ column: "Group", value: "fictional confidential value" }];
  state.chart.bubbleGroups = ["Group"];
  state.chart.bubbleAggregation = "mean";
  state.security.encrypted = true;
  setPassword("test password only");
  const saved = await prepareProjectForSave();
  assert.equal(JSON.stringify(saved).includes("fictional confidential value"), false);
  assert.deepEqual(JSON.parse(JSON.stringify(saved.data)), { rows: [], columns: [] });
  const decrypted = await decryptRows("test password only");
  assert.equal(decrypted.bubbleFilters[0].value, "fictional confidential value");
  const reopened = mergeDefaults({ ...saved, data: decrypted });
  assert.deepEqual(Array.from(reopened.chart.bubbleGroups), ["Group"]);
  assert.equal(reopened.chart.bubbleAggregation, "mean");
  assert.equal(reopened.data.bubbleFilters[0].value, "fictional confidential value");
  console.log("Bubble filter storage tests passed.");
})().catch((error) => { console.error(error); process.exitCode = 1; });
