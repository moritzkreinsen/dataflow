const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "../assets/js/app.js"), "utf8")
  .replace("  loadProject();", "  globalThis.dataTest = { state, renameDataColumn, transposeData, parseDelimited, renderUpload, renderDataWorkspace, duplicateGroups, visualizationDuplicateColumns, renderDuplicateChecks }; ");
const context = { window: {}, navigator: { languages: ["en"] }, document: { getElementById: () => ({}) }, console, Intl, URL, setTimeout, clearTimeout };
vm.runInNewContext(source, context, { filename: "app.js" });
const { state, renameDataColumn, transposeData } = context.dataTest;
const imported = context.dataTest.parseDelimited("Region,2023,2024\nNorth,12,15\nSouth,9,11");
assert.deepEqual(Array.from(imported.columns), ["Region", "2023", "2024"]);
assert.throws(() => context.dataTest.parseDelimited("Region,Region\nNorth,South"), /Duplicate column/);
state.data = { columns: ["Region", "2023", "2024"], rows: [{ Region: "North", "2023": 12, "2024": null }, { Region: "South", "2023": 0, "2024": 8 }] };
assert.doesNotMatch(context.dataTest.renderUpload(), /data-edit-row/);
assert.match(context.dataTest.renderDataWorkspace(), /data-edit-row="0"/);
assert.match(context.dataTest.renderDataWorkspace(), /2 rows, 3 columns/i);
Object.assign(state.chart, { x: "Region", y: "2023", seriesColumns: ["2023", "2024"], tableColumns: ["2023"], dualExtraSeries: [{ column: "2023" }], tableColumnStyles: [{ column: "2023", colorBy: "2023" }] });
assert.equal(renameDataColumn(1, "Revenue"), true);
assert.equal(state.chart.y, "Revenue");
assert.equal(state.chart.seriesColumns[0], "Revenue");
assert.equal(state.chart.tableColumnStyles[0].colorBy, "Revenue");
assert.equal(state.data.rows[0].Revenue, 12);
assert.equal(renameDataColumn(1, "2024"), false);
const transposed = transposeData(state.data);
assert.deepEqual(Array.from(transposed.columns), ["Region", "North", "South"]);
assert.equal(transposed.rows[0].North, 12);
assert.equal(transposed.rows[1].North, null);
assert.equal(transposed.rows[0].South, 0);
assert.equal(transposeData({ columns: ["Region", "Value"], rows: [{ Region: "A" }, { Region: "A" }] }), null);
assert.equal(transposeData({ columns: ["Region", "Value"], rows: [{ Region: "" }] }), null);
assert.equal(transposeData({ columns: ["Region"], rows: [{ Region: "A" }] }), null);
state.data = { columns: ["Age", "Item", "Group", "Value"], rows: [
  { Age: "18", Item: "A", Group: "North", Value: 12 },
  { Age: "18", Item: "A", Group: "South", Value: 12 },
  { Age: "18", Item: "A", Group: "North", Value: 14 },
  { Age: "18", Item: "A", Group: "North", Value: 12 }
] };
Object.assign(state.chart, { type: "bubbleHeatmap", bubbleX: "Age", bubbleY: "Item", bubblePanel: "Group", smallMultiples: true });
assert.deepEqual(Array.from(context.dataTest.visualizationDuplicateColumns()), ["Age", "Item", "Group"]);
assert.deepEqual(JSON.parse(JSON.stringify(context.dataTest.duplicateGroups(state.data.columns))), [[0, 3]]);
assert.deepEqual(JSON.parse(JSON.stringify(context.dataTest.duplicateGroups(context.dataTest.visualizationDuplicateColumns(), true))), [[0, 2, 3]]);
assert.deepEqual(JSON.parse(JSON.stringify(context.dataTest.duplicateGroups(["Age", "Item"], true))), [[0, 1, 2, 3]]);
assert.match(context.dataTest.renderDuplicateChecks(), /Age, Item, Group/);
assert.match(context.dataTest.renderDuplicateChecks(), /3 affected rows/);
state.chart.bubbleGroups = ["Group", "Item"];
state.data.bubbleFilters = [{ column: "Group", value: "North" }];
assert.equal(renameDataColumn(2, "Region"), true);
assert.deepEqual(Array.from(state.chart.bubbleGroups), ["Region", "Item"]);
assert.equal(state.data.bubbleFilters[0].column, "Region");
assert.deepEqual(Array.from(context.dataTest.visualizationDuplicateColumns()), ["Age", "Item", "Region"]);
state.data.rows = [{ Age: null }, { Age: "" }, {}, { Age: null }];
assert.deepEqual(JSON.parse(JSON.stringify(context.dataTest.duplicateGroups(["Age"]))), [[0, 3]]);
assert.equal(context.dataTest.duplicateGroups(["Age"], true, true).length, 0);
state.data.rows = Array.from({ length: 10000 }, (_, i) => ({ Age: String(i), Item: `Item ${i}`, Group: "A", Value: i }));
const workspace = context.dataTest.renderDataWorkspace();
assert.match(workspace, /10000 rows/);
assert.ok((workspace.match(/data-edit-row=/g) || []).length <= 60 * state.data.columns.length);
assert.doesNotMatch(workspace, /data-editor-page/);
console.log("Data editor tests passed.");
