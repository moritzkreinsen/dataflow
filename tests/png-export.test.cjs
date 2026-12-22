const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "../assets/js/app.js"), "utf8")
  .replace("  loadProject();", "  globalThis.exportTest = { state, pngExportDimensions, visualizationSvgForExport, downloadPng }; ");
let lastCanvas;
const svg = { cloneNode: () => ({ attrs: {}, setAttribute(name, value) { this.attrs[name] = value; } }) };
const context = {
  window: {}, navigator: { languages: ["en"] }, console, Intl, Blob, setTimeout, clearTimeout,
  URL: class extends URL { static createObjectURL() { return "blob:test"; } static revokeObjectURL() {} },
  Image: class { set src(value) { this.onload(); } },
  XMLSerializer: class { serializeToString(node) { return `<svg x="${node.attrs.x}" y="${node.attrs.y}" width="${node.attrs.width}" height="${node.attrs.height}"></svg>`; } },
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
console.log("PNG export tests passed.");
