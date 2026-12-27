const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const source = fs.readFileSync(path.join(__dirname, "../assets/js/app.js"), "utf8")
  .replace("  loadProject();", "  globalThis.chartTest = { state, groupedData, comparisonRows, renderChart, renderTableViz, legend, legendAxisStart, categoryAxisValues, demos, mergeDefaults, chartColors, shadePalette, dateValue, temporalData, xPosition, scatterRows, scatterRegressions, backgroundComparisonValues, stackedAreaData, splitData, splitChartHeight, pngExportDimensions, heatmapColor, heatmapTextColor, heatmapAxisValues, validHeatmapStops, format }; ");
const context = { window: {}, navigator: { languages: ["en"] }, document: { getElementById: () => ({}), querySelector: () => null }, console, Intl, URL, setTimeout, clearTimeout };
vm.runInNewContext(source, context, { filename: "app.js" });
const { state, groupedData, comparisonRows, renderChart, demos, mergeDefaults, chartColors, shadePalette } = context.chartTest;

state.style.palette = "Contrast";
assert.equal(chartColors().length, 24);
assert.equal(new Set(chartColors()).size, 24);
state.style.palette = "Shades";
state.style.paletteBaseColor = "#397ac5";
assert.equal(shadePalette("#397ac5")[4], "#397ac5");
assert.equal(new Set(chartColors()).size, 9);
assert.equal(shadePalette("invalid")[4], "#1b73e8");
assert.equal(mergeDefaults({ style: { palette: "Editorial" } }).style.palette, "Editorial");
state.style.palette = "Dataflow";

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
Object.assign(state.chart, { tablePagination: true, tablePageSize: 2, tableColumns: ["Category"], tableLimit: 100 });
assert.doesNotMatch(context.chartTest.renderTableViz(), /Island/);
assert.match(context.chartTest.renderTableViz(true), /Island/);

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
state.chart.type = "bar";
state.chart.axisFontSize = 17;
state.chart.valueFontSize = 19;
assert.match(renderChart(), /font-size="17"/);
assert.match(renderChart(), /font-size="19"/);
state.chart.axisFontSize = 11;
state.chart.valueFontSize = 11;
Object.assign(state.chart, { type: "line", lineWidth: 7, markerSize: 8, showSymbols: true, xAxisLabelMode: "custom", xAxisLabel: "Bottom title", yAxisLabelMode: "custom", yAxisLabel: "Left title", xTitleGap: 0, yTitleGap: 0 });
const normalSpacing = renderChart();
assert.match(normalSpacing, /stroke-width="7"/);
assert.match(normalSpacing, /r="8"/);
const bottomY = (svg) => Number(svg.match(/<text[^>]* y="([\d.]+)"[^>]*>Bottom title<\/text>/)[1]);
const bottomTickY = (svg) => Number(svg.match(/<text[^>]* y="([\d.]+)"[^>]*>North<\/text>/)[1]);
state.chart.xTitleGap = 25;
state.chart.yTitleGap = 20;
const largerSpacing = renderChart();
assert.equal(Math.round((bottomY(largerSpacing) - bottomTickY(largerSpacing)) - (bottomY(normalSpacing) - bottomTickY(normalSpacing))), 25);
assert.doesNotMatch(largerSpacing, /(?:NaN|Infinity|undefined)/);
Object.assign(state.chart, { lineWidth: 3, markerSize: 4, xAxisLabelMode: "none", yAxisLabelMode: "none", xTitleGap: 0, yTitleGap: 0 });
state.chart.type = "barHorizontal";
state.chart.stackedPercent = true;
assert.match(renderChart(), /%/);
assert.doesNotMatch(renderChart(), /(?:NaN|Infinity|undefined)/);
state.chart.stackedPercent = false;
state.data.rows = [{ Category: "A", Actual: 7 }, { Category: "B", Actual: 5 }, { Category: "A", Actual: 2 }];
state.chart.type = "seats";
assert.equal((renderChart().match(/<circle /g) || []).length, 14);
for (const count of [1, 25, 200, 1000]) {
  state.data.rows = [{ Category: "A", Actual: count }];
  const svg = renderChart();
  assert.equal((svg.match(/<circle /g) || []).length, count);
  assert.doesNotMatch(svg, /(?:NaN|Infinity|undefined)/);
}
state.data.rows[0].Actual = -1;
assert.doesNotMatch(renderChart(), /<svg/);
const expectedTypes = ["bar", "barHorizontal", "line", "area", "dot", "scatter", "pie", "dual", "waterfall", "interval", "arrow", "bullet", "seats", "table", "cards", "heatmap", "matrixHeatmap", "map"];
for (const language of ["de", "en"]) {
  const found = new Set(demos[language].map((demo) => demo.chart.type));
  expectedTypes.forEach((type) => assert.ok(found.has(type), `Missing ${language} demo for ${type}`));
  for (const demo of demos[language]) {
    Object.assign(state, mergeDefaults(demo), { language });
    if (demo.chart.type === "map") continue;
    const result = renderChart();
    assert.doesNotMatch(result, /(?:NaN|Infinity|undefined)/, `${language} ${demo.chart.type} demo contains invalid geometry`);
    assert.doesNotMatch(result, /class="empty-state"/, `${language} ${demo.chart.type} demo did not render`);
  }
}
Object.assign(state, mergeDefaults(demos.en.find((demo) => demo.chart.type === "line" && demo.chart.smallMultiples)), { language: "en" });
for (const type of ["line", "area", "bar", "barHorizontal"]) {
  state.chart.type = type;
  for (const scale of ["shared", "independent"]) {
    state.chart.multipleScale = scale;
    const svg = renderChart();
    assert.match(svg, /<svg/);
    assert.doesNotMatch(svg, /(?:NaN|Infinity|undefined)/);
  }
}
state.chart.type = "barHorizontal";
state.chart.axisMin = "-50";
state.chart.axisMax = "500";
state.chart.valuePrefix = "<svg onload=bad>";
state.chart.valueSuffix = " kg";
state.chart.decimalPlaces = 1;
assert.match(renderChart(), / kg/);
assert.doesNotMatch(renderChart(), /<svg onload=bad>/);
state.chart.axisMax = "1";
assert.match(renderChart(), /empty-state/);
state.data.columns = ["Year", "Temperature", "Precipitation"];
state.data.rows = [
  { Year: "2020", Temperature: -2.5, Precipitation: 400 },
  { Year: "2021", Temperature: 1.2, Precipitation: 650 },
  { Year: "2022", Temperature: "", Precipitation: 300 },
  { Year: "2023", Temperature: 4.1, Precipitation: "" }
];
Object.assign(state.chart, { type: "dual", x: "Year", y: "Temperature", y2: "Precipitation", sort: "none", aggregate: "sum", valuePrefix: "", valueSuffix: "", axisMin: "", axisMax: "", showLabels: true });
state.chart.dualPrimaryUnit = "°C";
state.chart.dualSecondaryUnit = "mm";
for (const primaryType of ["bar", "line", "area", "points"]) {
  for (const secondaryType of ["bar", "line", "area", "points"]) {
    state.chart.dualPrimaryType = primaryType;
    state.chart.dualSecondaryType = secondaryType;
    const svg = renderChart();
    assert.match(svg, /<svg/);
    assert.doesNotMatch(svg, /(?:NaN|Infinity|undefined)/, `${primaryType}/${secondaryType}`);
    assert.equal((svg.match(/<title>/g) || []).length, 6, `${primaryType}/${secondaryType} must preserve missing values`);
    assert.match(svg, /°C/);
    assert.match(svg, /mm/);
  }
}
state.data.columns.push("Humidity", "Wind");
state.data.rows[0].Humidity = 85;
state.data.rows[1].Humidity = 72;
state.data.rows[2].Humidity = 90;
state.data.rows[3].Humidity = 65;
state.data.rows[0].Wind = 5;
state.data.rows[1].Wind = 10;
state.data.rows[2].Wind = 15;
state.data.rows[3].Wind = 20;
state.chart.dualExtraSeries = [{ column: "Humidity", type: "area", axis: "right" }, { column: "Wind", type: "bar", axis: "left" }];
const multiSvg = renderChart();
assert.equal((multiSvg.match(/<title>/g) || []).length, 14);
assert.match(multiSvg, /Humidity/);
assert.match(multiSvg, /Wind/);
assert.doesNotMatch(multiSvg, /(?:NaN|Infinity|undefined)/);
state.data.columns = ["Year", "Series", "Count"];
state.data.rows = [{ Year: "A", Series: "X", Count: 1 }, { Year: "B", Series: "X", Count: 10 }, { Year: "C", Series: "X", Count: 100 }, { Year: "A", Series: "Y", Count: 2 }, { Year: "C", Series: "Y", Count: 200 }];
Object.assign(state.chart, { type: "line", smallMultiples: false, axisScale: "log", x: "Year", y: "Count", group: "Series", seriesLayout: "long", axisMin: "", axisMax: "", showSymbols: true });
const logSvg = renderChart();
assert.match(logSvg, /<svg/);
assert.equal((logSvg.match(/<title>/g) || []).length, 5);
assert.doesNotMatch(logSvg, /(?:NaN|Infinity|undefined)/);
state.data.rows[0].Count = 0;
assert.match(renderChart(), /empty-state/);
state.data.rows[0].Count = -1;
assert.match(renderChart(), /empty-state/);
state.data.rows[0].Count = 1;
state.chart.axisMin = "0";
assert.match(renderChart(), /empty-state/);
state.chart.axisMin = "";
Object.assign(state.chart, { smallMultiples: true, multipleColumns: 2, multipleScale: "shared", showGrid: true });
const sharedLogMultiples = renderChart();
assert.match(sharedLogMultiples, /<svg/);
assert.equal((sharedLogMultiples.match(/<title>/g) || []).length, 5);
assert.doesNotMatch(sharedLogMultiples, /(?:NaN|Infinity|undefined)/);
assert.ok([...sharedLogMultiples.matchAll(/<path d="([^"]*)"/g)].some((match) => /^M[^M]* M/.test(match[1])), "missing values must break the line");
state.chart.multipleScale = "independent";
assert.notEqual(renderChart(), sharedLogMultiples);
state.chart.axisMin = "0";
assert.match(renderChart(), /empty-state/);
state.chart.axisMin = "";
state.data.rows[0].Count = 0;
assert.match(renderChart(), /empty-state/);
state.data.rows[0].Count = 1;
state.chart.smallMultiples = false;
state.chart.annotations = [{ text: 'Peak <script>alert(1)</script>', x: 25, y: 30, size: 14, color: "#123456" }];
const annotated = renderChart();
assert.match(annotated, /Peak &lt;script&gt;/);
assert.doesNotMatch(annotated, /<script>/);
assert.match(annotated, /fill="#123456"/);
assert.ok(annotated.indexOf("Peak") < annotated.lastIndexOf("</svg>"));
state.chart.annotations.push({ kind: "region", x: 90, y: 80, width: 30, height: 30, opacity: 18, color: "#11aa44" });
const highlighted = renderChart();
assert.match(highlighted, /<rect x="774" y="352" width="86" height="88" fill="#11aa44" fill-opacity="0\.18" pointer-events="none"\/>/);
assert.ok(highlighted.indexOf('fill-opacity="0.18"') < highlighted.indexOf("Peak"));
state.data.columns = ["Site", "X", "Y", "Size", "Group"];
state.data.rows = [
  { Site: "A", X: 0, Y: 10, Size: 25, Group: "North" },
  { Site: "B", X: 4, Y: 12, Size: 100, Group: "North" },
  { Site: "C", X: 8, Y: 20, Size: 36, Group: "South" },
  { Site: "Missing X", X: "", Y: 10, Size: 20, Group: "South" },
  { Site: "Missing Y", X: 3, Y: "", Size: 40, Group: "North" }
];
Object.assign(state.chart, { type: "scatter", x: "X", y: "Y", label: "Site", scatterGroup: "Group", scatterSize: "Size", showLegend: true, showGrid: true, showLabels: false, annotations: [] });
const scatter = renderChart();
assert.equal((scatter.match(/<circle /g) || []).length, 3);
assert.match(scatter, /A: 0 \/ 10 \(North\)/);
assert.doesNotMatch(scatter, /Missing X|Missing Y|NaN|Infinity/);
assert.match(scatter, /North/);
assert.match(scatter, /South/);
assert.match(scatter, /r="18"/);
assert.ok((scatter.match(/<line /g) || []).length >= 10);
state.data.rows[0].Size = -1;
assert.match(renderChart(), /empty-state/);
state.data.rows[0].Size = 25;
state.chart.scatterGroup = "";
const ungroupedScatter = renderChart();
assert.equal(new Set([...ungroupedScatter.matchAll(/<circle[^>]* fill="([^"]+)"/g)].map((match) => match[1])).size, 1);
state.chart.scatterXScale = "log";
assert.match(renderChart(), /empty-state/, "zero cannot be shown on a logarithmic axis");
state.data.rows[0].X = 1;
Object.assign(state.chart, { scatterYScale: "log", scatterXMin: "1", scatterXMax: "100", scatterYMin: "1", scatterYMax: "100" });
const logarithmicScatter = renderChart();
assert.equal((logarithmicScatter.match(/<circle /g) || []).length, 3);
assert.doesNotMatch(logarithmicScatter, /NaN|Infinity|empty-state/);
assert.match(logarithmicScatter, />10<\/text>/);
state.chart.scatterXMin = "2";
assert.match(renderChart(), /empty-state/, "bounds must include the data");
Object.assign(state.chart, { scatterXScale: "linear", scatterYScale: "linear", scatterXMin: "", scatterXMax: "", scatterYMin: "", scatterYMax: "" });
state.data.columns = ["Place", "Country", "Trend", "Category", "Photo"];
state.data.rows = [
  { Place: "North", Country: "DE", Trend: "1;3;2;8", Category: "A", Photo: "https://example.org/a.png" },
  { Place: "South", Country: "US", Trend: "[2,4,8,16]", Category: "B", Photo: "javascript:alert(1)" }
];
Object.assign(state.chart, { type: "table", tableColumns: null, tableSearch: "", tablePage: 1, tablePageSize: 10, tablePagination: true, tableSortable: true, tableMobileCards: true, tableColumnStyles: [{ column: "Country", mode: "flag" }, { column: "Trend", mode: "line", sortable: false }, { column: "Place", mode: "category", colorBy: "Category" }, { column: "Photo", mode: "image" }] });
const table = renderChart();
assert.match(table, /table-sparkline/);
assert.match(table, /table-category/);
assert.match(table, /table-image/);
assert.match(table, /mobile-cards/);
assert.doesNotMatch(table, /src="javascript:/);
assert.doesNotMatch(table, /data-table-sort="Trend"/);
assert.match(table, /data-table-sort="Place"/);
state.chart.tableColumnStyles.find((entry) => entry.column === "Trend").mode = "columns";
assert.match(renderChart(), /<rect/);
Object.assign(state.chart.tableColumnStyles.find((entry) => entry.column === "Place"), { alignment: "right", customColors: true, textColor: "#123456", background: "#eeeeee" });
Object.assign(state.chart, { tableHighlightColumn: "Category", tableHighlightValue: "A", tableHighlightColor: "#aabbcc" });
const styledTable = renderChart();
assert.match(styledTable, /align-right/);
assert.match(styledTable, /--column-text:#123456/);
assert.match(styledTable, /--row-highlight:#aabbcc/);
assert.equal((styledTable.match(/class="highlight-match"/g) || []).length, 1);
Object.assign(state, mergeDefaults({}), { language: "en" });
state.data.columns = ["Question", "A1", "A2", "B1"];
state.data.rows = [{ Question: "First", A1: 0, A2: 50, B1: 100 }, { Question: "Second", A1: 50, A2: 0, B1: 25 }];
Object.assign(state.chart, { type: "table", tableSortable: true, tableGroupPaths: [{ column: "A1", path: "Responses\nGroup A" }, { column: "A2", path: "Responses\nGroup A" }, { column: "B1", path: "Responses\nGroup B" }], tableSharedColumns: ["A1", "A2", "B1"], tableScaleMin: "0", tableScaleMax: "100", tableScaleLow: "#ffffff", tableScaleHigh: "#000000" });
const groupedTable = renderChart();
assert.match(groupedTable, /colspan="3">Responses/);
assert.match(groupedTable, /colspan="2">Group A/);
assert.match(groupedTable, /data-label="Responses \/ Group A \/ A1"/);
assert.equal((groupedTable.match(/background-color:#808080/g) || []).length, 2);
assert.match(groupedTable, /data-table-sort="A2"/);
state.chart.tableScaleMin = "101";
assert.doesNotMatch(renderChart(), /<table/);
Object.assign(state, mergeDefaults({}), { language: "en" });
const responseColumns = Array.from({ length: 16 }, (_, index) => `answer_${index}`);
state.data.columns = ["Question", ...responseColumns];
state.data.rows = ["Mobility", "Housing", "Health"].map((question, row) => Object.fromEntries([["Question", question], ...responseColumns.map((column, index) => [column, (row + index) / 20])]));
Object.assign(state.chart, { type: "table", tableSortable: true, tableRotateHeaders: true, tableFixedDecimals: true, tableDecimalPlaces: 2, tableSharedColumns: responseColumns, tableGroupPaths: responseColumns.map((column, index) => ({ column, path: `Response ${Math.floor(index / 4) + 1}` })), tableColumnStyles: responseColumns.map((column, index) => ({ column, heading: ["All", "Young", "Middle", "Older"][index % 4] })) });
state.chart.tableFontSize = 18;
const responses = renderChart();
assert.match(responses, /style="font-size:18px"/);
assert.equal((responses.match(/class="table-group-heading" scope="colgroup" colspan="4"/g) || []).length, 4);
assert.equal((responses.match(/class="table-header-label table-header-rotated"/g) || []).length, 17);
assert.equal((responses.match(/>All<\/span>/g) || []).length, 4);
assert.match(responses, /data-table-sort="answer_4" aria-label="Response 2 \/ All"/);
assert.match(responses, /data-label="Response 2 \/ All"/);
assert.match(responses, />0\.00<\/td>/);
assert.match(responses, />0\.20<\/td>/);
assert.match(responses, /background-color:#[0-9a-f]{6}/);
state.chart.tableHeaderDirection = "counterclockwise";
state.chart.tableColumnStyles[4].rotationDirection = "clockwise";
const reversedResponses = renderChart();
assert.equal((reversedResponses.match(/table-header-counterclockwise/g) || []).length, 16);
assert.match(reversedResponses, /data-table-sort="answer_4"[^>]*><span class="table-header-label table-header-rotated">/);
assert.match(reversedResponses, /data-table-sort="answer_0"[^>]*><span class="table-header-label table-header-rotated table-header-counterclockwise">/);
assert.equal(mergeDefaults({ chart: { tableRotateHeaders: true } }).chart.tableHeaderDirection, "clockwise");
Object.assign(state, mergeDefaults({}), { language: "en" });
Object.assign(state.chart, { type: "line", x: "Date", y: "Estimate", group: "", xScaleMode: "date", showSymbols: true });
state.data.columns = ["Date", "Estimate"];
state.data.rows = [{ Date: "2024-01-11", Estimate: 3 }, { Date: "2024-01-01", Estimate: 1 }, { Date: "2024-01-03", Estimate: 2 }];
assert.equal(context.chartTest.dateValue("2023-02-29"), null);
assert.notEqual(context.chartTest.dateValue("2024-02-29"), null);
const dated = context.chartTest.temporalData(groupedData());
assert.deepEqual(Array.from(dated.xValues), ["2024-01-01", "2024-01-03", "2024-01-11"]);
const positions = dated.xValues.map((_, i) => context.chartTest.xPosition(dated.xValues, i, { x: 0, w: 124 }));
assert.equal(positions[1] - positions[0], 20);
assert.equal(positions[2] - positions[1], 80);
for (const smallMultiples of [false, true]) for (const axisScale of ["linear", "log"]) {
  Object.assign(state.chart, { smallMultiples, axisScale });
  assert.match(renderChart(), /<svg/);
  assert.doesNotMatch(renderChart(), /(?:NaN|Infinity|undefined)/);
}
state.data.columns.push("Lower", "Upper");
state.data.rows.forEach((row) => { row.Lower = row.Estimate - 0.5; row.Upper = row.Estimate + 0.5; });
Object.assign(state.chart, { confidenceLower: "Lower", confidenceUpper: "Upper" });
for (const type of ["line", "area"]) for (const smallMultiples of [false, true]) for (const axisScale of ["linear", ...(type === "line" ? ["log"] : [])]) {
  Object.assign(state.chart, { type, smallMultiples, axisScale });
  const result = renderChart();
  assert.match(result, /class="confidence-band"/, `${type} ${smallMultiples} ${axisScale}`);
  assert.doesNotMatch(result, /(?:NaN|Infinity|undefined)/);
}
for (const style of ["bars", "both"]) {
  Object.assign(state.chart, { type: "line", smallMultiples: false, axisScale: "linear", confidenceStyle: style });
  const result = renderChart();
  assert.equal((result.match(/class="confidence-error-bar"/g) || []).length, 3);
  assert.equal(/class="confidence-band"/.test(result), style === "both");
}
state.chart.confidenceStyle = "band";
Object.assign(state.chart, { type: "dot", xScaleMode: "category", smallMultiples: false, axisScale: "linear" });
assert.equal((renderChart().match(/class="confidence-error-bar"/g) || []).length, 3);
Object.assign(state.chart, { type: "line", xScaleMode: "date" });
state.data.rows[0].Lower = 99;
assert.match(renderChart(), /lower bound/);
state.data.rows[0].Lower = 2.5;
state.data.rows.push({ ...state.data.rows[0] });
assert.match(renderChart(), /lower bound/);
state.data.rows.pop();
state.chart.confidenceLower = "";
state.chart.confidenceUpper = "";
state.data.rows[0].Date = "2024-02-30";
assert.match(renderChart(), /valid ISO dates/);
Object.assign(state, mergeDefaults({}), { language: "en" });
state.data.columns = ["X", "Y", "Group"];
state.data.rows = [{ X: 1, Y: 7, Group: "A" }, { X: 2, Y: 5, Group: "A" }, { X: 3, Y: 3, Group: "A" }, { X: 1, Y: 2, Group: "B" }, { X: 2, Y: 4, Group: "B" }, { X: 3, Y: 6, Group: "B" }, { X: "", Y: 99, Group: "B" }];
Object.assign(state.chart, { type: "scatter", x: "X", y: "Y", scatterGroup: "Group", scatterTrend: "groups" });
state.data.columns.push("Lower", "Upper");
state.data.rows.forEach((row) => { row.Lower = row.Y - 1; row.Upper = row.Y + 1; });
Object.assign(state.chart, { confidenceLower: "Lower", confidenceUpper: "Upper" });
assert.equal((renderChart().match(/class="confidence-error-bar"/g) || []).length, 6);
state.data.rows[0].Lower = 8;
assert.match(renderChart(), /lower bound/);
state.data.rows[0].Lower = 6;
Object.assign(state.chart, { confidenceLower: "", confidenceUpper: "" });
const regressions = context.chartTest.scatterRegressions(context.chartTest.scatterRows());
assert.equal(regressions.length, 2);
assert.equal(regressions[0].slope, -2);
assert.ok(Math.abs(regressions[0].r2 - 1) < 1e-12);
assert.equal(regressions[1].slope, 2);
assert.equal((renderChart().match(/class="scatter-trend"/g) || []).length, 2);
assert.doesNotMatch(renderChart(), /(?:NaN|Infinity|undefined)/);
state.chart.scatterTrend = "overall";
assert.equal((renderChart().match(/class="scatter-trend"/g) || []).length, 1);
state.chart.scatterXScale = "log";
assert.match(renderChart(), /require linear axes/);
state.chart.scatterXScale = "linear";
state.data.rows.forEach((row) => { row.X = 1; });
assert.match(renderChart(), /different X values/);
Object.assign(state, mergeDefaults({}), { language: "en" });
state.data.columns = ["Region", "Actual", "Target"];
state.data.rows = [{ Region: "A", Actual: 7, Target: 12 }, { Region: "A", Actual: -2, Target: -3 }, { Region: "B", Actual: -5, Target: -8 }, { Region: "C", Actual: 4, Target: "" }];
Object.assign(state.chart, { type: "bar", x: "Region", y: "Actual", group: "", aggregate: "sum", backgroundColumn: "Target", showLegend: true });
assert.deepEqual(Array.from(context.chartTest.backgroundComparisonValues(["A", "B", "C"])), [9, -8, null]);
for (const type of ["bar", "barHorizontal"]) {
  state.chart.type = type;
  const result = renderChart();
  assert.equal((result.match(/class="background-comparison"/g) || []).length, 2);
  assert.match(result, /Target/);
  assert.doesNotMatch(result, /(?:NaN|Infinity|undefined)/);
}
state.chart.aggregate = "avg";
assert.deepEqual(Array.from(context.chartTest.backgroundComparisonValues(["A", "B", "C"])), [4.5, -8, null]);
state.chart.aggregate = "count";
assert.match(renderChart(), /sum or average/);
state.chart.aggregate = "sum";
state.chart.stacked = true;
assert.doesNotMatch(renderChart(), /class="background-comparison"/);
state.chart.stacked = false;
state.chart.lollipop = true;
for (const type of ["bar", "barHorizontal"]) {
  state.chart.type = type;
  const result = renderChart();
  assert.equal((result.match(/class="lollipop-dot"/g) || []).length, 3);
  assert.equal((result.match(/class="lollipop-stem"/g) || []).length, 3);
  assert.doesNotMatch(result, /class="background-comparison"|NaN|Infinity|undefined/);
}
state.chart.stacked = true;
assert.doesNotMatch(renderChart(), /class="lollipop-dot"/);
Object.assign(state, mergeDefaults({}), { language: "en" });
state.data.columns = ["Date", "Group", "Value"];
state.data.rows = [
  { Date: "2024-01-01", Group: "Wind", Value: 30 }, { Date: "2024-01-01", Group: "Solar", Value: 10 },
  { Date: "2024-01-10", Group: "Wind", Value: 60 }, { Date: "2024-01-10", Group: "Solar", Value: 40 },
  { Date: "2024-02-01", Group: "Wind", Value: 10 },
  { Date: "2024-03-01", Group: "Wind", Value: 0 }, { Date: "2024-03-01", Group: "Solar", Value: 0 },
  { Date: "2024-04-01", Group: "Wind", Value: 5 }, { Date: "2024-04-01", Group: "Solar", Value: 5 }
];
Object.assign(state.chart, { type: "area", x: "Date", y: "Value", group: "Group", xScaleMode: "date", areaStackMode: "stacked", showSymbols: true });
const absolute = context.chartTest.stackedAreaData([[30, 60, 10, 0, 5], [10, 40, null, 0, 5]], false);
assert.equal(absolute[1][0].bottom, 30);
assert.equal(absolute[1][0].top, 40);
assert.equal(absolute[0][2], null);
const shares = context.chartTest.stackedAreaData([[30, 60, 10, 0, 5], [10, 40, null, 0, 5]], true);
assert.equal(shares[0][0].top, 75);
assert.equal(shares[1][0].top, 100);
assert.equal(shares[0][3], null);
assert.match(renderChart(), /class="stacked-area"/);
assert.doesNotMatch(renderChart(), /(?:NaN|Infinity|undefined)/);
state.chart.areaStackMode = "percent";
assert.match(renderChart(), /100 %/);
assert.doesNotMatch(renderChart(), /(?:NaN|Infinity|undefined)/);
state.data.rows[0].Value = -1;
assert.match(renderChart(), /non-negative values/);
state.data.rows[0].Value = 30;
state.chart.seriesLayout = "wide";
state.chart.seriesColumns = ["Wind", "Solar"];
state.data.columns = ["Date", "Wind", "Solar"];
state.data.rows = [{ Date: "2024-01-01", Wind: 2, Solar: 1 }, { Date: "2024-01-10", Wind: 4, Solar: 2 }, { Date: "2024-02-01", Wind: 5, Solar: 3 }];
assert.match(renderChart(), /class="stacked-area"/);
Object.assign(state, mergeDefaults({}), { language: "en" });
state.data.columns = ["Age", "Women", "Men", "Total"];
state.data.rows = [{ Age: "0–19", Women: 12, Men: 13, Total: 25 }, { Age: "20–39", Women: 16, Men: 17, Total: 33 }, { Age: "0–19", Women: 1, Men: "", Total: 1 }, { Age: "80+", Women: 6, Men: 4, Total: 10 }];
Object.assign(state.chart, { type: "splitBars", x: "Age", splitColumns: ["Women", "Men"], splitScale: "shared", splitMirror: true, aggregate: "sum", sort: "desc", showLabels: true });
const split = context.chartTest.splitData();
assert.deepEqual(Array.from(split.xValues), ["20–39", "0–19", "80+"]);
assert.deepEqual(Array.from(split.matrix[0]), [16, 13, 6]);
assert.deepEqual(Array.from(split.matrix[1]), [17, 13, 4]);
assert.equal((renderChart().match(/class="split-bar"/g) || []).length, 6);
assert.doesNotMatch(renderChart(), /(?:NaN|Infinity|undefined)/);
state.data.rows[0].Women = -12;
assert.match(renderChart(), /non-negative values/);
state.chart.splitMirror = false;
assert.match(renderChart(), /class="split-bar"/);
state.chart.splitColumns = ["Women"];
assert.match(renderChart(), /two to six/);
state.chart.splitColumns = ["Women", "Men"];
state.data.rows = Array.from({ length: 30 }, (_, i) => ({ Age: String(i), Women: i + 1, Men: i + 2 }));
assert.equal(context.chartTest.splitChartHeight(30), 930);
assert.ok(context.chartTest.pngExportDimensions().chartHeight > 800);
Object.assign(state, mergeDefaults({}), { language: "en" });
state.data.columns = ["IQR", "Median", "Score"];
state.data.rows = [
  { IQR: "0.1", Median: "0.2", Score: 0 }, { IQR: "0.2", Median: "0.2", Score: 0.5 },
  { IQR: "0.1", Median: "0.4", Score: 1 }, { IQR: "0.2", Median: "0.4", Score: "" }
];
Object.assign(state.chart, { type: "heatmap", x: "IQR", y: "Score", group: "Median", seriesLayout: "long", heatmapPalette: "ryg", decimalPlaces: 2, fixedDecimals: true, showLabels: true, xAxisLabelMode: "column", yAxisLabelMode: "column" });
assert.equal(context.chartTest.format(0), "0.00");
assert.equal(context.chartTest.format(0.5), "0.50");
assert.equal(context.chartTest.format(1), "1.00");
assert.equal(context.chartTest.heatmapColor(-1), "#d73027");
assert.equal(context.chartTest.heatmapColor(0.5), "#fee08b");
assert.equal(context.chartTest.heatmapColor(2), "#1a9850");
assert.notEqual(context.chartTest.heatmapColor(0.25), "#d73027");
assert.equal(context.chartTest.heatmapTextColor("#000000"), "#ffffff");
assert.equal(context.chartTest.heatmapTextColor("#ffffff"), "#151515");
let heatmap = renderChart();
assert.match(heatmap, /fill="#d73027"/);
assert.match(heatmap, /fill="#fee08b"/);
assert.match(heatmap, /fill="#1a9850"/);
assert.match(heatmap, /0\.00/);
assert.match(heatmap, /0\.50/);
assert.match(heatmap, /1\.00/);
assert.match(heatmap, />Median<\/text>/);
assert.match(heatmap, />IQR<\/text>/);
assert.match(heatmap, /fill="none" stroke=/);
assert.match(heatmap, /0\.20 \/ 0\.10: 0\.00/);
assert.doesNotMatch(heatmap, /0\.40 \/ 0\.20: 0\.00/);
assert.deepEqual(Array.from(context.chartTest.heatmapAxisValues(["0.001", "0.002"])), ["0.001", "0.002"]);
state.chart.heatmapInterpolation = "steps";
assert.equal(context.chartTest.heatmapColor(0.49), "#d73027");
assert.equal(context.chartTest.heatmapColor(0.5), "#fee08b");
assert.equal(context.chartTest.heatmapColor(1), "#1a9850");
state.chart.heatmapStops[1].value = "0";
assert.equal(context.chartTest.validHeatmapStops(), false);
assert.match(renderChart(), /strictly increasing/);
state.chart.heatmapStops[1].value = "0.5";
state.language = "de";
assert.equal(context.chartTest.format(0.5), "0,50");
assert.deepEqual(Array.from(context.chartTest.heatmapAxisValues(["0.1", "0.2"])), ["0,10", "0,20"]);
state.chart.fixedDecimals = false;
assert.equal(context.chartTest.format(0.5), "0,5");
state.chart.heatmapStops = [{ value: "-2", color: "#000000" }, { value: "0", color: "#ff0000" }, { value: "1", color: "#ffff00" }, { value: "3", color: "#ffffff" }];
state.chart.heatmapInterpolation = "continuous";
assert.equal(context.chartTest.heatmapColor(-1), "#800000");
assert.equal(context.chartTest.heatmapColor(2), "#ffff80");
state.chart.heatmapStops = [{ value: "-1e308", color: "#000000" }, { value: "1e308", color: "#ffffff" }];
assert.equal(context.chartTest.validHeatmapStops(), false);
state.chart.heatmapStops = [{ value: "0", color: "#000000" }, { value: "1", color: "#ffffff" }];
state.chart.heatmapPalette = "custom";
state.chart.seriesLayout = "wide";
state.chart.seriesColumns = ["Low", "High"];
state.data.columns = ["IQR", "Low", "High"];
state.data.rows = [{ IQR: "0.1", Low: 0, High: 0.5 }, { IQR: "0.2", Low: "", High: 1 }];
heatmap = renderChart();
assert.match(heatmap, /fill="none" stroke=/);
assert.match(heatmap, /Low \/ 0\.1: 0/);
assert.doesNotMatch(heatmap, /(?:NaN|Infinity|undefined)/);
for (const type of ["line", "area", "scatter", "dual", "interval", "arrow", "heatmap"]) {
  Object.assign(state, mergeDefaults(demos.en.find((demo) => demo.chart.type === type)), { language: "en" });
  Object.assign(state.chart, { lineWidth: 6, markerSize: 9, xAxisLabelMode: "column", yAxisLabelMode: "column", xTitleGap: 25, yTitleGap: 20, y2TitleGap: 15, showSymbols: true });
  const svg = renderChart();
  assert.doesNotMatch(svg, /(?:NaN|Infinity|undefined|class="empty-state")/, `${type} with adjusted settings`);
  if (["line", "area", "dual", "interval", "arrow"].includes(type)) assert.match(svg, /stroke-width="6"/, `${type} line width`);
  if (["line", "area", "dual", "interval", "arrow"].includes(type)) assert.match(svg, /r="9"/, `${type} marker size`);
}
Object.assign(state, mergeDefaults(demos.en.find((demo) => demo.chart.type === "line")), { language: "en" });
state.data.columns = ["Year", "Series", "Value"];
const longName = "A notably long scientific series name without truncation";
const longWord = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
state.data.rows = ["2022", "2023"].flatMap((Year) => [{ Year, Series: longName, Value: 12 }, { Year, Series: longWord, Value: 24 }]);
Object.assign(state.chart, { type: "line", x: "Year", y: "Value", group: "Series", showLegend: true, smallMultiples: false, seriesLayout: "long" });
let legendSvg = renderChart();
assert.doesNotMatch(legendSvg, /notably long\.\.\./);
assert.match(legendSvg, /A notably long scientific series name without truncation/);
const legendGroup = legendSvg.match(/<g data-legend-extra="([\d.]+)"[^>]*>(.*?)<\/g>/s);
assert.ok(Number(legendGroup[1]) > 0);
const legendText = Array.from(legendGroup[2].matchAll(/<text[^>]*>(.*?)<\/text>/g), (match) => match[1]).join("");
assert.ok(legendText.includes(longWord));
assert.ok(Number(legendSvg.match(/viewBox="0 0 [\d.]+ ([\d.]+)"/)[1]) > state.style.height);
Object.assign(state.chart, { type: "pie", x: "Series", y: "Value", group: "" });
legendSvg = renderChart();
assert.match(legendSvg, /notably long scientific series name without truncation/);
assert.doesNotMatch(legendSvg, /notably long scientific\.\.\./);
Object.assign(state, mergeDefaults(demos.en.find((demo) => demo.chart.type === "scatter")), { language: "en" });
const scatterPoints = context.chartTest.scatterRows();
const sx = scatterPoints.map((row) => row.x), sy = scatterPoints.map((row) => row.y);
Object.assign(state.chart, { scatterXMin: String(Math.min(...sx) - 1), scatterXMax: String(Math.max(...sx) + 1), scatterYMin: String(Math.min(...sy) - 1), scatterYMax: String(Math.max(...sy) + 1), scatterXTicks: String(sx[0]), scatterYTicks: String(sy[0]) });
assert.doesNotMatch(renderChart(), /class="empty-state"/);
state.chart.scatterXTicks = "invalid";
assert.match(renderChart(), /class="empty-state"/);
Object.assign(state, mergeDefaults(demos.en.find((demo) => demo.chart.type === "dual")), { language: "en" });
Object.assign(state.chart, { dualLeftMin: "-1000000000", dualLeftMax: "1000000000", dualLeftTicks: "0; 50; 100", dualRightMin: "-1000000000", dualRightMax: "1000000000", dualRightTicks: "0; 10; 20", showGrid: false });
assert.doesNotMatch(renderChart(), /class="empty-state"/);
state.chart.dualLeftTicks = "50; 0";
assert.match(renderChart(), /class="empty-state"/);
Object.assign(state, mergeDefaults(demos.en.find((demo) => demo.chart.type === "line")), { language: "en" });
state.data.columns = ["Date", "Value"];
state.data.rows = [{ Date: "2022-01-01", Value: 4 }, { Date: "2023-01-01", Value: 7 }];
Object.assign(state.chart, { x: "Date", y: "Value", group: "", seriesLayout: "long", xScaleMode: "date", dateXMin: "2021-01-01", dateXMax: "2024-01-01", dateXTicks: "2021-01-01; 2022-06-01; 2024-01-01", axisMin: "0", axisMax: "10", axisTicks: "0; 3; 7; 10", showGrid: false });
assert.match(renderChart(), /2022-06-01/);
assert.match(renderChart(), />3<\/text>/);
state.chart.dateXTicks = "2022-01-01; 2020-01-01";
assert.match(renderChart(), /class="empty-state"/);
state.chart.showLegend = true;
const legendSpacing = context.chartTest.legend(["Longer label", "Next label"], ["red", "blue"], 860, 440, "black", false, 70);
assert.match(legendSpacing, /translate\(70 418\)/);
const legendRects = Array.from(legendSpacing.matchAll(/<rect x="([\d.]+)"/g), (match) => Number(match[1]));
assert.ok(Math.abs(legendRects[1] - (17 + "Longer label".length * 7.2 + 20)) < 0.001);
assert.ok(context.chartTest.legendAxisStart({ x: 100 }, "", ["1234"]) > 22);
Object.assign(state, mergeDefaults(demos.en.find((demo) => demo.chart.type === "line")), { language: "en" });
state.chart.gridHorizontal = true;
state.chart.gridVertical = false;
let gridSvg = renderChart();
assert.match(gridSvg, /class="grid-horizontal"/);
assert.doesNotMatch(gridSvg, /class="grid-vertical"/);
state.chart.gridHorizontal = false;
state.chart.gridVertical = true;
gridSvg = renderChart();
assert.doesNotMatch(gridSvg, /class="grid-horizontal"/);
assert.match(gridSvg, /class="grid-vertical"/);
state.chart.gridVertical = false;
gridSvg = renderChart();
assert.doesNotMatch(gridSvg, /class="grid-(?:horizontal|vertical)"/);
assert.match(gridSvg, /<text/);
Object.assign(state, mergeDefaults(demos.en.find((demo) => demo.chart.type === "splitBars")), { language: "en" });
Object.assign(state.chart, { axisMin: "-1000000000", axisMax: "1000000000", axisTicks: "-10; 0; 10" });
assert.doesNotMatch(renderChart(), /class="empty-state"/);
state.chart.axisTicks = "10; 0";
assert.match(renderChart(), /class="empty-state"/);
Object.assign(state, mergeDefaults(demos.en.find((demo) => demo.chart.type === "matrixHeatmap")), { language: "en" });
let matrixSvg = renderChart();
assert.match(matrixSvg, /class="matrix-colored"/);
assert.match(matrixSvg, />\*\*\*<\/text>/);
assert.doesNotMatch(matrixSvg, /class="matrix-missing"/);
state.chart.matrixLower = false;
matrixSvg = renderChart();
assert.match(matrixSvg, /class="matrix-missing"/);
state.data.rows[0][state.chart.matrixText] = "";
matrixSvg = renderChart();
assert.match(matrixSvg, /class="matrix-colored"[^>]*><title>[^<]+<\/title><\/rect>/);
state.data.rows.push({ ...state.data.rows[0] });
assert.match(renderChart(), /class="empty-state"/);
state.data.rows.pop();
state.chart.matrixColorMode = "categorical";
const categoryValue = String(state.data.rows[0][state.chart.matrixColor]);
state.chart.matrixColors = [{ value: categoryValue, color: "#123456" }];
assert.match(renderChart(), /fill="#123456"/);
state.chart.matrixColorMode = "direct";
assert.match(renderChart(), /class="empty-state"/);
state.data.columns = ["Row", "Column", "Color", "Text"];
state.data.rows = Array.from({ length: 60 }, (_, row) => Array.from({ length: 60 }, (_, col) => ({ Row: `Row ${row}`, Column: `Col ${col}`, Color: (row + col) / 118, Text: row === col ? "***" : "" }))).flat();
Object.assign(state.chart, { matrixRow: "Row", matrixColumn: "Column", matrixColor: "Color", matrixText: "Text", matrixColorMode: "numeric", matrixLower: false, heatmapPalette: "ryg" });
matrixSvg = renderChart();
assert.equal((matrixSvg.match(/class="matrix-colored"/g) || []).length, 3600);
assert.ok(Number(matrixSvg.match(/viewBox="0 0 ([\d.]+)/)[1]) > 860);
assert.doesNotMatch(matrixSvg, /(?:NaN|Infinity|undefined)/);
state.data.rows = [{ Row: "A", Column: "B", Color: 0.4 }, { Row: "B", Column: "A", Color: 0.8 }, { Row: "B", Column: "B", Color: 1 }];
state.chart.matrixLower = true;
matrixSvg = renderChart();
assert.match(matrixSvg, /class="matrix-colored"[^>]*><title>B \/ A: 0\.8<\/title>/);
assert.doesNotMatch(matrixSvg, /<title>A \/ B/);
Object.assign(state, mergeDefaults(demos.en.find((demo) => demo.chart.type === "line")), { language: "en" });
state.data.columns = ["Category", "Value"];
state.data.rows = [{ Category: "A", Value: 1 }, { Category: "B; special", Value: 2 }, { Category: "C", Value: 3 }, { Category: "D", Value: 4 }];
Object.assign(state.chart, { type: "line", x: "Category", y: "Value", group: "", seriesLayout: "long", smallMultiples: false, xScaleMode: "category", showSymbols: true, categoryXFrom: JSON.stringify("B; special"), categoryXTo: JSON.stringify("D"), categoryXTicksMode: "custom", categoryXTicks: ["B; special", "D"] });
let categorySvg = renderChart();
assert.doesNotMatch(categorySvg, /<title>Value: 1<\/title>/);
assert.match(categorySvg, /<title>Value: 3<\/title>/);
assert.doesNotMatch(categorySvg, />C<\/text>/);
assert.match(categorySvg, />D<\/text>/);
assert.equal(state.data.rows.length, 4);
state.chart.categoryXTo = JSON.stringify("A");
assert.match(renderChart(), /class="empty-state"/);
Object.assign(state, mergeDefaults(demos.en.find((demo) => demo.chart.type === "matrixHeatmap")), { language: "en" });
state.data.columns = ["Row", "Column", "Color", "Text"];
state.data.rows = ["A", "B", "C"].flatMap((Row) => ["A", "B", "C"].map((Column) => ({ Row, Column, Color: 0.5, Text: "*" })));
Object.assign(state.chart, { matrixRow: "Row", matrixColumn: "Column", matrixColor: "Color", matrixText: "Text", matrixLower: true, categoryXFrom: JSON.stringify("B"), categoryYTo: JSON.stringify("B"), categoryYTicksMode: "custom", categoryYTicks: ["A"] });
categorySvg = renderChart();
assert.match(categorySvg, /<title>B \/ B/);
assert.doesNotMatch(categorySvg, /<title>A \/ B/);
assert.doesNotMatch(categorySvg, /<title>C \/ B/);
assert.doesNotMatch(categorySvg, /text-anchor="end"[^>]*>B<\/text>/);
assert.equal(state.data.rows.length, 9);
for (const type of ["bar", "barHorizontal", "splitBars", "line", "area", "dot", "dual", "waterfall", "interval", "arrow", "bullet", "heatmap", "matrixHeatmap"]) {
  const demo = demos.en.find((item) => item.chart.type === type);
  Object.assign(state, mergeDefaults(demo), { language: "en" });
  const categories = context.chartTest.categoryAxisValues("X");
  if (categories.length < 2) continue;
  Object.assign(state.chart, { categoryXFrom: JSON.stringify(categories[1]), categoryXTicksMode: "custom", categoryXTicks: [categories[categories.length - 1]] });
  const result = renderChart();
  assert.doesNotMatch(result, /(?:NaN|Infinity|undefined|class="empty-state")/, `${type} category range`);
  assert.ok(state.data.rows.length > 0);
}
console.log("Chart rendering regression tests passed.");
