const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const transparent = "rgba(0, 0, 0, 0)";
const style = {
  display: "block", visibility: "visible", opacity: "1", backgroundColor: transparent,
  color: "rgb(10, 20, 30)", fill: "rgb(10, 20, 30)", stroke: "none",
  fillOpacity: "1", strokeOpacity: "1", fontSize: "12px", fontWeight: "400", fontStyle: "normal",
  textAnchor: "start"
};
const box = { left: 0, top: 0, right: 200, bottom: 100, width: 200, height: 100 };
const text = { nodeType: 3, textContent: "A & B_50%" };
const line = {
  localName: "line", style: { ...style, fill: "none", stroke: "rgb(40, 50, 60)", strokeWidth: "2px" },
  getAttribute: (name) => ({ x1: 0, y1: 25, x2: 10, y2: 25 })[name],
  getScreenCTM: () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }),
  getTotalLength: () => 10, getPointAtLength: (distance) => ({ x: distance, y: 25 })
};
const svg = {
  nodeType: 1, namespaceURI: "http://www.w3.org/2000/svg", localName: "svg",
  classList: { contains: () => false }, getAttribute: () => null, style, children: [line], getBoundingClientRect: () => box
};
const stage = {
  namespaceURI: "http://www.w3.org/1999/xhtml", tagName: "ARTICLE", classList: { contains: () => false }, getAttribute: () => null,
  childNodes: [text, svg], getBoundingClientRect: () => box, querySelector: () => null, querySelectorAll: () => [], style
};
const context = {
  window: {}, Node: { ELEMENT_NODE: 1, TEXT_NODE: 3 }, CSS: { escape: (value) => value }, getComputedStyle: (element) => element.style, setTimeout, clearTimeout,
  Image: class { constructor() { this.naturalWidth = 2; this.naturalHeight = 2; } set src(value) { this.onload(); } },
  document: {
    createRange: () => ({ setStart() {}, setEnd() {}, getBoundingClientRect: () => ({ left: 10, top: 10, height: 12 }) }),
    createElement: () => ({ getContext: () => ({ drawImage() {}, getImageData: () => ({ data: new Uint8ClampedArray([255, 0, 0, 255, 255, 0, 0, 255, 0, 0, 255, 128, 0, 0, 0, 0]) }) }) })
  }
};
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../assets/js/tikz-export.js"), "utf8"), context);
(async () => {
const figure = await context.window.figureTikzExport(stage, true);
assert.ok(figure.startsWith("\\begin{figure}\n"));
assert.ok(figure.endsWith("\\end{figure}\n"));
const tableFigure = await context.window.figureTikzExport(stage, true, { environment: "table", scale: 4 });
assert.ok(tableFigure.startsWith("\\begin{table}\n"));
assert.ok(tableFigure.endsWith("\\end{table}\n"));
assert.ok(tableFigure.includes("\\label{tab:placeholder}"));
assert.ok(!tableFigure.includes("\\label{fig:placeholder}"));
assert.ok(tableFigure.includes("\\resizebox{\\linewidth}{!}"));
assert.doesNotMatch(tableFigure, /\\resizebox\{4\\linewidth/);
assert.equal(await context.window.figureTikzExport(stage, true, { scale: 3 }), figure);
assert.match(figure, /A \\& B\\_50\\%/);
const rotatedHeader = { nodeType: 1, namespaceURI: "http://www.w3.org/1999/xhtml", tagName: "SPAN", classList: { contains: (name) => name === "table-header-rotated" }, getAttribute: () => null, style, textContent: "Group heading", getBoundingClientRect: () => ({ left: 20, top: 10, right: 32, bottom: 90, width: 12, height: 80 }) };
const rotatedFigure = await context.window.figureTikzExport({ ...stage, childNodes: [rotatedHeader] }, false);
assert.match(rotatedFigure, /rotate=-90/);
assert.match(rotatedFigure, /\{Group heading\}/);
const reversedHeader = { ...rotatedHeader, classList: { contains: (name) => ["table-header-rotated", "table-header-counterclockwise"].includes(name) } };
const reversedFigure = await context.window.figureTikzExport({ ...stage, childNodes: [reversedHeader] }, false);
assert.match(reversedFigure, /rotate=90/);
assert.match(reversedFigure, /\{Group heading\}/);
assert.match(figure, /draw=\{rgb,255:red,40;green,50;blue,60\}/);
assert.ok(figure.includes("(0,25) -- (10,25)"));
const labelLeader = { ...line, style: { ...line.style, opacity: "0.65", strokeWidth: "0.8px" } };
const leaderFigure = await context.window.figureTikzExport({ ...stage, childNodes: [{ ...svg, children: [labelLeader] }] }, false);
assert.match(leaderFigure, /draw opacity=0\.65/);
assert.ok(leaderFigure.includes("(0,25) -- (10,25)"));
let sampled = 0;
const tinyCircle = { ...line, localName: "circle", style, getTotalLength: () => 0.6, getPointAtLength: (distance) => { sampled++; const angle = distance / 0.6 * Math.PI * 2; return { x: 10 + 0.095 * Math.cos(angle), y: 20 + 0.095 * Math.sin(angle) }; } };
const tinyFigure = await context.window.figureTikzExport({ ...stage, childNodes: [{ ...svg, children: [tinyCircle] }] }, false);
assert.ok(sampled >= 17, "small circles need enough points to retain their area");
assert.match(tinyFigure, / -- cycle/);
const stackTotal = { ...line, localName: "text", textContent: "100.5", style: { ...style, textAnchor: "middle" }, getAttribute: (name) => ({ x: 80, y: 12 })[name] };
const stackSegment = { ...stackTotal, textContent: "0.5", getAttribute: (name) => ({ x: 80, y: 30 })[name] };
const stackFigure = await context.window.figureTikzExport({ ...stage, childNodes: [{ ...svg, children: [stackTotal, stackSegment] }] }, false);
assert.match(stackFigure, /\{100\.5\}/);
assert.match(stackFigure, /\{0\.5\}/);
const mutedText = { ...stage, style: { ...style, color: "color(srgb 0.1 0.2 0.3 / 0.66)" } };
assert.match(await context.window.figureTikzExport(mutedText, false), /text opacity=0\.66/);
const unicodeText = { ...stage, childNodes: [{ nodeType: 3, textContent: "München Straße α ± 東京" }] };
const unicodeFigure = await context.window.figureTikzExport(unicodeText, false);
assert.ok([...unicodeFigure].every((character) => character.codePointAt(0) < 128));
assert.ok(unicodeFigure.includes('M\\"{u}nchen'));
assert.ok(unicodeFigure.includes('Stra\\ss{}e'));
assert.ok(unicodeFigure.includes('\\ensuremath{\\alpha}'));
assert.ok(unicodeFigure.includes('[U+6771]'));
const gradientRect = { ...line, localName: "rect", style: { ...style, fill: 'url("#gradient")' }, getAttribute: (name) => ({ fill: "url(#gradient)", width: "40", height: "10" })[name], ownerSVGElement: { querySelector: () => ({ querySelectorAll: () => [{ style: { stopColor: "rgb(10, 20, 30)", stopOpacity: "0.18" } }, { style: { stopColor: "rgb(10, 20, 30)", stopOpacity: "1" } }] }) } };
const gradientFigure = await context.window.figureTikzExport({ ...stage, childNodes: [{ ...svg, children: [gradientRect] }] }, false);
assert.ok(gradientFigure.includes('red,211;green,213;blue,215'));
assert.ok(figure.includes("\\caption{Caption}\n\\label{fig:placeholder}\n\\end{figure}"));
assert.ok(!(await context.window.figureTikzExport(stage, false)).includes("\\caption"));
await assert.rejects(() => context.window.figureTikzExport({ ...stage, querySelector: () => ({}) }, true), /SVG images/);
const img = { nodeType: 1, tagName: "IMG", namespaceURI: "http://www.w3.org/1999/xhtml", style, classList: { contains: () => false }, getAttribute: () => null, src: "https://example.test/image.png", getBoundingClientRect: () => ({ left: 5, top: 5, right: 7, bottom: 7, width: 2, height: 2 }) };
const imageFigure = await context.window.figureTikzExport({ ...stage, childNodes: [img], querySelectorAll: () => [img] }, false);
assert.match(imageFigure, /red,255;green,0;blue,0/);
assert.match(imageFigure, /fill opacity=0\.5/);
await assert.rejects(() => context.window.figureTikzExport({ ...stage, querySelectorAll: () => Array(51).fill(img) }, true), /50 images/);
if (process.env.TIKZ_TEST_OUTPUT) {
  fs.writeFileSync(process.env.TIKZ_TEST_OUTPUT, `\\documentclass{article}\n\\usepackage{tikz,graphicx}\n\\begin{document}\n${figure}${unicodeFigure}${gradientFigure}\\end{document}\n`);
}
console.log("TikZ export tests passed");
})().catch((error) => { console.error(error); process.exitCode = 1; });
