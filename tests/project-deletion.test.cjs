const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const root = fs.mkdtempSync(path.join(os.tmpdir(), "dataflow-delete-test-"));
try {
  fs.mkdirSync(path.join(root, "app"));
  fs.mkdirSync(path.join(root, "storage", "projects"), { recursive: true });
  fs.copyFileSync(path.join(__dirname, "../app/project_store.php"), path.join(root, "app", "project_store.php"));
  const script = `
    require $argv[1] . '/app/project_store.php';
    $a = 'project_token_12345678901234567890';
    $b = 'another_token_12345678901234567890';
    $legacy = $argv[1] . '/storage/projects/';
    file_put_contents($legacy . $a . '.json', '{"legacy":true}');
    dataflow_write_project($a, ['data' => 'current']);
    dataflow_write_project($b, ['data' => 'other']);
    if (!dataflow_delete_project($a)) throw new Exception('delete failed');
    if (file_exists($legacy . $a . '.json') || dataflow_read_project($a) !== null) throw new Exception('copy remains');
    if (dataflow_read_project($b)['data'] !== 'other') throw new Exception('another project changed');
    try { dataflow_write_project($a, ['data' => 'stale'], true); throw new Exception('stale save recreated project'); }
    catch (RuntimeException $e) { if ($e->getMessage() !== 'Project not found.') throw $e; }
    try { dataflow_delete_project('../' . $b); throw new Exception('invalid token accepted'); }
    catch (RuntimeException $e) { if ($e->getMessage() !== 'Invalid project token.') throw $e; }
    if (dataflow_read_project($b) === null) throw new Exception('injection deleted another project');
  `;
  const result = spawnSync("php", ["-r", script, root], { env: { ...process.env, DATAFLOW_PROJECT_DIR: path.join(root, "configured") }, encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  console.log("Project deletion tests passed.");
} finally {
  fs.rmSync(root, { recursive: true, force: true });
}
