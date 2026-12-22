const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const probe = spawnSync("pdflatex", ["--version"], { encoding: "utf8" });
if (probe.error && probe.error.code === "ENOENT") {
  console.log("PDFLaTeX export test skipped: pdflatex is not installed.");
  process.exit(0);
}
assert.equal(probe.status, 0, "pdflatex must start successfully");
const directory = fs.mkdtempSync(path.join(os.tmpdir(), "figure-pdftex-"));
try {
  const texFile = path.join(directory, "figure.tex");
  const generated = spawnSync(process.execPath, [path.join(__dirname, "tikz-export.test.cjs")], {
    encoding: "utf8", env: { ...process.env, TIKZ_TEST_OUTPUT: texFile }
  });
  assert.equal(generated.status, 0, generated.stderr || generated.stdout);
  assert.ok([...fs.readFileSync(texFile, "utf8")].every((character) => character.codePointAt(0) < 128));
  const result = spawnSync("pdflatex", ["-no-shell-escape", "-interaction=nonstopmode", "-halt-on-error", "-output-directory", directory, texFile], {
    encoding: "utf8", timeout: 60000, env: { ...process.env, TEXMFVAR: path.join(directory, "tex-var"), TEXMFCONFIG: path.join(directory, "tex-config") }
  });
  assert.equal(result.status, 0, (result.stderr || "") + (result.stdout || "").slice(-5000));
  const pdf = fs.readFileSync(path.join(directory, "figure.pdf"));
  assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
  assert.doesNotMatch(result.stdout, /Missing character:/);
  console.log("PDFLaTeX export test passed.");
} finally {
  fs.rmSync(directory, { recursive: true, force: true });
}
