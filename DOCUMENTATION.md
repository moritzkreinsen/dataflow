# Dataflow Documentation

## Overview

Dataflow turns uploaded tabular data into editable visualisations. A project is
identified by an unguessable URL instead of an account. Anyone holding that URL
can view and edit the project, so it should be treated like a private editing
link and stored somewhere safe.

The application is available in German and English. On the start page it uses
the browser language; projects retain their selected language.

## Workflow

### 1. Data

Import CSV, TSV, or a JSON array of objects by dropping a file, selecting a
file, or pasting its contents. The first CSV/TSV row becomes the column header.
Dataflow detects decimal commas as well as decimal points and maps likely
category, numeric, latitude, longitude, and label columns automatically.

The data table allows editing cells and column names, adding rows or columns,
and deleting individual rows after confirmation. Paste tab-separated cells into
the editor to update a rectangular range; additional rows are added as needed.
The table scrolls continuously and renders only nearby rows to handle large
datasets. Changes are saved with the existing project. Transposing uses the first column as the new column names; its
values must be nonempty and unique, and cannot equal the first column name.
Re-importing data updates the project configuration while retaining the project
link. An encrypted project must be unlocked before its data can be edited.

The duplicate check shows fully matching records and their row numbers, and
offers a separate check using selected columns. For bubble heatmaps it also
checks the configured X and Y columns and, for small multiples, every selected
panel-group column. This data-step check uses the unfiltered source data;
matrix heatmaps check their row and column fields. Visualisation key comparisons
ignore surrounding whitespace and exclude empty keys. No rows are removed or
combined automatically. The complete-record comparison preserves whitespace
and distinguishes missing/null cells from empty text.

### Password protection

Projects can be encrypted from the Data tab. The password must be entered
twice. Encryption is performed in the browser using AES-GCM with a key derived
through PBKDF2. The server stores salt, IV, derivation parameters, and
ciphertext, but not the password or plain data. To remove password protection,
the current password must be provided once.

An encrypted project still exposes its non-data presentation settings and its
project URL. Encryption protects stored data at rest; it does not turn the URL
into an access-control system and does not protect a browser where the user has
already decrypted the project.

### Project files

The Publish step can download a versioned JSON project file containing the
project's data and settings, including locally uploaded fonts. Import that file
from the Data step to create a separate project with a new link; the original
project is not overwritten. An encrypted project's data remains encrypted in
the file, whether the project is locked or unlocked, and the same password is
needed after import. Its title and presentation settings remain readable. Store
the file and password securely; the password cannot be recovered from it.

A ZIP download additionally contains PNG, PDF and TikZ exports, and SVG when
available for the visualisation. These exports are not encrypted even when the
project file is password-protected. The application asks for confirmation before
creating such an archive.

The Publish step can also permanently delete the project from the active and
legacy project storage directories after confirmation. A stale browser cannot
recreate it by saving. Previously downloaded files and independent server or
hosting-provider backups are not removed by this action.

## Visualisations

The Visualize tab only presents options that fit the selected visualisation.

### Charts

Available chart types are columns, horizontal bars, lines, point charts, areas, dot plots,
scatter plots, pie/donut charts, dual-axis charts, waterfalls, interval charts,
arrows, bullet bars, split bars, seat distributions, heatmaps, and metric cards. Depending on the chart type, Dataflow supports aggregation,
sorting, grouping, stacked and 100% stacked series, smoothed lines, markers,
legends, grids, values, and a second Y-axis.

Point charts share the line chart's data, axis and series settings, but show
markers without connecting lines. Switching between these two types preserves
the settings. Value labels have an optional background for legibility. The
all-values mode prefers vertical stacks above points, searches additional
positions and retains every label; labels moved far from their points get subtle connecting lines. These
are included in PNG, SVG and TikZ exports. Extremely dense charts may still
require a larger output size to avoid overlaps.

Stacked column charts can additionally show a total above each column,
independently of the segment labels. The total is the signed sum of the
original non-missing values, including when segments are shown as percentages.
The total is placed above the segment labels, including zero values.
Small segment labels can move away from their segments with a connecting line;
when there is not enough room for every label without overlap, increase the
chart size or reduce the label font size.

Under the custom theme, automatic color count follows the visualization's
categories or series as data and settings change. Entering a count from 1 to 64
switches to manual mode; the automatic checkbox re-enables detection. Edited
colors remain stored when fewer are visible and return when the count grows.
The shades theme distributes the needed colors across visible lightness levels
of its selected base color. Color controls also offer a swatch palette alongside
the browser's free color picker.

Single-series, unstacked columns and horizontal bars can show a second numeric
column as a wider, translucent background comparison. Both series use the same
axis, and the background values participate in automatic and manual axis
validation. Duplicate categories use the chosen sum or average aggregation;
missing comparison values remain absent. The feature is unavailable when
grouping, stacking, small multiples, multiple value columns, or count
aggregation is used.

Unstacked columns and horizontal bars can instead be shown as lollipop
charts. Each point is connected to the zero baseline, including for negative
values. Multiple groups remain supported; stacking and background comparisons
are not combined with this style.

Scatter plots can color points by a group and optionally represent a
non-negative numeric variable by bubble size. Rows without both coordinates
are omitted, rather than being plotted as zero. A missing bubble-size value
uses the standard point size. X and Y can independently use linear or
logarithmic scales and optional bounds; logarithmic axes require positive
coordinates.

Scatter plots can optionally overlay an ordinary least-squares linear trend
for all observations or separately for each color group. Each fit uses rows
with both X and Y, ignores bubble size, and is drawn only over its observed X
range. Hovering the line shows the sample size, slope and R-squared (where
defined). Every fitted group needs at least two distinct X values. To avoid
misrepresenting the model, this option requires linear axes.

For columns, bars, lines, areas, dot plots, and heatmaps, data can be supplied
either as one numeric value plus a group column or as multiple numeric series
in separate columns. In wide-format data, duplicate categories are aggregated;
missing cells remain missing. Sorting uses the first selected series.
Intervals, arrows, and bullet bars compare two numeric columns and can display
both values, their difference, or the percentage change. Duplicate categories
can be summed or averaged. Seat distributions require non-negative integer
counts and support up to 1,000 seats.

Columns, horizontal bars, lines and areas can be split into small multiples by series, with one to four
panels per row and either a shared or an independent value scale. Pie and
donut charts can also be split by a group column. Seat distributions use a
semicircular arrangement. The start-page demos include fictional examples for
each chart type in German and English.

Dual-axis charts combine two or more numeric columns across two vertical scales.
Each series can independently use columns, lines, areas or points and can be
assigned to the left or right axis. The axes can have separate unit suffixes;
series sharing an axis should use compatible units. Missing observations are omitted rather
than treated as zero. Other numerical charts offer precision, prefix and suffix
settings. Numeric value axes, both scatter axes, both dual-axis scales and date
axes support custom bounds and semicolon-separated tick values. Numeric axes
also offer automatically rounded intervals, the previous evenly spaced ticks,
and a fixed step size. Existing manual tick settings remain in effect. Blank fields
use automatic values. Numeric bounds must include all displayed values; date
bounds must include all observations. Ticks must be strictly increasing and
inside their axis range. For categorical axes, choose the first and last
category in the current display order, and optionally select individual tick
labels. The selected range limits the visualization only, not the stored data;
hidden tick labels do not hide their data points. Heatmaps support separate
category selections for both axes. Chart marks with data descriptions can be
focused by keyboard or hovered to show their values.

Horizontal and vertical grid lines can be enabled separately. The publish panel
can create an independent project copy in a new tab; password-protected data
remains encrypted in the copy.

Line charts, including small multiples, can use a logarithmic value axis. Only
strictly positive observed values and positive bounds are valid; missing
observations remain gaps. Small multiples can share a scale or use an
independent scale per panel.

Area charts also offer stacked totals and 100% stacked shares for long- and
wide-form series, with optional smoothing, markers and labels. Stacked areas
require non-negative values. If a category is missing any series, the entire
stack has a gap there; a zero total likewise has no defined percentage.
Confidence bands are available in the overlaid area mode, not the stacked
modes. Date axes retain their proportional spacing in all three modes.

Split bars display two to six numeric columns side by side for the same
categories. They support sum, average and count aggregation, sorting by the
first series, shared or independent scales, value labels and a mirrored
two-series view. Mirroring requires non-negative values. Missing values are
left blank, and the chart height grows with the number of categories in both
the preview and PNG export.

Axis titles can be taken from the source columns or written freely. Category
labels are thinned and rotated automatically where required. Value labels use a
collision-aware layout: the default avoids collisions, while the optional
"all values" mode tries alternate locations before omitting impossible labels.
This keeps dense graphics readable without hiding data points from tooltips.
For supported charts, value labels can optionally use the color of their
corresponding series or mark. Labels inside colored bars use a contrasting
background for readability. The colors are included in PNG and TikZ exports.

Chart annotations can be positioned as text or translucent rectangular
highlights using percentage coordinates. Highlights do not intercept pointer
interactions and are included in image and TikZ exports.

### Maps

Dataflow includes a bundled world-country basemap and supports three map types:

- **Symbol map:** latitude/longitude coordinates with an optional numeric size.
- **Locator map:** consistently sized geographic markers.
- **Choropleth map:** country names or ISO-M49 values joined to a numeric column.

For symbol and locator maps, choose marker shape, labels, grouping of nearby
markers, style, zoom, center, and automatic fitting to the supplied points.
For choropleths, choose aggregation and a sequential or diverging color scale.
All map types can show an optional legend title and a concise annotation.

Country names for choropleths must match the English country names in the
bundled geometry, or use ISO-M49 numeric codes. The world geometry is sourced
from Natural Earth and is included locally, so maps do not require a third
party map API or visitor tracking.

### Tables

Tables support visible-column selection, row limits, initial sorting, reader
search, pagination, sortable headers, fixed first column, compact spacing, and
first-row highlighting. Numeric cells can be rendered as a color scale or as
in-cell bars. Alignment can be automatic, left, centered, or right.

For multilevel column headers, enter one group name per line for each visible
column, starting with the outermost group. Adjacent columns with the same
group path are combined. In mobile row layout, each value includes its group
path. Column sorting continues to operate on the individual column.

The shared color scale applies to selected numeric columns and takes precedence
over their individual cell visualization. Its endpoint colors and optional
minimum and maximum are configurable; blank limits are calculated across the
selected columns and all source rows, independently of sorting or pagination.
Values outside explicit limits use the nearest endpoint color. Group headers
and shared cell colors are included in PNG and TikZ exports.

Each column's design settings can specify a display heading independently of
its unique data-column name. Repeated display headings are allowed, while
sorting and other column assignments continue to use the data-column name.
Headings can be rotated 90 degrees individually or together, clockwise or
counterclockwise; individual columns can override the table's direction. Table-specific
number-format controls set the number of decimal places and optionally retain
trailing zeroes. Table font size is configurable independently of the title.
The format height sets the table preview's scrollable area; exported tables
expand as needed to avoid clipping. These settings are included in PNG and TikZ exports.

Each visible column can override the cell visualization: text, numeric heatmap,
numeric bar, category color (optionally based on another column), mini line,
mini columns, image URL, or ISO two-letter country flag. Mini charts accept a
JSON array of numbers or semicolon-separated numeric values in each cell.
Images are loaded directly from the specified HTTP(S) URL by the reader's
browser, so use trusted sources. Sortability can be configured per column.
The optional mobile row layout retains sortable column headers above the rows.
Each column can override text alignment and colors. Rows can be highlighted
when a selected column equals a chosen value.
Table and metric-card PNG export captures the current filtered table page (or
all filtered rows when pagination is disabled). SVG export is not available
for these HTML-based visualizations. External table images must allow CORS;
otherwise PNG export reports an error instead of silently omitting them.

Search and header sorting work in the rendered project, not merely in the
editor. Table state is stored with the project so the view stays consistent
when the project link is opened again.

## Annotation and design

Use the Annotate tab for title, description, source, byline, palette,
background, text color, typography, and dimensions. Dataflow includes named
color themes and an "Own" theme for individual color choices.

SVG-based charts and maps can have multiple text annotations. Their horizontal
and vertical positions are percentages of the graphic; text size and color can
be changed independently. The annotations are part of the SVG and appear in
SVG-based exports. They are not yet available for tables or metric cards.

Typography can use a system font, a hosted web-font stylesheet URL, or an
uploaded font file. Uploaded font data is stored inside the project so a
published project remains portable. Use only font files and hosted stylesheets
you are entitled to distribute.

## Publishing and exports

The Publish tab provides the project link, a small text-file download containing
the URL, an embed snippet, and SVG/PNG exports. Embeds are read-only previews;
the full project URL remains the editing link.

PNG export rasterises the entire visualisation stage so title, description,
chart, legend, source, and byline retain their relative layout. SVG export is
available for SVG-based charts and maps.

## Storage and deployment

Each project is a JSON file. By default it is stored beneath `storage/projects`.
For a hosted instance, configure `app/local.php` with an absolute `project_dir`
outside the Git checkout and, ideally, outside the public web root. The PHP
process must be allowed to create and write that directory.

This separation is important for updates: application files can be refreshed
with `git pull --ff-only` without touching existing projects, including
encrypted payloads. Details and the one-time legacy migration are in
[DEPLOYMENT.md](DEPLOYMENT.md).

## Privacy and indexing

Dataflow ships with a site-wide `robots.txt` disallow rule and matching
`noindex`, `nofollow`, `noarchive`, and `nosnippet` response metadata. These
instructions request that compliant crawlers do not index the application; they
do not replace server access controls for a public host.

No analytics, user account, or external mapping service is required by the
application. The hosting provider and the web server can still log requests as
part of normal server operation.

## Updating

Before updating, verify that `app/local.php` points to the persistent project
directory. Then update the tracked application files:

```sh
git pull --ff-only
```

Keep backups of the persistent project directory. A project URL is not
recoverable from the application interface if it is lost.

## Technical layout

- `index.php`: browser shell, project URL routing, no-index headers
- `api.php`: JSON project create, load, and save API
- `app/project_store.php`: token validation, project storage, migration
- `assets/js/app.js`: editor, rendering, encryption, export, localisation
- `assets/css/app.css`: responsive editor and presentation styles
- `assets/data/world-countries.geojson`: locally bundled country geometry

The project uses plain PHP, JavaScript, CSS, and browser WebCrypto. There is no
database, package manager, compilation step, or external API dependency.

## TikZ export

The publishing panel can download or copy the preview as a `.tex` figure, or as a `table` environment for tables, with optional placeholder caption and label. Add `\usepackage{tikz,graphicx}` to the document preamble and include the downloaded file with `\input{...}`. TikZ always uses a scale factor of 1; the export scale setting applies to raster exports. The output uses ASCII LaTeX commands for common accented letters, Greek symbols and punctuation so it can also be used with PDFLaTeX. Characters outside the supported set are shown as `[U+...]` codes rather than being silently lost. Images are approximated with colored rectangles at up to 64 by 64 pixels; external image servers must permit CORS access. Flag emoji are represented by their ISO country code. SVG curves are approximated by line segments, and fonts may differ from the browser preview.

Run `node tests/pdftex-export.test.cjs` to compile the export regression
fixture with PDFLaTeX when it is available on the command path.

## PNG export

The publishing panel offers a margin from 0 to 100 pixels and a scale factor
from 1 to 4. The default margin is 32 pixels and the default scale is 1. The
displayed output dimensions include the margin and scale factor. Scaling
increases the pixel dimensions of the complete image, including its text.
Unused space at both sides of SVG charts is trimmed in exports while preserving
visible content and stroke clearance; the chosen margin is then added outside it.
Table and metric-card images are rendered locally in the browser with the
bundled html2canvas 1.4.1 library, distributed under its MIT license in
`assets/vendor/html2canvas/LICENSE`. No rendering service receives the data.

## Heatmap Color Scales

Heatmaps accept long-form data with an X column, a group column for the Y
categories and a numeric value column, or wide-form data with one value column
per Y category. Missing observations remain empty. For a red-yellow-green or
custom scale, edit two to eight ascending numeric stops and their colors.
Continuous mode interpolates colors between stops; discrete mode applies each
color from its threshold until the next threshold. Values beyond the endpoints
use the nearest endpoint color. The optional legend is included in exports.

Heatmap small multiples can use long-form data with separate X category, Y
category, value and panel-group columns. Wide-form data can use a group column
with one numeric column per category, or assign each numeric column to a panel
and a category label. The axes can be swapped, so items in wide rows can appear
vertically. The grid column count, panel titles, category order, visible ranges,
and value labels are configurable. List custom category orders one per line;
unlisted categories follow in their original order. Duplicate observations use
the selected aggregation. Empty or nonnumeric observations do not become zero.

Shared theme scales use a common range for all panels. Shared custom scales use
the configured absolute thresholds. Independent scales map each panel's visible
numeric range to the full color range, with a separate legend for each panel;
the same color can therefore represent different values in different panels.

An optional column chart can be placed above a heatmap or matrix heatmap. Enter
or upload separate CSV/TSV data, then assign its category and numeric value
columns and, optionally, columns for the `n` label and panel group. Categories
must match the visible heatmap columns. Each category/panel combination must be
unique; without a panel column the same values are used in each panel. Missing
bar values leave the corresponding position empty. Visible-axis filters apply to
both layers, and all panels use a common bar scale. These additional data are
saved with the project data and are covered by the project's password protection
when enabled.

Numeric heatmap cells can also be hatched when their displayed, aggregated value
meets a chosen comparison and threshold. Line direction, spacing, width and
color are adjustable. Hatching overlays the cell color and does not apply to
missing cells. The overlay and bars are included in PNG, SVG and TikZ exports.

The number-format panel can display a fixed number of decimal places, including
trailing zeroes. This setting applies to formatted values in the visualization
and exports; it does not modify the underlying data.

### Matrix Heatmaps

The matrix heatmap uses one row per cell, with separate columns for row label,
column label, color value and optional displayed text. Each row/column pair
must be unique. Numeric values can use the configured heatmap scale, categorical
values can be assigned individual colors, and direct colors use six-digit hex
values. Missing cells remain uncolored; a colored cell can have an empty text
label. The lower-triangle option uses a common row and column order, and column
labels can be rotated. Larger matrices expand the export dimensions to preserve
cell detail. The German and English demos include a fictional matrix example.

### Bubble Heatmaps

Use long-form observations with categorical X and Y columns and separate
numeric columns for color and circle area. One or more grouping columns define
each small-multiple panel. By default, repeated X/Y/group combinations stop
rendering and the sidebar lists the conflicting values and original row numbers.
Choose one or more exact-value data filters (after trimming surrounding
whitespace), or explicitly select sum or unweighted mean aggregation for
duplicate combinations. Aggregation is applied independently
to nonempty color and size values; the n row is never aggregated. Neither
filtering nor aggregation modifies the source rows. Filter values are stored
with the project data and are protected by project encryption when enabled.
Areas, not radii, are proportional to nonnegative size values;
the size scale is shared across panels. Color uses either the shared visible
data range or the configured absolute heatmap color stops. Missing color or
size values leave a position empty. An actual zero size is marked by a small
outlined dot, rather than being mistaken for a missing observation.

An optional numeric n column displays one value above each X category. Nonempty
n values must agree for all rows of that category within a panel. Category
ranges apply across all panels. Circle
tooltips show the two values. Both legends and the n row are included in PNG,
SVG and TikZ exports. Separate German and English fictional demos are provided.
Panel titles can optionally be centered on gray bands, X categories placed
horizontally above the matrix, and an axis title added below each panel. Use two
grid columns for a 2-by-2 arrangement of four groups.
Panel titles can alternatively appear vertically on the left. Row height can
be set directly, or fitted to the chart height in the Format settings; width
and grid columns remain independent. Circle sizes and axis text shrink with the
rows. When the target height cannot accommodate the minimum row spacing and
the selected legends, the chart grows beyond that target instead of overlapping.
The chart height does not include the separate project title, description or
footer, which can add height to exported images.

## Date axes

Line and area charts can use a date axis instead of equally spaced categories.
Supply valid ISO calendar dates (`YYYY-MM-DD`) in the X column. Dates are
ordered chronologically and spaced according to elapsed time; invalid dates
are rejected. This also applies to small multiples and logarithmic line charts.
Empty values in long-form line and area series are displayed as gaps.

## Confidence intervals

For line and area charts using long-form series, select numeric lower and upper
bound columns to overlay a confidence band, error bars, or both. Scatter plots
and long-form dot plots support error bars. The bounds are supplied by the data;
the application does not calculate confidence intervals. Except in scatter plots,
each X/group pair must
occur at most once and each nonempty observation must include a value and both
bounds with lower <= value <= upper. Logarithmic line charts require positive
bounds; logarithmic scatter Y axes also require positive bounds. Completely empty observations produce gaps. Bands are available with
date axes and small multiples as well as ordinary category axes.
