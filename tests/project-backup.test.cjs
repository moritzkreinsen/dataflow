const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { webcrypto } = require("node:crypto");
const { TextEncoder, TextDecoder } = require("node:util");

const source = fs.readFileSync(path.join(__dirname, "../assets/js/app.js"), "utf8")
  .replace("  loadProject();", "  globalThis.backupTest = { state, projectBackupPayload, parseProjectBackup, importProjectBackup, decryptRows, mergeDefaults, setPassword: (value) => { sessionPassword = value; } }; ");
let sent;
const location = { href: "https://example.test/dataflow/p/original", origin: "https://example.test" };
const window = { DATAFLOW_BOOT: { base: "/dataflow/" }, crypto: webcrypto, TextEncoder };
const context = { window, crypto: webcrypto, TextEncoder, TextDecoder, btoa: (text) => Buffer.from(text, "binary").toString("base64"), atob: (text) => Buffer.from(text, "base64").toString("binary"), navigator: { languages: ["en"] }, location, document: { getElementById: () => ({}) }, fetch: async (_url, request) => { sent = JSON.parse(request.body); return { ok: true, json: async () => ({ ok: true, token: "new_project_id_12345678901234567" }) }; }, console, Intl, URL, setTimeout, clearTimeout };
vm.runInNewContext(source, context, { filename: "app.js" });
const { state, projectBackupPayload, parseProjectBackup, importProjectBackup, decryptRows, mergeDefaults, setPassword } = context.backupTest;

(async () => {
  state.data = { columns: ["Value"], rows: [{ Value: "private-value" }], heatmapBarText: "secret-extra" };
  state.meta.title = "Backup test";
  state.chart.markerSize = 9;
  let backup = await projectBackupPayload();
  assert.equal(backup.format, "dataflow-project");
  assert.equal(backup.project.data.rows[0].Value, "private-value");
  await importProjectBackup(JSON.stringify(backup));
  assert.equal(sent.data.heatmapBarText, "secret-extra");
  assert.equal(sent.chart.markerSize, 9);
  assert.equal(location.href, "https://example.test/dataflow/?p=new_project_id_12345678901234567");
  state.security.encrypted = true;
  setPassword("test password");
  backup = await projectBackupPayload();
  const json = JSON.stringify(backup);
  assert.doesNotMatch(json, /private-value|secret-extra/);
  assert.deepEqual(JSON.parse(JSON.stringify(backup.project.data)), { rows: [], columns: [] });
  assert.equal(backup.project.security.encrypted, true);
  assert.equal(state.data.rows[0].Value, "private-value", "export does not mutate live data");
  state.security = backup.project.security;
  assert.equal((await decryptRows("test password")).heatmapBarText, "secret-extra");
  await assert.rejects(() => decryptRows("wrong password"));
  setPassword("");
  state.data = { rows: [], columns: [] };
  const locked = await projectBackupPayload();
  assert.equal(locked.project.security.ciphertext, backup.project.security.ciphertext);
  await importProjectBackup(JSON.stringify(locked));
  assert.deepEqual(sent.data, { rows: [], columns: [] });
  assert.equal(sent.security.ciphertext, backup.project.security.ciphertext);
  assert.equal(sent.meta.title, "Backup test");
  for (const bad of ["bad JSON", "[]", JSON.stringify({ ...backup, formatVersion: 2 }), JSON.stringify({ ...backup, project: { ...backup.project, data: { rows: [{ Value: "secret" }], columns: [] } } }), JSON.stringify({ ...backup, project: { ...backup.project, security: { ...backup.project.security, iterations: 3000000 } } })]) {
    assert.throws(() => parseProjectBackup(bad));
  }
  const polluted = JSON.parse('{"chart":{"__proto__":{"polluted":true},"constructor":{"prototype":{"polluted":true}}}}');
  mergeDefaults(polluted);
  assert.equal({}.polluted, undefined);
  const priorLocation = location.href;
  context.fetch = async () => ({ ok: false, json: async () => ({ ok: false, error: "offline" }) });
  await assert.rejects(() => importProjectBackup(JSON.stringify(locked)), /offline/);
  assert.equal(location.href, priorLocation);
  state.data = { rows: [], columns: [], heatmapBarText: "empty-data-secret" };
  setPassword("test password");
  const empty = await projectBackupPayload();
  assert.doesNotMatch(JSON.stringify(empty), /empty-data-secret/);
  state.security = empty.project.security;
  assert.equal((await decryptRows("test password")).heatmapBarText, "empty-data-secret");
  console.log("Project backup tests passed.");
})().catch((error) => { console.error(error); process.exitCode = 1; });
