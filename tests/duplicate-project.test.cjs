const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { webcrypto } = require("node:crypto");
const { TextEncoder, TextDecoder } = require("node:util");

const source = fs.readFileSync(path.join(__dirname, "../assets/js/app.js"), "utf8")
  .replace("  loadProject();", "  globalThis.duplicateTest = { state, duplicateProject, setPassword: (value) => { sessionPassword = value; } }; ");
let sent, popup, alerted = "";
const window = { DATAFLOW_BOOT: { base: "/dataflow/" }, crypto: webcrypto, TextEncoder, open: () => (popup = { location: {}, close() { this.closed = true; } }), alert: (message) => { alerted = message; } };
const context = { window, crypto: webcrypto, TextEncoder, TextDecoder, btoa: (text) => Buffer.from(text, "binary").toString("base64"), atob: (text) => Buffer.from(text, "base64").toString("binary"), navigator: { languages: ["en"] }, location: { origin: "https://example.test", href: "https://example.test/dataflow/p/original" }, document: { getElementById: () => ({}) }, fetch: async (_url, request) => { sent = JSON.parse(request.body); return { ok: true, json: async () => ({ ok: true, token: "fresh-id" }) }; }, console, Intl, URL, setTimeout, clearTimeout };
vm.runInNewContext(source, context, { filename: "app.js" });
const { state, duplicateProject, setPassword } = context.duplicateTest;

(async () => {
  state.data = { columns: ["Value"], rows: [{ Value: "private" }] };
  state.meta.title = "Copy me";
  state.chart.markerSize = 9;
  await duplicateProject();
  assert.equal(sent.data.rows[0].Value, "private");
  assert.equal(sent.meta.title, "Copy me");
  assert.equal(sent.chart.markerSize, 9);
  assert.equal(popup.location.href, "https://example.test/dataflow/?p=fresh-id");
  state.security = { encrypted: true, ciphertext: "existing-ciphertext" };
  state.data = { columns: [], rows: [] };
  await duplicateProject();
  assert.equal(sent.security.ciphertext, "existing-ciphertext");
  assert.deepEqual(sent.data.rows, []);
  state.data = { columns: ["Value"], rows: [{ Value: "secret" }] };
  setPassword("test password");
  await duplicateProject();
  assert.equal(sent.security.encrypted, true);
  assert.notEqual(sent.security.ciphertext, "existing-ciphertext");
  assert.deepEqual(sent.data.rows, []);
  assert.doesNotMatch(JSON.stringify(sent), /secret/);
  context.fetch = async () => { throw new Error("offline"); };
  await duplicateProject();
  assert.equal(popup.closed, true);
  assert.match(alerted, /offline/);
  console.log("Project duplication tests passed.");
})().catch((error) => { console.error(error); process.exitCode = 1; });
