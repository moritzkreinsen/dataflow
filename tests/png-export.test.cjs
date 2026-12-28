const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "../assets/js/app.js"), "utf8")
  .replace("  loadProject();", "  globalThis.exportTest = { state, pngExportDimensions, visualizationSvgForExport, downloadPng }; ");
let lastCanvas;
const svg = { cloneNode: () => ({ attrs: {}, getAttribute(name) { return this.attrs[name] ?? svg.getAttribute?.(name) ?? null; }, setAttribute(name, value) { this.attrs[name] = value; } }) };
const context = {
  window: {}, navigator: { languages: ["en"] }, console, Intl, Blob, setTimeout, clearTimeout,
  URL: class extends URL { static createObjectURL() { return "blob:test"; } static revokeObjectURL() {} },
  Image: class { set src(value) { this.onload(); } },
  XMLSerializer: class { serializeToString(node) { return `<svg x="${node.attrs.x}" y="${node.attrs.y}" width="${node.attrs.width}" height="${node.attrs.height}" viewBox="${node.attrs.viewBox || ""}"></svg>`; } },
  document: {
    getElementById: () => ({}),
    querySelector: (selector) => selector === ".chart-host svg" ? svg : null,
    createElement: (tag) => {
      if (tag === "a") return { click() {} };
      lastCanvas = { getContext: () => ({ fillRect() {}, drawImage(...args) { lastCanvas.drawArgs = args; } }), toBlob: (callback) => callback(new Blob(["png"])) };
      return lastCanvas;
    }
  }
};
vm.runInNewContext(source, context, { filename: "app.js" });
const { state, pngExportDimensions, visualizationSvgForExport, downloadPng } = context.exportTest;
Object.assign(state.style, { width: 860, height: 440, exportMargin: 32, exportScale: 1 });
Object.assign(state.meta, { title: "Example", description: "", source: "Source", byline: "" });
const defaultSize = pngExportDimensions();
assert.equal(defaultSize.pixelWidth, 860);
assert.equal(defaultSize.margin, 32);
assert.match(visualizationSvgForExport(svg), /<svg x="32"/);
state.style.exportMargin = 0;
const zeroMargin = pngExportDimensions();
assert.equal(zeroMargin.pixelWidth, 796);
assert.match(visualizationSvgForExport(svg), /<svg x="0"/);
assert.ok(zeroMargin.pixelHeight < defaultSize.pixelHeight);
svg.getAttribute = (name) => name === "viewBox" ? "0 0 860 540" : null;
assert.equal(pngExportDimensions().chartHeight, 540 * 796 / 860);
assert.match(visualizationSvgForExport(svg), /height="499\.8139534883721"/);
svg.getBBox = () => ({ x: 62, width: 750 });
assert.equal(pngExportDimensions().chartLeftInset, 60);
assert.equal(pngExportDimensions().chartRightInset, 46);
assert.equal(pngExportDimensions().chartHeight, 540 * 796 / 754);
assert.match(visualizationSvgForExport(svg), /viewBox="60 0 754 540"/);
svg.querySelectorAll = () => [{ getAttribute: () => "12" }];
assert.equal(pngExportDimensions().chartLeftInset, 55);
assert.equal(pngExportDimensions().chartRightInset, 41);
delete svg.querySelectorAll;
svg.getBBox = () => ({ x: -5, width: 750 });
assert.equal(pngExportDimensions().chartLeftInset, 0);
assert.equal(pngExportDimensions().chartRightInset, 113);
svg.getBBox = () => ({ x: 62, width: 900 });
assert.equal(pngExportDimensions().chartRightInset, 0);
svg.getBBox = () => ({ x: 62, width: Infinity });
assert.equal(pngExportDimensions().chartLeftInset, 0);
assert.equal(pngExportDimensions().chartRightInset, 0);
svg.getAttribute = (name) => name === "viewBox" ? "-20 0 860 540" : null;
svg.getBBox = () => ({ x: 42, width: 750 });
assert.equal(pngExportDimensions().chartLeftInset, 60);
assert.equal(pngExportDimensions().chartRightInset, 46);
assert.match(visualizationSvgForExport(svg), /viewBox="40 0 754 540"/);
delete svg.getBBox;
delete svg.getAttribute;
state.chart.type = "matrixHeatmap";
svg.getAttribute = (name) => name === "viewBox" ? "0 0 1600 1500" : null;
assert.equal(pngExportDimensions().chartWidth, 1536);
assert.equal(pngExportDimensions().chartHeight, 1440);
svg.getAttribute = (name) => name === "viewBox" ? "0 0 320 280" : null;
assert.equal(pngExportDimensions().chartWidth, 796);
assert.equal(pngExportDimensions().chartHeight, 280 * 796 / 320);
delete svg.getAttribute;
state.chart.type = "bar";
state.style.exportMargin = 60;
state.style.exportScale = 2;
const large = pngExportDimensions();
assert.equal(large.pixelWidth, (796 + 120) * 2);
downloadPng();
assert.equal(lastCanvas.width, large.pixelWidth);
assert.equal(lastCanvas.height, large.pixelHeight);
assert.equal(lastCanvas.drawArgs[3], large.pixelWidth);
assert.equal(lastCanvas.drawArgs[4], large.pixelHeight);
state.style.exportMargin = 0;
state.meta.title = "";
state.meta.source = "";
const bare = pngExportDimensions();
assert.equal(bare.headerHeight, 0);
assert.equal(bare.height, bare.chartHeight);
async function testHtmlExport() {
  let captured;
  let removed = false;
  const table = { style: {} };
  const cell = { style: {} };
  const footer = { style: {} };
  const host = { style: { height: "440px" }, innerHTML: "" };
  const sticky = { classList: { remove(value) { this.removed = value; } } };
  const clone = {
    style: {}, clientWidth: 860, scrollWidth: 860, offsetWidth: 860,
    querySelector: (selector) => selector === ".chart-host" ? host : ({}),
    querySelectorAll: (selector) => ({
      ".data-table-wrap, .chart-host": [table],
      ".data-table.sticky-first": [sticky],
      ".data-table th, .data-table td": [cell],
      ".viz-footer": [footer]
    })[selector] || [],
    remove() { removed = true; }
  };
  const size = { textContent: "" };
  context.document.querySelector = (selector) => selector === ".viz-stage" ? { querySelector: (query) => query === ".chart-host" ? {} : null, cloneNode: () => clone } : selector === "[data-export-size]" ? size : null;
  context.document.body = { appendChild() {} };
  context.window.html2canvas = async (element, options) => {
    captured = { element, options };
    return { width: 1592, height: 900, toBlob: (callback) => callback(new Blob(["png"])) };
  };
  for (const type of ["table", "cards"]) {
    state.chart.type = type;
    removed = false;
    await downloadPng();
    assert.equal(captured.element, clone);
    assert.equal(captured.options.scale, 2);
    assert.equal(captured.options.foreignObjectRendering, true);
    assert.equal(table.style.maxHeight, "none");
    assert.equal(table.style.overflow, "visible");
    if (type === "table") { assert.equal(host.style.minHeight, "440px"); assert.equal(host.style.height, "auto"); }
    assert.equal(sticky.classList.removed, "sticky-first");
    assert.equal(cell.style.position, "static");
    assert.equal(footer.style.lineHeight, "1.4");
    assert.equal(clone.style.left, "0");
    assert.match(size.textContent, /1592 × 900/);
    assert.equal(removed, true);
  }
}
testHtmlExport().then(() => console.log("PNG export tests passed.")).catch((error) => { console.error(error); process.exitCode = 1; });
