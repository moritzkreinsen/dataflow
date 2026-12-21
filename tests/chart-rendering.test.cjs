const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const source = fs.readFileSync(path.join(__dirname, "../assets/js/app.js"), "utf8")
  .replace("  loadProject();", "  globalThis.chartTest = { state, groupedData, comparisonRows, renderChart }; ");
const context = { window: {}, navigator: { languages: ["en"] }, document: { getElementById: () => ({}) }, console, Intl, URL, setTimeout, clearTimeout };
vm.runInNewContext(source, context, { filename: "app.js" });
const { state, groupedData, comparisonRows, renderChart } = context.chartTest;

state.data.columns = ["Category", "Actual", "Target", "Previous"];
state.data.rows = [
  { Category: "North", Actual: -12, Target: 20, Previous: -5 },
  { Category: "South", Actual: 35, Target: 30, Previous: 25 },
  { Category: "East", Actual: 0, Target: -10, Previous: 5 },
  { Category: "West", Actual: 42.5, Target: 55, Previous: 39 },
  { Category: "North", Actual: 2, Target: 5, Previous: 1 },
  { Category: "Island", Actual: 8, Target: 0, Previous: "" },
  { Category: "Incomplete", Actual: "", Target: 9, Previous: 1 }
];
Object.assign(state.chart, { x: "Category", y: "Actual", y2: "Target", group: "", aggregate: "sum", sort: "none", seriesLayout: "wide", seriesColumns: ["Actual", "Target", "Previous"], showLabels: true });

let grouped = groupedData();
assert.equal(grouped.matrix[0][0], -10);
assert.equal(grouped.matrix[1][0], 25);
assert.equal(grouped.matrix[2][grouped.xValues.indexOf("Island")], null);
assert.equal(grouped.matrix[0][grouped.xValues.indexOf("Incomplete")], null);
state.chart.sort = "desc";
grouped = groupedData();
assert.equal(grouped.xValues[0], "West");
assert.equal(grouped.xValues[grouped.xValues.length - 1], "Incomplete");

state.chart.sort = "none";
let comparison = comparisonRows();
assert.equal(comparison.length, 5);
assert.equal(comparison[0].start, -10);
assert.equal(comparison[0].end, 25);
state.chart.aggregate = "avg";
comparison = comparisonRows();
assert.equal(comparison[0].start, -5);
assert.equal(comparison[0].end, 12.5);

for (const type of ["interval", "arrow", "bullet", "bar", "barHorizontal", "line", "area", "dot", "heatmap"]) {
  state.chart.type = type;
  const svg = renderChart();
  assert.match(svg, /<svg/);
  assert.doesNotMatch(svg, /(?:NaN|Infinity|undefined)/, `${type} contains invalid geometry`);
}
state.chart.type = "barHorizontal";
state.chart.stackedPercent = true;
assert.match(renderChart(), /%/);
assert.doesNotMatch(renderChart(), /(?:NaN|Infinity|undefined)/);
state.chart.stackedPercent = false;
state.data.rows = [{ Category: "A", Actual: 7 }, { Category: "B", Actual: 5 }, { Category: "A", Actual: 2 }];
state.chart.type = "seats";
assert.equal((renderChart().match(/<circle /g) || []).length, 14);
state.data.rows[0].Actual = -1;
assert.doesNotMatch(renderChart(), /<svg/);
console.log("Chart rendering regression tests passed.");
