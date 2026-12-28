(function () {
  "use strict";

  const boot = window.DATAFLOW_BOOT || {};
  const palettes = {
    Dataflow: ["#1b73e8", "#e34f4f", "#f2b84b", "#3b9564", "#7b61ff", "#2aa6a1"],
    Editorial: ["#202124", "#5f6368", "#d93025", "#f9ab00", "#188038", "#1a73e8"],
    Alpine: ["#006d77", "#83c5be", "#ffddd2", "#e29578", "#264653", "#f4a261"],
    Signal: ["#004e98", "#ff6700", "#c0c0c0", "#3a6ea5", "#ebebeb", "#0f7173"],
    Print: ["#111111", "#555555", "#888888", "#bbbbbb", "#dddddd", "#f2f2f2"],
    Bloom: ["#b71f5c", "#e16462", "#f2bd45", "#2a9d8f", "#2878b5", "#6d5dfc"],
    Contrast: ["#e6194b", "#3cb44b", "#4363d8", "#f58231", "#911eb4", "#42d4f4", "#a87800", "#f032e6", "#469990", "#800000", "#808000", "#000075", "#bfef45", "#9a6324", "#dcbeff", "#fabed4", "#ffd8b1", "#aaffc3", "#a9a9a9", "#000000", "#0097a7", "#ffca28", "#7b5544", "#ba68c8"]
  };

  const translations = {
    de: {
      language: "Sprache", german: "Deutsch", english: "English",
      data: "Daten", visualize: "Visualisieren", annotate: "Beschriften", publish: "Veröffentlichen",
      creating: "Erstellen", demo: "Demo", workflow: "Workflow", saving: "Speichert...", saved: "Gespeichert", ready: "Bereit", localProject: "Lokales Projekt", copied: "Kopiert", notSaved: "Nicht gespeichert",
      uploadData: "Daten hochladen", dropData: "CSV, TSV oder JSON hier ablegen", uploadHint: "Die erste Zeile wird als Spaltenkopf gelesen. JSON sollte ein Array aus Objekten sein.", fileChoose: "Datei auswählen", pasteData: "Direkt einfügen", pasteExample: "Jahr,Produkt,Umsatz\n2024,Atlas,91", importData: "Daten übernehmen", rowsColumns: "{rows} Zeilen, {columns} Spalten",
      passwordProtection: "Passwortschutz", encryptedStored: "Die Daten sind sicher verschlüsselt gespeichert. Methode: {method}.", encryptedWith: "Die Daten sind sicher mit {method} verschlüsselt. Ohne Passwort können Personen mit Webspace-Zugriff die gespeicherten Daten nicht entschlüsseln.", enterPassword: "Passwort eingeben", decryptData: "Daten entschlüsseln", passwordToRemove: "Passwort zum Entfernen", removeProtection: "Passwortschutz entfernen", unencryptedStored: "Die Daten liegen derzeit unverschlüsselt auf dem Server.", setPassword: "Passwort festlegen", confirmPassword: "Passwort wiederholen", encryptData: "Mit Passwort verschlüsseln",
      visualization: "Visualisierung", bar: "Säulen", horizontalBar: "Balken", line: "Linie", area: "Fläche", dot: "Dot-Plot", scatter: "Streudiagramm", pie: "Kreis", dual: "Zwei Y-Achsen", waterfall: "Waterfall", table: "Tabelle", cards: "Kennzahlen", heatmap: "Heatmap", map: "Karte",
      aggregation: "Aggregation", sum: "Summe", average: "Durchschnitt", count: "Anzahl", sorting: "Sortierung", original: "Original", ascending: "Aufsteigend", descending: "Absteigend", category: "X / Kategorie", xValue: "X / Wert", yValue: "Y / Wert", group: "Gruppe / Serie", none: "Keine", label: "Beschriftung", automatic: "Automatisch", columns: "Spalten", tableOptions: "Tabelle", maximumRows: "Maximale Zeilen", sortBy: "Sortieren nach", originalOrder: "Originalreihenfolge", direction: "Richtung", visibleColumns: "Sichtbare Spalten",
      mapType: "Kartentyp", symbolMap: "Symbolkarte", locatorMap: "Locator-Karte", choroplethMap: "Flächenkarte", mapData: "Kartendaten", country: "Land / ISO-M49", countryHint: "Ländernamen müssen den englischen Namen der Weltkarte entsprechen (z. B. Germany) oder als ISO-M49-Code vorliegen (z. B. 276).", latitude: "Latitude", longitude: "Longitude", symbolSize: "Symbolgröße", uniform: "Einheitlich", mapDesign: "Kartengestaltung", mapStyle: "Kartenstil", mapLight: "Hell", mapMuted: "Gedämpft", mapDark: "Dunkel", mapView: "Kartenausschnitt", mapZoom: "Zoom", mapCenterLat: "Mittelpunkt Latitude", mapCenterLon: "Mittelpunkt Longitude", mapLabels: "Ortslabels anzeigen", mapLegend: "Legende anzeigen", mapCluster: "Nahe Symbole gruppieren", mapShape: "Symbolform", circle: "Kreis", square: "Quadrat", diamond: "Raute", mapAnnotation: "Kartenanmerkung", mapAnnotationPlaceholder: "z. B. Schwerpunkt in Europa", mapLegendTitle: "Legendentitel", mapColorScale: "Farbskala", sequential: "Sequenziell", diverging: "Divergierend", mapFitData: "Ausschnitt an Daten anpassen",
      axisLabels: "Achsenbeschriftungen", xAxis: "X-Achse", yAxis: "Y-Achse", columnLabel: "Spaltenlabel", customText: "Eigener Text", xAxisText: "Text unter der X-Achse", yAxisText: "Text an der Y-Achse", xAxisPlaceholder: "z. B. Monat oder Zeitraum", yAxisPlaceholder: "z. B. Umsatz in EUR",
      appearance: "Darstellung", horizontalBars: "Balken horizontal", stackSeries: "Serien stapeln", stackPercent: "Auf 100 % stapeln", showLegend: "Legende anzeigen", showGrid: "Raster anzeigen", showValues: "Werte beschriften", showSymbols: "Punktmarker anzeigen", donut: "Kreis als Donut", smoothLines: "Linien glätten", waterfallTotal: "Gesamtsumme", primaryAxis: "Linke Y-Achse", secondaryAxis: "Rechte Y-Achse", secondaryAxisLabel: "Beschriftung der rechten Y-Achse", columnsAndLine: "Säulen und Linie", twoLines: "Zwei Linien", searchable: "Suche anzeigen", pagination: "Seitennavigation", rowsPerPage: "Zeilen pro Seite", stickyFirstColumn: "Erste Spalte fixieren", compactTable: "Kompakte Darstellung", sortableColumns: "Spalten sortierbar", highlightFirstRow: "Erste Zeile hervorheben", tableCellStyle: "Zellvisualisierung", noCellStyle: "Keine", heatmapCells: "Farbskala", barsInCells: "Balken in Zellen", tableAlignment: "Ausrichtung", autoAlignment: "Automatisch", alignLeft: "Links", alignCenter: "Zentriert", alignRight: "Rechts", previous: "Zurück", next: "Weiter", searchTable: "Tabelle durchsuchen", page: "Seite {page} von {pages}", labelDensity: "Beschriftungen", labelSmart: "Automatisch ohne Überschneidungen", labelAll: "Alle Werte (bei Bedarf versetzt)", labelNone: "Keine",
      text: "Text", title: "Titel", titleSize: "Titelgröße", description: "Beschreibung", descriptionSize: "Beschreibung Schriftgröße", source: "Quelle", byline: "Byline", theme: "Theme", custom: "Eigene", color: "Farbe", background: "Hintergrund", darkPreview: "Dunkle Vorschau", font: "Schrift", fontSource: "Quelle", systemFont: "Systemschrift", googleFontUrl: "Google Font URL", ownFile: "Eigene Datei", ownFontFile: "Eigene Schriftdatei", active: "Aktiv", format: "Format", width: "Breite", height: "Höhe", padding: "Innenabstand", radius: "Radius",
      projectLink: "Projektlink", linkHint: "Wer diesen Link besitzt, kann das Projekt ansehen und bearbeiten. Es gibt keinen Login und keine Wiederherstellung ohne Link.", copy: "Kopieren", saveNow: "Jetzt speichern", txtLink: "TXT-Link", embed: "Einbetten", copyEmbed: "Embed kopieren", downloadSvg: "SVG herunterladen", downloadPng: "PNG herunterladen", privacy: "Datenschutz", privacyHint: "Die Daten liegen als JSON-Datei auf dem Webspace {domain}. Die zufällige URL ist der Zugriffsschutz; für sensible Daten kann zusätzlich der Passwortschutz unter „Daten“ aktiviert werden.", notSavedYet: "Noch nicht gespeichert",
      noData: "Noch keine Daten geladen.", selectColumn: "Mindestens eine Tabellenspalte auswählen.", previewAfterUpload: "Daten hochladen, dann erscheint hier die Vorschau.", chooseNumeric: "Für diese Visualisierung bitte eine numerische Wertespalte auswählen.", scatterNumeric: "Ein Punktdiagramm benötigt zwei numerische Spalten für X und Y.", choroplethNumeric: "Für eine Flächenkarte bitte eine Länder- und eine numerische Wertespalte auswählen.", mapCoordinates: "Für eine Karte bitte numerische Latitude- und Longitude-Spalten auswählen.", invalidCoordinates: "Die Koordinaten liegen außerhalb der gültigen Bereiche für Latitude und Longitude.", loadingChoropleth: "Flächenkarte wird geladen ...", mapSymbolDescription: "Symbolkarte aus Latitude- und Longitude-Daten", mapLocatorDescription: "Locator-Karte aus Latitude- und Longitude-Daten", mapChoroplethDescription: "Flächenkarte nach Ländern",
      passwordMin: "Bitte ein Passwort mit mindestens 8 Zeichen verwenden.", passwordMismatch: "Die Passwörter stimmen nicht überein.", loadDataFirst: "Bitte zuerst Daten laden.", encryptionFailed: "Die Daten konnten nicht verschlüsselt werden.", decryptFailed: "Das Passwort passt nicht oder die Daten konnten nicht entschlüsselt werden.", removeFailed: "Das Passwort passt nicht. Der Passwortschutz wurde nicht entfernt.", homeConfirm: "Bist du sicher, dass du das aktuelle Projekt und die Projekt-URL gespeichert hast?", decryptBeforeImport: "Bitte die vorhandenen Daten zuerst mit dem Passwort entschlüsseln, bevor neue Daten übernommen werden.", importFailed: "Die Daten konnten nicht gelesen werden. Bitte CSV, TSV oder ein JSON-Array verwenden.", cryptoUnavailable: "WebCrypto ist in diesem Browser oder Kontext nicht verfügbar.", column: "Spalte", row: "Zeile", noGroup: "Ohne Gruppe", value: "Wert", point: "Punkt", unknown: "Unbekannt", createdWith: "Erstellt mit Dataflow", untitledProject: "Unbenanntes Projekt"
    },
    en: {
      language: "Language", german: "Deutsch", english: "English",
      data: "Data", visualize: "Visualize", annotate: "Annotate", publish: "Publish",
      creating: "Create", demo: "Demo", workflow: "Workflow", saving: "Saving...", saved: "Saved", ready: "Ready", localProject: "Local project", copied: "Copied", notSaved: "Not saved",
      uploadData: "Upload data", dropData: "Drop CSV, TSV, or JSON here", uploadHint: "The first row is read as column headers. JSON should be an array of objects.", fileChoose: "Choose file", pasteData: "Paste directly", pasteExample: "Year,Product,Revenue\n2024,Atlas,91", importData: "Import data", rowsColumns: "{rows} rows, {columns} columns",
      passwordProtection: "Password protection", encryptedStored: "The data is securely stored encrypted. Method: {method}.", encryptedWith: "The data is securely encrypted with {method}. Without the password, people with webspace access cannot decrypt the stored data.", enterPassword: "Enter password", decryptData: "Decrypt data", passwordToRemove: "Password to remove protection", removeProtection: "Remove password protection", unencryptedStored: "The data is currently stored unencrypted on the server.", setPassword: "Set password", confirmPassword: "Repeat password", encryptData: "Encrypt with password",
      visualization: "Visualization", bar: "Column", horizontalBar: "Bar", line: "Line", area: "Area", dot: "Dot plot", scatter: "Scatter", pie: "Pie", dual: "Dual axis", waterfall: "Waterfall", table: "Table", cards: "Metrics", heatmap: "Heatmap", map: "Map",
      aggregation: "Aggregation", sum: "Sum", average: "Average", count: "Count", sorting: "Sorting", original: "Original", ascending: "Ascending", descending: "Descending", category: "X / Category", xValue: "X / Value", yValue: "Y / Value", group: "Group / Series", none: "None", label: "Label", automatic: "Automatic", columns: "Columns", tableOptions: "Table", maximumRows: "Maximum rows", sortBy: "Sort by", originalOrder: "Original order", direction: "Direction", visibleColumns: "Visible columns",
      mapType: "Map type", symbolMap: "Symbol map", locatorMap: "Locator map", choroplethMap: "Choropleth map", mapData: "Map data", country: "Country / ISO-M49", countryHint: "Country names must match the English names in the world map (for example, Germany) or use ISO-M49 codes (for example, 276).", latitude: "Latitude", longitude: "Longitude", symbolSize: "Symbol size", uniform: "Uniform", mapDesign: "Map design", mapStyle: "Map style", mapLight: "Light", mapMuted: "Muted", mapDark: "Dark", mapView: "Map view", mapZoom: "Zoom", mapCenterLat: "Center latitude", mapCenterLon: "Center longitude", mapLabels: "Show place labels", mapLegend: "Show legend", mapCluster: "Group nearby symbols", mapShape: "Symbol shape", circle: "Circle", square: "Square", diamond: "Diamond", mapAnnotation: "Map annotation", mapAnnotationPlaceholder: "e.g. focus in Europe", mapLegendTitle: "Legend title", mapColorScale: "Color scale", sequential: "Sequential", diverging: "Diverging", mapFitData: "Fit view to data",
      axisLabels: "Axis labels", xAxis: "X axis", yAxis: "Y axis", columnLabel: "Column label", customText: "Custom text", xAxisText: "Text below the X axis", yAxisText: "Text beside the Y axis", xAxisPlaceholder: "e.g. month or period", yAxisPlaceholder: "e.g. revenue in EUR",
      appearance: "Appearance", horizontalBars: "Horizontal bars", stackSeries: "Stack series", stackPercent: "Stack to 100%", showLegend: "Show legend", showGrid: "Show grid", showValues: "Show values", showSymbols: "Show point markers", donut: "Show as donut", smoothLines: "Smooth lines", waterfallTotal: "Total", primaryAxis: "Left Y axis", secondaryAxis: "Right Y axis", secondaryAxisLabel: "Right Y-axis label", columnsAndLine: "Columns and line", twoLines: "Two lines", searchable: "Show search", pagination: "Pagination", rowsPerPage: "Rows per page", stickyFirstColumn: "Sticky first column", compactTable: "Compact layout", sortableColumns: "Sortable columns", highlightFirstRow: "Highlight first row", tableCellStyle: "Cell visualization", noCellStyle: "None", heatmapCells: "Color scale", barsInCells: "Bars in cells", tableAlignment: "Alignment", autoAlignment: "Automatic", alignLeft: "Left", alignCenter: "Centered", alignRight: "Right", previous: "Previous", next: "Next", searchTable: "Search table", page: "Page {page} of {pages}", labelDensity: "Labels", labelSmart: "Automatic, without overlaps", labelAll: "All values (offset if needed)", labelNone: "None",
      text: "Text", title: "Title", titleSize: "Title size", description: "Description", descriptionSize: "Description font size", source: "Source", byline: "Byline", theme: "Theme", custom: "Custom", color: "Color", background: "Background", darkPreview: "Dark preview", font: "Font", fontSource: "Source", systemFont: "System font", googleFontUrl: "Google Font URL", ownFile: "Own file", ownFontFile: "Own font file", active: "Active", format: "Format", width: "Width", height: "Height", padding: "Padding", radius: "Radius",
      projectLink: "Project link", linkHint: "Anyone with this link can view and edit the project. There is no login and no recovery without the link.", copy: "Copy", saveNow: "Save now", txtLink: "TXT link", embed: "Embed", copyEmbed: "Copy embed", downloadSvg: "Download SVG", downloadPng: "Download PNG", privacy: "Privacy", privacyHint: "The data is stored as a JSON file on the webspace {domain}. The random URL protects access; password protection can also be enabled under “Data” for sensitive data.", notSavedYet: "Not saved yet",
      noData: "No data loaded yet.", selectColumn: "Select at least one table column.", previewAfterUpload: "Upload data to see the preview.", chooseNumeric: "Select a numeric value column for this visualization.", scatterNumeric: "A scatter chart needs two numeric columns for X and Y.", choroplethNumeric: "A choropleth map needs a country column and a numeric value column.", mapCoordinates: "A map needs numeric latitude and longitude columns.", invalidCoordinates: "The coordinates are outside the valid latitude and longitude ranges.", loadingChoropleth: "Loading choropleth map ...", mapSymbolDescription: "Symbol map from latitude and longitude data", mapLocatorDescription: "Locator map from latitude and longitude data", mapChoroplethDescription: "Choropleth map by country",
      passwordMin: "Use a password with at least 8 characters.", passwordMismatch: "The passwords do not match.", loadDataFirst: "Load data first.", encryptionFailed: "The data could not be encrypted.", decryptFailed: "The password is incorrect or the data could not be decrypted.", removeFailed: "The password is incorrect. Password protection was not removed.", homeConfirm: "Are you sure you have saved the current project and its project URL?", decryptBeforeImport: "Decrypt the existing data with the password before importing new data.", importFailed: "The data could not be read. Use CSV, TSV, or a JSON array.", cryptoUnavailable: "WebCrypto is not available in this browser or context.", column: "Column", row: "Row", noGroup: "No group", value: "Value", point: "Point", unknown: "Unknown", createdWith: "Created with Dataflow", untitledProject: "Untitled project"
    }
  };

  Object.assign(translations.de, { interval: "Intervalle", arrow: "Pfeile", bullet: "Bullet-Balken", startValue: "Startwert", endValue: "Endwert / Ziel", seriesLayout: "Datenreihen", longSeries: "Eine Wertespalte und Gruppe", wideSeries: "Mehrere Wertespalten", seriesColumns: "Wertespalten", comparisonLabels: "Werte anzeigen", bothValues: "Beide Werte", changeValue: "Differenz", percentChange: "Veränderung in %", missingComparison: "Bitte zwei numerische Wertespalten auswählen.", noComparison: "Keine Zeile mit zwei gültigen Werten gefunden." });
  Object.assign(translations.en, { interval: "Range", arrow: "Arrow", bullet: "Bullet bars", startValue: "Start value", endValue: "End value / target", seriesLayout: "Data series", longSeries: "One value and a group column", wideSeries: "Multiple value columns", seriesColumns: "Value columns", comparisonLabels: "Values to show", bothValues: "Both values", changeValue: "Difference", percentChange: "Percent change", missingComparison: "Select two numeric value columns.", noComparison: "No row contains two valid values." });
  Object.assign(translations.de, { seats: "Sitzverteilung", invalidSeats: "Die Sitzverteilung benötigt nichtnegative ganze Sitzanzahlen mit insgesamt 1 bis 1.000 Sitzen." });
  Object.assign(translations.en, { seats: "Seat distribution", invalidSeats: "Seat counts must be non-negative integers with a total of 1 to 1,000 seats." });
  Object.assign(translations.de, { multiples: "Kleine Vielfache", multipleColumns: "Spalten im Raster", multipleScale: "Skalierung", sharedScale: "Gemeinsame Skala", separateScale: "Eigene Skala je Diagramm", pieGroup: "Aufteilung nach", noNegativePie: "Kreisdiagramme benötigen nichtnegative Werte mit einer positiven Summe." });
  Object.assign(translations.en, { multiples: "Small multiples", multipleColumns: "Grid columns", multipleScale: "Scaling", sharedScale: "Shared scale", separateScale: "Independent scales", pieGroup: "Split by", noNegativePie: "Pie charts require non-negative values with a positive total." });
  Object.assign(translations.de, { numberFormat: "Zahlenformat", decimalPlaces: "Nachkommastellen", valuePrefix: "Präfix", valueSuffix: "Suffix / Einheit", customRange: "Eigener Achsenbereich", axisMin: "Minimum", axisMax: "Maximum", axisRangeHint: "Leer lassen für automatische Grenzen.", invalidRange: "Der Achsenbereich muss gültig sein und alle dargestellten Werte einschließen." });
  Object.assign(translations.en, { numberFormat: "Number format", decimalPlaces: "Decimal places", valuePrefix: "Prefix", valueSuffix: "Suffix / unit", customRange: "Custom axis range", axisMin: "Minimum", axisMax: "Maximum", axisRangeHint: "Leave blank for automatic limits.", invalidRange: "The axis range must be valid and include all displayed values." });
  Object.assign(translations.de, { primaryType: "Darstellung linke Achse", secondaryType: "Darstellung rechte Achse", seriesPoints: "Punkte", dualExplain: "Die beiden Reihen verwenden jeweils ihre eigene Y-Achse." });
  Object.assign(translations.en, { primaryType: "Left axis display", secondaryType: "Right axis display", seriesPoints: "Points", dualExplain: "Each series uses its own Y axis." });
  Object.assign(translations.de, { pointChart: "Punktdiagramm" });
  Object.assign(translations.en, { pointChart: "Point chart" });
  Object.assign(translations.de, { leftUnit: "Einheit linke Achse", rightUnit: "Einheit rechte Achse" });
  Object.assign(translations.en, { leftUnit: "Left axis unit", rightUnit: "Right axis unit" });
  Object.assign(translations.de, { extraSeries: "Weitere Reihen", addSeries: "Reihe hinzufügen", removeSeries: "Reihe entfernen", seriesColumn: "Wertespalte", seriesType: "Darstellung", seriesAxis: "Achse", axisLeft: "Links", axisRight: "Rechts", noMoreSeries: "Keine weitere numerische Spalte verfügbar." });
  Object.assign(translations.en, { extraSeries: "Additional series", addSeries: "Add series", removeSeries: "Remove series", seriesColumn: "Value column", seriesType: "Display", seriesAxis: "Axis", axisLeft: "Left", axisRight: "Right", noMoreSeries: "No additional numeric column is available." });
  Object.assign(translations.de, { axisScale: "Wertachse", linearScale: "Linear", logScale: "Logarithmisch", invalidLog: "Eine logarithmische Achse benötigt ausschließlich positive Werte und positive Achsengrenzen." });
  Object.assign(translations.en, { axisScale: "Value axis", linearScale: "Linear", logScale: "Logarithmic", invalidLog: "A logarithmic axis requires positive values and positive axis limits." });
  Object.assign(translations.de, { annotations: "Diagrammanmerkungen", addAnnotation: "Anmerkung hinzufügen", removeAnnotation: "Anmerkung entfernen", annotationText: "Text", annotationX: "Position horizontal (%)", annotationY: "Position vertikal (%)", annotationSize: "Schriftgröße", annotationColor: "Textfarbe" });
  Object.assign(translations.en, { annotations: "Chart annotations", addAnnotation: "Add annotation", removeAnnotation: "Remove annotation", annotationText: "Text", annotationX: "Horizontal position (%)", annotationY: "Vertical position (%)", annotationSize: "Font size", annotationColor: "Text color" });
  Object.assign(translations.de, { annotationKind: "Art", annotationTextKind: "Text", annotationRegion: "Hervorhebung", annotationWidth: "Breite (%)", annotationHeight: "Höhe (%)", annotationOpacity: "Deckkraft (%)", annotationFill: "Flächenfarbe" });
  Object.assign(translations.en, { annotationKind: "Type", annotationTextKind: "Text", annotationRegion: "Highlight", annotationWidth: "Width (%)", annotationHeight: "Height (%)", annotationOpacity: "Opacity (%)", annotationFill: "Fill color" });
  Object.assign(translations.de, { tableColumnDesign: "Spaltengestaltung", inheritStyle: "Tabellenvorgabe", cellText: "Text", cellCategory: "Kategorienfarbe", cellLine: "Mini-Linie", cellColumns: "Mini-Säulen", cellImage: "Bild aus URL", cellFlag: "Länderflagge (ISO 2)", cellColorBy: "Farbe nach Spalte", cellSelf: "Eigener Zellwert", cellSortable: "Sortierbar", mobileCards: "Mobile Einzelansicht", sparklineHint: "Mini-Diagramme: Zahlen je Zelle mit Semikolon trennen oder als JSON-Array angeben.", imagePrivacy: "Bild-URLs werden beim Anzeigen direkt vom Browser geladen." });
  Object.assign(translations.en, { tableColumnDesign: "Column design", inheritStyle: "Table default", cellText: "Text", cellCategory: "Category color", cellLine: "Mini line", cellColumns: "Mini columns", cellImage: "Image from URL", cellFlag: "Country flag (ISO 2)", cellColorBy: "Color by column", cellSelf: "Cell value", cellSortable: "Sortable", mobileCards: "Mobile row layout", sparklineHint: "Mini charts: separate numbers in each cell with semicolons or use a JSON array.", imagePrivacy: "Image URLs are loaded directly by the viewer's browser." });
  Object.assign(translations.de, { columnColors: "Eigene Spaltenfarben", rowHighlight: "Zeilen hervorheben", rowMatchColumn: "Spalte für Bedingung", rowMatchValue: "Wert entspricht", rowHighlightColor: "Zeilenfarbe", noHighlight: "Keine Hervorhebung" });
  Object.assign(translations.en, { columnColors: "Custom column colors", rowHighlight: "Highlight rows", rowMatchColumn: "Condition column", rowMatchValue: "Value equals", rowHighlightColor: "Row color", noHighlight: "No highlighting" });
  Object.assign(translations.de, { paletteContrast: "Kontrastreich (24 Farben)", paletteShades: "Abstufungen", paletteBase: "Basisfarbe", paletteHint: "Bei vielen Kategorien sind Farben allein nicht immer eindeutig unterscheidbar." });
  Object.assign(translations.en, { paletteContrast: "High contrast (24 colors)", paletteShades: "Shades", paletteBase: "Base color", paletteHint: "With many categories, colors alone are not always easy to distinguish." });
  Object.assign(translations.de, { customColorCount: "Anzahl Farben", detectColorCount: "Anzahl automatisch ermitteln", customColorHint: "Die Anzahl wird anhand der aktuellen Visualisierung geschätzt; einzelne Farben bleiben anpassbar." });
  Object.assign(translations.en, { customColorCount: "Number of colors", detectColorCount: "Detect number automatically", customColorHint: "The count is estimated from the current visualization; individual colors remain editable." });
  Object.assign(translations.de, { automaticColorCount: "Automatische Farbanzahl", customColorHint: "Die Automatik passt die Anzahl an Daten und Visualisierung an. Manuell geänderte Farben bleiben erhalten." });
  Object.assign(translations.en, { automaticColorCount: "Automatic color count", customColorHint: "Automatic mode adjusts the count to the data and visualization. Edited colors are preserved." });
  Object.assign(translations.de, { colorPalette: "Farbpalette öffnen", paletteThemeColors: "Themefarben", paletteStandardColors: "Standardfarben" });
  Object.assign(translations.en, { colorPalette: "Open color palette", paletteThemeColors: "Theme colors", paletteStandardColors: "Standard colors" });
  Object.assign(translations.de, { scatterGroup: "Farbe nach Gruppe", scatterSize: "Blasengröße nach Wert", scatterNoPoints: "Keine Zeile mit zwei gültigen Zahlen gefunden.", scatterInvalidSize: "Blasengrößen müssen nichtnegative Zahlen sein." });
  Object.assign(translations.en, { scatterGroup: "Color by group", scatterSize: "Bubble size by value", scatterNoPoints: "No row contains two valid numbers.", scatterInvalidSize: "Bubble sizes must be non-negative numbers." });
  Object.assign(translations.de, { scatterXScale: "Skala X-Achse", scatterYScale: "Skala Y-Achse", scatterXMin: "X-Minimum", scatterXMax: "X-Maximum", scatterYMin: "Y-Minimum", scatterYMax: "Y-Maximum" });
  Object.assign(translations.en, { scatterXScale: "X-axis scale", scatterYScale: "Y-axis scale", scatterXMin: "X minimum", scatterXMax: "X maximum", scatterYMin: "Y minimum", scatterYMax: "Y maximum" });
  Object.assign(translations.de, { downloadTikz: "TikZ herunterladen", copyTikz: "TikZ kopieren", tikzCaption: "Caption und Label als Platzhalter einfügen", tikzHint: "Benötigt die LaTeX-Pakete tikz und graphicx. Nicht unterstützte Schriftzeichen erscheinen als Unicode-Code. Externe Bilder benötigen eine CORS-Freigabe und werden vereinfacht dargestellt.", tikzError: "TikZ-Export nicht möglich: " });
  Object.assign(translations.en, { downloadTikz: "Download TikZ", copyTikz: "Copy TikZ", tikzCaption: "Include placeholder caption and label", tikzHint: "Requires the LaTeX packages tikz and graphicx. Unsupported characters are shown as Unicode codes. External images require CORS permission and are simplified.", tikzError: "TikZ export failed: " });
  Object.assign(translations.de, { pngSettings: "Exporteinstellungen", exportMargin: "Rand (px)", exportScale: "Skalierungsfaktor", exportSize: "PNG-Ausgabegröße", downloadPdf: "PDF herunterladen", pdfHint: "PDF enthält die Visualisierung als hochauflösendes Bild. Der Skalierungsfaktor bestimmt die Bildauflösung." });
  Object.assign(translations.en, { pngSettings: "Export settings", exportMargin: "Margin (px)", exportScale: "Scale factor", exportSize: "PNG output size", downloadPdf: "Download PDF", pdfHint: "PDF contains the visualization as a high-resolution image. The scale factor controls image resolution." });
  Object.assign(translations.de, { axisFontSize: "Schriftgröße Achsenbeschriftung", valueFontSize: "Schriftgröße Werte" });
  Object.assign(translations.en, { axisFontSize: "Axis label font size", valueFontSize: "Value label font size" });
  Object.assign(translations.de, { lineWidth: "Linienstärke (px)", markerSize: "Punktgröße (Basisradius, px)", xTitleGap: "Abstand unterer Achsentitel (px)", yTitleGap: "Abstand linker Achsentitel (px)" });
  Object.assign(translations.en, { lineWidth: "Line width (px)", markerSize: "Marker size (base radius, px)", xTitleGap: "Bottom axis title spacing (px)", yTitleGap: "Left axis title spacing (px)" });
  Object.assign(translations.de, { y2TitleGap: "Abstand rechter Achsentitel (px)" });
  Object.assign(translations.en, { y2TitleGap: "Right axis title spacing (px)" });
  Object.assign(translations.de, { categoryAxis: "Kategorieachse", categoryXAxis: "Kategorien der X-Achse", categoryYAxis: "Kategorien der Y-Achse", categoryStart: "Erste Kategorie", categoryEnd: "Letzte Kategorie", categoryAutomatic: "Automatisch", categoryTickMode: "Kategorien beschriften", categoryTickAuto: "Automatisch", categoryTickCustom: "Eigene Auswahl", categoryRangeHint: "Der Bereich begrenzt nur die Darstellung; die gespeicherten Daten bleiben unverändert.", categoryRangeInvalid: "Der gewählte Kategorienbereich ist ungültig. Bitte Anfang und Ende erneut auswählen." });
  Object.assign(translations.en, { categoryAxis: "Category axis", categoryXAxis: "X-axis categories", categoryYAxis: "Y-axis categories", categoryStart: "First category", categoryEnd: "Last category", categoryAutomatic: "Automatic", categoryTickMode: "Category labels", categoryTickAuto: "Automatic", categoryTickCustom: "Custom selection", categoryRangeHint: "The range affects only the visualization; stored data remains unchanged.", categoryRangeInvalid: "The selected category range is invalid. Please select the first and last categories again." });
  Object.assign(translations.de, { categoryUnavailable: "Nicht verfügbar" });
  Object.assign(translations.en, { categoryUnavailable: "Unavailable" });
  Object.assign(translations.de, { matrixHeatmap: "Matrix-Heatmap", matrixRow: "Zeilenlabel", matrixColumn: "Spaltenlabel", matrixColor: "Farbwert", matrixText: "Textbeschriftung", matrixMode: "Farbzuordnung", matrixNumeric: "Numerische Farbskala", matrixCategories: "Kategorien", matrixDirect: "Hex-Farbwerte", matrixLower: "Nur unteres Dreieck", matrixAngle: "Spaltenlabels drehen", matrixCellSize: "Zellgröße (px)", matrixColorAssignments: "Farben der Kategorien", matrixInvalid: "Bitte gültige Spalten für Zeilenlabel, Spaltenlabel und Farbwert auswählen.", matrixDuplicate: "Jede Zeilen-/Spaltenkombination darf nur einmal vorkommen.", matrixInvalidColor: "Farbwerte müssen zur gewählten Farbzuordnung passen.", matrixTooLarge: "Die Matrix ist für die gewählte Zell- oder Schriftgröße zu groß." });
  Object.assign(translations.en, { matrixHeatmap: "Matrix heatmap", matrixRow: "Row label", matrixColumn: "Column label", matrixColor: "Color value", matrixText: "Text label", matrixMode: "Color mapping", matrixNumeric: "Numeric color scale", matrixCategories: "Categories", matrixDirect: "Hex colors", matrixLower: "Lower triangle only", matrixAngle: "Rotate column labels", matrixCellSize: "Cell size (px)", matrixColorAssignments: "Category colors", matrixInvalid: "Select valid row label, column label and color value columns.", matrixDuplicate: "Each row and column combination must occur only once.", matrixInvalidColor: "Color values must match the selected color mapping.", matrixTooLarge: "The matrix is too large for the selected cell or font size." });
  Object.assign(translations.de, { duplicateProject: "Projekt duplizieren", duplicateFailed: "Projekt konnte nicht dupliziert werden: ", duplicatePopup: "Bitte erlaube ein neues Browser-Tab, um das Projekt zu duplizieren." });
  Object.assign(translations.en, { duplicateProject: "Duplicate project", duplicateFailed: "Could not duplicate project: ", duplicatePopup: "Please allow a new browser tab to duplicate the project." });
  Object.assign(translations.de, { projectBackup: "Projektdatei", downloadProject: "Projektdatei herunterladen", importProject: "Projektdatei importieren", projectBackupHint: "Enthält Daten und Einstellungen. Passwortgeschützte Daten bleiben verschlüsselt; Titel und Einstellungen sind lesbar.", projectImportHint: "Eine exportierte Projektdatei als neues Projekt mit eigenem Link öffnen.", projectImportConfirm: "Ein neues Projekt wird geöffnet. Hast du den Link des aktuellen Projekts gespeichert?", projectBackupInvalid: "Die Projektdatei ist ungültig oder wird nicht unterstützt.", projectBackupError: "Die Projektdatei konnte nicht verarbeitet werden: " });
  Object.assign(translations.en, { projectBackup: "Project file", downloadProject: "Download project file", importProject: "Import project file", projectBackupHint: "Contains data and settings. Password-protected data remains encrypted; titles and settings are readable.", projectImportHint: "Open an exported project file as a new project with its own link.", projectImportConfirm: "A new project will open. Have you saved the current project's link?", projectBackupInvalid: "The project file is invalid or unsupported.", projectBackupError: "Could not process the project file: " });
  Object.assign(translations.de, { downloadProject: "Projekt herunterladen", downloadArchive: "ZIP herunterladen", archiveWarning: "Die Projektdatei bleibt verschlüsselt, aber die enthaltenen Exportdateien sind unverschlüsselt und lesbar. Fortfahren?", archiveError: "Das ZIP-Archiv konnte nicht erstellt werden: ", deleteProject: "Projekt löschen", deleteConfirm: "Dieses Projekt und seine gespeicherten Daten unwiderruflich vom Server löschen? Der Projektlink funktioniert danach nicht mehr.", deleteError: "Das Projekt konnte nicht gelöscht werden: " });
  Object.assign(translations.en, { downloadProject: "Download project", downloadArchive: "Download ZIP", archiveWarning: "The project file remains encrypted, but the included exports are unencrypted and readable. Continue?", archiveError: "Could not create ZIP archive: ", deleteProject: "Delete project", deleteConfirm: "Permanently delete this project and its saved data from the server? The project link will no longer work.", deleteError: "Could not delete project: " });
  Object.assign(translations.de, { gridHorizontal: "Horizontale Gitternetzlinien", gridVertical: "Vertikale Gitternetzlinien" });
  Object.assign(translations.en, { gridHorizontal: "Horizontal grid lines", gridVertical: "Vertical grid lines" });
  Object.assign(translations.de, { axisSettings: "Achsenskalierung", valueAxisSettings: "Wertachse", leftAxisSettings: "Linke Wertachse", rightAxisSettings: "Rechte Wertachse", tickValues: "Eigene Achsenmarkierungen", tickHint: "Leer: automatisch. Werte durch Semikolon trennen, z. B. 0; 0,25; 0,5.", invalidTicks: "Achsenmarkierungen müssen gültig, aufsteigend und innerhalb des Achsenbereichs sein.", dateAxisSettings: "Datumsachse", dateTickHint: "Leer: automatisch. ISO-Daten durch Semikolon trennen, z. B. 2020-01-01; 2021-01-01." });
  Object.assign(translations.en, { axisSettings: "Axis scales", valueAxisSettings: "Value axis", leftAxisSettings: "Left value axis", rightAxisSettings: "Right value axis", tickValues: "Custom ticks", tickHint: "Leave blank for automatic ticks. Separate values with semicolons, e.g. 0; 0.25; 0.5.", invalidTicks: "Ticks must be valid, increasing, and inside the axis range.", dateAxisSettings: "Date axis", dateTickHint: "Leave blank for automatic ticks. Separate ISO dates with semicolons, e.g. 2020-01-01; 2021-01-01." });
  Object.assign(translations.de, { tickMode: "Achsenmarkierungen", tickNice: "Automatisch (runde Schritte)", tickUniform: "Gleichmäßig verteilt (bisher)", tickInterval: "Feste Schrittweite", tickCustom: "Eigene Werte", tickStep: "Schrittweite", tickStepHint: "Positive Schrittweite eingeben. Leer verwendet die automatische Einteilung." });
  Object.assign(translations.en, { tickMode: "Axis ticks", tickNice: "Automatic (rounded steps)", tickUniform: "Evenly spaced (previous)", tickInterval: "Fixed step", tickCustom: "Custom values", tickStep: "Step size", tickStepHint: "Enter a positive step. Leave blank for automatic ticks." });
  Object.assign(translations.de, { htmlPngHint: "Die aktuelle gefilterte Tabellenseite wird vollständig exportiert. Externe Bilder benötigen eine CORS-Freigabe.", pngSizeAutomatic: "Wird beim Export ermittelt", pngExportError: "PNG-Export nicht möglich: " });
  Object.assign(translations.en, { htmlPngHint: "The current filtered table page is exported in full. External images require CORS permission.", pngSizeAutomatic: "Calculated during export", pngExportError: "PNG export failed: " });
  Object.assign(translations.de, { xScaleMode: "X-Achse", categoricalAxis: "Kategorien", dateAxis: "Datum (JJJJ-MM-TT)", invalidDateAxis: "Alle X-Werte müssen gültige ISO-Daten im Format JJJJ-MM-TT sein." });
  Object.assign(translations.en, { xScaleMode: "X axis", categoricalAxis: "Categories", dateAxis: "Date (YYYY-MM-DD)", invalidDateAxis: "All X values must be valid ISO dates in YYYY-MM-DD format." });
  Object.assign(translations.de, { confidenceBand: "Konfidenzintervall", confidenceLower: "Untere Grenze", confidenceUpper: "Obere Grenze", invalidConfidence: "Für das Konfidenzintervall zwei unterschiedliche Grenzspalten wählen. Je Datum und Gruppe ist höchstens eine vollständige Zeile zulässig; es muss Untergrenze ≤ Wert ≤ Obergrenze gelten." });
  Object.assign(translations.en, { confidenceBand: "Confidence interval", confidenceLower: "Lower bound", confidenceUpper: "Upper bound", invalidConfidence: "Choose two different interval columns. Each date and group may have at most one complete row, and lower bound ≤ value ≤ upper bound must hold." });
  Object.assign(translations.de, { confidenceStyle: "Darstellung", confidenceFill: "Fläche", confidenceBars: "Fehlerbalken", confidenceBoth: "Fläche und Fehlerbalken" });
  Object.assign(translations.en, { confidenceStyle: "Display", confidenceFill: "Band", confidenceBars: "Error bars", confidenceBoth: "Band and error bars" });
  Object.assign(translations.de, { tableGroups: "Spaltengruppen", tableGroupsHint: "Eine Gruppenebene pro Zeile, von oben nach unten. Benachbarte Spalten mit gleichem Pfad werden zusammengefasst.", tableSharedScale: "Gemeinsame Farbskala", tableSharedColumns: "Spalten der gemeinsamen Farbskala", tableScaleMin: "Minimum (leer: automatisch)", tableScaleMax: "Maximum (leer: automatisch)", tableScaleLow: "Farbe Minimum", tableScaleHigh: "Farbe Maximum" });
  Object.assign(translations.en, { tableGroups: "Column groups", tableGroupsHint: "One group level per line, from top to bottom. Adjacent columns with the same path are grouped together.", tableSharedScale: "Shared color scale", tableSharedColumns: "Columns using the shared color scale", tableScaleMin: "Minimum (blank: automatic)", tableScaleMax: "Maximum (blank: automatic)", tableScaleLow: "Minimum color", tableScaleHigh: "Maximum color" });
  Object.assign(translations.de, { tableDisplayHeading: "Anzeigeüberschrift", tableDisplayHeadingHint: "Leer: Name der Datenspalte", tableRotateHeading: "Überschrift um 90° drehen", tableRotateAllHeadings: "Alle Spaltenüberschriften um 90° drehen" });
  Object.assign(translations.en, { tableDisplayHeading: "Display heading", tableDisplayHeadingHint: "Blank: data column name", tableRotateHeading: "Rotate heading 90°", tableRotateAllHeadings: "Rotate all column headings 90°" });
  Object.assign(translations.de, { tableRotationDirection: "Drehrichtung", tableRotationDefault: "Tabellenvorgabe", tableRotationClockwise: "Im Uhrzeigersinn", tableRotationCounterclockwise: "Gegen den Uhrzeigersinn" });
  Object.assign(translations.en, { tableRotationDirection: "Rotation direction", tableRotationDefault: "Table default", tableRotationClockwise: "Clockwise", tableRotationCounterclockwise: "Counterclockwise" });
  Object.assign(translations.de, { tableFontSize: "Tabellenschriftgröße (px)", tableHeadingsSection: "Spaltenüberschriften", tableIndividualRotation: "Individuelle Drehung" });
  Object.assign(translations.en, { tableFontSize: "Table font size (px)", tableHeadingsSection: "Column headings", tableIndividualRotation: "Individual rotation" });
  Object.assign(translations.de, { scatterTrend: "Lineare Trendlinie", trendNone: "Keine", trendOverall: "Alle Daten", trendGroups: "Je Gruppe", trendLogError: "Lineare Trendlinien sind nur mit linearen Achsen verfügbar.", trendLabel: "Lineare Regression", trendSlope: "Steigung", trendInsufficient: "Für eine Trendlinie werden mindestens zwei Punkte mit verschiedenen X-Werten benötigt." });
  Object.assign(translations.en, { scatterTrend: "Linear trend line", trendNone: "None", trendOverall: "All data", trendGroups: "Per group", trendLogError: "Linear trend lines require linear axes.", trendLabel: "Linear regression", trendSlope: "Slope", trendInsufficient: "A trend line requires at least two points with different X values." });
  Object.assign(translations.de, { backgroundComparison: "Vergleich im Hintergrund", backgroundComparisonHint: "Für eine einzelne Datenreihe ohne Stapelung; fehlende Vergleichswerte bleiben leer.", backgroundComparisonError: "Für den Hintergrund eine andere numerische Spalte und Summe oder Durchschnitt wählen." });
  Object.assign(translations.en, { backgroundComparison: "Background comparison", backgroundComparisonHint: "For a single, unstacked series; missing comparison values remain empty.", backgroundComparisonError: "Choose a different numeric background column and sum or average aggregation." });
  Object.assign(translations.de, { stackTotals: "Gesamtsumme je Säule anzeigen", stackTotalsHint: "Summe der Originalwerte; auch bei einer 100-%-Stapelung." });
  Object.assign(translations.en, { stackTotals: "Show total for each column", stackTotalsHint: "Sum of the original values, including for 100% stacks." });
  Object.assign(translations.de, { lollipop: "Punktbalken (Lollipop)" });
  Object.assign(translations.en, { lollipop: "Lollipop bars" });
  Object.assign(translations.de, { areaStackMode: "Flächendarstellung", areaOverlay: "Überlagert", areaStacked: "Gestapelt", areaPercent: "Auf 100 % gestapelt", areaStackNegative: "Gestapelte Flächen benötigen nichtnegative Werte.", areaStackEmpty: "Für gestapelte Flächen werden vollständige Datenreihen benötigt; für 100 % muss mindestens eine Summe größer als null sein.", areaStackHint: "Bei fehlenden Werten bleibt der gesamte Zeitpunkt als Lücke. Konfidenzbänder sind nur bei überlagerten Flächen verfügbar." });
  Object.assign(translations.en, { areaStackMode: "Area display", areaOverlay: "Overlaid", areaStacked: "Stacked", areaPercent: "Stacked to 100%", areaStackNegative: "Stacked areas require non-negative values.", areaStackEmpty: "Stacked areas require complete series; for 100% at least one total must be greater than zero.", areaStackHint: "A missing value leaves a gap for the entire category. Confidence bands are available only for overlaid areas." });
  Object.assign(translations.de, { splitBars: "Geteilte Balken", splitColumns: "Wertespalten (2 bis 6)", splitScale: "Skalierung der Spalten", splitShared: "Gemeinsame Skala", splitIndependent: "Eigene Skala", splitMirror: "Zwei Spalten spiegeln", splitInvalid: "Bitte zwei bis sechs numerische Wertespalten auswählen.", splitMirrorError: "Die gespiegelte Darstellung benötigt genau zwei Spalten mit nichtnegativen Werten." });
  Object.assign(translations.en, { splitBars: "Split bars", splitColumns: "Value columns (2 to 6)", splitScale: "Panel scale", splitShared: "Shared scale", splitIndependent: "Independent scales", splitMirror: "Mirror two panels", splitInvalid: "Select two to six numeric value columns.", splitMirrorError: "The mirrored display requires exactly two columns of non-negative values." });
  Object.assign(translations.de, { fixedDecimals: "Feste Nachkommastellen anzeigen", heatmapColors: "Heatmap-Farbskala", heatmapTheme: "Theme-Farbe", heatmapRyg: "Rot–Gelb–Grün", heatmapCustom: "Eigene Farbskala", heatmapInterpolation: "Farbverlauf", heatmapContinuous: "Stufenlos", heatmapSteps: "Feste Farbstufen", heatmapThreshold: "Grenzwert", heatmapStopColor: "Farbe", heatmapAddStop: "Farbstopp hinzufügen", heatmapRemoveStop: "Farbstopp entfernen", heatmapInvalidStops: "Bitte zwei bis acht Farbstopps mit gültigen, streng aufsteigenden Grenzwerten angeben.", heatmapStopHint: "Werte außerhalb der Grenzwerte erhalten die jeweilige Randfarbe. Bei festen Farbstufen gilt jede Farbe ab ihrem Grenzwert.", heatmapLegend: "Farbskala anzeigen" });
  Object.assign(translations.en, { fixedDecimals: "Show fixed decimal places", heatmapColors: "Heatmap color scale", heatmapTheme: "Theme color", heatmapRyg: "Red–yellow–green", heatmapCustom: "Custom color scale", heatmapInterpolation: "Color mapping", heatmapContinuous: "Continuous", heatmapSteps: "Discrete steps", heatmapThreshold: "Threshold", heatmapStopColor: "Color", heatmapAddStop: "Add color stop", heatmapRemoveStop: "Remove color stop", heatmapInvalidStops: "Enter two to eight color stops with valid, strictly increasing thresholds.", heatmapStopHint: "Values outside the thresholds use the nearest endpoint color. In discrete mode, each color starts at its threshold.", heatmapLegend: "Show color scale" });
  Object.assign(translations.de, { heatmapPanelGroup: "Gruppenspalte für Teilgrafiken", heatmapWideMapping: "Gruppen aus Wertespalten zuordnen", heatmapPanel: "Teilgrafik", heatmapSubcolumn: "Spaltenlabel", heatmapPanelTitles: "Titel der Teilgrafiken", heatmapOrderX: "Reihenfolge der Spalten (eine je Zeile)", heatmapOrderY: "Reihenfolge der Zeilen (eine je Zeile)", heatmapOrderHint: "Nicht aufgeführte Kategorien folgen in ihrer ursprünglichen Reihenfolge.", heatmapPanelRequired: "Bitte eine Gruppenspalte für die Teilgrafiken wählen.", heatmapScaleHint: "Individuelle Farbskalen beziehen die Farben auf den Wertebereich der jeweiligen Teilgrafik." });
  Object.assign(translations.en, { heatmapPanelGroup: "Group column for panels", heatmapWideMapping: "Assign groups from value columns", heatmapPanel: "Panel", heatmapSubcolumn: "Column label", heatmapPanelTitles: "Panel titles", heatmapOrderX: "Column order (one per line)", heatmapOrderY: "Row order (one per line)", heatmapOrderHint: "Unlisted categories follow in their original order.", heatmapPanelRequired: "Select a grouping column for the panels.", heatmapScaleHint: "Individual color scales map colors to each panel's value range." });
  Object.assign(translations.de, { heatmapSwapAxes: "Zeilen und Spalten vertauschen" });
  Object.assign(translations.en, { heatmapSwapAxes: "Swap rows and columns" });
  Object.assign(translations.de, { valueLabelsSeriesColor: "Werte in Datenreihenfarbe" });
  Object.assign(translations.en, { valueLabelsSeriesColor: "Use series colors for values" });
  Object.assign(translations.de, { valueLabelBackground: "Hintergrund der Wertebeschriftung" });
  Object.assign(translations.en, { valueLabelBackground: "Value label background" });
  Object.assign(translations.de, { heatmapBars: "Säulen über der Heatmap", heatmapBarsData: "Separate Säulendaten (CSV oder TSV)", heatmapBarsHint: "Eine Zeile pro X-Kategorie; optional eine Gruppenspalte für unterschiedliche Teilgrafiken. Fehlende Werte bleiben leer.", heatmapBarsX: "Kategorie", heatmapBarsValue: "Säulenwert", heatmapBarsN: "n-Beschriftung", heatmapBarsPanel: "Gruppe der Teilgrafik", heatmapBarsInvalid: "Bitte gültige Säulendaten und eindeutige Kategorie-/Gruppenkombinationen angeben.", heatmapHatch: "Schraffur", heatmapHatchCondition: "Zellen schraffieren bei", heatmapHatchThreshold: "Grenzwert", heatmapHatchSpacing: "Abstand (px)", heatmapHatchWidth: "Linienstärke (px)", heatmapHatchColor: "Linienfarbe", heatmapHatchDirection: "Richtung", heatmapHatchForward: "Steigend", heatmapHatchBackward: "Fallend" });
  Object.assign(translations.en, { heatmapBars: "Columns above heatmap", heatmapBarsData: "Separate column data (CSV or TSV)", heatmapBarsHint: "One row per X category; optionally use a group column for separate panels. Missing values remain empty.", heatmapBarsX: "Category", heatmapBarsValue: "Column value", heatmapBarsN: "n label", heatmapBarsPanel: "Panel group", heatmapBarsInvalid: "Provide valid column data with unique category/group combinations.", heatmapHatch: "Hatching", heatmapHatchCondition: "Hatch cells when", heatmapHatchThreshold: "Threshold", heatmapHatchSpacing: "Spacing (px)", heatmapHatchWidth: "Line width (px)", heatmapHatchColor: "Line color", heatmapHatchDirection: "Direction", heatmapHatchForward: "Rising", heatmapHatchBackward: "Falling" });
  Object.assign(translations.de, { bubbleHeatmap: "Bubble-Heatmap", bubbleX: "X-Kategorie", bubbleY: "Y-Kategorie", bubbleColor: "Farbwert", bubbleSize: "Kreisfläche", bubbleN: "n-Zeile", bubblePanel: "Gruppe der Teilgrafik", bubbleSizeLegend: "Größenlegende", bubbleColorLegend: "Farblegende", bubbleInvalid: "Bitte gültige Spalten auswählen. Farb- und Größenwerte müssen numerisch sein; Größen dürfen nicht negativ sein.", bubbleDuplicate: "Jede X-/Y-Kombination darf je Teilgrafik nur einmal vorkommen.", bubbleNConflict: "Die n-Werte müssen innerhalb jeder X-Kategorie und Teilgrafik übereinstimmen.", bubbleZero: "Kreisfläche null" });
  Object.assign(translations.en, { bubbleHeatmap: "Bubble heatmap", bubbleX: "X category", bubbleY: "Y category", bubbleColor: "Color value", bubbleSize: "Circle area", bubbleN: "n row", bubblePanel: "Panel group", bubbleSizeLegend: "Size legend", bubbleColorLegend: "Color legend", bubbleInvalid: "Select valid columns. Color and size values must be numeric; sizes cannot be negative.", bubbleDuplicate: "Each X/Y combination must be unique within its panel.", bubbleNConflict: "The n values must agree within each X category and panel.", bubbleZero: "Zero circle area" });
  Object.assign(translations.de, { bubblePanelHeaders: "Titel auf grauem Balken", bubbleTopLabels: "X-Kategorien oberhalb", bubbleXAxisTitle: "Achsenschrift unter Teilgrafiken", duplicateCheck: "Duplikatprüfung", duplicateComplete: "Vollständig identische Datensätze", duplicateConflict: "Gleiche Werte in ausgewählten Spalten", duplicateColumns: "Spalten für Konfliktprüfung", duplicateVisualColumns: "Spalten der aktuellen Visualisierung übernehmen", duplicateRows: "Betroffene Zeilen", duplicateNone: "Keine gefunden", duplicateCount: "{count} betroffene Zeilen", duplicateCriteria: "Geprüfte Spalten: {columns}", deleteDataRow: "Zeile löschen", rowNumber: "Zeile" });
  Object.assign(translations.en, { bubblePanelHeaders: "Titles on gray bars", bubbleTopLabels: "X categories above chart", bubbleXAxisTitle: "Axis title below panels", duplicateCheck: "Duplicate check", duplicateComplete: "Identical records", duplicateConflict: "Matching values in selected columns", duplicateColumns: "Columns for conflict check", duplicateVisualColumns: "Use current visualization columns", duplicateRows: "Affected rows", duplicateNone: "None found", duplicateCount: "{count} affected rows", duplicateCriteria: "Columns checked: {columns}", deleteDataRow: "Delete row", rowNumber: "Row" });
  Object.assign(translations.de, { bubbleRowHeight: "Zeilenhöhe (px)", bubbleFitHeight: "An Diagrammhöhe aus Schritt 3 anpassen", bubbleFitHeightHint: "Die Höhe gilt für das gesamte Diagramm einschließlich Teilgrafiken und Legenden. Bei zu kleiner Zielhöhe bleibt der Mindestabstand erhalten.", bubblePanelTitlePosition: "Position der Gruppennamen", bubbleTitleTop: "Oberhalb", bubbleTitleLeft: "Links, um 90° gedreht" });
  Object.assign(translations.en, { bubbleRowHeight: "Row height (px)", bubbleFitHeight: "Fit chart height from step 3", bubbleFitHeightHint: "The height applies to the complete chart, including panels and legends. Minimum spacing is retained if the target is too small.", bubblePanelTitlePosition: "Group title position", bubbleTitleTop: "Above", bubbleTitleLeft: "Left, rotated 90°" });
  Object.assign(translations.de, { duplicateVisualCheck: "Konflikte der aktuellen Visualisierung" });
  Object.assign(translations.en, { duplicateVisualCheck: "Current visualization conflicts" });
  Object.assign(translations.de, { insertDataRow: "Zeile darunter einfügen" });
  Object.assign(translations.en, { insertDataRow: "Insert row below" });
  Object.assign(translations.de, { bubbleGroups: "Gruppierungsspalten", bubbleFilters: "Datenfilter", bubbleFilterAdd: "Filter hinzufügen", bubbleFilterRemove: "Filter entfernen", bubbleFilterValue: "Exakter Wert", bubbleFilterPending: "Wert eingeben, um den Filter anzuwenden.", bubbleAggregation: "Doppelte Kombinationen", bubbleRejectDuplicates: "Nicht zusammenfassen", bubbleAggregateSum: "Summe", bubbleAggregateMean: "Mittelwert", bubbleAggregateHint: "Die gewählte Funktion wird getrennt auf Farb- und Größenwerte angewendet; leere Werte bleiben unberücksichtigt. Die n-Zeile wird nicht aggregiert.", bubbleConflictDetails: "Konfliktkombinationen und Zeilen", bubbleRows: "Zeilen {rows}", bubbleNoRows: "Keine Zeilen entsprechen den Filtern.", bubbleInvalidFilter: "Der Datenfilter verweist auf eine nicht vorhandene Spalte.", bubbleFilterColumn: "Filterspalte" });
  Object.assign(translations.en, { bubbleGroups: "Grouping columns", bubbleFilters: "Data filters", bubbleFilterAdd: "Add filter", bubbleFilterRemove: "Remove filter", bubbleFilterValue: "Exact value", bubbleFilterPending: "Enter a value to apply the filter.", bubbleAggregation: "Duplicate combinations", bubbleRejectDuplicates: "Do not aggregate", bubbleAggregateSum: "Sum", bubbleAggregateMean: "Mean", bubbleAggregateHint: "The selected function applies independently to color and size values; missing values are excluded. The n row is not aggregated.", bubbleConflictDetails: "Conflicting combinations and rows", bubbleRows: "Rows {rows}", bubbleNoRows: "No rows match the filters.", bubbleInvalidFilter: "A data filter refers to a missing column.", bubbleFilterColumn: "Filter column" });
  Object.assign(translations.de, { bubbleFilterEmpty: "Leere Werte filtern" });
  Object.assign(translations.en, { bubbleFilterEmpty: "Filter empty values" });
  Object.assign(translations.de, { bubbleAggregateMean: "Mittelwert (ungewichtet)" });
  Object.assign(translations.en, { bubbleAggregateMean: "Mean (unweighted)" });
  Object.assign(translations.de, { duplicateVisualRaw: "Prüfung der Quelldaten vor Diagrammfiltern." });
  Object.assign(translations.en, { duplicateVisualRaw: "Source-data check before chart filters." });
  Object.assign(translations.de, { heatmapHatchInvalid: "Bitte einen gültigen Grenzwert für die Schraffur angeben." });
  Object.assign(translations.en, { heatmapHatchInvalid: "Enter a valid hatching threshold." });
  Object.assign(translations.de, { refreshApp: "App aktualisieren", refreshAppHint: "App-Dateien neu laden; gespeicherte Projekte bleiben erhalten." });
  Object.assign(translations.en, { refreshApp: "Refresh app", refreshAppHint: "Reload app files; saved projects are preserved." });
  Object.assign(translations.de, { editData: "Daten bearbeiten", editColumn: "Spaltenname", editCell: "Zeile {row}, {column}", addDataRow: "Zeile hinzufügen", addDataColumn: "Spalte hinzufügen", transposeData: "Zeilen und Spalten vertauschen", transposeInvalid: "Zum Transponieren müssen alle Werte der ersten Spalte eindeutig und nicht leer sein und dürfen nicht dem ersten Spaltennamen entsprechen.", invalidColumnName: "Der Spaltenname darf nicht leer oder bereits vorhanden sein.", lockedDataEdit: "Bitte die Daten zuerst entschlüsseln." });
  Object.assign(translations.en, { editData: "Edit data", editColumn: "Column name", editCell: "Row {row}, {column}", addDataRow: "Add row", addDataColumn: "Add column", transposeData: "Transpose rows and columns", transposeInvalid: "To transpose, all values in the first column must be unique, nonempty, and different from the first column name.", invalidColumnName: "The column name must be nonempty and unique.", lockedDataEdit: "Unlock the data before editing." });

  const sampleRows = [
    { Jahr: "2020", Produkt: "Atlas", Umsatz: 42, Region: "Europa", Ort: "Berlin", Anteil: 18, Lat: 52.52, Lon: 13.405 },
    { Jahr: "2021", Produkt: "Atlas", Umsatz: 58, Region: "Nordamerika", Ort: "New York", Anteil: 24, Lat: 40.713, Lon: -74.006 },
    { Jahr: "2022", Produkt: "Atlas", Umsatz: 64, Region: "Suedamerika", Ort: "Sao Paulo", Anteil: 29, Lat: -23.55, Lon: -46.633 },
    { Jahr: "2023", Produkt: "Atlas", Umsatz: 78, Region: "Afrika", Ort: "Nairobi", Anteil: 35, Lat: -1.286, Lon: 36.817 },
    { Jahr: "2024", Produkt: "Atlas", Umsatz: 91, Region: "Asien", Ort: "Tokio", Anteil: 41, Lat: 35.676, Lon: 139.65 },
    { Jahr: "2020", Produkt: "Pulse", Umsatz: 33, Region: "Europa", Ort: "Berlin", Anteil: 15, Lat: 52.52, Lon: 13.405 },
    { Jahr: "2021", Produkt: "Pulse", Umsatz: 47, Region: "Nordamerika", Ort: "New York", Anteil: 19, Lat: 40.713, Lon: -74.006 },
    { Jahr: "2022", Produkt: "Pulse", Umsatz: 52, Region: "Suedamerika", Ort: "Sao Paulo", Anteil: 21, Lat: -23.55, Lon: -46.633 },
    { Jahr: "2023", Produkt: "Pulse", Umsatz: 73, Region: "Afrika", Ort: "Nairobi", Anteil: 26, Lat: -1.286, Lon: 36.817 },
    { Jahr: "2024", Produkt: "Pulse", Umsatz: 88, Region: "Asien", Ort: "Tokio", Anteil: 31, Lat: 35.676, Lon: 139.65 }
  ];

  const demos = {
    de: [
    {
      meta: {
        title: "Globale Umsätze nach Produkt",
        description: "Fiktive Demo-Daten mit weltweiten Standorten.",
        source: "Quelle: Dataflow Demo",
        byline: "Erstellt mit Dataflow"
      },
      data: {
        rows: sampleRows,
        columns: ["Jahr", "Produkt", "Umsatz", "Region", "Ort", "Anteil", "Lat", "Lon"]
      },
      chart: { type: "map", x: "Ort", y: "Umsatz", group: "Produkt", lat: "Lat", lon: "Lon", label: "Ort" }
    },
    {
      meta: {
        title: "Klinikaufnahmen nach Fachbereich",
        description: "Fiktive Monatswerte für verschiedene Krankenhausbereiche.",
        source: "Quelle: Fiktives Krankenhaus",
        byline: "Erstellt mit Dataflow"
      },
      data: {
        columns: ["Monat", "Fachbereich", "Aufnahmen", "Auslastung"],
        rows: [
          { Monat: "Jan", Fachbereich: "Innere", Aufnahmen: 124, Auslastung: 82 },
          { Monat: "Feb", Fachbereich: "Innere", Aufnahmen: 132, Auslastung: 84 },
          { Monat: "Mrz", Fachbereich: "Innere", Aufnahmen: 148, Auslastung: 88 },
          { Monat: "Jan", Fachbereich: "Chirurgie", Aufnahmen: 96, Auslastung: 76 },
          { Monat: "Feb", Fachbereich: "Chirurgie", Aufnahmen: 105, Auslastung: 79 },
          { Monat: "Mrz", Fachbereich: "Chirurgie", Aufnahmen: 118, Auslastung: 81 },
          { Monat: "Jan", Fachbereich: "Pädiatrie", Aufnahmen: 68, Auslastung: 65 },
          { Monat: "Feb", Fachbereich: "Pädiatrie", Aufnahmen: 74, Auslastung: 69 },
          { Monat: "Mrz", Fachbereich: "Pädiatrie", Aufnahmen: 81, Auslastung: 72 }
        ]
      },
      chart: { type: "bar", x: "Monat", y: "Aufnahmen", group: "Fachbereich", label: "Fachbereich" }
    },
    {
      meta: {
        title: "Energieproduktion nach Quelle",
        description: "Fiktive Jahresdaten für erneuerbare und konventionelle Energieträger.",
        source: "Quelle: Fiktives Energiemonitoring",
        byline: "Erstellt mit Dataflow"
      },
      data: {
        columns: ["Jahr", "Quelle", "GWh", "Kategorie"],
        rows: [
          { Jahr: "2020", Quelle: "Solar", GWh: 320, Kategorie: "Erneuerbar" },
          { Jahr: "2021", Quelle: "Solar", GWh: 410, Kategorie: "Erneuerbar" },
          { Jahr: "2022", Quelle: "Solar", GWh: 520, Kategorie: "Erneuerbar" },
          { Jahr: "2020", Quelle: "Wind", GWh: 680, Kategorie: "Erneuerbar" },
          { Jahr: "2021", Quelle: "Wind", GWh: 740, Kategorie: "Erneuerbar" },
          { Jahr: "2022", Quelle: "Wind", GWh: 810, Kategorie: "Erneuerbar" },
          { Jahr: "2020", Quelle: "Gas", GWh: 590, Kategorie: "Konventionell" },
          { Jahr: "2021", Quelle: "Gas", GWh: 550, Kategorie: "Konventionell" },
          { Jahr: "2022", Quelle: "Gas", GWh: 470, Kategorie: "Konventionell" }
        ]
      },
      chart: { type: "area", x: "Jahr", y: "GWh", group: "Quelle", label: "Quelle" }
    },
    {
      meta: {
        title: "Support-Tickets nach Produkt",
        description: "Fiktive operative Daten für ein SaaS-Support-Team.",
        source: "Quelle: Fiktives Helpdesk-System",
        byline: "Erstellt mit Dataflow"
      },
      data: {
        columns: ["Produkt", "Priorität", "Tickets", "SLA"],
        rows: [
          { Produkt: "Flow CRM", Priorität: "Niedrig", Tickets: 42, SLA: 98 },
          { Produkt: "Flow CRM", Priorität: "Mittel", Tickets: 31, SLA: 94 },
          { Produkt: "Flow CRM", Priorität: "Hoch", Tickets: 12, SLA: 87 },
          { Produkt: "Flow BI", Priorität: "Niedrig", Tickets: 34, SLA: 97 },
          { Produkt: "Flow BI", Priorität: "Mittel", Tickets: 46, SLA: 91 },
          { Produkt: "Flow BI", Priorität: "Hoch", Tickets: 18, SLA: 82 },
          { Produkt: "Flow Ops", Priorität: "Niedrig", Tickets: 28, SLA: 99 },
          { Produkt: "Flow Ops", Priorität: "Mittel", Tickets: 37, SLA: 93 },
          { Produkt: "Flow Ops", Priorität: "Hoch", Tickets: 9, SLA: 90 }
        ]
      },
      chart: { type: "heatmap", x: "Produkt", y: "Tickets", group: "Priorität", label: "Produkt" }
    },
    {
      meta: { title: "Beliebteste Formate", description: "Fiktive Rangfolge der meistgehörten Podcast-Formate.", source: "Quelle: Dataflow Demo", byline: "Erstellt mit Dataflow" },
      data: {
        columns: ["Format", "Hörerinnen und Hörer"],
        rows: [
          { Format: "Nachrichten", "Hörerinnen und Hörer": 82 }, { Format: "Wissen", "Hörerinnen und Hörer": 68 }, { Format: "Comedy", "Hörerinnen und Hörer": 61 }, { Format: "Interview", "Hörerinnen und Hörer": 47 }, { Format: "Kultur", "Hörerinnen und Hörer": 39 }
        ]
      },
      chart: { type: "barHorizontal", x: "Format", y: "Hörerinnen und Hörer", label: "Format", sort: "desc", showLabels: true }
    },
    {
      meta: { title: "Reaktionszeit nach Team", description: "Fiktive durchschnittliche Antwortzeit in Minuten.", source: "Quelle: Fiktiver Servicebericht", byline: "Erstellt mit Dataflow" },
      data: {
        columns: ["Monat", "Team", "Minuten"],
        rows: [
          { Monat: "Jan", Team: "Support", Minuten: 42 }, { Monat: "Jan", Team: "Vertrieb", Minuten: 68 }, { Monat: "Jan", Team: "Erfolg", Minuten: 31 },
          { Monat: "Feb", Team: "Support", Minuten: 37 }, { Monat: "Feb", Team: "Vertrieb", Minuten: 59 }, { Monat: "Feb", Team: "Erfolg", Minuten: 28 },
          { Monat: "Mrz", Team: "Support", Minuten: 35 }, { Monat: "Mrz", Team: "Vertrieb", Minuten: 52 }, { Monat: "Mrz", Team: "Erfolg", Minuten: 26 }
        ]
      },
      chart: { type: "dot", x: "Monat", y: "Minuten", group: "Team", label: "Team", showLegend: true }
    },
    {
      meta: { title: "Vom Umsatz zum Ergebnis", description: "Fiktive monatliche Überleitung zum operativen Ergebnis.", source: "Quelle: Dataflow Demo", byline: "Erstellt mit Dataflow" },
      data: {
        columns: ["Position", "Betrag"],
        rows: [
          { Position: "Umsatz", Betrag: 1240 }, { Position: "Material", Betrag: -410 }, { Position: "Personal", Betrag: -355 }, { Position: "Marketing", Betrag: -96 }, { Position: "Sonstiges", Betrag: -74 }
        ]
      },
      chart: { type: "waterfall", x: "Position", y: "Betrag", label: "Position", showLabels: true, waterfallTotal: true }
    },
    {
      meta: { title: "Reichweite und Conversion", description: "Fiktive Kampagnenwerte mit zwei unterschiedlichen Skalen.", source: "Quelle: Fiktives Marketing-Dashboard", byline: "Erstellt mit Dataflow" },
      data: {
        columns: ["Monat", "Reichweite", "Conversion"],
        rows: [
          { Monat: "Jan", Reichweite: 18200, Conversion: 2.8 }, { Monat: "Feb", Reichweite: 21400, Conversion: 3.1 }, { Monat: "Mrz", Reichweite: 24900, Conversion: 3.6 }, { Monat: "Apr", Reichweite: 27800, Conversion: 4.2 }
        ]
      },
      chart: { type: "dual", x: "Monat", y: "Reichweite", y2: "Conversion", label: "Monat", y2AxisLabel: "Conversion in %", showLegend: true, showLabels: true }
    }
    ],
    en: [
      {
        meta: {
          title: "Global revenue by product",
          description: "Fictional demo data with locations around the world.",
          source: "Source: Dataflow demo",
          byline: "Created with Dataflow"
        },
        data: {
          columns: ["Year", "Product", "Revenue", "Region", "Location", "Share", "Lat", "Lon"],
          rows: [
            { Year: "2020", Product: "Atlas", Revenue: 42, Region: "Europe", Location: "Berlin", Share: 18, Lat: 52.52, Lon: 13.405 },
            { Year: "2021", Product: "Atlas", Revenue: 58, Region: "North America", Location: "New York", Share: 24, Lat: 40.713, Lon: -74.006 },
            { Year: "2022", Product: "Atlas", Revenue: 64, Region: "South America", Location: "Sao Paulo", Share: 29, Lat: -23.55, Lon: -46.633 },
            { Year: "2023", Product: "Atlas", Revenue: 78, Region: "Africa", Location: "Nairobi", Share: 35, Lat: -1.286, Lon: 36.817 },
            { Year: "2024", Product: "Atlas", Revenue: 91, Region: "Asia", Location: "Tokyo", Share: 41, Lat: 35.676, Lon: 139.65 },
            { Year: "2020", Product: "Pulse", Revenue: 33, Region: "Europe", Location: "Berlin", Share: 15, Lat: 52.52, Lon: 13.405 },
            { Year: "2021", Product: "Pulse", Revenue: 47, Region: "North America", Location: "New York", Share: 19, Lat: 40.713, Lon: -74.006 },
            { Year: "2022", Product: "Pulse", Revenue: 52, Region: "South America", Location: "Sao Paulo", Share: 21, Lat: -23.55, Lon: -46.633 },
            { Year: "2023", Product: "Pulse", Revenue: 73, Region: "Africa", Location: "Nairobi", Share: 26, Lat: -1.286, Lon: 36.817 },
            { Year: "2024", Product: "Pulse", Revenue: 88, Region: "Asia", Location: "Tokyo", Share: 31, Lat: 35.676, Lon: 139.65 }
          ]
        },
        chart: { type: "map", x: "Location", y: "Revenue", group: "Product", lat: "Lat", lon: "Lon", label: "Location" }
      },
      {
        meta: {
          title: "Hospital admissions by department",
          description: "Fictional monthly figures for several hospital departments.",
          source: "Source: Fictional hospital",
          byline: "Created with Dataflow"
        },
        data: {
          columns: ["Month", "Department", "Admissions", "Occupancy"],
          rows: [
            { Month: "Jan", Department: "Medicine", Admissions: 124, Occupancy: 82 },
            { Month: "Feb", Department: "Medicine", Admissions: 132, Occupancy: 84 },
            { Month: "Mar", Department: "Medicine", Admissions: 148, Occupancy: 88 },
            { Month: "Jan", Department: "Surgery", Admissions: 96, Occupancy: 76 },
            { Month: "Feb", Department: "Surgery", Admissions: 105, Occupancy: 79 },
            { Month: "Mar", Department: "Surgery", Admissions: 118, Occupancy: 81 },
            { Month: "Jan", Department: "Pediatrics", Admissions: 68, Occupancy: 65 },
            { Month: "Feb", Department: "Pediatrics", Admissions: 74, Occupancy: 69 },
            { Month: "Mar", Department: "Pediatrics", Admissions: 81, Occupancy: 72 }
          ]
        },
        chart: { type: "bar", x: "Month", y: "Admissions", group: "Department", label: "Department" }
      },
      {
        meta: {
          title: "Energy generation by source",
          description: "Fictional annual figures for renewable and conventional energy sources.",
          source: "Source: Fictional energy monitor",
          byline: "Created with Dataflow"
        },
        data: {
          columns: ["Year", "Source", "GWh", "Category"],
          rows: [
            { Year: "2020", Source: "Solar", GWh: 320, Category: "Renewable" },
            { Year: "2021", Source: "Solar", GWh: 410, Category: "Renewable" },
            { Year: "2022", Source: "Solar", GWh: 520, Category: "Renewable" },
            { Year: "2020", Source: "Wind", GWh: 680, Category: "Renewable" },
            { Year: "2021", Source: "Wind", GWh: 740, Category: "Renewable" },
            { Year: "2022", Source: "Wind", GWh: 810, Category: "Renewable" },
            { Year: "2020", Source: "Gas", GWh: 590, Category: "Conventional" },
            { Year: "2021", Source: "Gas", GWh: 550, Category: "Conventional" },
            { Year: "2022", Source: "Gas", GWh: 470, Category: "Conventional" }
          ]
        },
        chart: { type: "area", x: "Year", y: "GWh", group: "Source", label: "Source" }
      },
      {
        meta: {
          title: "Support tickets by product",
          description: "Fictional operational data for a SaaS support team.",
          source: "Source: Fictional help desk system",
          byline: "Created with Dataflow"
        },
        data: {
          columns: ["Product", "Priority", "Tickets", "SLA"],
          rows: [
            { Product: "Flow CRM", Priority: "Low", Tickets: 42, SLA: 98 },
            { Product: "Flow CRM", Priority: "Medium", Tickets: 31, SLA: 94 },
            { Product: "Flow CRM", Priority: "High", Tickets: 12, SLA: 87 },
            { Product: "Flow BI", Priority: "Low", Tickets: 34, SLA: 97 },
            { Product: "Flow BI", Priority: "Medium", Tickets: 46, SLA: 91 },
            { Product: "Flow BI", Priority: "High", Tickets: 18, SLA: 82 },
            { Product: "Flow Ops", Priority: "Low", Tickets: 28, SLA: 99 },
            { Product: "Flow Ops", Priority: "Medium", Tickets: 37, SLA: 93 },
            { Product: "Flow Ops", Priority: "High", Tickets: 9, SLA: 90 }
          ]
        },
      chart: { type: "heatmap", x: "Product", y: "Tickets", group: "Priority", label: "Product" }
    },
    {
      meta: { title: "Most popular formats", description: "Fictional ranking of the most listened-to podcast formats.", source: "Source: Dataflow demo", byline: "Created with Dataflow" },
      data: {
        columns: ["Format", "Listeners"],
        rows: [{ Format: "News", Listeners: 82 }, { Format: "Science", Listeners: 68 }, { Format: "Comedy", Listeners: 61 }, { Format: "Interview", Listeners: 47 }, { Format: "Culture", Listeners: 39 }]
      },
      chart: { type: "barHorizontal", x: "Format", y: "Listeners", label: "Format", sort: "desc", showLabels: true }
    },
    {
      meta: { title: "Response time by team", description: "Fictional average response time in minutes.", source: "Source: Fictional service report", byline: "Created with Dataflow" },
      data: {
        columns: ["Month", "Team", "Minutes"],
        rows: [
          { Month: "Jan", Team: "Support", Minutes: 42 }, { Month: "Jan", Team: "Sales", Minutes: 68 }, { Month: "Jan", Team: "Success", Minutes: 31 },
          { Month: "Feb", Team: "Support", Minutes: 37 }, { Month: "Feb", Team: "Sales", Minutes: 59 }, { Month: "Feb", Team: "Success", Minutes: 28 },
          { Month: "Mar", Team: "Support", Minutes: 35 }, { Month: "Mar", Team: "Sales", Minutes: 52 }, { Month: "Mar", Team: "Success", Minutes: 26 }
        ]
      },
      chart: { type: "dot", x: "Month", y: "Minutes", group: "Team", label: "Team", showLegend: true }
    },
    {
      meta: { title: "From revenue to profit", description: "Fictional monthly bridge to operating profit.", source: "Source: Dataflow demo", byline: "Created with Dataflow" },
      data: {
        columns: ["Item", "Amount"],
        rows: [{ Item: "Revenue", Amount: 1240 }, { Item: "Materials", Amount: -410 }, { Item: "Payroll", Amount: -355 }, { Item: "Marketing", Amount: -96 }, { Item: "Other", Amount: -74 }]
      },
      chart: { type: "waterfall", x: "Item", y: "Amount", label: "Item", showLabels: true, waterfallTotal: true }
    },
    {
      meta: { title: "Reach and conversion", description: "Fictional campaign figures with two different scales.", source: "Source: Fictional marketing dashboard", byline: "Created with Dataflow" },
      data: {
        columns: ["Month", "Reach", "Conversion"],
        rows: [{ Month: "Jan", Reach: 18200, Conversion: 2.8 }, { Month: "Feb", Reach: 21400, Conversion: 3.1 }, { Month: "Mar", Reach: 24900, Conversion: 3.6 }, { Month: "Apr", Reach: 27800, Conversion: 4.2 }]
      },
      chart: { type: "dual", x: "Month", y: "Reach", y2: "Conversion", label: "Month", y2AxisLabel: "Conversion %", showLegend: true, showLabels: true }
    }
    ]
  };

  ["de", "en"].forEach((locale) => {
    const de = locale === "de";
    const add = (title, description, columns, rows, chart) => demos[locale].push({ meta: { title, description, source: de ? "Quelle: Fiktive Forschungsdaten" : "Source: Fictional research data", byline: de ? "Erstellt mit Dataflow" : "Created with Dataflow" }, data: { columns, rows }, chart });
    const category = de ? "Gruppe" : "Group";
    const first = de ? "Beginn" : "Start";
    const second = de ? "Ende" : "End";
    const names = de ? ["Region Nord", "Region Süd", "Region Ost", "Region West"] : ["North region", "South region", "East region", "West region"];
    const pairs = [[12, 21], [18, 15], [6, 13], [22, 27]].map(([a, b], i) => ({ [category]: names[i], [first]: a, [second]: b }));
    add(de ? "Konfidenzintervalle nach Region" : "Confidence intervals by region", de ? "Fiktive Unter- und Obergrenzen einer Schätzung." : "Fictional lower and upper confidence limits.", [category, first, second], pairs, { type: "interval", x: category, y: first, y2: second, showLabels: true });
    add(de ? "Veränderung der Teilhabe" : "Change in participation", de ? "Fiktive Anteile vor und nach einer Maßnahme in Prozentpunkten." : "Fictional percentages before and after an intervention.", [category, first, second], pairs, { type: "arrow", x: category, y: first, y2: second, showLabels: true });
    add(de ? "Messwerte und Zielwerte" : "Measurements and targets", de ? "Fiktiver Vergleich beobachteter Werte mit Zielwerten." : "Fictional observed values compared with targets.", [category, first, second], pairs, { type: "bullet", x: category, y: first, y2: second, showLabels: true });
    const observed = de ? "Istwert" : "Actual", target = de ? "Zielwert" : "Target";
    add(de ? "Ergebnisse im Vergleich zum Ziel" : "Results compared with targets", de ? "Fiktive Jahreswerte: die hellen Hintergrundbalken zeigen die Zielwerte." : "Fictional annual results; lighter background bars show targets.", [category, observed, target], names.map((name, i) => ({ [category]: name, [observed]: [68, 51, 82, 44][i], [target]: [80, 65, 75, 60][i] })), { type: "barHorizontal", x: category, y: observed, group: "", backgroundColumn: target, showLegend: true, showLabels: true });
    const change = de ? "Veränderung" : "Change";
    add(de ? "Veränderung nach Region" : "Change by region", de ? "Fiktive Veränderung gegenüber dem Vorjahr in Prozentpunkten." : "Fictional year-on-year change in percentage points.", [category, change], names.map((name, i) => ({ [category]: name, [change]: [-4.5, 2.8, 6.2, -1.4][i] })), { type: "barHorizontal", x: category, y: change, group: "", lollipop: true, showLabels: true, valueSuffix: " pp" });
    const age = de ? "Altersgruppe" : "Age group", women = de ? "Frauen" : "Women", men = de ? "Männer" : "Men";
    const ageRows = ["0–19", "20–39", "40–59", "60–79", "80+"].map((name, i) => ({ [age]: name, [women]: [12, 16, 15, 11, 6][i], [men]: [13, 17, 15, 10, 4][i] }));
    add(de ? "Bevölkerung nach Altersgruppe" : "Population by age group", de ? "Fiktive Bevölkerungsanteile in einer Gemeinde." : "Fictional population shares in a municipality.", [age, women, men], ageRows, { type: "splitBars", x: age, splitColumns: [women, men], splitScale: "shared", splitMirror: true, showGrid: true, showLabels: true, valueSuffix: " %" });
    const party = de ? "Fraktion" : "Party", seats = de ? "Sitze" : "Seats";
    add(de ? "Sitzverteilung im Parlament" : "Parliamentary seat distribution", de ? "Fiktive Sitzverteilung mit 200 Sitzen." : "Fictional distribution of 200 parliamentary seats.", [party, seats], [72, 55, 34, 21, 12, 6].map((value, i) => ({ [party]: `${de ? "Liste" : "List"} ${String.fromCharCode(65 + i)}`, [seats]: value })), { type: "seats", x: party, y: seats, showLegend: true });
    const year = de ? "Jahr" : "Year", population = de ? "Bevölkerung" : "Population", region = de ? "Region" : "Region";
    const timeRows = names.flatMap((name, i) => [2019, 2020, 2021, 2022, 2023].map((value, j) => ({ [year]: String(value), [region]: name, [population]: 85 + i * 17 + j * (i + 2) })));
    add(de ? "Bevölkerungsentwicklung nach Region" : "Population change by region", de ? "Fiktiver Index; jede Region wird separat dargestellt." : "Fictional index; each region is shown separately.", [year, region, population], timeRows, { type: "line", x: year, y: population, group: region, smallMultiples: true, multipleColumns: 2, multipleScale: "shared" });
    add(de ? "Bevölkerungsindex nach Jahr" : "Population index by year", de ? "Fiktive Beobachtungen einzelner Regionen ohne Verbindungslinien." : "Fictional observations by region without connecting lines.", [year, region, population], timeRows, { type: "line", linePointsOnly: true, x: year, y: population, group: region, showLegend: true });
    const energySource = de ? "Energiequelle" : "Energy source", generation = de ? "Erzeugung (GWh)" : "Generation (GWh)";
    const energyNames = de ? ["Wind", "Solar", "Wasserkraft"] : ["Wind", "Solar", "Hydropower"];
    const energyRows = energyNames.flatMap((name, i) => [2020, 2021, 2022, 2023, 2024].map((value, j) => ({ [year]: String(value), [energySource]: name, [generation]: [[45, 50, 56, 64, 71], [15, 21, 28, 36, 45], [31, 33, 30, 32, 34]][i][j] })));
    add(de ? "Stromerzeugung nach Quelle" : "Electricity generation by source", de ? "Fiktive Strommengen im Zeitverlauf, nach Energiequellen gestapelt." : "Fictional electricity generation over time, stacked by source.", [year, energySource, generation], energyRows, { type: "area", x: year, y: generation, group: energySource, areaStackMode: "stacked", showLegend: true, showSymbols: false });
    add(de ? "Anteile an der Stromerzeugung" : "Share of electricity generation", de ? "Fiktive prozentuale Anteile der Energiequellen im Zeitverlauf." : "Fictional percentage shares of energy sources over time.", [year, energySource, generation], energyRows, { type: "area", x: year, y: generation, group: energySource, areaStackMode: "percent", showLegend: true, showSymbols: false });
    add(de ? "Bevölkerungsindex im Vergleich" : "Population index comparison", de ? "Fiktiver Vergleich der Indexwerte über mehrere Jahre." : "Fictional comparison of index values over several years.", [year, region, population], timeRows, { type: "bar", x: year, y: population, group: region, smallMultiples: true, multipleColumns: 2 });
    const response = de ? "Antwort" : "Response", percent = de ? "Anzahl" : "Count";
    const responseRows = names.slice(0, 3).flatMap((name, i) => (de ? ["Ja", "Nein", "Unentschieden"] : ["Yes", "No", "Undecided"]).map((label, j) => ({ [region]: name, [response]: label, [percent]: [[52, 29, 19], [43, 41, 16], [61, 25, 14]][i][j] })));
    add(de ? "Umfrageergebnisse nach Region" : "Survey responses by region", de ? "Fiktive Antworten je 100 Befragte." : "Fictional responses per 100 respondents.", [region, response, percent], responseRows, { type: "pie", x: response, y: percent, group: region, smallMultiples: true, multipleColumns: 3, donut: true, showLegend: true });
    add(de ? "Umfrageergebnis" : "Survey responses", de ? "Fiktive Antwortverteilung einer Region." : "Fictional response distribution in one region.", [response, percent], responseRows.slice(0, 3), { type: "pie", x: response, y: percent, donut: false });
    add(de ? "Bildung und Einkommen" : "Education and income", de ? "Fiktive Beobachtungen zu Bildungsjahren und Einkommen." : "Fictional observations of years of education and income.", [de ? "Bildungsjahre" : "Education years", de ? "Einkommen" : "Income"], [8, 10, 12, 14, 16, 18].map((value, i) => ({ [de ? "Bildungsjahre" : "Education years"]: value, [de ? "Einkommen" : "Income"]: [19, 24, 27, 38, 42, 51][i] })), { type: "scatter", x: de ? "Bildungsjahre" : "Education years", y: de ? "Einkommen" : "Income" });
    const spending = de ? "Ausgaben" : "Spending", coverage = de ? "Versorgung" : "Coverage", sample = de ? "Stichprobe" : "Sample", location = de ? "Standort" : "Site";
    const bubbleRows = [[120, 63, 180, 0], [180, 69, 300, 0], [230, 72, 450, 0], [150, 66, 240, 1], [260, 77, 560, 1], [320, 82, 360, 1], [200, 68, 210, 2], [290, 76, 630, 2], [380, 85, 480, 2]].map(([x, y, size, groupIndex], i) => ({ [location]: `${de ? "Standort" : "Site"} ${i + 1}`, [spending]: x, [coverage]: y, [sample]: size, [region]: names[groupIndex] }));
    add(de ? "Versorgung nach Ausgaben und Region" : "Coverage by spending and region", de ? "Fiktive Standorte; die Blasengröße zeigt die Stichprobengröße." : "Fictional sites; bubble area reflects sample size.", [location, spending, coverage, sample, region], bubbleRows, { type: "scatter", x: spending, y: coverage, label: location, scatterGroup: region, scatterSize: sample, showLegend: true, xAxisLabelMode: "column", yAxisLabelMode: "column" });
    add(de ? "Zusammenhang von Ausgaben und Versorgung" : "Relationship between spending and coverage", de ? "Fiktive Standorte mit separaten linearen Trendlinien nach Region." : "Fictional sites with separate linear trend lines by region.", [location, spending, coverage, region], bubbleRows, { type: "scatter", x: spending, y: coverage, label: location, scatterGroup: region, scatterTrend: "groups", showLegend: true, xAxisLabelMode: "column", yAxisLabelMode: "column" });
    add(de ? "Messwerte im Überblick" : "Measurements overview", de ? "Fiktive tabellarische Beobachtungen." : "Fictional tabular observations.", [category, first, second], pairs, { type: "table" });
    const median = de ? "Median" : "Median", iqr = "IQR", score = de ? "Wert" : "Value";
    const heatRows = [0.2, 0.4, 0.6, 0.8].flatMap((med, mi) => [0.1, 0.2, 0.3, 0.4, 0.5].map((spread, si) => ({ [median]: med.toFixed(1), [iqr]: spread.toFixed(1), [score]: [[0.08, 0.2, 0.35, 0.5, 0.62], [0.18, 0.34, 0.52, 0.68, 0.77], [0.31, 0.48, 0.64, 0.81, 0.9], [0.4, 0.57, 0.75, 0.9, 1]][mi][si] })));
    add(de ? "Bewertung nach Median und IQR" : "Score by median and IQR", de ? "Fiktive Werte zwischen null und eins für verschiedene Kombinationen von Median und IQR." : "Fictional scores between zero and one for combinations of median and IQR.", [iqr, median, score], heatRows, { type: "heatmap", x: iqr, y: score, group: median, seriesLayout: "long", heatmapPalette: "ryg", decimalPlaces: 2, fixedDecimals: true, showLabels: true, xAxisLabelMode: "column", yAxisLabelMode: "column" });
    const bubbleAge = de ? "Altersgruppe" : "Age group", bubbleItem = "Item", bubbleProportion = de ? "Anteil" : "Proportion", bubbleCount = de ? "Antworten" : "Responses", bubbleTotal = "n", bubbleGroup = de ? "Gruppe" : "Group";
    const bubbleHeatRows = (de ? ["Gruppe A", "Gruppe B"] : ["Group A", "Group B"]).flatMap((panel, p) => ["18–29", "30–44", "45–59", "60+"].flatMap((band, x) => Array.from({ length: 8 }, (_, y) => ({ [bubbleAge]: band, [bubbleItem]: `Item ${y + 1}`, [bubbleProportion]: 20 + (x * 11 + y * 7 + p * 13) % 75, [bubbleCount]: 20 + (x * 23 + y * 17 + p * 9) % 150, [bubbleTotal]: 180 + x * 25 + p * 12, [bubbleGroup]: panel }))));
    add(de ? "Antworten nach Alter und Item" : "Responses by age and item", de ? "Fiktive Anteile und Stichprobengrößen zweier Gruppen." : "Fictional proportions and sample sizes for two groups.", [bubbleAge, bubbleItem, bubbleProportion, bubbleCount, bubbleTotal, bubbleGroup], bubbleHeatRows, { type: "bubbleHeatmap", bubbleX: bubbleAge, bubbleY: bubbleItem, bubbleColor: bubbleProportion, bubbleSize: bubbleCount, bubbleN: bubbleTotal, bubblePanel: bubbleGroup, smallMultiples: true, multipleColumns: 2, heatmapPalette: "ryg", heatmapStops: [{ value: 0, color: "#d73027" }, { value: 50, color: "#fee08b" }, { value: 100, color: "#1a9850" }] });
    const matrixRow = de ? "Zeile" : "Row", matrixColumn = de ? "Spalte" : "Column", matrixColor = de ? "Zusammenhang" : "Correlation", matrixText = de ? "Signifikanz" : "Significance";
    const variables = de ? ["Bildung", "Einkommen", "Gesundheit", "Alter", "Zufriedenheit"] : ["Education", "Income", "Health", "Age", "Satisfaction"];
    const matrixRows = variables.flatMap((row, i) => variables.slice(0, i + 1).map((col, j) => ({ [matrixRow]: row, [matrixColumn]: col, [matrixColor]: i === j ? 1 : Number((0.08 + ((i * 13 + j * 7) % 70) / 100).toFixed(2)), [matrixText]: i === j ? "" : (i + j) % 3 === 0 ? "***" : (i + j) % 3 === 1 ? "**" : "*" })));
    add(de ? "Zusammenhänge zwischen Merkmalen" : "Relationships between variables", de ? "Fiktive Zusammenhänge und Signifikanzmarkierungen im unteren Dreieck." : "Fictional correlations and significance markers in the lower triangle.", [matrixRow, matrixColumn, matrixColor, matrixText], matrixRows, { type: "matrixHeatmap", matrixRow, matrixColumn, matrixColor, matrixText, matrixLower: true, heatmapPalette: "ryg", heatmapShowLegend: true });
    const country = de ? "Land" : "Country", code = de ? "Code" : "Code", trend = de ? "Indexverlauf" : "Index trend", cohort = de ? "Kohorte" : "Cohort";
    const tableRows = (de ? ["Deutschland", "Frankreich", "Japan", "Kanada"] : ["Germany", "France", "Japan", "Canada"]).map((name, i) => ({ [country]: name, [code]: ["DE", "FR", "JP", "CA"][i], [trend]: ["78;82;87;91;95", "70;74;75;80;86", "81;80;85;89;93", "73;76;82;85;90"][i], [cohort]: i % 2 ? "B" : "A" }));
    add(de ? "Indexverlauf nach Land" : "Index trends by country", de ? "Fiktive Beobachtungen mit Zeitreihen und Kohorten." : "Fictional observations with time series and cohorts.", [country, code, trend, cohort], tableRows, { type: "table", tableMobileCards: true, tableColumnStyles: [{ column: code, mode: "flag" }, { column: trend, mode: "line" }, { column: country, mode: "category", colorBy: cohort }] });
    add(de ? "Kennzahlen nach Region" : "Key figures by region", de ? "Fiktive Messwerte als Kennzahlen." : "Fictional measurements shown as metrics.", [category, first, second], pairs, { type: "cards", x: category, y: first });
    const month = de ? "Monat" : "Month", rainfall = de ? "Niederschlag" : "Precipitation", temperature = de ? "Temperatur" : "Temperature";
    const months = de ? ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"] : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const rainValues = [78, 64, 52, 49, 71, 83, 92, 76, 63, 59, 81, 85];
    const tempValues = [-2.5, -0.8, 4.4, 9.2, 14.7, 18.6, 21.1, 20.3, 15.7, 10.1, 4.3, 0.2];
    add(de ? "Temperatur und Niederschlag" : "Temperature and precipitation", de ? "Fiktive monatliche Klimamessungen mit zwei Einheiten." : "Fictional monthly climate measurements with separate units.", [month, rainfall, temperature], months.map((name, i) => ({ [month]: name, [rainfall]: rainValues[i], [temperature]: tempValues[i] })), { type: "dual", x: month, y: rainfall, y2: temperature, dualPrimaryType: "bar", dualSecondaryType: "line", dualPrimaryUnit: "mm", dualSecondaryUnit: "°C", yAxisLabelMode: "column", y2AxisLabel: temperature });
  });

  const defaults = {
    version: 1,
    language: detectLanguage(),
    meta: {
      title: "Unbenanntes Projekt",
      description: "",
      source: "",
      byline: "Erstellt mit Dataflow"
    },
    data: {
      rows: [],
      columns: []
    },
    security: {
      encrypted: false,
      method: "",
      kdf: "",
      iterations: 0,
      salt: "",
      iv: "",
      ciphertext: ""
    },
    chart: {
      type: "bar",
      x: "Jahr",
      y: "Umsatz",
      y2: "",
      seriesLayout: "long",
      xScaleMode: "category",
      confidenceLower: "",
      confidenceUpper: "",
      confidenceStyle: "band",
      seriesColumns: [],
      scatterGroup: "",
      scatterSize: "",
      scatterTrend: "none",
      backgroundColumn: "",
      lollipop: false,
      areaStackMode: "overlay",
      splitColumns: [],
      splitScale: "shared",
      splitMirror: false,
      scatterXScale: "linear",
      scatterYScale: "linear",
      scatterXMin: "",
      scatterXMax: "",
      scatterYMin: "",
      scatterYMax: "",
      smallMultiples: false,
      multipleColumns: 2,
      multipleScale: "shared",
      decimalPlaces: 2,
      fixedDecimals: false,
      axisFontSize: 11,
      valueFontSize: 11,
      lineWidth: 3,
      markerSize: 4,
      xTitleGap: 0,
      yTitleGap: 0,
      y2TitleGap: 0,
      heatmapPalette: "theme",
      heatmapInterpolation: "continuous",
      heatmapShowLegend: true,
      heatmapStops: [{ value: "0", color: "#d73027" }, { value: "0.5", color: "#fee08b" }, { value: "1", color: "#1a9850" }],
      heatmapSavedStops: {},
      heatmapPanelGroup: "",
      heatmapWideMapping: [],
      heatmapPanelLabels: [],
      heatmapOrderX: "",
      heatmapOrderY: "",
      heatmapSwapAxes: false,
      heatmapBars: false,
      bubbleX: "", bubbleY: "", bubbleColor: "", bubbleSize: "", bubbleN: "", bubblePanel: "", bubbleGroups: null, bubbleAggregation: "none", bubbleSizeLegend: true, bubbleColorLegend: true, bubblePanelHeaders: false, bubbleTopLabels: false, bubbleXAxisTitle: "", bubbleRowHeight: 28, bubbleFitHeight: false, bubblePanelTitlePosition: "top",
      heatmapBarX: "",
      heatmapBarValue: "",
      heatmapBarN: "",
      heatmapBarPanel: "",
      heatmapHatchCondition: "none",
      heatmapHatchThreshold: "0",
      heatmapHatchSpacing: 8,
      heatmapHatchWidth: 1,
      heatmapHatchColor: "#151515",
      heatmapHatchDirection: "forward",
      matrixRow: "",
      matrixColumn: "",
      matrixColor: "",
      matrixText: "",
      matrixColorMode: "numeric",
      matrixColors: [],
      matrixLower: false,
      matrixAngle: "90",
      matrixCellSize: 32,
      valuePrefix: "",
      valueSuffix: "",
      axisMin: "",
      axisMax: "",
      axisTicks: "",
      scatterXTicks: "",
      scatterYTicks: "",
      dualLeftMin: "",
      dualLeftMax: "",
      dualLeftTicks: "",
      dualRightMin: "",
      dualRightMax: "",
      dualRightTicks: "",
      dateXMin: "",
      dateXMax: "",
      dateXTicks: "",
      categoryXFrom: "",
      categoryXTo: "",
      categoryXTicksMode: "auto",
      categoryXTicks: [],
      categoryYFrom: "",
      categoryYTo: "",
      categoryYTicksMode: "auto",
      categoryYTicks: [],
      axisScale: "linear",
      annotations: [],
      comparisonLabels: "both",
      group: "Produkt",
      lat: "Lat",
      lon: "Lon",
      label: "Ort",
      aggregate: "sum",
      sort: "none",
      horizontal: false,
      stacked: false,
      stackedPercent: false,
      showStackTotals: false,
      showLegend: true,
      showGrid: true,
      gridHorizontal: null,
      gridVertical: null,
      showLabels: false,
      valueLabelsSeriesColor: false,
      valueLabelBackground: true,
      showSymbols: true,
      linePointsOnly: false,
      waterfallTotal: true,
      xAxisLabelMode: "none",
      xAxisLabel: "",
      yAxisLabelMode: "none",
      yAxisLabel: "",
      y2AxisLabel: "",
      dualMode: "columns-line",
      dualPrimaryType: "",
      dualSecondaryType: "",
      dualPrimaryUnit: "",
      dualSecondaryUnit: "",
      dualExtraSeries: [],
      curve: false,
      donut: true,
      tableLimit: 100,
      tableColumns: null,
      tableSort: "",
      tableSortDirection: "asc",
      tableSearch: "",
      tablePage: 1,
      tablePageSize: 10,
      tablePagination: true,
      tableSearchable: true,
      tableStickyFirst: true,
      tableCompact: false,
      tableRotateHeaders: false,
      tableFontSize: 12,
      tableHeaderDirection: "clockwise",
      tableDecimalPlaces: 2,
      tableFixedDecimals: false,
      tableSortable: true,
      tableHighlightFirst: false,
      tableCellStyle: "none",
      tableAlignment: "auto",
      tableColumnStyles: [],
      tableGroupPaths: [],
      tableSharedColumns: [],
      tableScaleMin: "",
      tableScaleMax: "",
      tableScaleLow: "#ffffff",
      tableScaleHigh: "#3276d2",
      tableMobileCards: false,
      tableHighlightColumn: "",
      tableHighlightValue: "",
      tableHighlightColor: "#e9f1ff",
      labelDensity: "smart",
      mapMode: "symbol",
      mapRegion: "",
      mapStyle: "light",
      mapZoom: 1,
      mapCenterLat: 0,
      mapCenterLon: 0,
      mapFitData: false,
      mapShowLabels: false,
      mapShowLegend: true,
      mapCluster: false,
      mapShape: "circle",
      mapAnnotation: "",
      mapLegendTitle: "",
      mapColorScale: "sequential"
    },
    style: {
      palette: "Dataflow",
      customColors: ["#1b73e8", "#e34f4f", "#f2b84b", "#3b9564", "#7b61ff", "#2aa6a1"],
      paletteBaseColor: "#1b73e8",
      exportMargin: 32,
      exportScale: 1,
      background: "#ffffff",
      dark: false,
      textColor: "#151515",
      font: "Inter",
      fontMode: "system",
      googleFontUrl: "",
      uploadedFontName: "",
      uploadedFontData: "",
      uploadedFontFormat: "",
      width: 860,
      height: 440,
      titleSize: 28,
      descriptionSize: 16,
      chartPadding: 34,
      rounded: 4
    }
  };

  let state = clone(defaults);
  let token = boot.token || "";
  let activeTab = "upload";
  let duplicateColumns = null;
  const dataEditorRowHeight = 34;
  let saving = false;
  let saveTimer = null;
  let lastSavedAt = "";
  let sessionPassword = "";
  let worldMapData = null;
  let worldMapLoading = false;
  const appBase = boot.base || "./";

  const app = document.getElementById("app");

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function detectLanguage() {
    const browserLanguages = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "de"];
    return browserLanguages.some((language) => String(language).toLowerCase().startsWith("en")) ? "en" : "de";
  }

  function language() {
    return state.language === "en" ? "en" : "de";
  }

  function t(key, values = {}) {
    const message = (translations[language()] && translations[language()][key]) || translations.de[key] || key;
    return message.replace(/\{(\w+)\}/g, (match, name) => values[name] === undefined ? match : String(values[name]));
  }

  function languageSwitch() {
    return `<label class="language-switch"><span class="visually-hidden">${esc(t("language"))}</span><select data-language aria-label="${esc(t("language"))}"><option value="de"${language() === "de" ? " selected" : ""}>${esc(t("german"))}</option><option value="en"${language() === "en" ? " selected" : ""}>${esc(t("english"))}</option></select></label>`;
  }

  function localizeProjectDefaults(project) {
    project.meta.title = t("untitledProject");
    project.meta.byline = t("createdWith");
    return project;
  }

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    }[char]));
  }

  function num(value) {
    const parsed = parseNumber(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }

  function parseNumber(value) {
    if (typeof value === "number") return Number.isFinite(value) ? value : Number.NaN;
    const cleaned = String(value ?? "").trim().replace(/\s/g, "").replace(",", ".");
    const parsed = Number(cleaned);
    return Number.isFinite(parsed) ? parsed : Number.NaN;
  }

  function isNumericColumn(column) {
    const rows = state.data.rows.slice(0, 30);
    const missing = (value) => String(value ?? "").trim() === "" || (state.chart.type === "heatmap" && /^#+$/.test(String(value).trim()));
    return rows.length > 0 && rows.some((row) => !missing(row[column]) && Number.isFinite(parseNumber(row[column]))) &&
      rows.every((row) => missing(row[column]) || Number.isFinite(parseNumber(row[column])));
  }

  function columns() {
    return state.data.columns || [];
  }

  function columnOptions(selected, numericOnly) {
    return columns()
      .filter((col) => !numericOnly || isNumericColumn(col))
      .map((col) => `<option value="${esc(col)}"${col === selected ? " selected" : ""}>${esc(col)}</option>`)
      .join("");
  }

  function projectUrl(kind) {
    const base = `${location.origin}${appBase.replace(/\/$/, "")}`;
    if (!token) return location.href;
    if (kind === "embed") return `${base}/embed/${token}`;
    return `${base}/p/${token}`;
  }

  function apiUrl(query) {
    return `${appBase}api.php${query}`;
  }

  function chartColors() {
    if (state.style.palette === "Eigenes") {
      const count = customColorCount();
      resizeCustomPalette(count);
      return state.style.customColors.slice(0, count);
    }
    if (state.style.palette === "Shades") return shadePalette(state.style.paletteBaseColor, suggestedColorCount());
    return palettes[state.style.palette] || palettes.Dataflow;
  }

  function suggestedColorCount() {
    const type = state.chart.type, rows = state.data.rows || [];
    let count = 1;
    if (["pie", "seats"].includes(type)) count = unique(rows.map((row) => row[state.chart.x]).filter((value) => value !== null && value !== undefined && String(value).trim() !== "")).length;
    else if (type === "scatter") count = state.chart.scatterGroup ? unique(rows.map((row) => row[state.chart.scatterGroup]).filter((value) => value !== null && value !== undefined && String(value).trim() !== "")).length : 1;
    else if (type === "dual") count = 2 + (state.chart.dualExtraSeries || []).filter((entry) => entry && columns().includes(entry.column)).length;
    else if (["bar", "barHorizontal", "line", "area", "dot", "splitBars"].includes(type)) {
      count = state.chart.seriesLayout === "wide" ? (state.chart.seriesColumns || []).filter((column) => columns().includes(column) && isNumericColumn(column)).length : state.chart.group ? unique(rows.map((row) => row[state.chart.group]).filter((value) => value !== null && value !== undefined && String(value).trim() !== "")).length : 1;
    }
    return Math.max(1, Math.min(64, count || 1));
  }

  function generatedPaletteColor(index) {
    if (index < palettes.Contrast.length) return palettes.Contrast[index];
    const hue = ((index - palettes.Contrast.length) * 137.507764 + 22) % 360, saturation = 0.7, lightness = index % 2 ? 0.4 : 0.57;
    const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation, x = chroma * (1 - Math.abs((hue / 60) % 2 - 1)), m = lightness - chroma / 2;
    const rgb = hue < 60 ? [chroma, x, 0] : hue < 120 ? [x, chroma, 0] : hue < 180 ? [0, chroma, x] : hue < 240 ? [0, x, chroma] : hue < 300 ? [x, 0, chroma] : [chroma, 0, x];
    return "#" + rgb.map((value) => Math.round((value + m) * 255).toString(16).padStart(2, "0")).join("");
  }

  function resizeCustomPalette(count, preserve = true) {
    count = Math.max(1, Math.min(64, Math.round(Number(count) || 1)));
    const colors = preserve && Array.isArray(state.style.customColors) ? state.style.customColors.slice() : [];
    let index = 0;
    while (colors.length < count) {
      const color = generatedPaletteColor(index++);
      if (!colors.some((existing) => String(existing).toLowerCase() === color.toLowerCase())) colors.push(color);
    }
    state.style.customColors = colors;
    state.style.customPaletteInitialized = true;
  }

  function customColorCount() {
    if (state.style.customColorCountMode !== "manual") return suggestedColorCount();
    return Math.max(1, Math.min(64, Math.round(Number(state.style.customColorCount) || (state.style.customColors || []).length || 1)));
  }

  function shadePalette(base, count = 9) {
    const hex = /^#[0-9a-f]{6}$/i.test(base || "") ? base : defaults.style.paletteBaseColor;
    const rgb = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255);
    const max = Math.max(...rgb), min = Math.min(...rgb), delta = max - min, baseLightness = (max + min) / 2;
    const saturation = delta ? delta / (1 - Math.abs(2 * baseLightness - 1)) : 0;
    let hue = delta ? max === rgb[0] ? ((rgb[1] - rgb[2]) / delta) % 6 : max === rgb[1] ? (rgb[2] - rgb[0]) / delta + 2 : (rgb[0] - rgb[1]) / delta + 4 : 0;
    hue = (hue * 60 + 360) % 360;
    count = Math.max(1, Math.min(64, Math.round(Number(count) || 1)));
    if (count === 1) return [hex];
    const middle = Math.max(0.3, Math.min(0.6, baseLightness));
    return Array.from({ length: count }, (_, index) => {
      const position = index / (count - 1);
      const lightness = position <= 0.5 ? 0.22 + position * 2 * (middle - 0.22) : middle + (position - 0.5) * 2 * (0.68 - middle);
      const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation, x = chroma * (1 - Math.abs((hue / 60) % 2 - 1)), m = lightness - chroma / 2;
      const values = hue < 60 ? [chroma, x, 0] : hue < 120 ? [x, chroma, 0] : hue < 180 ? [0, chroma, x] : hue < 240 ? [0, x, chroma] : hue < 300 ? [x, 0, chroma] : [chroma, 0, x];
      return "#" + values.map((value) => Math.round((value + m) * 255).toString(16).padStart(2, "0")).join("");
    });
  }

  function colorPaletteSwatches() {
    const bases = ["#ffffff", "#000000", "#e7e7e7", "#122b45", "#176282", "#ef7939", "#176c2c", "#159fd0", "#9b2587", "#4da52f"];
    const standard = ["#c00000", "#ff0000", "#ffc000", "#ffff00", "#92d050", "#00b050", "#00b0f0", "#0070c0", "#002060", "#7030a0"];
    const mix = (color, target, amount) => "#" + [1, 3, 5].map((offset) => Math.round(parseInt(color.slice(offset, offset + 2), 16) * (1 - amount) + target * amount).toString(16).padStart(2, "0")).join("");
    return { theme: bases.concat([0.75, 0.5, 0.25, -0.25, -0.5].flatMap((step) => bases.map((color) => mix(color, step > 0 ? 255 : 0, Math.abs(step))))), standard };
  }

  function bindColorPalettes() {
    document.querySelectorAll('input[type="color"]').forEach((input) => {
      if (input.parentElement?.classList.contains("color-picker-control")) return;
      const fieldName = input.getAttribute("aria-label") || input.closest("label")?.textContent.trim() || "";
      const wrapper = document.createElement("span"), button = document.createElement("button");
      wrapper.className = "color-picker-control";
      input.parentNode.insertBefore(wrapper, input);
      wrapper.appendChild(input);
      button.type = "button"; button.className = "color-palette-button";
      if (fieldName) input.setAttribute("aria-label", fieldName);
      button.title = t("colorPalette"); button.setAttribute("aria-label", `${t("colorPalette")}${fieldName ? `: ${fieldName}` : ""}`); button.setAttribute("aria-expanded", "false");
      wrapper.appendChild(button);
      button.addEventListener("click", (event) => {
        event.preventDefault(); event.stopPropagation();
        const existing = document.querySelector(".color-palette-popup");
        if (existing) { existing.dispatchEvent(new Event("palette-close")); if (existing._owner === button) return; }
        const popup = document.createElement("div");
        popup.className = "color-palette-popup"; popup._owner = button;
        popup.setAttribute("role", "group"); popup.setAttribute("aria-label", t("colorPalette"));
        const groups = colorPaletteSwatches();
        for (const [label, colors] of [[t("paletteThemeColors"), groups.theme], [t("paletteStandardColors"), groups.standard]]) {
          const heading = document.createElement("div"), grid = document.createElement("div");
          heading.className = "color-palette-heading"; heading.textContent = label; grid.className = "color-palette-grid";
          colors.forEach((color) => {
            const swatch = document.createElement("button");
            swatch.type = "button"; swatch.className = "color-palette-swatch"; swatch.style.backgroundColor = color;
            swatch.title = color; swatch.setAttribute("aria-label", color);
            swatch.addEventListener("click", (click) => {
              click.preventDefault(); click.stopPropagation(); close();
              input.value = color; input.dispatchEvent(new Event("input", { bubbles: true })); input.dispatchEvent(new Event("change", { bubbles: true }));
            });
            grid.appendChild(swatch);
          });
          popup.appendChild(heading); popup.appendChild(grid);
        }
        const close = () => { popup.remove(); button.setAttribute("aria-expanded", "false"); document.removeEventListener("click", outside); document.removeEventListener("keydown", keydown); document.removeEventListener("scroll", scroll, true); };
        const outside = (e) => { if (!popup.contains(e.target) && e.target !== button) close(); };
        const keydown = (e) => { if (e.key === "Escape") { close(); button.focus(); } };
        const scroll = (e) => { if (!popup.contains(e.target)) close(); };
        popup.addEventListener("palette-close", close);
        document.body.appendChild(popup);
        const rect = button.getBoundingClientRect(), width = popup.offsetWidth, height = popup.offsetHeight;
        popup.style.left = `${Math.max(8, Math.min(rect.left, window.innerWidth - width - 8))}px`;
        popup.style.top = `${Math.max(8, Math.min(rect.bottom + 5, window.innerHeight - height - 8))}px`;
        button.setAttribute("aria-expanded", "true");
        document.addEventListener("click", outside); document.addEventListener("keydown", keydown); document.addEventListener("scroll", scroll, true);
      });
    });
  }

  function fontStack() {
    return `${cssFontName(activeFontName())}, system-ui, sans-serif`;
  }

  function activeFontName() {
    if (state.style.fontMode === "upload" && state.style.uploadedFontName) return state.style.uploadedFontName;
    if (state.style.fontMode === "google") return googleFontFamily(state.style.googleFontUrl) || state.style.font || "Inter";
    return state.style.font || "Inter";
  }

  function cssFontName(name) {
    const safe = String(name || "Inter").replace(/[\\"]/g, "");
    return /[^a-zA-Z0-9_-]/.test(safe) ? `"${safe}"` : safe;
  }

  function applyFontAssets() {
    let uploadStyle = document.getElementById("dataflow-uploaded-font");
    if (state.style.fontMode === "upload" && state.style.uploadedFontData) {
      if (!uploadStyle) {
        uploadStyle = document.createElement("style");
        uploadStyle.id = "dataflow-uploaded-font";
        document.head.appendChild(uploadStyle);
      }
      uploadStyle.textContent = `@font-face{font-family:${cssFontName(activeFontName())};src:url("${state.style.uploadedFontData}") format("${state.style.uploadedFontFormat || "woff2"}");font-weight:100 900;font-style:normal;font-display:swap;}`;
    } else if (uploadStyle) {
      uploadStyle.remove();
    }

    let googleLink = document.getElementById("dataflow-google-font");
    const googleHref = state.style.fontMode === "google" ? googleFontCssUrl(state.style.googleFontUrl) : "";
    if (googleHref) {
      if (!googleLink) {
        googleLink = document.createElement("link");
        googleLink.id = "dataflow-google-font";
        googleLink.rel = "stylesheet";
        document.head.appendChild(googleLink);
      }
      googleLink.href = googleHref;
    } else if (googleLink) {
      googleLink.remove();
    }
  }

  function googleFontFamily(input) {
    const value = String(input || "").trim();
    if (!value) return "";
    try {
      const url = new URL(value.startsWith("http") ? value : `https://${value}`);
      if (url.hostname === "fonts.googleapis.com") {
        const family = url.searchParams.get("family") || "";
        return family.split(":")[0].replace(/\+/g, " ");
      }
      if (url.hostname === "fonts.google.com") {
        const parts = url.pathname.split("/").filter(Boolean);
        const name = parts[0] === "specimen" ? parts[1] : parts.at(-1);
        return decodeURIComponent(String(name || "")).replace(/\+/g, " ");
      }
    } catch (error) {
      return "";
    }
    return "";
  }

  function googleFontCssUrl(input) {
    const family = googleFontFamily(input);
    if (!family) return "";
    try {
      const url = new URL(String(input).startsWith("http") ? input : `https://${input}`);
      if (url.hostname === "fonts.googleapis.com") return url.href;
    } catch (error) {
      return "";
    }
    return `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family).replace(/%20/g, "+")}:wght@400;500;600;700&display=swap`;
  }

  function setStatus(text) {
    const el = document.querySelector("[data-status]");
    if (el) el.textContent = text;
  }

  function currentDomain() {
    return location.host || "dieser Domain";
  }

  function encryptionMethodText() {
    return state.security.method || "AES-GCM 256 Bit mit PBKDF2-SHA-256";
  }

  function cryptoAvailable() {
    return Boolean(window.crypto && window.crypto.subtle && window.TextEncoder);
  }

  function bytesToBase64(bytes) {
    let binary = "";
    bytes.forEach((byte) => {
      binary += String.fromCharCode(byte);
    });
    return btoa(binary);
  }

  function base64ToBytes(value) {
    return Uint8Array.from(atob(value), (char) => char.charCodeAt(0));
  }

  async function deriveEncryptionKey(password, salt, iterations) {
    const keyMaterial = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(password),
      "PBKDF2",
      false,
      ["deriveKey"]
    );
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", salt, iterations, hash: "SHA-256" },
      keyMaterial,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
  }

  async function encryptRows(password, data = state.data) {
    if (!cryptoAvailable()) throw new Error(t("cryptoUnavailable"));
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const iterations = 210000;
    const key = await deriveEncryptionKey(password, salt, iterations);
    const encoded = new TextEncoder().encode(JSON.stringify(data));
    const ciphertext = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, encoded));
    return {
      encrypted: true,
      method: "AES-GCM 256 Bit mit PBKDF2-SHA-256",
      kdf: "PBKDF2-SHA-256",
      iterations,
      salt: bytesToBase64(salt),
      iv: bytesToBase64(iv),
      ciphertext: bytesToBase64(ciphertext)
    };
  }

  async function decryptRows(password) {
    const security = state.security || {};
    const key = await deriveEncryptionKey(password, base64ToBytes(security.salt), Number(security.iterations) || 210000);
    const plain = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: base64ToBytes(security.iv) },
      key,
      base64ToBytes(security.ciphertext)
    );
    return JSON.parse(new TextDecoder().decode(plain));
  }

  async function prepareProjectForSave() {
    const project = clone(state);
    if (state.security.encrypted) {
      if (sessionPassword && state.data.rows.length) {
        project.security = await encryptRows(sessionPassword);
        state.security = clone(project.security);
      }
      project.data = { rows: [], columns: [] };
    }
    return project;
  }

  function render() {
    document.documentElement.lang = language();
    if (boot.home && !token) {
      renderHome();
      return;
    }

    if (boot.embed) {
      renderEmbed();
      return;
    }

    app.innerHTML = `
      <main class="app-shell">
        <header class="topbar">
          <button class="brand brand-button" data-go-home><span class="brand-mark"></span><span>Dataflow</span></button>
          <nav class="tabs" aria-label="${esc(t("workflow"))}">
            ${tabButton("upload", "1", t("data"))}
            ${tabButton("visualize", "2", t("visualize"))}
            ${tabButton("annotate", "3", t("annotate"))}
            ${tabButton("publish", "4", t("publish"))}
          </nav>
          <div class="topbar-actions"><div class="status" data-status>${saving ? t("saving") : statusText()}</div>${languageSwitch()}</div>
        </header>
        <div class="workspace" data-active-tab="${esc(activeTab)}">
          <aside class="sidebar">${renderSidebar()}</aside>
          <section class="preview-pane">
            <div class="preview-frame">${activeTab === "upload" ? renderDataWorkspace() : renderVisualization()}</div>
            ${renderWorkflowNavigation()}
          </section>
        </div>
      </main>
    `;

    bindEvents();
    bindColorPalettes();
    bindChartInteraction();
    if (activeTab === "publish") scheduleTikzPreview();
  }

  function renderHome() {
    document.documentElement.lang = language();
    app.innerHTML = `
      <main class="start-shell">
        <div class="start-language">${languageSwitch()}</div>
        <section class="start-center">
          <div class="start-identity">
            <span class="brand-mark" aria-hidden="true"></span>
            <h1>Dataflow</h1>
            <p>Open source. 100% free, forever. No login.<br>Encrypt your data. Stay in control.</p>
            <button class="start-create" data-start-empty>${esc(t("creating"))}</button>
          </div>
        </section>
        <div class="start-links"><a class="start-repository" href="https://github.com/moritzkreinsen/dataflow" target="_blank" rel="noreferrer">GitHub</a><button type="button" class="start-refresh" data-refresh-app title="${esc(t("refreshAppHint"))}">${esc(t("refreshApp"))}</button></div>
        <button class="start-demo" data-start-demo>${esc(t("demo"))}</button>
      </main>
    `;
    bindHomeEvents();
  }

  function bindHomeEvents() {
    const refresh = document.querySelector("[data-refresh-app]");
    if (refresh) refresh.addEventListener("click", () => {
      const url = new URL(window.location.href);
      url.searchParams.set("_refresh", String(Date.now()));
      window.location.assign(url.href);
    });
    const select = document.querySelector("[data-language]");
    if (select) select.addEventListener("change", () => {
      state.language = select.value === "en" ? "en" : "de";
      renderHome();
    });
    const emptyButton = document.querySelector("[data-start-empty]");
    if (emptyButton) {
      emptyButton.addEventListener("click", () => startProject(false));
    }
    const demoButton = document.querySelector("[data-start-demo]");
    if (demoButton) {
      demoButton.addEventListener("click", () => startProject(true));
    }
  }

  function startProject(useDemo) {
    const selectedLanguage = language();
    boot.home = false;
    token = "";
    state = useDemo ? demoProject() : localizeProjectDefaults(clone(defaults));
    state.language = selectedLanguage;
    activeTab = "upload";
    lastSavedAt = "";
    sessionPassword = "";
    render();
    queueSave();
  }

  function demoProject() {
    const project = clone(defaults);
    const availableDemos = demos[language()] || demos.de;
    const demo = clone(availableDemos[Math.floor(Math.random() * availableDemos.length)]);
    project.meta = Object.assign(project.meta, demo.meta);
    project.data = demo.data;
    project.chart = Object.assign(project.chart, demo.chart);
    return project;
  }

  function renderEmbed() {
    app.innerHTML = `
      <main class="app-shell">
        <div class="workspace">
          <section class="preview-pane">
            <div class="preview-frame">${renderVisualization()}</div>
          </section>
        </div>
      </main>
    `;
    bindTablePreviewEvents();
    bindChartInteraction();
  }

  function tabButton(id, step, label) {
    return `<button class="tab ${activeTab === id ? "active" : ""}" data-tab="${id}" aria-label="${esc(step)} ${esc(label)}" title="${esc(label)}"><span class="tab-step" aria-hidden="true">${esc(step)}</span><span class="tab-label" aria-hidden="true">${esc(label)}</span></button>`;
  }

  function renderWorkflowNavigation() {
    const steps = ["upload", "visualize", "annotate", "publish"];
    const index = steps.indexOf(activeTab);
    const button = (target, label, primary = false) => `<button type="button"${primary ? ' class="primary"' : ""}${target ? ` data-tab="${target}"` : " disabled"}>${esc(label)}</button>`;
    return `<nav class="workflow-actions" aria-label="${esc(t("workflow"))}">${button(steps[index - 1], t("previous"))}${button(steps[index + 1], t("next"), true)}</nav>`;
  }

  function statusText() {
    if (!token) return t("localProject");
    if (lastSavedAt) return t("saved");
    return t("ready");
  }

  function renderSidebar() {
    return `
      <div class="section ${activeTab === "upload" ? "active" : ""}" data-section="upload">${renderUpload()}</div>
      <div class="section ${activeTab === "visualize" ? "active" : ""}" data-section="visualize">${renderVisualize()}</div>
      <div class="section ${activeTab === "annotate" ? "active" : ""}" data-section="annotate">${renderAnnotate()}</div>
      <div class="section ${activeTab === "publish" ? "active" : ""}" data-section="publish">${renderPublish()}</div>
    `;
  }

  function renderUpload() {
    return `
      <div class="panel">
        <h2 class="panel-title">${esc(t("uploadData"))}</h2>
        <div class="dropzone" data-dropzone>
          <strong>${esc(t("dropData"))}</strong>
          <span class="hint">${esc(t("uploadHint"))}</span>
          <label class="file-select">${esc(t("fileChoose"))}<input type="file" data-file accept=".csv,.tsv,.txt,.json,application/json,text/csv"></label>
        </div>
      </div>
      <div class="panel">
        <h2 class="panel-title">${esc(t("projectBackup"))}</h2>
        <p class="hint">${esc(t("projectImportHint"))}</p>
        <label class="file-select">${esc(t("importProject"))}<input type="file" data-import-project accept=".json,application/json"></label>
      </div>
      <div class="panel">
        <label>${esc(t("pasteData"))}
          <textarea data-paste placeholder="${esc(t("pasteExample"))}"></textarea>
        </label>
        <button data-import-paste>${esc(t("importData"))}</button>
      </div>
      <div class="panel">
        <h2 class="panel-title">${esc(t("duplicateCheck"))}</h2>
        <div data-duplicate-check>${activeTab === "upload" ? renderDuplicateChecks() : ""}</div>
      </div>
      <div class="panel">
        <h2 class="panel-title">${esc(t("passwordProtection"))}</h2>
        ${renderEncryptionPanel()}
      </div>
    `;
  }

  function renderDataWorkspace() {
    const rows = state.data.rows || [];
    const locked = state.security.encrypted && !sessionPassword;
    return `<section class="data-workspace">
      <h2 class="panel-title">${esc(t("rowsColumns", { rows: rows.length, columns: columns().length }))}</h2>
      ${locked ? `<div class="notice">${esc(t("lockedDataEdit"))}</div>` : renderDataEditor(rows.slice(0, 60), 0)}
      <div class="small-actions"><button type="button" data-add-data-column${locked ? " disabled" : ""}>${esc(t("addDataColumn"))}</button><button type="button" data-add-data-row${locked || !columns().length ? " disabled" : ""}>${esc(t("addDataRow"))}</button><button type="button" data-transpose-data${locked || !rows.length || !columns().length ? " disabled" : ""}>${esc(t("transposeData"))}</button></div>
    </section>`;
  }

  function duplicateGroups(fields, trimValues = false, requireValues = false) {
    if (!fields.length) return [];
    const groups = new Map();
    state.data.rows.forEach((row, index) => {
      const values = fields.map((column) => trimValues ? String(row[column] ?? "").trim() : row[column] === null ? ["null"] : row[column] === undefined ? ["missing"] : ["value", String(row[column])]);
      if (requireValues && values.some((value) => value === "")) return;
      const key = JSON.stringify(values);
      const bucket = groups.get(key) || [];
      bucket.push(index); groups.set(key, bucket);
    });
    return [...groups.values()].filter((group) => group.length > 1);
  }

  function visualizationDuplicateColumns() {
    if (state.chart.type === "bubbleHeatmap") return [state.chart.bubbleX, state.chart.bubbleY, ...bubbleGroupColumns()].filter((column, i, all) => column && columns().includes(column) && all.indexOf(column) === i);
    if (state.chart.type === "matrixHeatmap") return [state.chart.matrixColumn, state.chart.matrixRow].filter((column, i, all) => column && columns().includes(column) && all.indexOf(column) === i);
    return [];
  }

  function renderDuplicateChecks() {
    if (state.security.encrypted && !sessionPassword) return `<div class="notice">${esc(t("lockedDataEdit"))}</div>`;
    const all = columns(), visual = visualizationDuplicateColumns(), selected = (duplicateColumns === null ? visual : duplicateColumns).filter((column) => all.includes(column));
    const complete = duplicateGroups(all), conflicts = duplicateGroups(selected, true);
    const summary = (kind, groups, label) => { const count = groups.reduce((sum, group) => sum + group.length, 0); return `<div><strong>${esc(label)}:</strong> ${esc(count ? t("duplicateCount", { count }) : t("duplicateNone"))}${count ? `<details data-duplicate-list="${kind}"><summary>${esc(t("duplicateRows"))}</summary><div data-duplicate-results></div></details>` : ""}</div>`; };
    const visualCheck = visual.length ? `<p class="hint">${esc(t("duplicateCriteria", { columns: visual.join(", ") }))} ${state.chart.type === "bubbleHeatmap" ? esc(t("duplicateVisualRaw")) : ""}</p>${summary("visual", duplicateGroups(visual, true, true), t("duplicateVisualCheck"))}` : "";
    return `${summary("complete", complete, t("duplicateComplete"))}${visualCheck}<fieldset class="duplicate-columns"><legend>${esc(t("duplicateColumns"))}</legend>${all.map((column, i) => `<label class="check-option"><input type="checkbox" data-duplicate-column="${i}"${selected.includes(column) ? " checked" : ""}><span>${esc(column)}</span></label>`).join("")}</fieldset><button type="button" data-duplicate-visual>${esc(t("duplicateVisualColumns"))}</button><p class="hint">${esc(t("duplicateCriteria", { columns: selected.join(", ") || t("none") }))}</p>${summary("conflict", conflicts, t("duplicateConflict"))}`;
  }

  function renderVirtualDataRows(rows, start, total) {
    const cols = columns(), count = cols.length + 2;
    const spacer = (height) => `<tr class="data-editor-spacer" aria-hidden="true"><td colspan="${count}" style="height:${height}px"></td></tr>`;
    const body = rows.map((row, index) => `<tr class="data-editor-row"><th scope="row">${start + index + 1}</th>${cols.map((column, ci) => `<td><input data-edit-row="${start + index}" data-edit-cell-column="${ci}" aria-label="${esc(t("editCell", { row: start + index + 1, column }))}" value="${esc(row[column] ?? "")}"></td>`).join("")}<td><button type="button" data-insert-data-row="${start + index}" aria-label="${esc(t("insertDataRow"))} ${start + index + 1}" title="${esc(t("insertDataRow"))}">+</button><button type="button" data-delete-data-row="${start + index}" aria-label="${esc(t("deleteDataRow"))} ${start + index + 1}" title="${esc(t("deleteDataRow"))}">×</button></td></tr>`).join("");
    return spacer(start * dataEditorRowHeight) + body + spacer(Math.max(0, total - start - rows.length) * dataEditorRowHeight);
  }

  function renderDataEditor(rows, start) {
    if (!columns().length) return `<div class="empty-state">${esc(t("noData"))}</div>`;
    const headers = columns().map((column, index) => `<th scope="col"><input data-edit-column="${index}" aria-label="${esc(t("editColumn"))} ${index + 1}" value="${esc(column)}"></th>`).join("");
    return `<div class="data-table-wrap data-editor" tabindex="0"><table class="data-table"><thead><tr><th scope="col">#</th>${headers}<th scope="col"></th></tr></thead><tbody>${renderVirtualDataRows(rows, start, state.data.rows.length)}</tbody></table></div>`;
  }

  function updateVirtualDataEditor(editor) {
    const total = state.data.rows.length, start = Math.max(0, Math.min(total, Math.floor(editor.scrollTop / dataEditorRowHeight) - 10));
    const end = Math.min(total, start + Math.ceil((editor.clientHeight || 700) / dataEditorRowHeight) + 25);
    if (editor.dataset.virtualStart === String(start) && editor.dataset.virtualEnd === String(end)) return;
    const body = editor.querySelector("tbody");
    if (!body) return;
    body.innerHTML = renderVirtualDataRows(state.data.rows.slice(start, end), start, total);
    editor.dataset.virtualStart = String(start); editor.dataset.virtualEnd = String(end);
  }

  function renderEncryptionPanel() {
    if (state.security.encrypted && !state.data.rows.length) {
      return `
        <div class="notice good">${esc(t("encryptedStored", { method: encryptionMethodText() }))}</div>
        <label>${esc(t("enterPassword"))}<input type="password" data-unlock-password autocomplete="current-password"></label>
        <div class="small-actions">
          <button class="primary" data-unlock-data>${esc(t("decryptData"))}</button>
        </div>
      `;
    }

    if (state.security.encrypted) {
      return `
        <div class="notice good">${esc(t("encryptedWith", { method: encryptionMethodText() }))}</div>
        <label>${esc(t("passwordToRemove"))}<input type="password" data-remove-password autocomplete="current-password"></label>
        <div class="small-actions">
          <button data-remove-encryption>${esc(t("removeProtection"))}</button>
        </div>
      `;
    }

    return `
      <div class="notice">${esc(t("unencryptedStored"))}</div>
      <label>${esc(t("setPassword"))}<input type="password" data-encrypt-password autocomplete="new-password"></label>
      <label>${esc(t("confirmPassword"))}<input type="password" data-encrypt-password-confirm autocomplete="new-password"></label>
      <div class="small-actions">
        <button class="primary" data-encrypt-data>${esc(t("encryptData"))}</button>
      </div>
    `;
  }

  function renderVisualize() {
    const type = state.chart.type;
    const axisTypes = ["bar", "barHorizontal", "line", "area", "dot", "scatter", "dual", "waterfall", "heatmap", "interval", "arrow", "bullet"];
    return `
      <div class="panel">
        <h2 class="panel-title">${esc(t("visualization"))}</h2>
        <div class="chart-types">
          ${typeButton("bar", t("bar"), iconBars())}
          ${typeButton("barHorizontal", t("horizontalBar"), iconHorizontalBars())}
          ${typeButton("splitBars", t("splitBars"), iconHorizontalBars())}
          ${typeButton("line", t("line"), iconLine())}
          ${typeButton("linePoints", t("pointChart"), iconScatter())}
          ${typeButton("area", t("area"), iconArea())}
          ${typeButton("dot", t("dot"), iconDot())}
          ${typeButton("scatter", t("scatter"), iconScatter())}
          ${typeButton("pie", t("pie"), iconPie())}
          ${typeButton("dual", t("dual"), iconDualAxis())}
          ${typeButton("waterfall", t("waterfall"), iconWaterfall())}
          ${typeButton("interval", t("interval"), iconDot())}
          ${typeButton("arrow", t("arrow"), iconLine())}
          ${typeButton("bullet", t("bullet"), iconHorizontalBars())}
          ${typeButton("seats", t("seats"), iconScatter())}
          ${typeButton("table", t("table"), iconTable())}
          ${typeButton("cards", t("cards"), iconCards())}
          ${typeButton("heatmap", t("heatmap"), iconHeat())}
          ${typeButton("bubbleHeatmap", t("bubbleHeatmap"), iconScatter())}
          ${typeButton("matrixHeatmap", t("matrixHeatmap"), iconHeat())}
          ${typeButton("map", t("map"), iconMap())}
        </div>
      </div>
      ${renderVisualizeColumns(type)}
      ${["heatmap", "bubbleHeatmap"].includes(type) || (type === "matrixHeatmap" && state.chart.matrixColorMode === "numeric") ? (type === "bubbleHeatmap" ? renderHeatmapColorControls().replace(toggle("chart.heatmapShowLegend", t("heatmapLegend")), "") : renderHeatmapColorControls()) : ""}
      ${["heatmap", "matrixHeatmap"].includes(type) ? renderHeatmapOverlayControls() : ""}
      ${type === "map" ? renderMapDesignControls() : ""}
      ${axisTypes.includes(type) ? renderAxisControls() : ""}
      ${renderAxisScaleControls(type)}
      ${["bar", "barHorizontal", "splitBars", "line", "area", "dot", "scatter", "dual", "waterfall", "interval", "arrow", "bullet", "pie", "heatmap", "bubbleHeatmap", "cards", "table"].includes(type) ? renderNumberControls(type) : ""}
      ${renderVisualizeAppearance(type)}
    `;
  }

  function renderVisualizeColumns(type) {
    if (type === "bubbleHeatmap") {
      const field = (key, optional = false) => `<label>${esc(t(key))}<select data-bind="chart.${key}">${optional ? `<option value="">${esc(t("none"))}</option>` : ""}${columnOptions(state.chart[key], false)}</select></label>`;
      const groups = bubbleGroupColumns();
      const groupControls = state.chart.smallMultiples ? `<fieldset class="duplicate-columns"><legend>${esc(t("bubbleGroups"))}</legend>${columns().map((column, index) => `<label class="check-option"><input type="checkbox" data-bubble-group="${index}"${groups.includes(column) ? " checked" : ""}><span>${esc(column)}</span></label>`).join("")}</fieldset>` : "";
      const filters = Array.isArray(state.data.bubbleFilters) ? state.data.bubbleFilters : [];
      const filterControls = filters.map((filter, index) => `<div class="field-row"><label>${esc(t("bubbleFilterColumn"))}<select data-bubble-filter="${index}" data-bubble-filter-field="column"><option value="">${esc(t("none"))}</option>${columnOptions(filter.column, false)}</select></label><label>${esc(t("bubbleFilterValue"))}<input data-bubble-filter="${index}" data-bubble-filter-field="value" value="${esc(filter.value ?? "")}" placeholder="${esc(t("bubbleFilterPending"))}"></label><button type="button" data-bubble-filter-remove="${index}" aria-label="${esc(t("bubbleFilterRemove"))} ${index + 1}" title="${esc(t("bubbleFilterRemove"))}">×</button></div><button type="button" data-bubble-filter-empty="${index}">${esc(t("bubbleFilterEmpty"))}</button>${filter.column && filter.value === null ? `<p class="hint">${esc(t("bubbleFilterPending"))}</p>` : ""}`).join("");
      const data = bubbleHeatmapData(), conflicts = data.conflicts || [];
      const conflictList = conflicts.length ? `<details data-bubble-conflicts><summary>${esc(t("bubbleConflictDetails"))} (${conflicts.length})</summary><div data-bubble-conflict-rows></div></details>` : "";
      return `<div class="panel"><h2 class="panel-title">${esc(t("columns"))}</h2><div class="field-row">${field("bubbleX")}${field("bubbleY")}</div><div class="field-row">${field("bubbleColor")}${field("bubbleSize")}</div>${field("bubbleN", true)}${groupControls}<label>${esc(t("bubbleAggregation"))}<select data-bind="chart.bubbleAggregation">${option("none", t("bubbleRejectDuplicates"), state.chart.bubbleAggregation)}${option("sum", t("bubbleAggregateSum"), state.chart.bubbleAggregation)}${option("mean", t("bubbleAggregateMean"), state.chart.bubbleAggregation)}</select></label><p class="hint">${esc(t("bubbleAggregateHint"))}</p>${conflictList}<h3 class="panel-title">${esc(t("bubbleFilters"))}</h3>${filterControls}<button type="button" data-bubble-filter-add>${esc(t("bubbleFilterAdd"))}</button></div>`;
    }
    if (type === "matrixHeatmap") {
      const field = (key, label, optional = false) => `<label>${esc(t(label))}<select data-bind="chart.${key}">${optional ? `<option value="">${esc(t("none"))}</option>` : ""}${columnOptions(state.chart[key], false)}</select></label>`;
      return `<div class="panel"><h2 class="panel-title">${esc(t("columns"))}</h2><div class="field-row">${field("matrixRow", "matrixRow")}${field("matrixColumn", "matrixColumn")}</div><div class="field-row">${field("matrixColor", "matrixColor")}${field("matrixText", "matrixText", true)}</div><label>${esc(t("matrixMode"))}<select data-bind="chart.matrixColorMode">${option("numeric", t("matrixNumeric"), state.chart.matrixColorMode)}${option("categorical", t("matrixCategories"), state.chart.matrixColorMode)}${option("direct", t("matrixDirect"), state.chart.matrixColorMode)}</select></label>${state.chart.matrixColorMode === "categorical" ? renderMatrixColorAssignments() : ""}</div>`;
    }
    const aggregation = `<label>${esc(t("aggregation"))}<select data-bind="chart.aggregate">
      ${option("sum", t("sum"), state.chart.aggregate)}
      ${option("avg", t("average"), state.chart.aggregate)}
      ${option("count", t("count"), state.chart.aggregate)}
    </select></label>`;
    const sorting = `<label>${esc(t("sorting"))}<select data-bind="chart.sort">
      ${option("none", t("original"), state.chart.sort)}
      ${option("asc", t("ascending"), state.chart.sort)}
      ${option("desc", t("descending"), state.chart.sort)}
    </select></label>`;
    const category = `<label>${esc(t("category"))}<select data-bind="chart.x">${columnOptions(state.chart.x, false)}</select></label>`;
    const numericX = `<label>${esc(t("xValue"))}<select data-bind="chart.x">${columnOptions(state.chart.x, true)}</select></label>`;
    const value = `<label>${esc(t("yValue"))}<select data-bind="chart.y">${columnOptions(state.chart.y, true)}</select></label>`;
    const secondaryValue = `<label>${esc(t("secondaryAxis"))}<select data-bind="chart.y2">${columnOptions(state.chart.y2, true)}</select></label>`;
    const group = `<label>${esc(t("group"))}<select data-bind="chart.group"><option value="">${esc(t("none"))}</option>${columnOptions(state.chart.group, false)}</select></label>`;
    const label = `<label>${esc(t("label"))}<select data-bind="chart.label"><option value="">${esc(t("automatic"))}</option>${columnOptions(state.chart.label, false)}</select></label>`;

    if (type === "splitBars") {
      return `<div class="panel"><h2 class="panel-title">${esc(t("columns"))}</h2>${category}<div class="table-columns"><span class="hint">${esc(t("splitColumns"))}</span>${columns().filter((column) => column !== state.chart.x && isNumericColumn(column)).map((column) => `<label class="check-option"><input type="checkbox" data-split-column="${esc(column)}"${(state.chart.splitColumns || []).includes(column) ? " checked" : ""}><span>${esc(column)}</span></label>`).join("")}</div><div class="field-row">${aggregation}${sorting}</div><label>${esc(t("splitScale"))}<select data-bind="chart.splitScale">${option("shared", t("splitShared"), state.chart.splitScale)}${option("independent", t("splitIndependent"), state.chart.splitScale)}</select></label>${(state.chart.splitColumns || []).length === 2 ? toggle("chart.splitMirror", t("splitMirror")) : ""}</div>`;
    }

    if (type === "table") {
      const visibleColumns = state.chart.tableColumns;
      return `<div class="panel"><h2 class="panel-title">${esc(t("tableOptions"))}</h2>
        <div class="field-row"><label>${esc(t("maximumRows"))}<input type="number" min="1" max="1000" data-bind="chart.tableLimit" value="${esc(state.chart.tableLimit)}"></label><label>${esc(t("sortBy"))}<select data-bind="chart.tableSort"><option value="">${esc(t("originalOrder"))}</option>${columnOptions(state.chart.tableSort, false)}</select></label></div>
        ${state.chart.tableSort ? `<label>${esc(t("direction"))}<select data-bind="chart.tableSortDirection">${option("asc", t("ascending"), state.chart.tableSortDirection)}${option("desc", t("descending"), state.chart.tableSortDirection)}</select></label>` : ""}
        <div class="field-row"><label>${esc(t("rowsPerPage"))}<select data-bind="chart.tablePageSize">${[5, 10, 25, 50].map((size) => option(String(size), String(size), String(state.chart.tablePageSize))).join("")}</select></label><label>${esc(t("tableCellStyle"))}<select data-bind="chart.tableCellStyle">${option("none", t("noCellStyle"), state.chart.tableCellStyle)}${option("heatmap", t("heatmapCells"), state.chart.tableCellStyle)}${option("bar", t("barsInCells"), state.chart.tableCellStyle)}</select></label></div>
        <label>${esc(t("tableAlignment"))}<select data-bind="chart.tableAlignment">${option("auto", t("autoAlignment"), state.chart.tableAlignment)}${option("left", t("alignLeft"), state.chart.tableAlignment)}${option("center", t("alignCenter"), state.chart.tableAlignment)}${option("right", t("alignRight"), state.chart.tableAlignment)}</select></label>
        <div class="table-columns"><span class="hint">${esc(t("visibleColumns"))}</span>${columns().map((column) => `<label class="check-option"><input type="checkbox" data-table-column="${esc(column)}"${!Array.isArray(visibleColumns) || visibleColumns.includes(column) ? " checked" : ""}><span>${esc(column)}</span></label>`).join("")}</div>
        <h3 class="panel-title">${esc(t("tableGroups"))}</h3><p class="hint">${esc(t("tableGroupsHint"))}</p>${columns().filter((column) => !Array.isArray(visibleColumns) || visibleColumns.includes(column)).map((column) => `<label>${esc(column)}<textarea rows="2" data-table-group="${esc(column)}">${esc(tableGroupPath(column))}</textarea></label>`).join("")}
        <h3 class="panel-title">${esc(t("tableHeadingsSection"))}</h3>${toggle("chart.tableRotateHeaders", t("tableRotateAllHeadings"))}<label>${esc(t("tableRotationDirection"))}<select data-bind="chart.tableHeaderDirection">${option("clockwise", t("tableRotationClockwise"), state.chart.tableHeaderDirection || "clockwise")}${option("counterclockwise", t("tableRotationCounterclockwise"), state.chart.tableHeaderDirection)}</select></label><details class="table-column-settings"><summary>${esc(t("tableIndividualRotation"))}</summary>${columns().filter((column) => !Array.isArray(visibleColumns) || visibleColumns.includes(column)).map((column) => { const settings = tableColumnSettings(column); return `<div><label class="check-option"><input type="checkbox" data-column-style="${esc(column)}" data-column-field="rotateHeading"${settings.rotateHeading ? " checked" : ""}><span>${esc(column)}</span></label><label>${esc(t("tableRotationDirection"))}<select data-column-style="${esc(column)}" data-column-field="rotationDirection">${option("inherit", t("tableRotationDefault"), settings.rotationDirection)}${option("clockwise", t("tableRotationClockwise"), settings.rotationDirection)}${option("counterclockwise", t("tableRotationCounterclockwise"), settings.rotationDirection)}</select></label></div>`; }).join("")}</details>
        <h3 class="panel-title">${esc(t("tableSharedScale"))}</h3><div class="table-columns"><span class="hint">${esc(t("tableSharedColumns"))}</span>${columns().filter(isNumericColumn).map((column) => `<label class="check-option"><input type="checkbox" data-table-shared="${esc(column)}"${(state.chart.tableSharedColumns || []).includes(column) ? " checked" : ""}><span>${esc(column)}</span></label>`).join("")}</div><div class="field-row"><label>${esc(t("tableScaleMin"))}<input type="number" step="any" data-bind="chart.tableScaleMin" value="${esc(state.chart.tableScaleMin ?? "")}"></label><label>${esc(t("tableScaleMax"))}<input type="number" step="any" data-bind="chart.tableScaleMax" value="${esc(state.chart.tableScaleMax ?? "")}"></label></div><div class="field-row"><label>${esc(t("tableScaleLow"))}<input type="color" data-bind="chart.tableScaleLow" value="${esc(state.chart.tableScaleLow || "#ffffff")}"></label><label>${esc(t("tableScaleHigh"))}<input type="color" data-bind="chart.tableScaleHigh" value="${esc(state.chart.tableScaleHigh || "#3276d2")}"></label></div>
        <h3 class="panel-title">${esc(t("tableColumnDesign"))}</h3>
        ${columns().filter((column) => !Array.isArray(visibleColumns) || visibleColumns.includes(column)).map((column) => {
          const settings = tableColumnSettings(column);
          return `<details class="table-column-settings"><summary>${esc(column)}</summary><label>${esc(t("tableDisplayHeading"))}<input data-column-style="${esc(column)}" data-column-field="heading" value="${esc(settings.heading)}" placeholder="${esc(t("tableDisplayHeadingHint"))}"></label><label>${esc(t("tableCellStyle"))}<select data-column-style="${esc(column)}" data-column-field="mode">${option("inherit", t("inheritStyle"), settings.mode)}${option("text", t("cellText"), settings.mode)}${option("heatmap", t("heatmapCells"), settings.mode)}${option("bar", t("barsInCells"), settings.mode)}${option("category", t("cellCategory"), settings.mode)}${option("line", t("cellLine"), settings.mode)}${option("columns", t("cellColumns"), settings.mode)}${option("image", t("cellImage"), settings.mode)}${option("flag", t("cellFlag"), settings.mode)}</select></label>${settings.mode === "category" ? `<label>${esc(t("cellColorBy"))}<select data-column-style="${esc(column)}" data-column-field="colorBy"><option value="">${esc(t("cellSelf"))}</option>${columnOptions(settings.colorBy, false)}</select></label>` : ""}<label>${esc(t("tableAlignment"))}<select data-column-style="${esc(column)}" data-column-field="alignment">${option("inherit", t("inheritStyle"), settings.alignment)}${option("left", t("alignLeft"), settings.alignment)}${option("center", t("alignCenter"), settings.alignment)}${option("right", t("alignRight"), settings.alignment)}</select></label><label class="check-option"><input type="checkbox" data-column-style="${esc(column)}" data-column-field="customColors"${settings.customColors ? " checked" : ""}><span>${esc(t("columnColors"))}</span></label>${settings.customColors ? `<div class="field-row"><label>${esc(t("text"))}<input type="color" data-column-style="${esc(column)}" data-column-field="textColor" value="${esc(settings.textColor)}"></label><label>${esc(t("background"))}<input type="color" data-column-style="${esc(column)}" data-column-field="background" value="${esc(settings.background)}"></label></div>` : ""}<label class="check-option"><input type="checkbox" data-column-style="${esc(column)}" data-column-field="sortable"${settings.sortable ? " checked" : ""}><span>${esc(t("cellSortable"))}</span></label></details>`;
        }).join("")}
        <h3 class="panel-title">${esc(t("rowHighlight"))}</h3><label>${esc(t("rowMatchColumn"))}<select data-bind="chart.tableHighlightColumn"><option value="">${esc(t("noHighlight"))}</option>${columnOptions(state.chart.tableHighlightColumn, false)}</select></label>${state.chart.tableHighlightColumn ? `<label>${esc(t("rowMatchValue"))}<input data-bind="chart.tableHighlightValue" value="${esc(state.chart.tableHighlightValue)}"></label><label>${esc(t("rowHighlightColor"))}<input type="color" data-bind="chart.tableHighlightColor" value="${esc(state.chart.tableHighlightColor)}"></label>` : ""}
        <p class="hint">${esc(t("sparklineHint"))} ${esc(t("imagePrivacy"))}</p>
      </div>`;
    }
    if (type === "map") {
      const mapMode = `<label>${esc(t("mapType"))}<select data-bind="chart.mapMode">${option("symbol", t("symbolMap"), state.chart.mapMode)}${option("locator", t("locatorMap"), state.chart.mapMode)}${option("choropleth", t("choroplethMap"), state.chart.mapMode)}</select></label>`;
      if (state.chart.mapMode === "choropleth") {
        return `<div class="panel"><h2 class="panel-title">${esc(t("mapData"))}</h2>
          ${mapMode}<div class="field-row"><label>${esc(t("country"))}<select data-bind="chart.mapRegion">${columnOptions(state.chart.mapRegion, false)}</select></label>${value}</div>
          <div class="field-row">${aggregation}${sorting}</div><label>${esc(t("mapColorScale"))}<select data-bind="chart.mapColorScale">${option("sequential", t("sequential"), state.chart.mapColorScale)}${option("diverging", t("diverging"), state.chart.mapColorScale)}</select></label><div class="hint">${esc(t("countryHint"))}</div>
        </div>`;
      }
      return `<div class="panel"><h2 class="panel-title">${esc(t("mapData"))}</h2>
        ${mapMode}<div class="field-row"><label>${esc(t("latitude"))}<select data-bind="chart.lat"><option value="">${esc(t("none"))}</option>${columnOptions(state.chart.lat, true)}</select></label><label>${esc(t("longitude"))}<select data-bind="chart.lon"><option value="">${esc(t("none"))}</option>${columnOptions(state.chart.lon, true)}</select></label></div>
        <div class="field-row">${state.chart.mapMode === "symbol" ? `<label>${esc(t("symbolSize"))}<select data-bind="chart.y"><option value="">${esc(t("uniform"))}</option>${columnOptions(state.chart.y, true)}</select></label>` : ""}${label}</div>
      </div>`;
    }
    if (type === "scatter") {
      return `<div class="panel"><h2 class="panel-title">${esc(t("columns"))}</h2><div class="field-row">${numericX}${value}</div><div class="field-row">${label}<label>${esc(t("scatterGroup"))}<select data-bind="chart.scatterGroup"><option value="">${esc(t("none"))}</option>${columnOptions(state.chart.scatterGroup, false)}</select></label></div><label>${esc(t("scatterSize"))}<select data-bind="chart.scatterSize"><option value="">${esc(t("uniform"))}</option>${columnOptions(state.chart.scatterSize, true)}</select></label><label>${esc(t("scatterTrend"))}<select data-bind="chart.scatterTrend">${option("none", t("trendNone"), state.chart.scatterTrend)}${option("overall", t("trendOverall"), state.chart.scatterTrend)}${state.chart.scatterGroup ? option("groups", t("trendGroups"), state.chart.scatterTrend) : ""}</select></label>${renderConfidenceControls(false)}</div>`;
    }
    if (["interval", "arrow", "bullet"].includes(type)) {
      const comparisonAggregation = `<label>${esc(t("aggregation"))}<select data-bind="chart.aggregate">${option("sum", t("sum"), state.chart.aggregate)}${option("avg", t("average"), state.chart.aggregate)}</select></label>`;
      return `<div class="panel"><h2 class="panel-title">${esc(t("columns"))}</h2>${category}<div class="field-row"><label>${esc(t("startValue"))}<select data-bind="chart.y">${columnOptions(state.chart.y, true)}</select></label><label>${esc(t("endValue"))}<select data-bind="chart.y2">${columnOptions(state.chart.y2, true)}</select></label></div><div class="field-row">${comparisonAggregation}${sorting}</div><label>${esc(t("comparisonLabels"))}<select data-bind="chart.comparisonLabels">${option("both", t("bothValues"), state.chart.comparisonLabels)}${option("difference", t("changeValue"), state.chart.comparisonLabels)}${option("percent", t("percentChange"), state.chart.comparisonLabels)}</select></label></div>`;
    }
    if (type === "dual") {
      return `<div class="panel"><h2 class="panel-title">${esc(t("columns"))}</h2>
        <label>${esc(t("category"))}<select data-bind="chart.x">${columnOptions(state.chart.x, false)}</select></label>
        <div class="field-row"><label>${esc(t("primaryAxis"))}<select data-bind="chart.y">${columnOptions(state.chart.y, true)}</select></label>${secondaryValue}</div>
        <div class="field-row">${aggregation}${sorting}</div>
        <div class="field-row"><label>${esc(t("primaryType"))}<select data-bind="chart.dualPrimaryType">${dualTypeOptions(dualSeriesTypes()[0])}</select></label><label>${esc(t("secondaryType"))}<select data-bind="chart.dualSecondaryType">${dualTypeOptions(dualSeriesTypes()[1])}</select></label></div>
        <div class="field-row"><label>${esc(t("leftUnit"))}<input data-bind="chart.dualPrimaryUnit" value="${esc(state.chart.dualPrimaryUnit || "")}"></label><label>${esc(t("rightUnit"))}<input data-bind="chart.dualSecondaryUnit" value="${esc(state.chart.dualSecondaryUnit || "")}"></label></div>
        <div class="hint">${esc(t("dualExplain"))}</div>
        <label>${esc(t("secondaryAxisLabel"))}<input data-bind="chart.y2AxisLabel" value="${esc(state.chart.y2AxisLabel || "")}" placeholder="${esc(state.chart.y2 || "")}"></label>
        <h3 class="panel-title">${esc(t("extraSeries"))}</h3>
        ${(state.chart.dualExtraSeries || []).map((series, index) => `<div class="extra-series"><label>${esc(t("seriesColumn"))}<select data-extra-series="${index}" data-extra-field="column">${columnOptions(series.column, true)}</select></label><div class="field-row"><label>${esc(t("seriesType"))}<select data-extra-series="${index}" data-extra-field="type">${dualTypeOptions(series.type)}</select></label><label>${esc(t("seriesAxis"))}<select data-extra-series="${index}" data-extra-field="axis">${option("left", t("axisLeft"), series.axis)}${option("right", t("axisRight"), series.axis)}</select></label></div><button type="button" data-remove-series="${index}">${esc(t("removeSeries"))}</button></div>`).join("")}
        <button type="button" data-add-series>${esc(t("addSeries"))}</button>
      </div>`;
    }
    if (type === "pie" || type === "cards" || type === "waterfall" || type === "seats") {
      const seatAggregation = `<label>${esc(t("aggregation"))}<select data-bind="chart.aggregate">${option("sum", t("sum"), state.chart.aggregate)}</select></label>`;
      const pieGroup = type === "pie" && state.chart.smallMultiples ? `<label>${esc(t("pieGroup"))}<select data-bind="chart.group"><option value="">${esc(t("none"))}</option>${columnOptions(state.chart.group, false)}</select></label>` : "";
      return `<div class="panel"><h2 class="panel-title">${esc(t("columns"))}</h2><div class="field-row">${category}${value}</div>${pieGroup}<div class="field-row">${type === "seats" ? seatAggregation : aggregation}${sorting}</div></div>`;
    }
    if (type === "heatmap" && state.chart.smallMultiples) return renderHeatmapMultiplesControls();
    const supportsWide = ["bar", "barHorizontal", "line", "area", "dot", "heatmap"].includes(type);
    const seriesChoice = supportsWide ? `<label>${esc(t("seriesLayout"))}<select data-bind="chart.seriesLayout">${option("long", t("longSeries"), state.chart.seriesLayout)}${option("wide", t("wideSeries"), state.chart.seriesLayout)}</select></label>` : "";
    const seriesFields = supportsWide && state.chart.seriesLayout === "wide"
      ? `<div class="table-columns"><span class="hint">${esc(t("seriesColumns"))}</span>${columns().filter(isNumericColumn).map((column) => `<label class="check-option"><input type="checkbox" data-series-column="${esc(column)}"${(state.chart.seriesColumns || []).includes(column) ? " checked" : ""}><span>${esc(column)}</span></label>`).join("")}</div>`
      : `<div class="field-row">${value}${group}</div>`;
    return `<div class="panel"><h2 class="panel-title">${esc(t("columns"))}</h2>
      ${category}${["line", "area"].includes(type) ? `<label>${esc(t("xScaleMode"))}<select data-bind="chart.xScaleMode">${option("category", t("categoricalAxis"), state.chart.xScaleMode)}${option("date", t("dateAxis"), state.chart.xScaleMode)}</select></label>` : ""}${seriesChoice}${seriesFields}
      <div class="field-row">${aggregation}${sorting}</div>
      ${backgroundComparisonAvailable() ? `<label>${esc(t("backgroundComparison"))}<select data-bind="chart.backgroundColumn"><option value="">${esc(t("none"))}</option>${columnOptions(state.chart.backgroundColumn, true)}</select></label><p class="hint">${esc(t("backgroundComparisonHint"))}</p>` : ""}
      ${["line", "area", "dot"].includes(type) && state.chart.seriesLayout === "long" && !(type === "area" && !state.chart.smallMultiples && state.chart.areaStackMode !== "overlay") ? renderConfidenceControls(type !== "dot") : ""}
    </div>`;
  }

  function renderConfidenceControls(styleChoice) {
    return `<h3 class="panel-title">${esc(t("confidenceBand"))}</h3><div class="field-row"><label>${esc(t("confidenceLower"))}<select data-bind="chart.confidenceLower"><option value="">${esc(t("none"))}</option>${columnOptions(state.chart.confidenceLower, true)}</select></label><label>${esc(t("confidenceUpper"))}<select data-bind="chart.confidenceUpper"><option value="">${esc(t("none"))}</option>${columnOptions(state.chart.confidenceUpper, true)}</select></label></div>${styleChoice ? `<label>${esc(t("confidenceStyle"))}<select data-bind="chart.confidenceStyle">${option("band", t("confidenceFill"), state.chart.confidenceStyle || "band")}${option("bars", t("confidenceBars"), state.chart.confidenceStyle)}${option("both", t("confidenceBoth"), state.chart.confidenceStyle)}</select></label>` : ""}`;
  }

  function renderHeatmapMultiplesControls() {
    const wide = state.chart.seriesLayout === "wide";
    const selected = (state.chart.seriesColumns || []).filter((column) => columns().includes(column) && isNumericColumn(column));
    const mappings = state.chart.heatmapWideMapping || [];
    const mapping = (column) => mappings.find((entry) => entry.column === column) || { column, panel: column, label: column };
    const groupField = `<label>${esc(t("heatmapPanelGroup"))}<select data-bind="chart.heatmapPanelGroup"><option value="">${esc(wide ? t("heatmapWideMapping") : t("none"))}</option>${columnOptions(state.chart.heatmapPanelGroup, false)}</select></label>`;
    const fields = wide ? `<div class="table-columns"><span class="hint">${esc(t("seriesColumns"))}</span>${columns().filter(isNumericColumn).map((column) => `<label class="check-option"><input type="checkbox" data-series-column="${esc(column)}"${selected.includes(column) ? " checked" : ""}><span>${esc(column)}</span></label>`).join("")}</div>${selected.map((column) => { const entry = mapping(column); return `<div class="field-row">${!state.chart.heatmapPanelGroup ? `<label>${esc(column)}: ${esc(t("heatmapPanel"))}<input data-heatmap-mapping="${esc(column)}" data-heatmap-field="panel" value="${esc(entry.panel)}"></label>` : ""}<label>${esc(column)}: ${esc(t("heatmapSubcolumn"))}<input data-heatmap-mapping="${esc(column)}" data-heatmap-field="label" value="${esc(entry.label)}"></label></div>`; }).join("")}` : `<div class="field-row"><label>${esc(t("yValue"))}<select data-bind="chart.y">${columnOptions(state.chart.y, true)}</select></label><label>${esc(t("group"))}<select data-bind="chart.group">${columnOptions(state.chart.group, false)}</select></label></div>`;
    const labels = heatmapMultiplesData().panels.map((panel) => { const entry = (state.chart.heatmapPanelLabels || []).find((item) => item.key === panel.key); return `<label>${esc(panel.key)}<input data-heatmap-panel-label="${esc(panel.key)}" value="${esc(entry?.label || "")}" placeholder="${esc(panel.key)}"></label>`; }).join("");
    return `<div class="panel"><h2 class="panel-title">${esc(t("columns"))}</h2><label>${esc(t("category"))}<select data-bind="chart.x">${columnOptions(state.chart.x, false)}</select></label><label>${esc(t("seriesLayout"))}<select data-bind="chart.seriesLayout">${option("long", t("longSeries"), state.chart.seriesLayout)}${option("wide", t("wideSeries"), state.chart.seriesLayout)}</select></label>${groupField}${fields}<label>${esc(t("aggregation"))}<select data-bind="chart.aggregate">${option("sum", t("sum"), state.chart.aggregate)}${option("avg", t("average"), state.chart.aggregate)}${option("count", t("count"), state.chart.aggregate)}</select></label><h3 class="panel-title">${esc(t("heatmapPanelTitles"))}</h3>${labels}<label>${esc(t("heatmapOrderX"))}<textarea rows="3" data-bind="chart.heatmapOrderX">${esc(state.chart.heatmapOrderX || "")}</textarea></label><label>${esc(t("heatmapOrderY"))}<textarea rows="3" data-bind="chart.heatmapOrderY">${esc(state.chart.heatmapOrderY || "")}</textarea></label><p class="hint">${esc(t("heatmapOrderHint"))}</p></div>`;
  }

  function dualSeriesTypes() {
    return [state.chart.dualPrimaryType || (state.chart.dualMode === "lines" ? "line" : "bar"), state.chart.dualSecondaryType || "line"];
  }

  function dualTypeOptions(selected) {
    return option("bar", t("bar"), selected) + option("line", t("line"), selected) + option("area", t("area"), selected) + option("points", t("seriesPoints"), selected);
  }

  function renderAxisControls() {
    return `<div class="panel">
      <h2 class="panel-title">${esc(t("axisLabels"))}</h2>
      <div class="field-row">
        <label>${esc(t("xAxis"))}<select data-bind="chart.xAxisLabelMode">
          ${option("none", t("none"), state.chart.xAxisLabelMode)}
          ${option("column", t("columnLabel"), state.chart.xAxisLabelMode)}
          ${option("custom", t("customText"), state.chart.xAxisLabelMode)}
        </select></label>
        <label>${esc(t("yAxis"))}<select data-bind="chart.yAxisLabelMode">
          ${option("none", t("none"), state.chart.yAxisLabelMode)}
          ${option("column", t("columnLabel"), state.chart.yAxisLabelMode)}
          ${option("custom", t("customText"), state.chart.yAxisLabelMode)}
        </select></label>
      </div>
      ${state.chart.xAxisLabelMode === "custom" ? `<label>${esc(t("xAxisText"))}<input data-bind="chart.xAxisLabel" value="${esc(state.chart.xAxisLabel || "")}" placeholder="${esc(t("xAxisPlaceholder"))}"></label>` : ""}
      ${state.chart.yAxisLabelMode === "custom" ? `<label>${esc(t("yAxisText"))}<input data-bind="chart.yAxisLabel" value="${esc(state.chart.yAxisLabel || "")}" placeholder="${esc(t("yAxisPlaceholder"))}"></label>` : ""}
      ${!["dot", "waterfall"].includes(state.chart.type) && !state.chart.smallMultiples ? `<div class="field-row"><label>${esc(t("xTitleGap"))}<input type="number" min="-12" max="40" data-bind="chart.xTitleGap" value="${esc(state.chart.xTitleGap)}"></label><label>${esc(t("yTitleGap"))}<input type="number" min="-12" max="40" data-bind="chart.yTitleGap" value="${esc(state.chart.yTitleGap)}"></label></div>` : ""}
      ${state.chart.type === "dual" ? `<label>${esc(t("y2TitleGap"))}<input type="number" min="-12" max="40" data-bind="chart.y2TitleGap" value="${esc(state.chart.y2TitleGap)}"></label>` : ""}
    </div>`;
  }

  function renderNumberControls(type) {
    if (type === "table") return `<div class="panel"><h2 class="panel-title">${esc(t("numberFormat"))}</h2><label>${esc(t("decimalPlaces"))}<select data-bind="chart.tableDecimalPlaces">${[0, 1, 2, 3, 4, 5, 6].map((n) => option(String(n), String(n), String(state.chart.tableDecimalPlaces))).join("")}</select></label>${toggle("chart.tableFixedDecimals", t("fixedDecimals"))}</div>`;
    const units = type === "dual" ? "" : `<div class="field-row"><label>${esc(t("valuePrefix"))}<input data-bind="chart.valuePrefix" value="${esc(state.chart.valuePrefix)}"></label><label>${esc(t("valueSuffix"))}<input data-bind="chart.valueSuffix" value="${esc(state.chart.valueSuffix)}"></label></div>`;
    const scale = type === "line" ? `<label>${esc(t("axisScale"))}<select data-bind="chart.axisScale">${option("linear", t("linearScale"), state.chart.axisScale)}${option("log", t("logScale"), state.chart.axisScale)}</select></label>` : "";
    const scatterAxes = type === "scatter" ? ["X", "Y"].map((axis) => `<label>${esc(t(`scatter${axis}Scale`))}<select data-bind="chart.scatter${axis}Scale">${option("linear", t("linearScale"), state.chart[`scatter${axis}Scale`])}${option("log", t("logScale"), state.chart[`scatter${axis}Scale`])}</select></label>`).join("") : "";
    return `<div class="panel"><h2 class="panel-title">${esc(t("numberFormat"))}</h2><label>${esc(t("decimalPlaces"))}<select data-bind="chart.decimalPlaces">${[0, 1, 2, 3, 4, 5, 6].map((n) => option(String(n), String(n), String(state.chart.decimalPlaces))).join("")}</select></label>${toggle("chart.fixedDecimals", t("fixedDecimals"))}${units}${scale}${scatterAxes}</div>`;
  }

  function renderAxisScaleControls(type) {
    const axes = type === "scatter" ? [["scatterX", t("xAxis"), false], ["scatterY", t("yAxis"), false]] : type === "dual" ? [["dualLeft", t("leftAxisSettings"), false], ["dualRight", t("rightAxisSettings"), false]] : ["bar", "barHorizontal", "splitBars", "line", "area", "dot", "waterfall", "interval", "arrow", "bullet"].includes(type) ? [["axis", t("valueAxisSettings"), false]] : [];
    if (["line", "area"].includes(type) && state.chart.xScaleMode === "date") axes.unshift(["dateX", t("dateAxisSettings"), true]);
    const categoryAxes = availableCategoryAxes(type);
    if (!axes.length && !categoryAxes.length) return "";
    return `<div class="panel"><h2 class="panel-title">${esc(t("axisSettings"))}</h2>${categoryAxes.map((axis) => renderCategoryAxisControls(axis, type)).join("")}${axes.map(([key, title, date]) => `<h3 class="panel-title">${esc(title)}</h3><div class="field-row">${["Min", "Max"].map((bound) => `<label>${esc(t(bound === "Min" ? "axisMin" : "axisMax"))}<input type="${date ? "date" : "number"}"${date ? "" : ' step="any"'} data-bind="chart.${key}${bound}" value="${esc(state.chart[`${key}${bound}`] ?? "")}"></label>`).join("")}</div>${renderTickControls(key, date)}`).join("")}${axes.length ? `<p class="hint">${esc(t("axisRangeHint"))}</p>` : ""}</div>`;
  }

  function renderTickControls(key, date) {
    const raw = String(state.chart[`${key}Ticks`] || "");
    if (date) return `<label>${esc(t("tickValues"))}<input type="text" data-bind="chart.${key}Ticks" value="${esc(raw)}"></label><p class="hint">${esc(t("dateTickHint"))}</p>`;
    const mode = tickMode(`${key}Ticks`);
    return `<label>${esc(t("tickMode"))}<select data-bind="chart.${key}TickMode">${option("auto", t("tickNice"), mode)}${option("uniform", t("tickUniform"), mode)}${option("step", t("tickInterval"), mode)}${option("custom", t("tickCustom"), mode)}</select></label>${mode === "custom" ? `<label>${esc(t("tickValues"))}<input type="text" data-bind="chart.${key}Ticks" value="${esc(raw)}"></label><p class="hint">${esc(t("tickHint"))}</p>` : mode === "step" ? `<label>${esc(t("tickStep"))}<input type="number" step="any" min="0" data-bind="chart.${key}TickStep" value="${esc(state.chart[`${key}TickStep`] ?? "")}"></label><p class="hint">${esc(t("tickStepHint"))}</p>` : ""}`;
  }

  function availableCategoryAxes(type) {
    if (["heatmap", "matrixHeatmap", "bubbleHeatmap"].includes(type)) return ["X", "Y"];
    if (["bar", "barHorizontal", "splitBars", "line", "area", "dot", "dual", "waterfall", "interval", "arrow", "bullet"].includes(type) && !(["line", "area"].includes(type) && state.chart.xScaleMode === "date")) return ["X"];
    return [];
  }

  function renderCategoryAxisControls(axis, type) {
    const values = categoryAxisValues(axis), key = `category${axis}`;
    const bounds = ["From", "To"].map((bound) => {
      const current = state.chart[`${key}${bound}`] || "";
      const unavailable = current && !values.some((value) => JSON.stringify(value) === current) ? option(current, `${t("categoryUnavailable")}: ${current}`, current) : "";
      return `<label>${esc(t(bound === "From" ? "categoryStart" : "categoryEnd"))}<select data-bind="chart.${key}${bound}"><option value="">${esc(t("categoryAutomatic"))}</option>${unavailable}${values.map((value) => option(JSON.stringify(value), value || "(∅)", current)).join("")}</select></label>`;
    }).join("");
    const mode = state.chart[`${key}TicksMode`] || "auto";
    const selected = Array.isArray(state.chart[`${key}Ticks`]) ? state.chart[`${key}Ticks`] : [];
    const checks = mode === "custom" ? `<div class="table-columns category-tick-list">${values.map((value, index) => `<label class="check-option"><input type="checkbox" data-category-axis="${axis}" data-category-index="${index}"${selected.includes(value) ? " checked" : ""}><span>${esc(value || "(∅)")}</span></label>`).join("")}</div>` : "";
    const heading = ["heatmap", "matrixHeatmap", "bubbleHeatmap"].includes(type) ? t(axis === "X" ? "categoryXAxis" : "categoryYAxis") : t("categoryAxis");
    return `<h3 class="panel-title">${esc(heading)}</h3><div class="field-row">${bounds}</div><label>${esc(t("categoryTickMode"))}<select data-bind="chart.${key}TicksMode">${option("auto", t("categoryTickAuto"), mode)}${option("custom", t("categoryTickCustom"), mode)}</select></label>${checks}<p class="hint">${esc(t("categoryRangeHint"))}</p>`;
  }

  function renderHeatmapColorControls() {
    const palette = state.chart.heatmapPalette || "theme";
    const stops = Array.isArray(state.chart.heatmapStops) ? state.chart.heatmapStops : [];
    return `<div class="panel"><h2 class="panel-title">${esc(t("heatmapColors"))}</h2><label>${esc(t("heatmapColors"))}<select data-bind="chart.heatmapPalette">${option("theme", t("heatmapTheme"), palette)}${option("ryg", t("heatmapRyg"), palette)}${option("custom", t("heatmapCustom"), palette)}</select></label>${palette !== "theme" ? `<label>${esc(t("heatmapInterpolation"))}<select data-bind="chart.heatmapInterpolation">${option("continuous", t("heatmapContinuous"), state.chart.heatmapInterpolation)}${option("steps", t("heatmapSteps"), state.chart.heatmapInterpolation)}</select></label>${stops.map((stop, index) => `<div class="heatmap-stop"><label>${esc(t("heatmapThreshold"))} ${index + 1}<input type="number" step="any" data-heatmap-stop="${index}" data-stop-field="value" value="${esc(stop.value)}"></label><label>${esc(t("heatmapStopColor"))} ${index + 1}<input type="color" data-heatmap-stop="${index}" data-stop-field="color" value="${esc(stop.color)}"></label><button class="icon" type="button" data-remove-heatmap-stop="${index}" aria-label="${esc(t("heatmapRemoveStop"))} ${index + 1}" title="${esc(t("heatmapRemoveStop"))}"${stops.length <= 2 ? " disabled" : ""}>×</button></div>`).join("")}<button type="button" data-add-heatmap-stop${stops.length >= 8 ? " disabled" : ""}>${esc(t("heatmapAddStop"))}</button><p class="hint">${esc(t("heatmapStopHint"))}</p>${toggle("chart.heatmapShowLegend", t("heatmapLegend"))}` : ""}</div>`;
  }

  function heatmapBarData() {
    const raw = String(state.data.heatmapBarText || "").trim();
    if (!raw) return { rows: [], columns: [], invalid: false };
    try { const rows = parseDelimited(raw); return { rows, columns: rows.columns || [], invalid: false }; }
    catch { return { rows: [], columns: [], invalid: true }; }
  }

  function renderHeatmapOverlayControls() {
    const bars = heatmapBarData();
    const field = (key, label, optional) => `<label>${esc(t(label))}<select data-bind="chart.${key}"><option value="">${esc(optional ? t("none") : t("automatic"))}</option>${bars.columns.map((column) => option(column, column, state.chart[key])).join("")}</select></label>`;
    const hatch = state.chart.type !== "matrixHeatmap" || state.chart.matrixColorMode === "numeric";
    return `<div class="panel"><h2 class="panel-title">${esc(t("heatmapBars"))}</h2>${toggle("chart.heatmapBars", t("heatmapBars"))}${state.chart.heatmapBars ? `<label>${esc(t("heatmapBarsData"))}<textarea rows="5" data-heatmap-bar-data>${esc(state.data.heatmapBarText || "")}</textarea></label><label>${esc(t("fileChoose"))}<input type="file" accept=".csv,.tsv,text/csv,text/tab-separated-values" data-heatmap-bar-file></label><p class="hint">${esc(t("heatmapBarsHint"))}</p><div class="field-row">${field("heatmapBarX", "heatmapBarsX", false)}${field("heatmapBarValue", "heatmapBarsValue", false)}</div><div class="field-row">${field("heatmapBarN", "heatmapBarsN", true)}${state.chart.smallMultiples && state.chart.type === "heatmap" ? field("heatmapBarPanel", "heatmapBarsPanel", true) : ""}</div>` : ""}${hatch ? `<h3 class="panel-title">${esc(t("heatmapHatch"))}</h3><label>${esc(t("heatmapHatchCondition"))}<select data-bind="chart.heatmapHatchCondition">${option("none", t("none"), state.chart.heatmapHatchCondition)}${["<", "<=", ">", ">=", "="].map((operator) => option(operator, operator, state.chart.heatmapHatchCondition)).join("")}</select></label>${state.chart.heatmapHatchCondition !== "none" ? `<label>${esc(t("heatmapHatchThreshold"))}<input type="number" step="any" data-bind="chart.heatmapHatchThreshold" value="${esc(state.chart.heatmapHatchThreshold)}"></label><div class="field-row"><label>${esc(t("heatmapHatchSpacing"))}<input type="number" min="3" max="30" data-bind="chart.heatmapHatchSpacing" value="${esc(state.chart.heatmapHatchSpacing)}"></label><label>${esc(t("heatmapHatchWidth"))}<input type="number" min="0.3" max="5" step="0.1" data-bind="chart.heatmapHatchWidth" value="${esc(state.chart.heatmapHatchWidth)}"></label></div><div class="field-row"><label>${esc(t("heatmapHatchColor"))}<input type="color" data-bind="chart.heatmapHatchColor" value="${esc(state.chart.heatmapHatchColor)}"></label><label>${esc(t("heatmapHatchDirection"))}<select data-bind="chart.heatmapHatchDirection">${option("forward", t("heatmapHatchForward"), state.chart.heatmapHatchDirection)}${option("backward", t("heatmapHatchBackward"), state.chart.heatmapHatchDirection)}</select></label></div>` : ""}` : ""}</div>`;
  }

  function matrixCategories() {
    return unique(state.data.rows.map((row) => String(row[state.chart.matrixColor] ?? "").trim()).filter(Boolean));
  }

  function matrixCategoryColor(value, index) {
    const saved = Array.isArray(state.chart.matrixColors) ? state.chart.matrixColors.find((entry) => entry.value === value) : null;
    const fallback = chartColors()[index % chartColors().length];
    return saved && /^#[0-9a-f]{6}$/i.test(saved.color) ? saved.color : /^#[0-9a-f]{6}$/i.test(fallback) ? fallback : "#1b73e8";
  }

  function renderMatrixColorAssignments() {
    return `<h3 class="panel-title">${esc(t("matrixColorAssignments"))}</h3>${matrixCategories().map((value, index) => `<label>${esc(value)}<input type="color" data-matrix-color="${index}" value="${esc(matrixCategoryColor(value, index))}"></label>`).join("")}`;
  }

  function renderMapDesignControls() {
    return `<div class="panel"><h2 class="panel-title">${esc(t("mapDesign"))}</h2>
      <label>${esc(t("mapStyle"))}<select data-bind="chart.mapStyle">${option("light", t("mapLight"), state.chart.mapStyle)}${option("muted", t("mapMuted"), state.chart.mapStyle)}${option("dark", t("mapDark"), state.chart.mapStyle)}</select></label>
      <div class="field-row"><label>${esc(t("mapZoom"))}<input type="number" min="1" max="8" step="0.1" data-bind="chart.mapZoom" value="${esc(state.chart.mapZoom)}"></label><label>${esc(t("mapShape"))}<select data-bind="chart.mapShape">${option("circle", t("circle"), state.chart.mapShape)}${option("square", t("square"), state.chart.mapShape)}${option("diamond", t("diamond"), state.chart.mapShape)}</select></label></div>
      <div class="field-row"><label>${esc(t("mapCenterLat"))}<input type="number" min="-85" max="85" step="0.1" data-bind="chart.mapCenterLat" value="${esc(state.chart.mapCenterLat)}"></label><label>${esc(t("mapCenterLon"))}<input type="number" min="-180" max="180" step="0.1" data-bind="chart.mapCenterLon" value="${esc(state.chart.mapCenterLon)}"></label></div>
      <label>${esc(t("mapLegendTitle"))}<input data-bind="chart.mapLegendTitle" value="${esc(state.chart.mapLegendTitle || "")}"></label>
      <label>${esc(t("mapAnnotation"))}<input data-bind="chart.mapAnnotation" value="${esc(state.chart.mapAnnotation || "")}" placeholder="${esc(t("mapAnnotationPlaceholder"))}"></label>
    </div>`;
  }

  function renderVisualizeAppearance(type) {
    const controls = [];
    if (type === "bubbleHeatmap") controls.push(toggle("chart.smallMultiples", t("multiples")), state.chart.smallMultiples ? `<label>${esc(t("multipleColumns"))}<input type="number" min="1" max="6" data-bind="chart.multipleColumns" value="${esc(state.chart.multipleColumns)}"></label><label>${esc(t("bubblePanelTitlePosition"))}<select data-bind="chart.bubblePanelTitlePosition">${option("top", t("bubbleTitleTop"), state.chart.bubblePanelTitlePosition)}${option("left", t("bubbleTitleLeft"), state.chart.bubblePanelTitlePosition)}</select></label>${toggle("chart.bubblePanelHeaders", t("bubblePanelHeaders"))}` : "", toggle("chart.bubbleFitHeight", t("bubbleFitHeight")), `<label>${esc(t("bubbleRowHeight"))}<input type="number" min="8" max="80" step="1" data-bind="chart.bubbleRowHeight" value="${esc(state.chart.bubbleRowHeight)}"${state.chart.bubbleFitHeight ? " disabled" : ""}></label>${state.chart.bubbleFitHeight ? `<p class="hint">${esc(t("bubbleFitHeightHint"))}</p>` : ""}`, toggle("chart.bubbleTopLabels", t("bubbleTopLabels")), `<label>${esc(t("bubbleXAxisTitle"))}<input data-bind="chart.bubbleXAxisTitle" value="${esc(state.chart.bubbleXAxisTitle || "")}"></label>`, toggle("chart.bubbleColorLegend", t("bubbleColorLegend")), toggle("chart.bubbleSizeLegend", t("bubbleSizeLegend")));
    if (type === "matrixHeatmap") controls.push(toggle("chart.matrixLower", t("matrixLower")), `<label>${esc(t("matrixAngle"))}<select data-bind="chart.matrixAngle">${option("0", "0°", state.chart.matrixAngle)}${option("45", "45°", state.chart.matrixAngle)}${option("90", "90°", state.chart.matrixAngle)}</select></label><label>${esc(t("matrixCellSize"))}<input type="number" min="16" max="80" step="1" data-bind="chart.matrixCellSize" value="${esc(state.chart.matrixCellSize)}"></label>`);
    if (["line", "area", "dual", "scatter", "interval", "arrow"].includes(type) || (["bar", "barHorizontal"].includes(type) && state.chart.lollipop)) controls.push(`<label>${esc(t("lineWidth"))}<input type="number" min="0.5" max="12" step="0.5" data-bind="chart.lineWidth" value="${esc(state.chart.lineWidth)}"></label>`);
    if (["line", "area", "dual", "scatter", "dot", "interval", "arrow"].includes(type) || (["bar", "barHorizontal"].includes(type) && state.chart.lollipop)) controls.push(`<label>${esc(t("markerSize"))}<input type="number" min="1" max="16" step="0.5" data-bind="chart.markerSize" value="${esc(state.chart.markerSize)}"></label>`);
    if (!["table", "cards", "map", "pie", "seats"].includes(type)) controls.push(`<label>${esc(t("axisFontSize"))}<input type="number" min="8" max="24" data-bind="chart.axisFontSize" value="${esc(state.chart.axisFontSize)}"></label><label>${esc(t("valueFontSize"))}<input type="number" min="8" max="24" data-bind="chart.valueFontSize" value="${esc(state.chart.valueFontSize)}"></label>`);
    if (type === "heatmap" && state.chart.smallMultiples) controls.push(toggle("chart.heatmapSwapAxes", t("heatmapSwapAxes")));
    if (type === "heatmap" && state.chart.smallMultiples && state.chart.heatmapPalette === "theme") controls.push(toggle("chart.heatmapShowLegend", t("heatmapLegend")));
    if (type === "area" && !state.chart.smallMultiples) controls.push(`<label>${esc(t("areaStackMode"))}<select data-bind="chart.areaStackMode">${option("overlay", t("areaOverlay"), state.chart.areaStackMode)}${option("stacked", t("areaStacked"), state.chart.areaStackMode)}${option("percent", t("areaPercent"), state.chart.areaStackMode)}</select></label>${state.chart.areaStackMode !== "overlay" ? `<p class="hint">${esc(t("areaStackHint"))}</p>` : ""}`);
    if (["bar", "barHorizontal", "line", "area", "pie", "heatmap"].includes(type)) {
      controls.push(toggle("chart.smallMultiples", t("multiples")));
      if (state.chart.smallMultiples) controls.push(`<label>${esc(t("multipleColumns"))}<input type="number" min="1" max="${type === "heatmap" ? 6 : 4}" data-bind="chart.multipleColumns" value="${esc(state.chart.multipleColumns)}"></label>${type !== "pie" ? `<label>${esc(t("multipleScale"))}<select data-bind="chart.multipleScale">${option("shared", t("sharedScale"), state.chart.multipleScale)}${option("independent", t("separateScale"), state.chart.multipleScale)}</select></label>${type === "heatmap" ? `<p class="hint">${esc(t("heatmapScaleHint"))}</p>` : ""}` : ""}`);
    }
    if (type === "bar" && !state.chart.smallMultiples) controls.push(toggle("chart.horizontal", t("horizontalBars")));
    if (["bar", "barHorizontal"].includes(type) && !state.chart.smallMultiples) controls.push(toggle("chart.stacked", t("stackSeries")), toggle("chart.stackedPercent", t("stackPercent")));
    if (type === "bar" && !state.chart.horizontal && !state.chart.smallMultiples && isStackedSeries()) controls.push(toggle("chart.showStackTotals", t("stackTotals")), `<p class="hint">${esc(t("stackTotalsHint"))}</p>`);
    if (["bar", "barHorizontal"].includes(type) && !state.chart.smallMultiples && !state.chart.stacked && !state.chart.stackedPercent) controls.push(toggle("chart.lollipop", t("lollipop")));
    if ((["bar", "barHorizontal", "line", "area", "dot", "dual", "seats"].includes(type) && !(state.chart.smallMultiples && ["bar", "barHorizontal", "line", "area"].includes(type))) || (type === "pie" && state.chart.smallMultiples) || (type === "scatter" && state.chart.scatterGroup)) controls.push(toggle("chart.showLegend", t("showLegend")));
    if (["bar", "barHorizontal", "splitBars", "line", "area", "dot", "scatter", "dual", "waterfall", "interval", "arrow", "bullet"].includes(type)) controls.push(...["Horizontal", "Vertical"].map((direction) => `<label class="toggle-line"><span>${esc(t(`grid${direction}`))}</span><input type="checkbox" data-grid-direction="${direction.toLowerCase()}"${gridEnabled(direction.toLowerCase()) ? " checked" : ""}></label>`));
    if (type === "splitBars") controls.push(toggle("chart.showLabels", t("showValues")));
    if (["bar", "barHorizontal", "line", "area", "dot", "scatter", "dual", "waterfall", "heatmap", "interval", "arrow", "bullet"].includes(type)) controls.push(toggle("chart.showLabels", t("showValues")));
    if (["bar", "barHorizontal", "splitBars", "line", "area", "dot", "scatter", "dual", "waterfall", "interval", "arrow", "bullet"].includes(type)) controls.push(toggle("chart.valueLabelsSeriesColor", t("valueLabelsSeriesColor")));
    if (["bar", "barHorizontal", "splitBars", "line", "area", "dot", "scatter", "dual", "waterfall", "interval", "arrow", "bullet"].includes(type)) controls.push(toggle("chart.valueLabelBackground", t("valueLabelBackground")));
    if (["line", "area"].includes(type) && !(type === "line" && state.chart.linePointsOnly)) controls.push(toggle("chart.curve", t("smoothLines")), toggle("chart.showSymbols", t("showSymbols")));
    if (type === "waterfall") controls.push(toggle("chart.waterfallTotal", t("waterfallTotal")));
    if (type === "pie") controls.push(toggle("chart.donut", t("donut")));
    if (type === "table") controls.push(`<label>${esc(t("tableFontSize"))}<input type="number" min="8" max="32" step="1" data-bind="chart.tableFontSize" value="${esc(state.chart.tableFontSize ?? 12)}"></label>`, toggle("chart.tableSearchable", t("searchable")), toggle("chart.tablePagination", t("pagination")), toggle("chart.tableStickyFirst", t("stickyFirstColumn")), toggle("chart.tableCompact", t("compactTable")), toggle("chart.tableSortable", t("sortableColumns")), toggle("chart.tableHighlightFirst", t("highlightFirstRow")), toggle("chart.tableMobileCards", t("mobileCards")));
    if (["bar", "barHorizontal", "line", "area", "dot", "scatter", "dual", "waterfall", "heatmap"].includes(type)) {
      controls.push(`<label class="toggle-line"><span>${esc(t("labelDensity"))}</span><select data-bind="chart.labelDensity">${option("smart", t("labelSmart"), state.chart.labelDensity)}${option("all", t("labelAll"), state.chart.labelDensity)}${option("none", t("labelNone"), state.chart.labelDensity)}</select></label>`);
    }
    if (type === "map") {
      controls.push(toggle("chart.mapShowLabels", t("mapLabels")), toggle("chart.mapShowLegend", t("mapLegend")), state.chart.mapMode !== "choropleth" ? toggle("chart.mapCluster", t("mapCluster")) : "", toggle("chart.mapFitData", t("mapFitData")));
    }
    return controls.length ? `<div class="panel"><h2 class="panel-title">${esc(t("appearance"))}</h2>${controls.join("")}</div>` : "";
  }

  function renderAnnotate() {
    const paletteEntries = [...Object.entries(palettes), ["Shades", shadePalette(state.style.paletteBaseColor)]];
    return `
      <div class="panel">
        <h2 class="panel-title">${esc(t("text"))}</h2>
        <label>${esc(t("title"))}<input data-bind="meta.title" value="${esc(state.meta.title)}"></label>
        <label>${esc(t("titleSize"))}<input type="number" min="16" max="54" data-bind="style.titleSize" value="${esc(state.style.titleSize)}"></label>
        <label>${esc(t("description"))}<textarea data-bind="meta.description">${esc(state.meta.description)}</textarea></label>
        <label>${esc(t("descriptionSize"))}<input type="number" min="11" max="32" data-bind="style.descriptionSize" value="${esc(state.style.descriptionSize)}"></label>
        <label>${esc(t("source"))}<input data-bind="meta.source" value="${esc(state.meta.source)}"></label>
        <label>${esc(t("byline"))}<input data-bind="meta.byline" value="${esc(state.meta.byline)}"></label>
      </div>
      ${!["table", "cards"].includes(state.chart.type) ? `<div class="panel"><h2 class="panel-title">${esc(t("annotations"))}</h2>${(state.chart.annotations || []).map(annotationEditor).join("")}<button type="button" data-add-annotation>${esc(t("addAnnotation"))}</button></div>` : ""}
      <div class="panel">
        <h2 class="panel-title">${esc(t("theme"))}</h2>
        <div class="swatches">
          ${paletteEntries.map(([name, colors]) => { const label = name === "Contrast" ? t("paletteContrast") : name === "Shades" ? t("paletteShades") : name; return `<button type="button" title="${esc(label)}" aria-label="${esc(label)}" aria-pressed="${state.style.palette === name}" class="swatch ${state.style.palette === name ? "active" : ""}" data-palette="${esc(name)}" style="background: linear-gradient(90deg, ${colors.join(", ")})"></button>`; }).join("")}
          <button type="button" title="${esc(t("custom"))}" aria-pressed="${state.style.palette === "Eigenes"}" class="swatch swatch-custom ${state.style.palette === "Eigenes" ? "active" : ""}" data-palette="Eigenes"><span>${esc(t("custom"))}</span></button>
        </div>
        ${state.style.palette === "Contrast" ? `<p class="hint">${esc(t("paletteHint"))}</p>` : ""}
        ${state.style.palette === "Shades" ? `<label>${esc(t("paletteBase"))}<input type="color" data-bind="style.paletteBaseColor" value="${esc(state.style.paletteBaseColor || defaults.style.paletteBaseColor)}"></label>` : ""}
        ${state.style.palette === "Eigenes" ? `<label class="check-option"><input type="checkbox" data-automatic-color-count${state.style.customColorCountMode !== "manual" ? " checked" : ""}><span>${esc(t("automaticColorCount"))}</span></label><label>${esc(t("customColorCount"))}<input type="number" min="1" max="64" step="1" data-custom-color-count value="${customColorCount()}"></label><p class="hint">${esc(t("customColorHint"))}</p><div class="custom-colors">
          ${chartColors().map((color, index) => `<label>${esc(t("color"))} ${index + 1}<input type="color" data-custom-color="${index}" value="${esc(color)}"></label>`).join("")}
        </div>` : ""}
        <div class="field-row">
          <label>${esc(t("background"))}<input type="color" data-bind="style.background" value="${esc(state.style.background)}"></label>
          <label>${esc(t("text"))}<input type="color" data-bind="style.textColor" value="${esc(state.style.textColor)}"></label>
        </div>
        ${toggle("style.dark", t("darkPreview"))}
      </div>
      <div class="panel">
        <h2 class="panel-title">${esc(t("font"))}</h2>
        <div class="field-row">
          <label>${esc(t("fontSource"))}<select data-bind="style.fontMode">
            ${option("system", t("systemFont"), state.style.fontMode)}
            ${option("google", t("googleFontUrl"), state.style.fontMode)}
            ${option("upload", t("ownFile"), state.style.fontMode)}
          </select></label>
          ${state.style.fontMode === "system" ? `<label>${esc(t("systemFont"))}<select data-bind="style.font">
            ${option("Inter", "Inter/System", state.style.font)}
            ${option("Georgia", "Georgia", state.style.font)}
            ${option("Arial", "Arial", state.style.font)}
            ${option("Verdana", "Verdana", state.style.font)}
          </select></label>` : ""}
        </div>
        ${state.style.fontMode === "google" ? `<label>${esc(t("googleFontUrl"))}
          <input data-bind="style.googleFontUrl" placeholder="https://fonts.google.com/specimen/Roboto" value="${esc(state.style.googleFontUrl)}">
        </label>` : ""}
        ${state.style.fontMode === "upload" ? `<label>${esc(t("ownFontFile"))}
          <input type="file" data-font-file accept=".woff,.woff2,.ttf,.otf,font/woff,font/woff2,font/ttf,font/otf">
        </label>` : ""}
        <div class="hint">${esc(fontStatusText())}</div>
      </div>
      <div class="panel">
        <h2 class="panel-title">${esc(t("format"))}</h2>
        <div class="field-row">
          <label>${esc(t("width"))}<input type="number" min="320" max="1600" data-bind="style.width" value="${esc(state.style.width)}"></label>
          <label>${esc(t("height"))}<input type="number" min="180" max="1000" data-bind="style.height" value="${esc(state.style.height)}"></label>
        </div>
        <div class="field-row">
          <label>${esc(t("padding"))}<input type="number" min="12" max="80" data-bind="style.chartPadding" value="${esc(state.style.chartPadding)}"></label>
          <label>${esc(t("radius"))}<input type="number" min="0" max="18" data-bind="style.rounded" value="${esc(state.style.rounded)}"></label>
        </div>
      </div>
    `;
  }

  function renderPublish() {
    const link = token ? projectUrl("project") : t("notSavedYet");
    const embed = token ? `<iframe src="${projectUrl("embed")}" width="${state.style.width}" height="${state.style.height + 150}" style="border:0;width:100%;max-width:${state.style.width}px"></iframe>` : "";
    const svgAvailable = !["table", "cards"].includes(state.chart.type);
    const htmlExport = !svgAvailable;
    const dimensions = pngExportDimensions();
    return `
      <div class="panel">
        <h2 class="panel-title">${esc(t("projectLink"))}</h2>
        <div class="notice">${esc(t("linkHint"))}</div>
        <div class="copybox">
          <input readonly value="${esc(link)}" data-project-url>
          <button data-copy="project">${esc(t("copy"))}</button>
        </div>
        <div class="small-actions">
          <button class="primary" data-save-now>${esc(t("saveNow"))}</button>
          ${token ? `<a href="${esc(apiUrl(`?action=link&token=${encodeURIComponent(token)}`))}"><button>${esc(t("txtLink"))}</button></a>` : ""}
        </div>
      </div>
      <div class="panel">
        <h2 class="panel-title">${esc(t("embed"))}</h2>
        <textarea readonly data-embed-code>${esc(embed)}</textarea>
        <div class="small-actions">
          <button data-copy="embed">${esc(t("copyEmbed"))}</button>
          ${svgAvailable ? `<button data-download-svg>${esc(t("downloadSvg"))}</button>` : ""}<button data-download-png>${esc(t("downloadPng"))}</button><button data-download-pdf>${esc(t("downloadPdf"))}</button>
          <button data-download-tikz>${esc(t("downloadTikz"))}</button>
          <button data-copy-tikz>${esc(t("copyTikz"))}</button>
        </div>
        <textarea readonly data-tikz-result aria-label="${esc(t("copyTikz"))}"></textarea>
        <label class="check-option"><input type="checkbox" data-tikz-caption checked><span>${esc(t("tikzCaption"))}</span></label>
        <p class="hint">${esc(t("tikzHint"))}</p>
        <p class="hint">${esc(t("pdfHint"))}</p>
      </div>
      <div class="panel"><h2 class="panel-title">${esc(t("pngSettings"))}</h2>
        <div class="export-setting"><label>${esc(t("exportMargin"))}<input type="range" min="0" max="100" step="1" data-export-setting="exportMargin" value="${dimensions.margin}"></label><input aria-label="${esc(t("exportMargin"))}" type="number" min="0" max="100" step="1" data-export-setting="exportMargin" value="${dimensions.margin}"></div>
        <div class="export-setting"><label>${esc(t("exportScale"))}<input type="range" min="1" max="4" step="0.5" data-export-setting="exportScale" value="${dimensions.scale}"></label><input aria-label="${esc(t("exportScale"))}" type="number" min="1" max="4" step="0.5" data-export-setting="exportScale" value="${dimensions.scale}"></div>
        <p class="hint" data-export-size>${esc(t("exportSize"))}: ${htmlExport ? esc(t("pngSizeAutomatic")) : `${dimensions.pixelWidth} × ${dimensions.pixelHeight} px`}</p>
        ${state.chart.type === "table" ? `<p class="hint">${esc(t("htmlPngHint"))}</p>` : ""}
      </div>
      <div class="panel">
        <h2 class="panel-title">${esc(t("privacy"))}</h2>
        <p class="hint">${esc(t("privacyHint", { domain: currentDomain() }))}</p>
      </div>
      <div class="panel"><h2 class="panel-title">${esc(t("projectBackup"))}</h2><div class="small-actions"><button type="button" data-download-project>${esc(t("downloadProject"))}</button><button type="button" data-download-archive>${esc(t("downloadArchive"))}</button></div></div>
      <div class="duplicate-project"><button type="button" class="duplicate-button" data-duplicate-project>${esc(t("duplicateProject"))}</button><button type="button" class="duplicate-button" data-delete-project ${token ? "" : "disabled"}>${esc(t("deleteProject"))}</button></div>
    `;
  }

  function annotationEditor(annotation, index) {
    const region = annotation.kind === "region";
    const numberField = (field, label, fallback, min, max) => `<label>${esc(t(label))}<input type="number" min="${min}" max="${max}" data-annotation="${index}" data-annotation-field="${field}" value="${esc(annotation[field] ?? fallback)}"></label>`;
    return `<div class="extra-series"><label>${esc(t("annotationKind"))}<select data-annotation="${index}" data-annotation-field="kind">${option("text", t("annotationTextKind"), region ? "region" : "text")}${option("region", t("annotationRegion"), region ? "region" : "text")}</select></label>${!region ? `<label>${esc(t("annotationText"))}<input data-annotation="${index}" data-annotation-field="text" maxlength="120" value="${esc(annotation.text || "")}"></label>` : ""}<div class="field-row">${numberField("x", "annotationX", 50, 0, 100)}${numberField("y", "annotationY", 30, 0, 100)}</div>${region ? `<div class="field-row">${numberField("width", "annotationWidth", 20, 0, 100)}${numberField("height", "annotationHeight", 20, 0, 100)}</div>` : ""}<div class="field-row">${region ? numberField("opacity", "annotationOpacity", 20, 0, 100) : numberField("size", "annotationSize", 13, 8, 32)}<label>${esc(t(region ? "annotationFill" : "annotationColor"))}<input type="color" data-annotation="${index}" data-annotation-field="color" value="${esc(annotation.color || "#151515")}"></label></div><button type="button" data-remove-annotation="${index}">${esc(t("removeAnnotation"))}</button></div>`;
  }

  function fontStatusText() {
    if (state.style.fontMode === "upload" && state.style.uploadedFontName) return `${t("active")}: ${state.style.uploadedFontName}`;
    if (state.style.fontMode === "google" && googleFontFamily(state.style.googleFontUrl)) return `${t("active")}: ${googleFontFamily(state.style.googleFontUrl)}`;
    return `${t("active")}: ${activeFontName()}`;
  }

  function tableColumnSettings(column) {
    const stored = Array.isArray(state.chart.tableColumnStyles) ? state.chart.tableColumnStyles.find((entry) => entry.column === column) : null;
    return { mode: "inherit", colorBy: "", sortable: true, heading: "", rotateHeading: false, rotationDirection: "inherit", alignment: "inherit", customColors: false, textColor: "#151515", background: "#ffffff", ...(stored || {}) };
  }

  function tableHeading(column) {
    return String(tableColumnSettings(column).heading || "").trim() || column;
  }

  function tableFormat(value) {
    const digits = Math.max(0, Math.min(6, Number(state.chart.tableDecimalPlaces) || 0));
    return new Intl.NumberFormat(language() === "en" ? "en-US" : "de-DE", { minimumFractionDigits: state.chart.tableFixedDecimals ? digits : 0, maximumFractionDigits: digits }).format(num(value));
  }

  function tableGroupPath(column) {
    return (Array.isArray(state.chart.tableGroupPaths) ? state.chart.tableGroupPaths.find((entry) => entry.column === column)?.path : "") || "";
  }

  function tableSparkline(value, kind) {
    let values;
    try { values = String(value).trim().startsWith("[") ? JSON.parse(value) : String(value).split(";"); } catch (error) { return ""; }
    if (!Array.isArray(values) || values.length < 2 || values.length > 100) return "";
    const numbers = values.map((entry) => String(entry ?? "").trim() === "" ? NaN : parseNumber(entry));
    if (numbers.some((entry) => !Number.isFinite(entry))) return "";
    const min = Math.min(0, ...numbers), max = Math.max(0, ...numbers);
    const y = (value) => 24 - scaleRange(value, min, max, 20);
    const step = 80 / numbers.length;
    const marks = kind === "columns" ? numbers.map((number, index) => `<rect x="${index * step}" y="${Math.min(y(0), y(number))}" width="${Math.max(1, step - 1)}" height="${Math.max(1, Math.abs(y(number) - y(0)))}" fill="currentColor"/>`).join("") : `<polyline points="${numbers.map((number, index) => `${index * 80 / (numbers.length - 1)},${y(number)}`).join(" ")}" fill="none" stroke="currentColor" stroke-width="2"/>`;
    return `<svg class="table-sparkline" viewBox="0 0 80 28" role="img" aria-label="${esc(numbers.join(", "))}">${marks}</svg>`;
  }

  function renderDataTable(rows, visibleColumns, visualization = false) {
    if (!rows.length) return `<div class="empty-state">${esc(t("noData"))}</div>`;
    const displayColumns = Array.isArray(visibleColumns) ? visibleColumns : columns();
    if (!displayColumns.length) return `<div class="empty-state">${esc(t("selectColumn"))}</div>`;
    const interactive = visualization;
    const alignment = state.chart.tableAlignment || "auto";
    const cellStyle = state.chart.tableCellStyle || "none";
    const sourceRows = visualization ? state.data.rows : rows;
    const sharedColumns = visualization ? (state.chart.tableSharedColumns || []).filter((column) => columns().includes(column) && isNumericColumn(column)) : [];
    const sharedValues = sharedColumns.flatMap((column) => sourceRows.map((row) => row[column]).filter((value) => String(value ?? "").trim() !== "").map(parseNumber).filter(Number.isFinite));
    const rawMin = String(state.chart.tableScaleMin ?? "").trim(), rawMax = String(state.chart.tableScaleMax ?? "").trim();
    const sharedMin = rawMin === "" ? Math.min(...sharedValues) : parseNumber(rawMin);
    const sharedMax = rawMax === "" ? Math.max(...sharedValues) : parseNumber(rawMax);
    if (sharedColumns.length && sharedValues.length && (!Number.isFinite(sharedMin) || !Number.isFinite(sharedMax) || sharedMin > sharedMax || (rawMin !== "" && rawMax !== "" && sharedMin === sharedMax))) return `<div class="empty-state">${esc(t("invalidRange"))}</div>`;
    const paths = displayColumns.map((column) => String(tableGroupPath(column)).split(/\r?\n/).map((part) => part.trim()).filter(Boolean));
    const groupDepth = visualization ? Math.max(0, ...paths.map((path) => path.length)) : 0;
    const numericMaximum = Object.fromEntries(displayColumns.filter(isNumericColumn).map((column) => [column, Math.max(1, ...sourceRows.map((row) => Math.abs(num(row[column]))))]));
    const cell = (row, column) => {
      const value = row[column] ?? "";
      const numeric = isNumericColumn(column);
      const settings = visualization ? tableColumnSettings(column) : { mode: "text" };
      const mode = settings.mode === "inherit" ? cellStyle : settings.mode;
      const path = paths[displayColumns.indexOf(column)] || [];
      const dataLabel = ` data-label="${esc([...path, visualization ? tableHeading(column) : column].join(" / "))}"`;
      if (String(value).trim() === "") return `<td${dataLabel}></td>`;
      const currentAlignment = settings.alignment && settings.alignment !== "inherit" ? settings.alignment : alignment;
      const classNames = [numeric ? "is-number" : "", ["left", "right", "center"].includes(currentAlignment) ? `align-${currentAlignment}` : "", settings.customColors ? "custom-column-colors" : ""].filter(Boolean).join(" ");
      const textColor = /^#[0-9a-f]{6}$/i.test(settings.textColor) ? settings.textColor : "#151515";
      const background = /^#[0-9a-f]{6}$/i.test(settings.background) ? settings.background : "#ffffff";
      const customStyle = settings.customColors ? `--column-text:${textColor};--column-background:${background};` : "";
      const attributes = `${dataLabel} class="${classNames}" style="${customStyle}"`;
      if (sharedColumns.includes(column) && Number.isFinite(parseNumber(value))) {
        const low = /^#[0-9a-f]{6}$/i.test(state.chart.tableScaleLow) ? state.chart.tableScaleLow : "#ffffff";
        const high = /^#[0-9a-f]{6}$/i.test(state.chart.tableScaleHigh) ? state.chart.tableScaleHigh : "#3276d2";
        const ratio = sharedMax === sharedMin ? 0.5 : Math.max(0, Math.min(1, (parseNumber(value) - sharedMin) / (sharedMax - sharedMin)));
        const color = interpolateHeatmapColor(low, high, ratio);
        return `<td${dataLabel} class="${classNames}" style="background-color:${color};color:${heatmapTextColor(color)}">${esc(tableFormat(value))}</td>`;
      }
      if (mode === "category") {
        const keyColumn = settings.colorBy && columns().includes(settings.colorBy) ? settings.colorBy : column;
        const categories = unique(sourceRows.map((entry) => entry[keyColumn] ?? ""));
        const index = categories.indexOf(String(row[keyColumn] ?? ""));
        const proposed = chartColors()[Math.max(0, index) % chartColors().length];
        const color = /^#[0-9a-f]{6}$/i.test(proposed) ? proposed : "#1b73e8";
        return `<td${attributes}><span class="table-category" style="--category-color:${esc(color)}">${esc(value)}</span></td>`;
      }
      if (mode === "line" || mode === "columns") return `<td${attributes}>${tableSparkline(value, mode) || esc(value)}</td>`;
      if (mode === "flag") {
        const code = String(value).trim().toUpperCase();
        const flag = /^[A-Z]{2}$/.test(code) ? String.fromCodePoint(...Array.from(code, (character) => 127397 + character.charCodeAt(0))) : "";
        return `<td${attributes}><span>${flag ? `<span aria-hidden="true">${flag}</span> ` : ""}${esc(value)}</span></td>`;
      }
      if (mode === "image") {
        let url = "";
        try { const parsed = new URL(String(value)); if (["https:", "http:"].includes(parsed.protocol)) url = parsed.href; } catch (error) { /* Invalid URLs remain text. */ }
        return `<td${attributes}>${url ? `<img class="table-image" src="${esc(url)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : esc(value)}</td>`;
      }
      if (mode === "heatmap" && numeric) {
        const alpha = Math.min(0.82, 0.12 + Math.abs(num(value)) / numericMaximum[column] * 0.7);
        return `<td${dataLabel} class="${classNames}" style="${customStyle}--cell-heat:${alpha}">${esc(tableFormat(value))}</td>`;
      }
      if (mode === "bar" && numeric) {
        const ratio = Math.min(100, Math.abs(num(value)) / numericMaximum[column] * 100);
        return `<td${attributes}><span><span class="table-cell-bar" style="--cell-bar:${ratio}%"></span><span>${esc(tableFormat(value))}</span></span></td>`;
      }
      return `<td${attributes}>${esc(numeric ? tableFormat(value) : value)}</td>`;
    };
    const headers = displayColumns.map((column) => {
      const active = state.chart.tableSort === column;
      const arrow = active ? (state.chart.tableSortDirection === "asc" ? " ↑" : " ↓") : "";
      const settings = tableColumnSettings(column);
      const heading = interactive ? tableHeading(column) : column;
      const rotated = interactive && (state.chart.tableRotateHeaders || settings.rotateHeading);
      const direction = settings.rotationDirection === "inherit" ? state.chart.tableHeaderDirection : settings.rotationDirection;
      const label = `<span class="table-header-label${rotated ? ` table-header-rotated${direction === "counterclockwise" ? " table-header-counterclockwise" : ""}` : ""}">${esc(heading)}${arrow}</span>`;
      const accessible = [...paths[displayColumns.indexOf(column)], heading].join(" / ");
      return `<th scope="col">${interactive && state.chart.tableSortable && settings.sortable ? `<button class="table-sort" data-table-sort="${esc(column)}" aria-label="${esc(accessible)}">${label}</button>` : label}</th>`;
    }).join("");
    const highlightColor = /^#[0-9a-f]{6}$/i.test(state.chart.tableHighlightColor) ? state.chart.tableHighlightColor : "#e9f1ff";
    const groupRows = Array.from({ length: groupDepth }, (_, level) => {
      let cells = "";
      for (let index = 0; index < displayColumns.length;) {
        const label = paths[index][level] || "";
        const key = JSON.stringify(paths[index].slice(0, level + 1));
        let end = index + 1;
        while (label && end < displayColumns.length && JSON.stringify(paths[end].slice(0, level + 1)) === key) end++;
        cells += `<th class="table-group-heading" scope="colgroup" colspan="${end - index}">${esc(label)}</th>`;
        index = end;
      }
      return `<tr class="table-group-row">${cells}</tr>`;
    }).join("");
    const tableSize = Math.max(8, Math.min(32, Number(state.chart.tableFontSize) || 12));
    const table = `<table class="data-table ${state.chart.tableStickyFirst ? "sticky-first" : ""} ${state.chart.tableCompact ? "compact" : ""} ${state.chart.tableHighlightFirst ? "highlight-first" : ""} ${visualization && state.chart.tableMobileCards ? "mobile-cards" : ""}"${visualization ? ` style="font-size:${tableSize}px"` : ""}><thead>${groupRows}<tr class="table-leaf-row">${headers}</tr></thead><tbody>${rows.map((row) => { const matches = visualization && state.chart.tableHighlightColumn && state.chart.tableHighlightValue !== "" && String(row[state.chart.tableHighlightColumn] ?? "") === state.chart.tableHighlightValue; return `<tr${matches ? ` class="highlight-match" style="--row-highlight:${highlightColor}"` : ""}>${displayColumns.map((column) => cell(row, column)).join("")}</tr>`; }).join("")}</tbody></table>`;
    return interactive ? `<div class="data-table-wrap table-visualization">${table}</div>` : table;
  }

  function typeButton(type, label, icon) {
    const active = type === "linePoints" ? state.chart.type === "line" && state.chart.linePointsOnly : state.chart.type === type && (type !== "line" || !state.chart.linePointsOnly);
    return `<button class="type-button ${active ? "active" : ""}" data-type="${type}">${icon}<span>${label}</span></button>`;
  }

  function option(value, label, selected) {
    return `<option value="${esc(value)}"${value === selected ? " selected" : ""}>${esc(label)}</option>`;
  }

  function toggle(path, label) {
    return `<label class="toggle-line"><span>${esc(label)}</span><input type="checkbox" data-bind="${esc(path)}"${get(path) ? " checked" : ""}></label>`;
  }

  function get(path) {
    return path.split(".").reduce((obj, part) => obj && obj[part], state);
  }

  function set(path, value) {
    const parts = path.split(".");
    let obj = state;
    while (parts.length > 1) obj = obj[parts.shift()];
    obj[parts[0]] = value;
  }

  function bindEvents() {
    document.querySelectorAll("[data-grid-direction]").forEach((input) => input.addEventListener("change", () => {
      state.chart[input.dataset.gridDirection === "horizontal" ? "gridHorizontal" : "gridVertical"] = input.checked;
      updateAndSave(false);
    }));
    document.querySelectorAll("[data-language]").forEach((select) => {
      select.addEventListener("change", () => {
        state.language = select.value === "en" ? "en" : "de";
        render();
        queueSave();
      });
    });

    document.querySelectorAll("[data-tab]").forEach((button) => {
      button.addEventListener("click", () => {
        activeTab = button.dataset.tab;
        render();
        if (window.innerWidth <= 860 && typeof window.scrollTo === "function") window.scrollTo(0, 0);
      });
    });

    document.querySelectorAll("[data-bind]").forEach((input) => {
      const event = input.type === "checkbox" || input.tagName === "SELECT" || input.type === "color" || /^chart\.heatmapOrder[XY]$/.test(input.dataset.bind) ? "change" : "input";
      input.addEventListener(event, () => {
        let value = input.type === "checkbox" ? input.checked : input.value;
        const previousHeatmapPalette = state.chart.heatmapPalette;
        if (/^chart\.category[XY]TicksMode$/.test(input.dataset.bind) && value === "custom") {
          const axis = input.dataset.bind.match(/category([XY])/)[1];
          state.chart[`category${axis}Ticks`] = categoryAxisValues(axis);
        }
        if (input.type === "number" && !/^chart\.(?:(?:axis|scatter[XY]|dualLeft|dualRight)(?:Min|Max|TickStep)|tableScale(?:Min|Max)|heatmapHatchThreshold)$/.test(input.dataset.bind)) value = Number(value);
        set(input.dataset.bind, value);
        if (input.dataset.bind === "style.dark") {
          state.style.textColor = value ? "#f7f7f1" : "#151515";
          state.style.background = value ? "#161819" : "#ffffff";
        }
        if (input.dataset.bind === "style.googleFontUrl") {
          state.style.fontMode = "google";
          state.style.font = googleFontFamily(value) || state.style.font;
        }
        if (input.dataset.bind === "chart.mapMode") normalizeChartColumns();
        if (input.dataset.bind === "chart.heatmapPalette" && previousHeatmapPalette !== value) {
          if (!state.chart.heatmapSavedStops || typeof state.chart.heatmapSavedStops !== "object") state.chart.heatmapSavedStops = {};
          if (["ryg", "custom"].includes(previousHeatmapPalette)) state.chart.heatmapSavedStops[previousHeatmapPalette] = clone(state.chart.heatmapStops);
          if (["ryg", "custom"].includes(value)) state.chart.heatmapStops = clone(state.chart.heatmapSavedStops[value] || defaults.chart.heatmapStops);
        }
        if (input.dataset.bind === "chart.scatterGroup" && !value && state.chart.scatterTrend === "groups") state.chart.scatterTrend = "overall";
        if (input.dataset.bind === "chart.seriesLayout" && value === "wide" && !state.chart.seriesColumns.length) {
          state.chart.seriesColumns = columns().filter((column) => column !== state.chart.x && isNumericColumn(column)).slice(0, 3);
        }
        updateAndSave(
          input.dataset.bind === "style.fontMode" ||
          input.dataset.bind === "style.googleFontUrl" ||
          input.dataset.bind === "style.paletteBaseColor" ||
          input.dataset.bind === "chart.xAxisLabelMode" ||
          input.dataset.bind === "chart.yAxisLabelMode" ||
          input.dataset.bind === "chart.mapMode" ||
          input.dataset.bind === "chart.heatmapPalette" ||
          input.dataset.bind === "chart.seriesLayout" ||
          input.dataset.bind === "chart.group" ||
          input.dataset.bind === "chart.horizontal" ||
          input.dataset.bind === "chart.stacked" ||
          input.dataset.bind === "chart.stackedPercent" ||
          input.dataset.bind === "chart.lollipop" ||
          input.dataset.bind === "chart.areaStackMode" ||
          input.dataset.bind === "chart.smallMultiples" ||
          input.dataset.bind === "chart.bubbleFitHeight" ||
          input.dataset.bind === "chart.heatmapPanelGroup" ||
          /^chart\.bubble(?:X|Y|Color|Size|N|Panel|Aggregation)$/.test(input.dataset.bind) ||
          input.dataset.bind === "chart.heatmapBars" ||
          input.dataset.bind === "chart.heatmapHatchCondition" ||
          input.dataset.bind === "chart.heatmapSwapAxes" ||
          /^chart\.heatmapOrder[XY]$/.test(input.dataset.bind) ||
          input.dataset.bind === "chart.axisScale" ||
          /^chart\.(?:axis|scatter[XY]|dualLeft|dualRight)TickMode$/.test(input.dataset.bind) ||
          input.dataset.bind === "chart.xScaleMode" ||
          /^chart\.category[XY]TicksMode$/.test(input.dataset.bind) ||
          ["chart.x", "chart.y", "chart.y2", "chart.sort", "chart.aggregate", "chart.matrixRow", "chart.matrixColumn", "chart.matrixLower", "chart.waterfallTotal"].includes(input.dataset.bind) ||
          input.dataset.bind === "chart.matrixColorMode" ||
          input.dataset.bind === "chart.matrixColor" ||
          input.dataset.bind === "chart.scatterGroup" ||
          input.dataset.bind === "chart.tableHighlightColumn"
        );
      });
    });

    document.querySelectorAll("[data-series-column]").forEach((input) => {
      input.addEventListener("change", () => {
        state.chart.seriesColumns = Array.from(document.querySelectorAll("[data-series-column]:checked")).map((entry) => entry.dataset.seriesColumn);
        updateAndSave(true);
      });
    });

    document.querySelectorAll("[data-bubble-group]").forEach((input) => input.addEventListener("change", () => {
      state.chart.bubbleGroups = Array.from(document.querySelectorAll("[data-bubble-group]:checked")).map((entry) => columns()[Number(entry.dataset.bubbleGroup)]).filter(Boolean);
      updateAndSave(true);
    }));
    document.querySelectorAll("[data-bubble-conflicts]").forEach((detail) => detail.addEventListener("toggle", () => {
      if (!detail.open) return;
      const conflicts = bubbleHeatmapData().conflicts || [];
      detail.querySelector("[data-bubble-conflict-rows]").innerHTML = `<ol class="duplicate-groups">${conflicts.map((item) => `<li><strong>${item.fields.map((field, i) => `${esc(field)}: ${esc(item.values[i])}`).join(" · ")}</strong>${item.rows.map((row) => `<div>${esc(t("rowNumber"))} ${row}: ${columns().map((column) => `${esc(column)}: ${esc(state.data.rows[row - 1]?.[column] ?? "")}`).join(" · ")}</div>`).join("")}</li>`).join("")}</ol>`;
    }));
    const filterAdd = document.querySelector("[data-bubble-filter-add]");
    if (filterAdd) filterAdd.addEventListener("click", () => {
      if (state.security.encrypted && !sessionPassword) return;
      if (!Array.isArray(state.data.bubbleFilters)) state.data.bubbleFilters = [];
      state.data.bubbleFilters.push({ column: "", value: null });
      updateAndSave(true);
    });
    document.querySelectorAll("[data-bubble-filter]").forEach((input) => input.addEventListener("change", () => {
      if (state.security.encrypted && !sessionPassword) return;
      const filter = (state.data.bubbleFilters || [])[Number(input.dataset.bubbleFilter)];
      if (!filter) return;
      if (input.dataset.bubbleFilterField === "column") { filter.column = input.value; filter.value = null; }
      else filter.value = input.value;
      updateAndSave(true);
    }));
    document.querySelectorAll("[data-bubble-filter-remove]").forEach((button) => button.addEventListener("click", () => {
      if (state.security.encrypted && !sessionPassword) return;
      state.data.bubbleFilters.splice(Number(button.dataset.bubbleFilterRemove), 1);
      updateAndSave(true);
    }));
    document.querySelectorAll("[data-bubble-filter-empty]").forEach((button) => button.addEventListener("click", () => {
      if (state.security.encrypted && !sessionPassword) return;
      const filter = (state.data.bubbleFilters || [])[Number(button.dataset.bubbleFilterEmpty)];
      if (!filter) return;
      filter.value = "";
      updateAndSave(true);
    }));

    function setHeatmapBarData(value) {
      if (state.security.encrypted && !sessionPassword) return;
      state.data.heatmapBarText = value;
      const { columns: names } = heatmapBarData();
      ["heatmapBarX", "heatmapBarValue", "heatmapBarN", "heatmapBarPanel"].forEach((key) => { if (!names.includes(state.chart[key])) state.chart[key] = ""; });
      updateAndSave(true);
    }
    const barText = document.querySelector("[data-heatmap-bar-data]");
    if (barText) {
      barText.addEventListener("input", () => {
        if (state.security.encrypted && !sessionPassword) return;
        state.data.heatmapBarText = barText.value;
        queueSave();
      });
      barText.addEventListener("change", () => setHeatmapBarData(barText.value));
    }
    const barFile = document.querySelector("[data-heatmap-bar-file]");
    if (barFile) barFile.addEventListener("change", () => { const file = barFile.files?.[0]; if (!file) return; const reader = new FileReader(); reader.onload = () => setHeatmapBarData(String(reader.result || "")); reader.readAsText(file); });

    document.querySelectorAll("[data-heatmap-mapping]").forEach((input) => input.addEventListener("change", () => {
      if (!Array.isArray(state.chart.heatmapWideMapping)) state.chart.heatmapWideMapping = [];
      const column = input.dataset.heatmapMapping, field = input.dataset.heatmapField;
      let entry = state.chart.heatmapWideMapping.find((item) => item.column === column);
      if (!entry) { entry = { column, panel: column, label: column }; state.chart.heatmapWideMapping.push(entry); }
      if (["panel", "label"].includes(field)) entry[field] = input.value.trim() || column;
      updateAndSave(true);
    }));
    document.querySelectorAll("[data-heatmap-panel-label]").forEach((input) => input.addEventListener("input", () => {
      if (!Array.isArray(state.chart.heatmapPanelLabels)) state.chart.heatmapPanelLabels = [];
      const key = input.dataset.heatmapPanelLabel;
      let entry = state.chart.heatmapPanelLabels.find((item) => item.key === key);
      if (!entry) { entry = { key, label: "" }; state.chart.heatmapPanelLabels.push(entry); }
      entry.label = input.value;
      updateAndSave(false);
    }));

    document.querySelectorAll("[data-category-axis]").forEach((input) => input.addEventListener("change", () => {
      const axis = input.dataset.categoryAxis, value = categoryAxisValues(axis)[Number(input.dataset.categoryIndex)];
      if (value === undefined) return;
      const key = `category${axis}Ticks`, selected = new Set(state.chart[key] || []);
      if (input.checked) selected.add(value); else selected.delete(value);
      state.chart[key] = Array.from(selected);
      updateAndSave(false);
    }));

    document.querySelectorAll("[data-matrix-color]").forEach((input) => input.addEventListener("input", () => {
      const value = matrixCategories()[Number(input.dataset.matrixColor)];
      if (value === undefined) return;
      if (!Array.isArray(state.chart.matrixColors)) state.chart.matrixColors = [];
      const entry = state.chart.matrixColors.find((item) => item.value === value);
      if (entry) entry.color = input.value;
      else state.chart.matrixColors.push({ value, color: input.value });
      updateAndSave(false);
    }));

    document.querySelectorAll("[data-split-column]").forEach((input) => {
      input.addEventListener("change", () => {
        state.chart.splitColumns = Array.from(document.querySelectorAll("[data-split-column]:checked")).map((entry) => entry.dataset.splitColumn);
        if (state.chart.splitColumns.length !== 2) state.chart.splitMirror = false;
        updateAndSave(true);
      });
    });

    document.querySelectorAll("[data-heatmap-stop]").forEach((input) => {
      input.addEventListener("change", () => {
        const stop = state.chart.heatmapStops[Number(input.dataset.heatmapStop)];
        if (!stop) return;
        stop[input.dataset.stopField] = input.value;
        updateAndSave(false);
      });
    });
    document.querySelectorAll("[data-remove-heatmap-stop]").forEach((button) => {
      button.addEventListener("click", () => {
        if (state.chart.heatmapStops.length > 2) state.chart.heatmapStops.splice(Number(button.dataset.removeHeatmapStop), 1);
        updateAndSave(true);
      });
    });
    const addHeatmapStop = document.querySelector("[data-add-heatmap-stop]");
    if (addHeatmapStop) addHeatmapStop.addEventListener("click", () => {
      const stops = state.chart.heatmapStops;
      if (stops.length >= 8 || !validHeatmapStops()) return;
      const left = stops[stops.length - 2], right = stops[stops.length - 1];
      const midpoint = Number(left.value) / 2 + Number(right.value) / 2;
      if (midpoint <= Number(left.value) || midpoint >= Number(right.value)) return;
      stops.splice(stops.length - 1, 0, { value: String(midpoint), color: interpolateHeatmapColor(left.color, right.color, 0.5) });
      updateAndSave(true);
    });

    document.querySelectorAll("[data-extra-series]").forEach((input) => {
      input.addEventListener("change", () => {
        const index = Number(input.dataset.extraSeries);
        if (state.chart.dualExtraSeries[index]) state.chart.dualExtraSeries[index][input.dataset.extraField] = input.value;
        updateAndSave(false);
      });
    });

    document.querySelectorAll("[data-annotation]").forEach((input) => {
      const event = input.type === "color" || input.tagName === "SELECT" ? "change" : "input";
      input.addEventListener(event, () => {
        const annotation = state.chart.annotations[Number(input.dataset.annotation)];
        if (!annotation) return;
        const field = input.dataset.annotationField;
        annotation[field] = input.type === "number" ? Number(input.value) : input.value;
        updateAndSave(field === "kind");
      });
    });
    document.querySelectorAll("[data-remove-annotation]").forEach((button) => {
      button.addEventListener("click", () => { state.chart.annotations.splice(Number(button.dataset.removeAnnotation), 1); updateAndSave(true); });
    });
    const addAnnotation = document.querySelector("[data-add-annotation]");
    if (addAnnotation) addAnnotation.addEventListener("click", () => {
      state.chart.annotations.push({ text: "", x: 50, y: 30, size: 13, color: state.style.dark ? "#ffffff" : "#151515" });
      updateAndSave(true);
    });
    document.querySelectorAll("[data-remove-series]").forEach((button) => {
      button.addEventListener("click", () => {
        state.chart.dualExtraSeries.splice(Number(button.dataset.removeSeries), 1);
        updateAndSave(true);
      });
    });
    const addSeries = document.querySelector("[data-add-series]");
    if (addSeries) addSeries.addEventListener("click", () => {
      const selected = [state.chart.y, state.chart.y2, ...(state.chart.dualExtraSeries || []).map((entry) => entry.column)];
      const column = columns().find((name) => isNumericColumn(name) && name !== state.chart.x && !selected.includes(name));
      if (!column) { alert(t("noMoreSeries")); return; }
      state.chart.dualExtraSeries.push({ column, type: "line", axis: "left" });
      updateAndSave(true);
    });

    document.querySelectorAll("[data-custom-color]").forEach((input) => {
      input.addEventListener("change", () => {
        const index = Number(input.dataset.customColor);
        state.style.customColors = state.style.customColors || clone(defaults.style.customColors);
        state.style.customColors[index] = input.value;
        state.style.palette = "Eigenes";
        state.style.customPaletteInitialized = true;
        updateAndSave(true);
      });
    });
    const colorCount = document.querySelector("[data-custom-color-count]");
    if (colorCount) colorCount.addEventListener("change", () => { state.style.customColorCountMode = "manual"; state.style.customColorCount = Math.max(1, Math.min(64, Math.round(Number(colorCount.value) || 1))); resizeCustomPalette(state.style.customColorCount); updateAndSave(true); });
    const automaticColors = document.querySelector("[data-automatic-color-count]");
    if (automaticColors) automaticColors.addEventListener("change", () => { state.style.customColorCount = customColorCount(); state.style.customColorCountMode = automaticColors.checked ? "auto" : "manual"; updateAndSave(true); });

    document.querySelectorAll("[data-table-column]").forEach((input) => {
      input.addEventListener("change", () => {
        state.chart.tableColumns = Array.from(document.querySelectorAll("[data-table-column]:checked"))
          .map((entry) => entry.dataset.tableColumn);
        updateAndSave(true);
      });
    });

    document.querySelectorAll("[data-table-group]").forEach((input) => input.addEventListener("input", () => {
      if (!Array.isArray(state.chart.tableGroupPaths)) state.chart.tableGroupPaths = [];
      let group = state.chart.tableGroupPaths.find((entry) => entry.column === input.dataset.tableGroup);
      if (!group) { group = { column: input.dataset.tableGroup, path: "" }; state.chart.tableGroupPaths.push(group); }
      group.path = input.value;
      updateAndSave(false);
    }));
    document.querySelectorAll("[data-table-shared]").forEach((input) => input.addEventListener("change", () => {
      state.chart.tableSharedColumns = Array.from(document.querySelectorAll("[data-table-shared]:checked")).map((entry) => entry.dataset.tableShared);
      updateAndSave(false);
    }));

    document.querySelectorAll("[data-column-style]").forEach((input) => {
      input.addEventListener(input.dataset.columnField === "heading" ? "input" : "change", () => {
        const column = input.dataset.columnStyle;
        const field = input.dataset.columnField;
        if (!["mode", "colorBy", "sortable", "heading", "rotateHeading", "rotationDirection", "alignment", "customColors", "textColor", "background"].includes(field)) return;
        if (!Array.isArray(state.chart.tableColumnStyles)) state.chart.tableColumnStyles = [];
        let settings = state.chart.tableColumnStyles.find((entry) => entry.column === column);
        if (!settings) { settings = { column }; state.chart.tableColumnStyles.push(settings); }
        settings[field] = input.type === "checkbox" ? input.checked : input.value;
        updateAndSave(field === "mode" || field === "customColors");
      });
    });

    bindTablePreviewEvents();

    document.querySelectorAll("[data-type]").forEach((button) => {
      button.addEventListener("click", () => {
        const selected = button.dataset.type;
        state.chart.type = selected === "linePoints" ? "line" : selected;
        if (selected === "line" || selected === "linePoints") state.chart.linePointsOnly = selected === "linePoints";
        normalizeChartColumns();
        updateAndSave(true);
      });
    });

    document.querySelectorAll("[data-palette]").forEach((button) => {
      button.addEventListener("click", () => {
        const previous = state.style.palette;
        if (previous === "Eigenes") state.style.customPaletteInitialized = true;
        state.style.palette = button.dataset.palette;
        if (state.style.palette === "Eigenes" && !state.style.customPaletteInitialized) {
          if (previous === "Eigenes") state.style.customPaletteInitialized = true;
          else resizeCustomPalette(suggestedColorCount(), false);
        }
        updateAndSave(true);
      });
    });

    const fileInput = document.querySelector("[data-file]");
    if (fileInput) {
      fileInput.addEventListener("change", () => {
        const file = fileInput.files && fileInput.files[0];
        if (file) importFile(file);
      });
    }

    const projectInput = document.querySelector("[data-import-project]");
    if (projectInput) projectInput.addEventListener("change", () => {
      const file = projectInput.files && projectInput.files[0];
      if (!file) return;
      if ((state.data.rows.length || state.security.encrypted) && !window.confirm(t("projectImportConfirm"))) { projectInput.value = ""; return; }
      const reader = new FileReader();
      reader.onload = () => importProjectBackup(String(reader.result || "")).catch((error) => window.alert(t("projectBackupError") + error.message));
      reader.onerror = () => window.alert(t("projectBackupInvalid"));
      reader.readAsText(file);
      projectInput.value = "";
    });

    const dropzone = document.querySelector("[data-dropzone]");
    if (dropzone) {
      ["dragenter", "dragover"].forEach((eventName) => dropzone.addEventListener(eventName, (event) => {
        event.preventDefault();
        dropzone.classList.add("drag");
      }));
      ["dragleave", "drop"].forEach((eventName) => dropzone.addEventListener(eventName, (event) => {
        event.preventDefault();
        dropzone.classList.remove("drag");
      }));
      dropzone.addEventListener("drop", (event) => {
        const file = event.dataTransfer.files && event.dataTransfer.files[0];
        if (file) importFile(file);
      });
    }

    const pasteButton = document.querySelector("[data-import-paste]");
    if (pasteButton) {
      pasteButton.addEventListener("click", () => {
        const text = document.querySelector("[data-paste]").value;
        importText(text, "paste.csv");
      });
    }

    const duplicateHost = document.querySelector("[data-duplicate-check]");
    const refreshDuplicates = () => { if (duplicateHost) duplicateHost.innerHTML = renderDuplicateChecks(); };
    if (duplicateHost) {
      duplicateHost.addEventListener("change", (event) => {
        if (!event.target.matches("[data-duplicate-column]")) return;
        duplicateColumns = Array.from(duplicateHost.querySelectorAll("[data-duplicate-column]:checked")).map((input) => columns()[Number(input.dataset.duplicateColumn)]).filter(Boolean);
        refreshDuplicates();
      });
      duplicateHost.addEventListener("click", (event) => {
        if (!event.target.closest("[data-duplicate-visual]")) return;
        duplicateColumns = visualizationDuplicateColumns();
        refreshDuplicates();
      });
      duplicateHost.addEventListener("toggle", (event) => {
        const detail = event.target;
        if (!detail.matches("[data-duplicate-list]") || !detail.open) return;
        const fields = detail.dataset.duplicateList === "complete" ? columns() : detail.dataset.duplicateList === "visual" ? visualizationDuplicateColumns() : (duplicateColumns === null ? visualizationDuplicateColumns() : duplicateColumns).filter((column) => columns().includes(column));
        const groups = duplicateGroups(fields, detail.dataset.duplicateList !== "complete", detail.dataset.duplicateList === "visual");
        detail.querySelector("[data-duplicate-results]").innerHTML = `<ol class="duplicate-groups">${groups.map((group) => `<li>${group.map((index) => `<div><strong>${esc(t("rowNumber"))} ${index + 1}:</strong> ${columns().map((column) => `${esc(column)}: ${esc(state.data.rows[index][column] ?? "")}`).join(" · ")}</div>`).join("")}</li>`).join("")}</ol>`;
      }, true);
    }
    const editor = document.querySelector(".data-editor");
    if (editor) {
      let duplicateTimer;
      editor.addEventListener("input", (event) => {
        const input = event.target;
        if (!input.matches("[data-edit-row]")) return;
        if (state.security.encrypted && !sessionPassword) return;
        const row = state.data.rows[Number(input.dataset.editRow)];
        const column = columns()[Number(input.dataset.editCellColumn)];
        if (!row || column === undefined) return;
        Object.defineProperty(row, column, { value: input.value, writable: true, enumerable: true, configurable: true });
        clearTimeout(duplicateTimer);
        duplicateTimer = setTimeout(refreshDuplicates, 300);
        queueSave();
      });
      editor.addEventListener("change", (event) => {
        const input = event.target;
        if (input.matches("[data-edit-row]")) { refreshDuplicates(); return; }
        if (!input.matches("[data-edit-column]")) return;
        if (state.security.encrypted && !sessionPassword) return;
        const index = Number(input.dataset.editColumn);
        if (!renameDataColumn(index, input.value)) { input.value = columns()[index] || ""; alert(t("invalidColumnName")); return; }
        if (duplicateColumns) duplicateColumns = duplicateColumns.map((column) => column === input.defaultValue ? columns()[index] : column);
        updateAndSave(true);
      });
      editor.addEventListener("scroll", () => updateVirtualDataEditor(editor), { passive: true });
      editor.addEventListener("click", (event) => {
        const insert = event.target.closest("[data-insert-data-row]");
        if (insert && !(state.security.encrypted && !sessionPassword)) {
          state.data.rows.splice(Number(insert.dataset.insertDataRow) + 1, 0, Object.fromEntries(columns().map((column) => [column, ""])));
          updateAndSave(true);
          return;
        }
        const button = event.target.closest("[data-delete-data-row]");
        if (!button || (state.security.encrypted && !sessionPassword)) return;
        const index = Number(button.dataset.deleteDataRow);
        if (!confirm(`${t("deleteDataRow")} ${index + 1}?`)) return;
        state.data.rows.splice(index, 1);
        updateAndSave(true);
      });
      editor.addEventListener("paste", (event) => {
        const input = event.target;
        if (!input.matches("[data-edit-row]") || (state.security.encrypted && !sessionPassword)) return;
        const text = event.clipboardData?.getData("text/plain") || "";
        if (!/[\t\r\n]/.test(text)) return;
        event.preventDefault();
        const entries = text.replace(/\r\n?/g, "\n").replace(/\n$/, "").split("\n").map((row) => row.split("\t"));
        const start = Number(input.dataset.editRow), col = Number(input.dataset.editCellColumn), fields = columns();
        entries.forEach((values, offset) => {
          while (state.data.rows.length <= start + offset) state.data.rows.push(Object.fromEntries(fields.map((field) => [field, ""])));
          values.forEach((value, i) => { if (fields[col + i] !== undefined) Object.defineProperty(state.data.rows[start + offset], fields[col + i], { value, writable: true, enumerable: true, configurable: true }); });
        });
        updateAndSave(true);
      });
      updateVirtualDataEditor(editor);
    }
    const addDataColumn = document.querySelector("[data-add-data-column]");
    if (addDataColumn) addDataColumn.addEventListener("click", () => {
      if (state.security.encrypted && !sessionPassword) return;
      let index = columns().length + 1, name = `${t("column")} ${index}`;
      while (columns().includes(name)) name = `${t("column")} ${++index}`;
      state.data.columns.push(name);
      state.data.rows.forEach((row) => Object.defineProperty(row, name, { value: "", writable: true, enumerable: true, configurable: true }));
      updateAndSave(true);
    });
    const addDataRow = document.querySelector("[data-add-data-row]");
    if (addDataRow) addDataRow.addEventListener("click", () => {
      if ((state.security.encrypted && !sessionPassword) || !columns().length) return;
      state.data.rows.push(Object.fromEntries(columns().map((column) => [column, ""])));
      updateAndSave(true);
      const target = document.querySelector(".data-editor");
      if (target) { target.scrollTop = target.scrollHeight; updateVirtualDataEditor(target); }
    });
    const transpose = document.querySelector("[data-transpose-data]");
    if (transpose) transpose.addEventListener("click", () => {
      if (state.security.encrypted && !sessionPassword) return;
      const transposed = transposeData(state.data);
      if (!transposed) { alert(t("transposeInvalid")); return; }
      state.data = transposed;
      autoMapColumns(transposed.columns);
      state.chart.tableColumns = null;
      updateAndSave(true);
    });

    const encryptButton = document.querySelector("[data-encrypt-data]");
    if (encryptButton) {
      encryptButton.addEventListener("click", async () => {
        const password = document.querySelector("[data-encrypt-password]").value;
        const passwordConfirm = document.querySelector("[data-encrypt-password-confirm]").value;
        if (!password || password.length < 8) {
          alert(t("passwordMin"));
          return;
        }
        if (password !== passwordConfirm) {
          alert(t("passwordMismatch"));
          return;
        }
        if (!state.data.rows.length) {
          alert(t("loadDataFirst"));
          return;
        }
        try {
          sessionPassword = password;
          state.security = await encryptRows(password);
          await saveProject();
          activeTab = "upload";
          render();
        } catch (error) {
          alert(error.message || t("encryptionFailed"));
        }
      });
    }

    const unlockButton = document.querySelector("[data-unlock-data]");
    if (unlockButton) {
      unlockButton.addEventListener("click", async () => {
        const password = document.querySelector("[data-unlock-password]").value;
        try {
          state.data = await decryptRows(password);
          sessionPassword = password;
          render();
        } catch (error) {
          alert(t("decryptFailed"));
        }
      });
    }

    const removeEncryptionButton = document.querySelector("[data-remove-encryption]");
    if (removeEncryptionButton) {
      removeEncryptionButton.addEventListener("click", async () => {
        const password = document.querySelector("[data-remove-password]").value;
        try {
          await decryptRows(password);
          sessionPassword = "";
          state.security = clone(defaults.security);
          await saveProject();
          activeTab = "upload";
          render();
        } catch (error) {
          alert(t("removeFailed"));
        }
      });
    }

    const saveNow = document.querySelector("[data-save-now]");
    if (saveNow) saveNow.addEventListener("click", () => saveProject(true));
    const duplicateButton = document.querySelector("[data-duplicate-project]");
    if (duplicateButton) duplicateButton.addEventListener("click", duplicateProject);
    const backupButton = document.querySelector("[data-download-project]");
    if (backupButton) backupButton.addEventListener("click", () => downloadProjectBackup().catch((error) => window.alert(t("projectBackupError") + error.message)));
    const archiveButton = document.querySelector("[data-download-archive]");
    if (archiveButton) archiveButton.addEventListener("click", () => downloadProjectArchive().catch((error) => window.alert(t("archiveError") + error.message)));
    const deleteButton = document.querySelector("[data-delete-project]");
    if (deleteButton) deleteButton.addEventListener("click", deleteProject);

    const homeButton = document.querySelector("[data-go-home]");
    if (homeButton) {
      homeButton.addEventListener("click", () => {
        const ok = confirm(t("homeConfirm"));
        if (ok) location.href = appBase;
      });
    }

    document.querySelectorAll("[data-copy]").forEach((button) => {
      button.addEventListener("click", async () => {
        const value = button.dataset.copy === "embed"
          ? document.querySelector("[data-embed-code]").value
          : document.querySelector("[data-project-url]").value;
        await navigator.clipboard.writeText(value);
        setStatus(t("copied"));
      });
    });

    const svgButton = document.querySelector("[data-download-svg]");
    if (svgButton) svgButton.addEventListener("click", downloadSvg);

    const pngButton = document.querySelector("[data-download-png]");
    if (pngButton) pngButton.addEventListener("click", downloadPng);
    const pdfButton = document.querySelector("[data-download-pdf]");
    if (pdfButton) pdfButton.addEventListener("click", downloadPdf);
    const caption = document.querySelector("[data-tikz-caption]");
    if (caption) caption.addEventListener("change", scheduleTikzPreview);

    const tikzButton = document.querySelector("[data-download-tikz]");
    if (tikzButton) tikzButton.addEventListener("click", () => downloadTikz());

    const copyTikzButton = document.querySelector("[data-copy-tikz]");
    if (copyTikzButton) copyTikzButton.addEventListener("click", () => downloadTikz(true));

    document.querySelectorAll("[data-export-setting]").forEach((input) => {
      input.addEventListener(input.type === "range" ? "input" : "change", () => {
        const key = input.dataset.exportSetting;
        const raw = Number(input.value);
        if (!Number.isFinite(raw)) return;
        state.style[key] = key === "exportMargin" ? Math.max(0, Math.min(100, Math.round(raw))) : Math.max(1, Math.min(4, Math.round(raw * 2) / 2));
        document.querySelectorAll(`[data-export-setting="${key}"]`).forEach((control) => { control.value = state.style[key]; });
        const dimensions = pngExportDimensions();
        const size = document.querySelector("[data-export-size]");
        if (size) size.textContent = `${t("exportSize")}: ${["table", "cards"].includes(state.chart.type) ? t("pngSizeAutomatic") : `${dimensions.pixelWidth} × ${dimensions.pixelHeight} px`}`;
        scheduleTikzPreview();
        queueSave();
      });
    });

    const fontInput = document.querySelector("[data-font-file]");
    if (fontInput) {
      fontInput.addEventListener("change", () => {
        const file = fontInput.files && fontInput.files[0];
        if (file) importFontFile(file);
      });
    }
  }

  function bindTablePreviewEvents() {
    document.querySelectorAll("[data-table-sort]").forEach((button) => {
      button.addEventListener("click", () => {
        const column = button.dataset.tableSort;
        state.chart.tableSortDirection = state.chart.tableSort === column && state.chart.tableSortDirection === "asc" ? "desc" : "asc";
        state.chart.tableSort = column;
        state.chart.tablePage = 1;
        updateAndSave(true);
      });
    });
    const tableSearch = document.querySelector("[data-table-search]");
    if (tableSearch) {
      tableSearch.addEventListener("input", () => {
        const cursor = tableSearch.selectionStart;
        state.chart.tableSearch = tableSearch.value;
        state.chart.tablePage = 1;
        const frame = document.querySelector(".preview-frame");
        if (frame) frame.innerHTML = renderVisualization();
        bindTablePreviewEvents();
        const replacement = document.querySelector("[data-table-search]");
        if (replacement) { replacement.focus(); if (cursor !== null) replacement.setSelectionRange(cursor, cursor); }
        queueSave();
      });
    }
    document.querySelectorAll("[data-table-page]").forEach((button) => {
      button.addEventListener("click", () => {
        state.chart.tablePage = Math.max(1, Number(button.dataset.tablePage) || 1);
        updateAndSave(false);
      });
    });
  }

  function updateAndSave(fullRender) {
    if (fullRender) {
      const sidebar = document.querySelector(".sidebar");
      const scrollTop = sidebar ? sidebar.scrollTop : 0;
      const previewScroll = document.querySelector(".preview-pane")?.scrollTop || 0;
      const editorScroll = document.querySelector(".data-editor");
      const editorTop = editorScroll?.scrollTop || 0, editorLeft = editorScroll?.scrollLeft || 0;
      const pageX = window.scrollX || 0, pageY = window.scrollY || 0;
      render();
      const replacement = document.querySelector(".sidebar");
      if (replacement) replacement.scrollTop = scrollTop;
      const preview = document.querySelector(".preview-pane");
      if (preview) preview.scrollTop = previewScroll;
      const editor = document.querySelector(".data-editor");
      if (editor) { editor.scrollTop = editorTop; editor.scrollLeft = editorLeft; updateVirtualDataEditor(editor); }
      if (typeof window.scrollTo === "function") window.scrollTo(pageX, pageY);
    }
    else {
      const frame = document.querySelector(".preview-frame");
      if (frame && activeTab !== "upload") frame.innerHTML = renderVisualization();
      bindTablePreviewEvents();
      bindChartInteraction();
    }
    queueSave();
  }

  function bindChartInteraction() {
    const host = document.querySelector(".chart-host");
    if (!host) return;
    const marks = host.querySelectorAll("svg title");
    if (!marks.length) return;
    const tooltip = document.createElement("div");
    tooltip.className = "chart-tooltip";
    tooltip.setAttribute("role", "tooltip");
    tooltip.hidden = true;
    host.appendChild(tooltip);
    marks.forEach((title) => {
      const mark = title.parentElement;
      if (!mark || !["circle", "rect", "path", "g"].includes(mark.tagName.toLowerCase())) return;
      const label = title.textContent.trim();
      if (!label) return;
      mark.setAttribute("tabindex", "0");
      mark.setAttribute("aria-label", label);
      const show = () => {
        tooltip.textContent = label;
        tooltip.hidden = false;
        const bounds = mark.getBoundingClientRect();
        const parent = host.getBoundingClientRect();
        tooltip.style.left = `${Math.max(0, Math.min(parent.width - tooltip.offsetWidth, bounds.left - parent.left + bounds.width / 2 - tooltip.offsetWidth / 2))}px`;
        tooltip.style.top = `${Math.max(0, bounds.top - parent.top - tooltip.offsetHeight - 8)}px`;
      };
      const hide = () => { tooltip.hidden = true; };
      mark.addEventListener("pointerenter", show);
      mark.addEventListener("pointerleave", hide);
      mark.addEventListener("focus", show);
      mark.addEventListener("blur", hide);
      mark.addEventListener("keydown", (event) => { if (event.key === "Escape") hide(); });
    });
  }

  let deletingProject = false;
  function queueSave() {
    if (deletingProject) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => saveProject(false), 650);
  }

  async function duplicateProject() {
    const target = window.open("about:blank", "_blank");
    if (!target) { window.alert(t("duplicatePopup")); return; }
    target.opener = null;
    try {
      const project = clone(state);
      if (project.security.encrypted) {
        if (sessionPassword) project.security = await encryptRows(sessionPassword, project.data);
        project.data = { rows: [], columns: [] };
      }
      const response = await fetch(apiUrl("?action=create"), {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(project)
      });
      const payload = await response.json();
      if (!response.ok || !payload.ok || !/^[A-Za-z0-9_-]+$/.test(payload.token || "")) throw new Error(payload.error || "Create failed");
      const url = new URL(appBase, location.href);
      url.searchParams.set("p", payload.token);
      target.location.href = url.href;
    } catch (error) {
      target.close();
      window.alert(t("duplicateFailed") + error.message);
    }
  }

  async function projectBackupPayload() {
    const project = clone(state);
    if (project.security.encrypted) {
      if (sessionPassword) project.security = await encryptRows(sessionPassword, project.data);
      if (!project.security.ciphertext) throw new Error(t("projectBackupInvalid"));
      project.data = { rows: [], columns: [] };
    }
    return { format: "dataflow-project", formatVersion: 1, project };
  }

  async function downloadProjectBackup() {
    const backup = await projectBackupPayload();
    downloadBlob(new Blob([JSON.stringify(backup, null, 2)], { type: "application/json;charset=utf-8" }), safeName("dataflow-project") + ".json");
  }

  async function downloadProjectArchive() {
    if (state.security.encrypted && !window.confirm(t("archiveWarning"))) return;
    const backup = await projectBackupPayload();
    const canvas = await exportCanvas();
    const png = await new Promise((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("Canvas encoding failed")), "image/png"));
    const scale = pngExportDimensions().scale;
    const width = canvas.width / scale * 0.75, height = canvas.height / scale * 0.75;
    const pdf = new window.jspdf.jsPDF({ orientation: width > height ? "landscape" : "portrait", unit: "pt", format: [width, height], compress: true });
    pdf.addImage(canvas, "PNG", 0, 0, width, height);
    const files = {
      "project.json": window.fflate.strToU8(JSON.stringify(backup, null, 2)),
      "visualization.png": new Uint8Array(await png.arrayBuffer()),
      "visualization.pdf": new Uint8Array(await pdf.output("blob").arrayBuffer()),
      "visualization.tex": window.fflate.strToU8(await tikzSource())
    };
    const svg = document.querySelector(".chart-host svg");
    if (svg) files["visualization.svg"] = window.fflate.strToU8(visualizationSvgForExport(svg));
    downloadBlob(new Blob([window.fflate.zipSync(files)], { type: "application/zip" }), safeName("dataflow-project") + ".zip");
  }

  async function deleteProject() {
    if (!token || deletingProject || !window.confirm(t("deleteConfirm"))) return;
    deletingProject = true;
    clearTimeout(saveTimer);
    try {
      const response = await fetch(apiUrl("?action=delete"), { method: "POST", headers: { "Content-Type": "application/json", "X-Dataflow-Request": "delete" }, body: JSON.stringify({ token }) });
      const payload = await response.json();
      if (!response.ok || !payload.ok) throw new Error(payload.error || "Delete failed");
      location.href = appBase;
    } catch (error) {
      deletingProject = false;
      window.alert(t("deleteError") + error.message);
    }
  }

  function parseProjectBackup(text) {
    const invalid = () => new Error(t("projectBackupInvalid"));
    let backup;
    try { backup = JSON.parse(text); } catch (_) { throw invalid(); }
    const project = backup && backup.project;
    const object = (value) => value && typeof value === "object" && !Array.isArray(value);
    if (!object(backup) || backup.format !== "dataflow-project" || backup.formatVersion !== 1 || !object(project) || !object(project.meta) || !object(project.chart) || !object(project.style) || !object(project.data) || !Array.isArray(project.data.rows) || !Array.isArray(project.data.columns) || !object(project.security) || typeof project.security.encrypted !== "boolean") throw invalid();
    if (project.data.columns.some((column) => typeof column !== "string") || project.data.rows.some((row) => !object(row))) throw invalid();
    if (project.security.encrypted) {
      const security = project.security;
      if (security.kdf !== "PBKDF2-SHA-256" || !Number.isSafeInteger(security.iterations) || security.iterations < 1 || security.iterations > 2000000 || typeof security.salt !== "string" || typeof security.iv !== "string" || typeof security.ciphertext !== "string") throw invalid();
      try { if (base64ToBytes(security.salt).length !== 16 || base64ToBytes(security.iv).length !== 12 || base64ToBytes(security.ciphertext).length < 16) throw invalid(); } catch (_) { throw invalid(); }
      if (project.data.rows.length || project.data.columns.length || Object.keys(project.data).some((key) => key !== "rows" && key !== "columns")) throw invalid();
    }
    return project;
  }

  async function importProjectBackup(text) {
    const project = parseProjectBackup(text);
    const response = await fetch(apiUrl("?action=create"), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(project) });
    const payload = await response.json();
    if (!response.ok || !payload.ok || !/^[A-Za-z0-9_-]{20,128}$/.test(payload.token || "")) throw new Error(payload.error || t("projectBackupInvalid"));
    const url = new URL(appBase, location.href);
    url.searchParams.set("p", payload.token);
    location.href = url.href;
  }

  async function saveProject() {
    if (boot.embed) return;
    saving = true;
    setStatus(t("saving"));
    try {
      if (!token) {
        const response = await fetch(apiUrl("?action=create"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(await prepareProjectForSave())
        });
        const payload = await response.json();
        if (!payload.ok) throw new Error(payload.error || "Create failed");
        token = payload.token;
        const deleteButton = document.querySelector("[data-delete-project]");
        if (deleteButton) deleteButton.disabled = false;
        if (!location.search.includes("p=") && !location.pathname.includes("/p/")) {
          history.replaceState(null, "", `${appBase}p/${token}`);
        }
      } else {
        const response = await fetch(apiUrl(`?action=save&token=${encodeURIComponent(token)}`), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(await prepareProjectForSave())
        });
        const payload = await response.json();
        if (!payload.ok) throw new Error(payload.error || "Save failed");
      }
      lastSavedAt = new Date().toISOString();
      setStatus(t("saved"));
    } catch (error) {
      console.error(error);
      setStatus(t("notSaved"));
    } finally {
      saving = false;
    }
  }

  async function loadProject() {
    if (!token) {
      render();
      if (!boot.home) queueSave();
      return;
    }
    try {
      const response = await fetch(apiUrl(`?action=load&token=${encodeURIComponent(token)}`));
      const payload = await response.json();
      if (payload.ok) {
        state = mergeDefaults(payload.project);
        lastSavedAt = state.updatedAt || "";
      }
    } catch (error) {
      console.error(error);
    }
    render();
  }

  function mergeDefaults(project) {
    const merged = clone(defaults);
    deepMerge(merged, project || {});
    if (project?.chart && !Object.hasOwn(project.chart, "tableDecimalPlaces")) merged.chart.tableDecimalPlaces = project.chart.decimalPlaces ?? merged.chart.tableDecimalPlaces;
    if (project?.chart && !Object.hasOwn(project.chart, "tableFixedDecimals")) merged.chart.tableFixedDecimals = project.chart.fixedDecimals ?? merged.chart.tableFixedDecimals;
    return merged;
  }

  function deepMerge(target, source) {
    Object.keys(source).forEach((key) => {
      if (["__proto__", "prototype", "constructor"].includes(key)) return;
      if (source[key] && typeof source[key] === "object" && !Array.isArray(source[key])) {
        target[key] = deepMerge(target[key] || {}, source[key]);
      } else {
        target[key] = source[key];
      }
    });
    return target;
  }

  function importFile(file) {
    const reader = new FileReader();
    reader.onload = () => importText(String(reader.result || ""), file.name);
    reader.readAsText(file);
  }

  function importFontFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      const cleanName = file.name.replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9 _-]/g, "").trim() || "Dataflow Upload";
      state.style.fontMode = "upload";
      state.style.uploadedFontName = cleanName;
      state.style.uploadedFontData = String(reader.result || "");
      state.style.uploadedFontFormat = fontFormat(file.name, file.type);
      state.style.font = cleanName;
      updateAndSave(true);
    };
    reader.readAsDataURL(file);
  }

  function fontFormat(name, mime) {
    const lower = String(name || mime || "").toLowerCase();
    if (lower.includes("woff2")) return "woff2";
    if (lower.includes("woff")) return "woff";
    if (lower.includes("otf")) return "opentype";
    if (lower.includes("ttf")) return "truetype";
    return "woff2";
  }

  function importText(text, name) {
    if (state.security.encrypted && !sessionPassword) {
      alert(t("decryptBeforeImport"));
      return;
    }
    try {
      const rows = name.toLowerCase().endsWith(".json") ? parseJsonRows(text) : parseDelimited(text);
      if (!rows.length) throw new Error("No rows");
      const cols = rows.columns || Object.keys(rows[0]);
      state.data = { rows, columns: cols };
      autoMapColumns(cols);
      activeTab = "upload";
      render();
      queueSave();
    } catch (error) {
      alert(t("importFailed"));
    }
  }

  function parseJsonRows(text) {
    const parsed = JSON.parse(text);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((row) => row && typeof row === "object");
  }

  function parseDelimited(text) {
    const delimiter = detectDelimiter(text);
    const rows = [];
    let row = [];
    let cell = "";
    let quoted = false;
    const pushCell = () => {
      row.push(cell);
      cell = "";
    };
    const pushRow = () => {
      if (row.length || cell) {
        pushCell();
        rows.push(row);
      }
      row = [];
    };

    for (let index = 0; index < text.length; index += 1) {
      const char = text[index];
      const next = text[index + 1];
      if (char === '"' && quoted && next === '"') {
        cell += '"';
        index += 1;
      } else if (char === '"') {
        quoted = !quoted;
      } else if (char === delimiter && !quoted) {
        pushCell();
      } else if ((char === "\n" || char === "\r") && !quoted) {
        if (char === "\r" && next === "\n") index += 1;
        pushRow();
      } else {
        cell += char;
      }
    }
    pushRow();

    const headers = (rows.shift() || []).map((header, index) => header.trim() || `${t("column")} ${index + 1}`);
    if (new Set(headers).size !== headers.length) throw new Error("Duplicate column names");
    const parsedRows = rows
      .filter((items) => items.some((value) => String(value).trim() !== ""))
      .map((items) => Object.fromEntries(headers.map((header, index) => [header, cast(items[index] ?? "")])));
    Object.defineProperty(parsedRows, "columns", { value: headers });
    return parsedRows;
  }

  function detectDelimiter(text) {
    const first = text.split(/\r?\n/).find(Boolean) || "";
    const candidates = [",", ";", "\t"];
    return candidates.sort((a, b) => first.split(b).length - first.split(a).length)[0];
  }

  function cast(value) {
    const trimmed = String(value).trim();
    const normalized = trimmed.replace(/\s/g, "").replace(",", ".");
    return trimmed !== "" && /^-?\d+([.,]\d+)?$/.test(trimmed) ? Number(normalized) : trimmed;
  }

  function renameDataColumn(index, proposed) {
    const old = columns()[index], name = String(proposed).trim();
    if (old === undefined || !name || (name !== old && columns().includes(name))) return false;
    if (name === old) return true;
    state.data.rows.forEach((row) => {
      const value = Object.hasOwn(row, old) ? row[old] : "";
      delete row[old];
      Object.defineProperty(row, name, { value, writable: true, enumerable: true, configurable: true });
    });
    state.data.columns[index] = name;
    ["x", "y", "y2", "group", "lat", "lon", "label", "mapRegion", "scatterGroup", "scatterSize", "confidenceLower", "confidenceUpper", "backgroundColumn", "tableSort", "tableHighlightColumn", "matrixRow", "matrixColumn", "matrixColor", "matrixText", "heatmapPanelGroup", "bubbleX", "bubbleY", "bubbleColor", "bubbleSize", "bubbleN", "bubblePanel"].forEach((key) => {
      if (state.chart[key] === old) state.chart[key] = name;
    });
    ["seriesColumns", "splitColumns", "tableColumns", "tableSharedColumns", "bubbleGroups"].forEach((key) => {
      if (Array.isArray(state.chart[key])) state.chart[key] = state.chart[key].map((column) => column === old ? name : column);
    });
    (state.chart.dualExtraSeries || []).forEach((series) => { if (series.column === old) series.column = name; });
    (state.chart.heatmapWideMapping || []).forEach((entry) => { if (entry.column === old) entry.column = name; });
    (state.data.bubbleFilters || []).forEach((filter) => { if (filter.column === old) filter.column = name; });
    (state.chart.tableGroupPaths || []).forEach((entry) => { if (entry.column === old) entry.column = name; });
    (state.chart.tableColumnStyles || []).forEach((style) => {
      if (style.column === old) style.column = name;
      if (style.colorBy === old) style.colorBy = name;
    });
    return true;
  }

  function transposeData(data) {
    const cols = data.columns || [], rows = data.rows || [];
    if (cols.length < 2 || !rows.length) return null;
    const first = cols[0], headers = rows.map((row) => String(row[first] ?? ""));
    if (headers.some((value) => !value.trim() || value === first) || new Set(headers).size !== headers.length) return null;
    const newColumns = [first, ...headers];
    const newRows = cols.slice(1).map((column) => Object.fromEntries([[first, column], ...rows.map((row, index) => [headers[index], Object.hasOwn(row, column) ? row[column] : ""])]));
    return { columns: newColumns, rows: newRows };
  }

  function autoMapColumns(cols) {
    const numeric = cols.filter(isNumericColumn);
    const latitude = cols.find((col) => /lat|breite/i.test(col)) || "";
    const longitude = cols.find((col) => /lon|lng|laenge|länge/i.test(col)) || "";
    state.chart.x = cols.find((col) => !numeric.includes(col)) || cols[0] || "";
    state.chart.y = numeric.find((col) => col !== latitude && col !== longitude) || numeric[0] || cols[1] || cols[0] || "";
    state.chart.group = cols.find((col) => col !== state.chart.x && !numeric.includes(col)) || "";
    state.chart.lat = latitude;
    state.chart.lon = longitude;
    state.chart.label = cols.find((col) => /name|label|ort|stadt|land/i.test(col)) || state.chart.x;
    state.chart.seriesColumns = numeric.filter((col) => col !== state.chart.x && col !== latitude && col !== longitude).slice(0, 3);
    state.chart.splitColumns = numeric.filter((col) => col !== state.chart.x && col !== latitude && col !== longitude).slice(0, 3);
  }

  function normalizeChartColumns() {
    const numeric = columns().filter(isNumericColumn);
    if (state.chart.type === "bubbleHeatmap") {
      const categories = columns().filter((column) => !numeric.includes(column));
      if (!columns().includes(state.chart.bubbleX)) state.chart.bubbleX = categories[0] || columns()[0] || "";
      if (!columns().includes(state.chart.bubbleY)) state.chart.bubbleY = categories.find((column) => column !== state.chart.bubbleX) || columns()[1] || "";
      if (!numeric.includes(state.chart.bubbleColor)) state.chart.bubbleColor = numeric[0] || "";
      if (!numeric.includes(state.chart.bubbleSize)) state.chart.bubbleSize = numeric.find((column) => column !== state.chart.bubbleColor) || numeric[0] || "";
    }
    if (state.chart.type === "matrixHeatmap") {
      const fields = ["matrixRow", "matrixColumn", "matrixColor"];
      fields.forEach((key, index) => { if (!columns().includes(state.chart[key])) state.chart[key] = columns()[index] || ""; });
      if (state.chart.matrixText && !columns().includes(state.chart.matrixText)) state.chart.matrixText = "";
    }
    if (["scatter"].includes(state.chart.type)) {
      if (!numeric.includes(state.chart.x)) state.chart.x = numeric[0] || "";
      if (!numeric.includes(state.chart.y) || (state.chart.y === state.chart.x && numeric.length > 1)) {
        state.chart.y = numeric.find((col) => col !== state.chart.x) || numeric[0] || "";
      }
    }
    if (["dual", "interval", "arrow", "bullet"].includes(state.chart.type)) {
      if (!numeric.includes(state.chart.y)) state.chart.y = numeric[0] || "";
      if (!numeric.includes(state.chart.y2) || state.chart.y2 === state.chart.y) {
        state.chart.y2 = numeric.find((column) => column !== state.chart.y) || numeric[0] || "";
      }
    }
    if (state.chart.type === "map") {
      if (state.chart.mapMode === "choropleth") {
        if (!columns().includes(state.chart.mapRegion)) state.chart.mapRegion = state.chart.x || columns()[0] || "";
        return;
      }
      if (!numeric.includes(state.chart.y)) state.chart.y = numeric[0] || "";
      if (!numeric.includes(state.chart.lat)) state.chart.lat = columns().find((col) => /lat|breite/i.test(col)) || "";
      if (!numeric.includes(state.chart.lon)) state.chart.lon = columns().find((col) => /lon|lng|laenge|länge/i.test(col)) || "";
    }
  }

  function renderVisualization() {
    applyFontAssets();
    const style = state.style;
    const bg = style.dark ? "#161819" : style.background;
    const text = style.dark ? "#f7f7f1" : style.textColor;
    return `
      <article class="viz-stage ${style.dark ? "dark" : ""}" style="background:${esc(bg)};color:${esc(text)};font-family:${esc(fontStack())}">
        <h1 class="viz-title" style="font-size:${Number(style.titleSize) || 28}px">${esc(state.meta.title)}</h1>
        ${state.meta.description ? `<p class="viz-description" style="font-size:${Number(style.descriptionSize) || 16}px">${esc(state.meta.description)}</p>` : ""}
        <div class="chart-host${state.chart.type === "table" ? " table-chart-host" : ""}"${state.chart.type === "table" ? ` style="height:${Math.max(180, Math.min(1000, Number(style.height) || 440))}px"` : ""}>${renderChart()}</div>
        <footer class="viz-footer"><span>${esc(state.meta.source)}</span><span>${esc(state.meta.byline)}</span></footer>
      </article>
    `;
  }

  function renderChart() {
    const markup = addChartAnnotations(renderChartContent());
    const extra = Number(markup.match(/data-legend-extra="([\d.]+)"/)?.[1]) || 0;
    if (!extra) return markup;
    return markup.replace(/viewBox="0 0 ([\d.]+) ([\d.]+)"/, (_, width, height) => `viewBox="0 0 ${width} ${Number(height) + extra}"`);
  }

  function addChartAnnotations(markup) {
    const annotations = Array.isArray(state.chart.annotations) ? state.chart.annotations : [];
    if (!annotations.length || !markup.startsWith("<svg")) return markup;
    const viewBox = markup.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
    if (!viewBox) return markup;
    const width = Number(viewBox[1]), height = Number(viewBox[2]);
    const clamp = (value, fallback) => Number.isFinite(Number(value)) ? Math.max(0, Math.min(100, Number(value))) : fallback;
    const regions = annotations.filter((annotation) => annotation.kind === "region").map((annotation) => {
      const x = clamp(annotation.x, 50), y = clamp(annotation.y, 30);
      const regionWidth = Math.min(100 - x, clamp(annotation.width ?? 20, 20));
      const regionHeight = Math.min(100 - y, clamp(annotation.height ?? 20, 20));
      const color = /^#[0-9a-f]{6}$/i.test(annotation.color) ? annotation.color : "#151515";
      const opacity = clamp(annotation.opacity ?? 20, 20) / 100;
      return `<rect x="${x * width / 100}" y="${y * height / 100}" width="${regionWidth * width / 100}" height="${regionHeight * height / 100}" fill="${color}" fill-opacity="${opacity}" pointer-events="none"/>`;
    }).join("");
    const text = annotations.filter((annotation) => annotation.kind !== "region").map((annotation) => {
      const content = String(annotation.text || "").slice(0, 120);
      if (!content) return "";
      const x = Math.max(0, Math.min(100, Number(annotation.x) || 0)) * width / 100;
      const y = Math.max(0, Math.min(100, Number(annotation.y) || 0)) * height / 100;
      const size = Math.max(8, Math.min(32, Number(annotation.size) || 13));
      const color = /^#[0-9a-f]{6}$/i.test(annotation.color) ? annotation.color : "#151515";
      return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="650" fill="${color}" pointer-events="none">${esc(content)}</text>`;
    }).join("");
    return markup.replace(/<\/svg>\s*$/, `${regions}${text}</svg>`);
  }

  function renderChartContent() {
    if (!state.data.rows.length) return `<div class="empty-state">${esc(t("previewAfterUpload"))}</div>`;
    const problem = chartDataProblem();
    if (problem) return `<div class="empty-state">${esc(problem)}</div>`;
    if (state.chart.type === "table") return renderTableViz();
    if (state.chart.type === "splitBars") return renderSplitBars();
    if (state.chart.type === "line" && !state.chart.smallMultiples && state.chart.axisScale === "log") return renderLogLine();
    if (state.chart.type === "cards") return renderCards();
    if (["bar", "barHorizontal", "line", "area", "pie"].includes(state.chart.type) && state.chart.smallMultiples) return renderSmallMultiples();
    if (state.chart.type === "pie") return renderPie();
    if (state.chart.type === "seats") return renderSeatChart();
    if (state.chart.type === "dual") return renderDualAxis();
    if (state.chart.type === "dot") return renderDotPlot();
    if (state.chart.type === "scatter") return renderScatter();
    if (state.chart.type === "waterfall") return renderWaterfall();
    if (["interval", "arrow", "bullet"].includes(state.chart.type)) return renderComparisonChart();
    if (state.chart.type === "heatmap") return renderHeatmap();
    if (state.chart.type === "bubbleHeatmap") return renderBubbleHeatmap();
    if (state.chart.type === "matrixHeatmap") return renderMatrixHeatmap();
    if (state.chart.type === "map") return renderMap();
    return renderXYChart(state.chart.type);
  }

  function chartDataProblem() {
    if (state.chart.type === "bubbleHeatmap") {
      const data = bubbleHeatmapData();
      if (data.problem) return `${t(data.problem)}${data.errorDetails ? ` ${data.errorDetails}` : ""}`;
    }
    if (["heatmap", "matrixHeatmap"].includes(state.chart.type) && state.chart.heatmapBars && !heatmapBarIndex()) return t("heatmapBarsInvalid");
    if (["heatmap", "matrixHeatmap"].includes(state.chart.type) && state.chart.heatmapHatchCondition !== "none" && (state.chart.type !== "matrixHeatmap" || state.chart.matrixColorMode === "numeric") && (String(state.chart.heatmapHatchThreshold ?? "").trim() === "" || !Number.isFinite(parseNumber(state.chart.heatmapHatchThreshold)))) return t("heatmapHatchInvalid");
    if (state.chart.type === "heatmap" && state.chart.smallMultiples && state.chart.seriesLayout === "long" && !columns().includes(state.chart.heatmapPanelGroup)) return t("heatmapPanelRequired");
    if (state.chart.type === "heatmap" && state.chart.smallMultiples && state.chart.heatmapPanelGroup && !columns().includes(state.chart.heatmapPanelGroup)) return t("heatmapPanelRequired");
    if (["line", "area"].includes(state.chart.type) && state.chart.xScaleMode === "date" && state.data.rows.some((row) => dateValue(row[state.chart.x]) === null)) return t("invalidDateAxis");
    if (["line", "area"].includes(state.chart.type) && state.chart.xScaleMode === "date") {
      const range = dateAxisRange(state.data.rows.map((row) => row[state.chart.x]));
      if (!range) return t("invalidRange");
      if (configuredTicks("dateXTicks", ...range, false, true) === null) return t("invalidTicks");
    }
    if (confidenceProblem()) return t("invalidConfidence");
    if (backgroundComparisonEnabled() && (!isNumericColumn(state.chart.backgroundColumn) || state.chart.backgroundColumn === state.chart.y || state.chart.aggregate === "count")) return t("backgroundComparisonError");
    if ((["heatmap", "bubbleHeatmap"].includes(state.chart.type) || (state.chart.type === "matrixHeatmap" && state.chart.matrixColorMode === "numeric")) && state.chart.heatmapPalette !== "theme" && !validHeatmapStops()) return t("heatmapInvalidStops");
    if (state.chart.type === "matrixHeatmap") {
      const problem = matrixDataProblem();
      if (problem) return problem;
    }
    if (state.chart.type === "splitBars") {
      const selected = (state.chart.splitColumns || []).filter((column) => column !== state.chart.x && columns().includes(column) && isNumericColumn(column));
      if (selected.length < 2 || selected.length > 6) return t("splitInvalid");
      if (state.chart.splitMirror && (selected.length !== 2 || splitData().matrix.flat().some((value) => value !== null && value < 0))) return t("splitMirrorError");
    }
    const numericYTypes = ["bar", "barHorizontal", "line", "area", "dot", "pie", "waterfall", "cards", "heatmap", "seats"];
    const wide = ["bar", "barHorizontal", "line", "area", "dot", "heatmap"].includes(state.chart.type) && state.chart.seriesLayout === "wide";
    if (wide && !(state.chart.seriesColumns || []).some(isNumericColumn)) return t("chooseNumeric");
    if (!wide && numericYTypes.includes(state.chart.type) && !isNumericColumn(state.chart.y)) {
      return t("chooseNumeric");
    }
    if (stackedAreaEnabled()) {
      const { matrix } = state.chart.seriesLayout === "wide" ? groupedData() : logSeriesData();
      if (matrix.flat().some((value) => value !== null && (!Number.isFinite(value) || value < 0))) return t("areaStackNegative");
      const layers = stackedAreaData(matrix, state.chart.areaStackMode === "percent");
      if (!layers.length || !layers[0].some(Boolean)) return t("areaStackEmpty");
    }
    if (state.chart.type === "pie") {
      const values = state.data.rows.map((row) => row[state.chart.y]).filter((value) => String(value ?? "").trim() !== "").map(parseNumber);
      if (values.some((value) => !Number.isFinite(value) || value < 0) || !values.some((value) => value > 0)) return t("noNegativePie");
    }
    if (state.chart.type === "seats") {
      const values = state.data.rows.map((row) => row[state.chart.y]);
      if (values.some((value) => String(value ?? "").trim() === "" || !Number.isInteger(parseNumber(value)) || parseNumber(value) < 0)) return t("invalidSeats");
      const total = values.reduce((sum, value) => sum + parseNumber(value), 0);
      if (total < 1 || total > 1000) return t("invalidSeats");
    }
    if (state.chart.type === "scatter") {
      if (!isNumericColumn(state.chart.x) || !isNumericColumn(state.chart.y)) {
        return t("scatterNumeric");
      }
      const points = scatterRows();
      if (!points.length) return t("scatterNoPoints");
      if (state.chart.scatterTrend !== "none" && (state.chart.scatterXScale === "log" || state.chart.scatterYScale === "log")) return t("trendLogError");
      if (state.chart.scatterTrend !== "none" && !scatterRegressions(points).length) return t("trendInsufficient");
      if (state.chart.scatterTrend === "groups" && state.chart.scatterGroup && scatterRegressions(points).length !== unique(points.map((point) => point.group)).length) return t("trendInsufficient");
      if (points.some((point) => point.size !== null && point.size < 0)) return t("scatterInvalidSize");
      const xRange = scatterAxisRange(points.map((point) => point.x), "X"), yRange = scatterAxisRange(scatterYValues(points), "Y");
      if (!xRange || !yRange) return state.chart.scatterXScale === "log" || state.chart.scatterYScale === "log" ? t("invalidLog") : t("invalidRange");
      if (configuredTicks("scatterXTicks", ...xRange, state.chart.scatterXScale === "log") === null || configuredTicks("scatterYTicks", ...yRange, state.chart.scatterYScale === "log") === null) return t("invalidTicks");
    }
    if (["interval", "arrow", "bullet"].includes(state.chart.type)) {
      if (!isNumericColumn(state.chart.y) || !isNumericColumn(state.chart.y2)) return t("missingComparison");
      if (!comparisonRows().length) return t("noComparison");
    }
    if (state.chart.type === "dual") {
      if (!isNumericColumn(state.chart.y) || !isNumericColumn(state.chart.y2)) return t("chooseNumeric");
    }
    if (state.chart.type === "map" && state.chart.mapMode === "choropleth") {
      if (!columns().includes(state.chart.mapRegion) || !isNumericColumn(state.chart.y)) {
        return t("choroplethNumeric");
      }
      return "";
    }
    if (state.chart.type === "map") {
      if (!isNumericColumn(state.chart.lat) || !isNumericColumn(state.chart.lon)) {
        return t("mapCoordinates");
      }
      const validCoordinates = state.data.rows.some((row) => {
        const lat = parseNumber(row[state.chart.lat]);
        const lon = parseNumber(row[state.chart.lon]);
        return Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180;
      });
      if (!validCoordinates) return t("invalidCoordinates");
    }
    for (const axis of availableCategoryAxes(state.chart.type)) {
      const values = categoryAxisValues(axis);
      if (values.length && !categoryRange(axis, values)) return t("categoryRangeInvalid");
    }
    return "";
  }

  function aggregateRows(options = {}) {
    const { x, y, group, aggregate, sort } = state.chart;
    const useGroup = options.useGroup !== false;
    const map = new Map();
    state.data.rows.forEach((row, index) => {
      const xVal = row[x] ?? `${t("row")} ${index + 1}`;
      const gVal = useGroup && group ? row[group] || t("noGroup") : t("value");
      const key = `${xVal}||${gVal}`;
      const entry = map.get(key) || { x: String(xVal), group: String(gVal), sum: 0, count: 0 };
      entry.sum += aggregate === "count" ? 1 : num(row[y]);
      entry.count += 1;
      map.set(key, entry);
    });
    let data = Array.from(map.values()).map((entry) => ({
      x: entry.x,
      group: entry.group,
      value: aggregate === "avg" ? entry.sum / Math.max(1, entry.count) : entry.sum
    }));
    if (sort !== "none") data = data.sort((a, b) => sort === "asc" ? a.value - b.value : b.value - a.value);
    return data;
  }

  function groupedData() {
    if (state.chart.seriesLayout === "wide") {
      const groups = (state.chart.seriesColumns || []).filter((column) => columns().includes(column) && isNumericColumn(column));
      const xValues = unique(state.data.rows.map((row, index) => row[state.chart.x] ?? `${t("row")} ${index + 1}`));
      const buckets = new Map(xValues.map((x) => [x, []]));
      state.data.rows.forEach((row, index) => buckets.get(String(row[state.chart.x] ?? `${t("row")} ${index + 1}`)).push(row));
      const matrix = groups.map((column) => xValues.map((x) => {
        const values = buckets.get(x).map((row) => row[column]).filter((value) => String(value ?? "").trim() !== "").map(parseNumber).filter(Number.isFinite);
        if (!values.length) return null;
        if (state.chart.aggregate === "count") return values.length;
        const total = values.reduce((sum, value) => sum + value, 0);
        return state.chart.aggregate === "avg" ? total / values.length : total;
      }));
      if (state.chart.sort !== "none" && groups.length) {
        const order = xValues.map((_, index) => index).sort((a, b) => {
          const left = matrix[0][a];
          const right = matrix[0][b];
          if (left === null) return right === null ? 0 : 1;
          if (right === null) return -1;
          return state.chart.sort === "asc" ? left - right : right - left;
        });
        return { xValues: order.map((index) => xValues[index]), groups, matrix: matrix.map((row) => order.map((index) => row[index])) };
      }
      return { xValues, groups, matrix };
    }
    const data = aggregateRows();
    const xValues = unique(data.map((d) => d.x));
    const groups = unique(data.map((d) => d.group));
    const matrix = groups.map((group) => xValues.map((x) => {
      const found = data.find((d) => d.x === x && d.group === group);
      return found ? found.value : 0;
    }));
    return { xValues, groups, matrix };
  }

  function unique(items) {
    return Array.from(new Set(items.map((item) => String(item))));
  }

  function heatmapMultiplesData() {
    const wide = state.chart.seriesLayout === "wide", panelColumn = state.chart.heatmapPanelGroup;
    const selected = (state.chart.seriesColumns || []).filter((column) => columns().includes(column) && isNumericColumn(column));
    const mappings = state.chart.heatmapWideMapping || [], cells = new Map(), panelKeys = [], xs = [], ys = [];
    const remember = (array, value) => { if (!array.includes(value)) array.push(value); };
    const add = (panel, x, y, raw) => {
      if (state.chart.heatmapSwapAxes) [x, y] = [y, x];
      panel = String(panel ?? "").trim(); x = String(x ?? "").trim(); y = String(y ?? "").trim();
      if (!panel || !x || !y) return;
      remember(panelKeys, panel); remember(xs, x); remember(ys, y);
      const text = String(raw ?? "").trim();
      if (!text || /^#+$/.test(text)) return;
      const number = parseNumber(raw);
      if (!Number.isFinite(number)) return;
      const key = JSON.stringify([panel, x, y]), bucket = cells.get(key) || { sum: 0, count: 0 };
      bucket.sum += number; bucket.count++; cells.set(key, bucket);
    };
    state.data.rows.forEach((row) => {
      if (wide) selected.forEach((column) => {
        const mapping = mappings.find((entry) => entry.column === column) || {};
        add(panelColumn ? row[panelColumn] : mapping.panel || column, row[state.chart.x], mapping.label || column, row[column]);
      });
      else if (panelColumn) add(row[panelColumn], row[state.chart.x], row[state.chart.group], row[state.chart.y]);
    });
    const order = (values, raw) => { const requested = unique(String(raw || "").split(/\r?\n/).map((value) => value.trim()).filter(Boolean)); return [...requested.filter((value) => values.includes(value)), ...values.filter((value) => !requested.includes(value))]; };
    const xValues = order(xs, state.chart.heatmapOrderX), yValues = order(ys, state.chart.heatmapOrderY);
    const panels = panelKeys.map((key) => ({ key, matrix: yValues.map((y) => xValues.map((x) => { const cell = cells.get(JSON.stringify([key, x, y])); return !cell ? null : state.chart.aggregate === "count" ? cell.count : state.chart.aggregate === "avg" ? cell.sum / cell.count : cell.sum; })) }));
    return { xValues, yValues, panels };
  }

  function bubbleGroupColumns() {
    if (!state.chart.smallMultiples) return [];
    return Array.isArray(state.chart.bubbleGroups) ? state.chart.bubbleGroups : state.chart.bubblePanel ? [state.chart.bubblePanel] : [];
  }

  function bubbleHeatmapData() {
    const { bubbleX: x, bubbleY: y, bubbleColor: color, bubbleSize: size, bubbleN: n, smallMultiples } = state.chart;
    const groupFields = bubbleGroupColumns(), filters = Array.isArray(state.data.bubbleFilters) ? state.data.bubbleFilters : [];
    const empty = { xValues: [], yValues: [], panels: [], panelTitles: new Map(), cells: new Map(), ns: new Map(), conflicts: [] };
    if (![x, y, color, size].every((field) => columns().includes(field)) || (n && !columns().includes(n)) || (smallMultiples && (!groupFields.length || groupFields.some((field) => !columns().includes(field))))) return { ...empty, problem: "bubbleInvalid", errorDetails: [x, y, color, size, n, ...groupFields].filter((field) => field && !columns().includes(field)).join(", ") };
    const badFilter = filters.find((filter) => filter.column && !columns().includes(filter.column));
    if (badFilter) return { ...empty, problem: "bubbleInvalidFilter", errorDetails: badFilter.column };
    const xValues = [], yValues = [], panels = [], panelTitles = new Map(), buckets = new Map(), cells = new Map(), ns = new Map(), nRows = new Map();
    let problem = "", errorDetails = "", included = 0;
    const remember = (array, value) => { if (!array.includes(value)) array.push(value); };
    const number = (raw) => String(raw ?? "").trim() === "" ? null : parseNumber(raw);
    const setProblem = (key, detail) => { if (!problem) { problem = key; errorDetails = detail; } };
    state.data.rows.forEach((row, index) => {
      if (filters.some((filter) => filter.column && filter.value !== null && filter.value !== undefined && String(row[filter.column] ?? "").trim() !== String(filter.value).trim())) return;
      included++;
      const xv = String(row[x] ?? "").trim(), yv = String(row[y] ?? "").trim(), groupValues = groupFields.map((field) => String(row[field] ?? "").trim());
      const missing = [x, y, ...groupFields].filter((field) => !String(row[field] ?? "").trim());
      if (missing.length) { setProblem("bubbleInvalid", `${t("bubbleRows", { rows: index + 1 })}: ${missing.join(", ")}`); return; }
      const group = !groupValues.length ? "" : groupValues.length === 1 ? groupValues[0] : JSON.stringify(groupValues);
      const title = groupValues.length <= 1 ? groupValues[0] || "" : groupValues.map((value, i) => `${groupFields[i]}: ${value}`).join(" · ");
      remember(xValues, xv); remember(yValues, yv); remember(panels, group); panelTitles.set(group, title);
      const c = number(row[color]), s = number(row[size]), count = n ? number(row[n]) : null;
      const invalid = [[color, c, false], [size, s, true], ...(n ? [[n, count, true]] : [])].filter(([, value, nonnegative]) => value !== null && (!Number.isFinite(value) || (nonnegative && value < 0)));
      if (invalid.length) { setProblem("bubbleInvalid", `${t("bubbleRows", { rows: index + 1 })}: ${invalid.map(([field]) => `${field} = ${String(row[field] ?? "")}`).join(", ")}`); return; }
      const key = JSON.stringify([group, xv, yv]);
      const bucket = buckets.get(key) || { fields: [x, y, ...groupFields], values: [xv, yv, ...groupValues], rows: [], colorValues: [], sizeValues: [] };
      bucket.rows.push(index + 1); if (c !== null) bucket.colorValues.push(c); if (s !== null) bucket.sizeValues.push(s); buckets.set(key, bucket);
      if (count !== null) {
        const nKey = JSON.stringify([group, xv]);
        if (ns.has(nKey) && ns.get(nKey) !== count) setProblem("bubbleNConflict", `${x} = ${xv}${title ? `, ${title}` : ""}, ${n}: ${ns.get(nKey)} (${t("bubbleRows", { rows: nRows.get(nKey) })}), ${count} (${t("bubbleRows", { rows: index + 1 })})`);
        else { ns.set(nKey, count); if (!nRows.has(nKey)) nRows.set(nKey, index + 1); }
      }
    });
    const conflicts = [...buckets.values()].filter((bucket) => bucket.rows.length > 1);
    if (!included) setProblem("bubbleNoRows", "");
    if (conflicts.length && !["sum", "mean"].includes(state.chart.bubbleAggregation)) {
      const first = conflicts[0];
      setProblem("bubbleDuplicate", `${first.fields.map((field, i) => `${field} = ${first.values[i]}`).join(", ")} (${t("bubbleRows", { rows: first.rows.join(", ") })})`);
    }
    const combine = (values) => !values.length ? null : state.chart.bubbleAggregation === "sum" ? values.reduce((a, b) => a + b, 0) : state.chart.bubbleAggregation === "mean" ? values.reduce((a, b) => a + b, 0) / values.length : values[0];
    buckets.forEach((bucket, key) => cells.set(key, { color: combine(bucket.colorValues), size: combine(bucket.sizeValues) }));
    return { xValues, yValues, panels, panelTitles, cells, ns, conflicts, problem, errorDetails };
  }

  function renderBubbleHeatmap() {
    const data = bubbleHeatmapData();
    const formatSize = (value) => new Intl.NumberFormat(language() === "en" ? "en-US" : "de-DE", { maximumFractionDigits: 2 }).format(value);
    const xs = categorySlice("X", data.xValues), ys = categorySlice("Y", data.yValues);
    if (!xs.length || !ys.length || !data.panels.length) return `<div class="empty-state">${esc(t("previewAfterUpload"))}</div>`;
    const values = data.panels.flatMap((panel) => ys.flatMap((y) => xs.map((x) => data.cells.get(JSON.stringify([panel, x, y]))))).filter((cell) => cell && cell.color !== null && cell.size !== null);
    const maxSize = Math.max(0, ...values.map((cell) => cell.size));
    const colorValues = values.map((cell) => cell.color), low = colorValues.length ? Math.min(...colorValues) : 0, high = colorValues.length ? Math.max(...colorValues) : 1;
    const custom = state.chart.heatmapPalette !== "theme", fg = state.style.dark ? "#f7f7f1" : state.style.textColor;
    const colorFor = (v) => custom ? heatmapColor(v) : interpolateHeatmapColor("#eef2f4", chartColors()[0], high === low ? 0.5 : (v - low) / (high - low));
    const columnsCount = state.chart.smallMultiples ? Math.max(1, Math.min(6, Number(state.chart.multipleColumns) || 2, data.panels.length)) : 1;
    const panelRows = Math.ceil(data.panels.length / columnsCount), targetHeight = Number(state.style.height) || 440;
    const baseFont = labelFontSize("axisFontSize"), horizontalX = Boolean(state.chart.bubbleTopLabels);
    const sideTitles = state.chart.smallMultiples && state.chart.bubblePanelTitlePosition === "left";
    let cellH = Math.max(8, Math.min(80, Number(state.chart.bubbleRowHeight) || 28));
    let font = Math.min(baseFont, cellH * 0.8);
    const fixedHeight = (size, rowHeight) => {
      const xLabels = horizontalX ? 12 : Math.max(size + 12, Math.max(...xs.map((x) => x.length)) * size * 0.62 + 8);
      const header = (state.chart.smallMultiples && !sideTitles ? Math.max(25, size + 8) + 5 : 10) + (horizontalX ? size + 12 : 0) + (state.chart.bubbleN ? 24 : 0);
      const sizeLegend = state.chart.bubbleSizeLegend ? Math.max(58, size * 2 + rowHeight * 0.84 + 14) : 0;
      return header + xLabels + (state.chart.bubbleXAxisTitle ? size + 14 : 0) + (state.chart.bubbleColorLegend ? 48 : 0) + sizeLegend + 20;
    };
    if (state.chart.bubbleFitHeight) {
      for (let i = 0; i < 10; i++) {
        cellH = Math.max(8, Math.min(80, (targetHeight / panelRows - fixedHeight(font, cellH)) / ys.length));
        font = Math.min(baseFont, cellH * 0.8);
      }
    }
    const titleGutter = sideTitles ? Math.max(20, font + 12) : 0;
    const left = Math.max(80, Math.max(...ys.map((y) => y.length), state.chart.bubbleTopLabels ? String(state.chart.bubbleX || "").length : 0) * font * 0.95 + 14);
    const cellW = Math.max(52, horizontalX ? Math.max(...xs.map((x) => x.length)) * font * 0.95 + 12 : 0, Math.min(110, ((Number(state.style.width) || 860) / columnsCount - left - titleGutter - 20) / xs.length));
    const radius = Math.min(cellW, cellH) * 0.42;
    const panelWidth = titleGutter + left + Math.max(xs.length * cellW, state.chart.bubbleColorLegend ? 180 : state.chart.bubbleSizeLegend ? 150 : 0) + 20;
    const xLabelHeight = horizontalX ? 12 : Math.max(font + 12, Math.max(...xs.map((x) => x.length)) * font * 0.62 + 8);
    const titleBarHeight = Math.max(25, font + 8);
    const head = (state.chart.smallMultiples && !sideTitles ? titleBarHeight + 5 : 10) + (horizontalX ? font + 12 : 0) + (state.chart.bubbleN ? 24 : 0);
    const axisTitleHeight = state.chart.bubbleXAxisTitle ? font + 14 : 0;
    const legendHeight = (state.chart.bubbleColorLegend ? 48 : 0) + (state.chart.bubbleSizeLegend ? Math.max(58, font * 2 + radius * 2 + 14) : 0);
    const panelHeight = head + ys.length * cellH + xLabelHeight + axisTitleHeight + legendHeight + 20;
    const naturalHeight = panelHeight * panelRows;
    const width = Math.max(Number(state.style.width) || 860, panelWidth * columnsCount), height = naturalHeight <= targetHeight + 1e-6 ? targetHeight : naturalHeight;
    const markup = data.panels.map((panel, pi) => {
      const ox = pi % columnsCount * panelWidth, oy = Math.floor(pi / columnsCount) * panelHeight, top = oy + head, leftEdge = ox + titleGutter + left;
      const displayPanel = data.panelTitles.get(panel) || "";
      const headingWidth = panelWidth - titleGutter - left - 20;
      const panelTitleSize = Math.min(font + 1, (headingWidth - 8) / Math.max(1, displayPanel.length * 0.65));
      const sideFont = Math.min(font + 1, Math.max(0, ys.length * cellH - 6) / Math.max(1, displayPanel.length));
      const sideX = ox + titleGutter / 2 + sideFont * 0.35, sideY = top + ys.length * cellH / 2;
      const panelTitle = !state.chart.smallMultiples ? "" : sideTitles ? `${state.chart.bubblePanelHeaders ? `<rect class="bubble-panel-header" x="${ox + 2}" y="${top}" width="${titleGutter - 4}" height="${ys.length * cellH}" fill="#eeeeee"/>` : ""}<text class="bubble-panel-title-side" x="${sideX}" y="${sideY}" transform="rotate(-90 ${sideX} ${sideY})" text-anchor="middle" font-size="${sideFont}" font-weight="650" fill="${state.chart.bubblePanelHeaders ? "#151515" : fg}">${esc(displayPanel)}</text>` : (state.chart.bubblePanelHeaders ? `<rect class="bubble-panel-header" x="${leftEdge}" y="${oy}" width="${headingWidth}" height="${titleBarHeight}" fill="#eeeeee"/><text x="${leftEdge + headingWidth / 2}" y="${oy + titleBarHeight / 2 + panelTitleSize * 0.35}" text-anchor="middle" font-size="${panelTitleSize}" font-weight="650" fill="#151515">${esc(displayPanel)}</text>` : `<text x="${leftEdge}" y="${oy + titleBarHeight / 2 + panelTitleSize * 0.35}" font-size="${panelTitleSize}" font-weight="650" fill="${fg}">${esc(displayPanel)}</text>`);
      const labels = `${panelTitle}${horizontalX ? `<text class="bubble-x-heading" x="${leftEdge - 8}" y="${top - (state.chart.bubbleN ? 30 : 8)}" text-anchor="end" font-size="${font}" fill="${fg}">${esc(state.chart.bubbleX)}</text>` : ""}${state.chart.bubbleN ? `<text class="bubble-n-heading" x="${leftEdge - 8}" y="${top - 8}" text-anchor="end" font-size="${font}" fill="${fg}">n</text>${xs.map((x, i) => { const n = data.ns.get(JSON.stringify([panel, x])); if (n === undefined) return ""; const text = formatSize(n), size = Math.min(font, (cellW - 4) / (text.length * 0.6)); return `<text class="bubble-n" x="${leftEdge + (i + 0.5) * cellW}" y="${top - 8}" text-anchor="middle" font-size="${size}" fill="${fg}">${esc(text)}</text>`; }).join("")}` : ""}`;
      const marks = ys.map((y, yi) => xs.map((x, xi) => {
        const cell = data.cells.get(JSON.stringify([panel, x, y]));
        if (!cell || cell.color === null || cell.size === null) return "";
        const cx = leftEdge + (xi + 0.5) * cellW, cy = top + (yi + 0.5) * cellH;
        const r = maxSize ? Math.sqrt(cell.size / maxSize) * radius : 0;
        const title = `${displayPanel ? `${displayPanel} / ` : ""}${y} / ${x}: ${state.chart.bubbleColor} ${format(cell.color)}, ${state.chart.bubbleSize} ${formatSize(cell.size)}`;
        return cell.size === 0 ? `<circle class="bubble-zero" cx="${cx}" cy="${cy}" r="${Math.min(2, cellH * 0.32)}" fill="${colorFor(cell.color)}" stroke="${fg}" stroke-width="1"><title>${esc(title)}</title></circle>` : `<circle class="bubble-cell" cx="${cx}" cy="${cy}" r="${r}" fill="${colorFor(cell.color)}" stroke="${fg}" stroke-opacity="0.2" stroke-width="0.5"><title>${esc(title)}</title></circle>`;
      }).join("")).join("");
      const axisTitleSize = Math.min(font, (xs.length * cellW - 8) / Math.max(1, String(state.chart.bubbleXAxisTitle || "").length * 0.6));
      const axisLabels = ys.map((y, i) => categoryTickVisible("Y", y) ? `<text x="${leftEdge - 8}" y="${top + (i + 0.5) * cellH + font * 0.35}" text-anchor="end" font-size="${font}" fill="${fg}">${esc(y)}</text>` : "").join("") + xs.map((x, i) => { if (!categoryTickVisible("X", x)) return ""; const xx = leftEdge + (i + 0.5) * cellW, yy = horizontalX ? top - (state.chart.bubbleN ? 30 : 8) : top + ys.length * cellH + 8; return horizontalX ? `<text class="bubble-x-top" x="${xx}" y="${yy}" text-anchor="middle" font-size="${font}" fill="${fg}">${esc(x)}</text>` : `<text x="${xx}" y="${yy}" transform="rotate(-90 ${xx} ${yy})" text-anchor="end" font-size="${font}" fill="${fg}">${esc(x)}</text>`; }).join("") + (state.chart.bubbleXAxisTitle ? `<text class="bubble-axis-title" x="${leftEdge + xs.length * cellW / 2}" y="${top + ys.length * cellH + xLabelHeight + font}" text-anchor="middle" font-size="${axisTitleSize}" fill="${fg}">${esc(state.chart.bubbleXAxisTitle)}</text>` : "");
      let legend = "", ly = top + ys.length * cellH + xLabelHeight + axisTitleHeight + 4;
      if (state.chart.bubbleColorLegend) {
        const a = custom ? Number(state.chart.heatmapStops[0].value) : low, b = custom ? Number(state.chart.heatmapStops[state.chart.heatmapStops.length - 1].value) : high, legendWidth = Math.max(60, Math.min(180, xs.length * cellW));
        legend += `<text x="${leftEdge}" y="${ly + font}" font-size="${font}" fill="${fg}">${esc(state.chart.bubbleColor)}</text>` + Array.from({ length: 32 }, (_, i) => `<rect x="${leftEdge + i * legendWidth / 32}" y="${ly + font + 4}" width="${legendWidth / 32 + 0.2}" height="8" fill="${colorFor(a + (b - a) * (i + 0.5) / 32)}"/>`).join("") + `<text x="${leftEdge}" y="${ly + font + 25}" font-size="${font}" fill="${fg}">${esc(format(a))}</text><text x="${leftEdge + legendWidth}" y="${ly + font + 25}" text-anchor="end" font-size="${font}" fill="${fg}">${esc(format(b))}</text>`;
        ly += 48;
      }
      if (state.chart.bubbleSizeLegend) {
        legend += `<text x="${leftEdge}" y="${ly + font}" font-size="${font}" fill="${fg}">${esc(state.chart.bubbleSize)}</text>`;
        [0, 0.25, 1].forEach((ratio, i) => { const cx = leftEdge + 15 + i * Math.max(50, radius * 2 + 20), cy = ly + font + radius + 7, r = ratio ? radius * Math.sqrt(ratio) : 2; legend += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${fg}"/><text x="${cx}" y="${cy + radius + font + 3}" text-anchor="middle" font-size="${font}" fill="${fg}">${esc(formatSize(maxSize * ratio))}</text>`; });
      }
      return `<g class="bubble-panel">${labels}${marks}${axisLabels}${legend}</g>`;
    }).join("");
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(state.meta.title)}">${markup}</svg>`;
  }

  function matrixAxisValues() {
    const rows = unique(state.data.rows.map((row) => String(row[state.chart.matrixRow] ?? "").trim()));
    const cols = unique(state.data.rows.map((row) => String(row[state.chart.matrixColumn] ?? "").trim()));
    const same = rows.length === cols.length && rows.every((name) => cols.includes(name));
    const shared = state.chart.matrixLower ? unique([...rows, ...cols]) : null;
    return { X: shared || (same ? rows : cols), Y: shared || rows };
  }

  function categoryAxisValues(axis) {
    const type = state.chart.type;
    if (!state.data.rows.length) return [];
    if (type === "bubbleHeatmap") { const data = bubbleHeatmapData(); return axis === "X" ? data.xValues : data.yValues; }
    if (type === "matrixHeatmap") return matrixAxisValues()[axis];
    if (type === "heatmap") {
      if (state.chart.smallMultiples) { const data = heatmapMultiplesData(); return axis === "X" ? data.xValues : data.yValues; }
      const data = state.chart.seriesLayout === "wide" ? groupedData() : logSeriesData();
      return axis === "X" ? data.xValues : data.groups;
    }
    if (axis !== "X") return [];
    if (type === "splitBars") return splitData().xValues;
    if (type === "dual") return aggregateColumnByCategory(state.chart.y).map((row) => row.x);
    if (["interval", "arrow", "bullet"].includes(type)) return comparisonRows().map((row) => row.name);
    if (type === "waterfall") return aggregateRows({ useGroup: false }).slice(0, 24).map((row) => row.x).concat(state.chart.waterfallTotal ? [t("waterfallTotal")] : []);
    const data = ["line", "area"].includes(type) && state.chart.seriesLayout === "long" ? logSeriesData() : groupedData();
    return data.xValues;
  }

  function categoryRange(axis, values) {
    const key = `category${axis}`;
    const resolve = (bound, fallback) => {
      const encoded = state.chart[`${key}${bound}`];
      if (!encoded) return fallback;
      try { return values.indexOf(JSON.parse(encoded)); } catch { return -1; }
    };
    const first = resolve("From", 0), last = resolve("To", values.length - 1);
    return first < 0 || last < first || last >= values.length ? null : [first, last];
  }

  function categorySlice(axis, values) {
    const range = categoryRange(axis, values);
    return range ? values.slice(range[0], range[1] + 1) : values;
  }

  function categoryTickVisible(axis, value) {
    const key = `category${axis}`;
    return state.chart[`${key}TicksMode`] !== "custom" || (Array.isArray(state.chart[`${key}Ticks`]) && state.chart[`${key}Ticks`].includes(String(value)));
  }

  function categoryFilterData(data, includeY = false) {
    const selectedX = new Set(categorySlice("X", data.xValues));
    const selectedY = new Set(includeY ? categorySlice("Y", data.groups) : data.groups);
    const indexes = data.xValues.map((value, index) => selectedX.has(value) ? index : -1).filter((index) => index >= 0);
    const rowIndexes = data.groups.map((value, index) => selectedY.has(value) ? index : -1).filter((index) => index >= 0);
    return { xValues: indexes.map((index) => data.xValues[index]), groups: rowIndexes.map((index) => data.groups[index]), matrix: rowIndexes.map((row) => indexes.map((col) => data.matrix[row][col])) };
  }

  function splitData() {
    const groups = (state.chart.splitColumns || []).filter((column) => column !== state.chart.x && columns().includes(column) && isNumericColumn(column));
    const xValues = unique(state.data.rows.map((row, index) => row[state.chart.x] ?? `${t("row")} ${index + 1}`));
    const buckets = new Map(xValues.map((value) => [value, []]));
    state.data.rows.forEach((row, index) => buckets.get(String(row[state.chart.x] ?? `${t("row")} ${index + 1}`)).push(row));
    const matrix = groups.map((column) => xValues.map((x) => {
      const values = buckets.get(x).map((row) => row[column]).filter((value) => String(value ?? "").trim() !== "").map(parseNumber).filter(Number.isFinite);
      if (!values.length) return null;
      if (state.chart.aggregate === "count") return values.length;
      const sum = values.reduce((total, value) => total + value, 0);
      return state.chart.aggregate === "avg" ? sum / values.length : sum;
    }));
    const order = xValues.map((_, index) => index);
    if (state.chart.sort !== "none" && groups.length) order.sort((a, b) => {
      const left = matrix[0][a], right = matrix[0][b];
      if (left === null) return right === null ? 0 : 1;
      if (right === null) return -1;
      return state.chart.sort === "asc" ? left - right : right - left;
    });
    return { xValues: order.map((index) => xValues[index]), groups, matrix: matrix.map((series) => order.map((index) => series[index])) };
  }

  function splitChartHeight(rowCount) {
    return Math.max(Number(state.style.height) || 440, 90 + rowCount * 28);
  }

  function renderSplitBars() {
    const { xValues, groups, matrix } = categoryFilterData(splitData());
    const width = Number(state.style.width) || 860, height = splitChartHeight(xValues.length);
    const labelWidth = Math.min(140, width * 0.19), right = 18, gap = 14;
    const panelWidth = (width - labelWidth - right - gap * (groups.length - 1)) / groups.length;
    const plotY = 38, plotHeight = height - 90, rowHeight = plotHeight / Math.max(1, xValues.length);
    const fg = state.style.dark ? "#f7f7f1" : state.style.textColor, colors = chartColors();
    const allValues = matrix.flat().filter(Number.isFinite);
    const axisRange = (values) => {
      const min = Math.min(0, ...values), max = Math.max(0, ...values);
      return min === max ? [min, max + 1] : [min, max];
    };
    const autoShared = axisRange(allValues);
    const shared = configuredAxisRange(...autoShared);
    if (!shared) return `<div class="empty-state">${esc(t("invalidRange"))}</div>`;
    const ranges = matrix.map((series) => state.chart.splitScale === "independent" ? configuredAxisRange(...axisRange(series.filter(Number.isFinite))) : shared);
    if (ranges.some((range) => !range)) return `<div class="empty-state">${esc(t("invalidRange"))}</div>`;
    if (ranges.some((range) => configuredTicks("axisTicks", ...range) === null)) return `<div class="empty-state">${esc(t("invalidTicks"))}</div>`;
    const rowLabels = xValues.map((value, index) => categoryTickVisible("X", value) ? `<text x="${labelWidth - 8}" y="${plotY + (index + 0.5) * rowHeight + 4}" text-anchor="end" font-size="${labelFontSize("axisFontSize")}" fill="${fg}">${esc(shorten(value, Math.max(4, Math.floor((labelWidth - 16) / 6))))}<title>${esc(value)}</title></text>` : "").join("");
    const panels = groups.map((group, gi) => {
      const x = labelWidth + gi * (panelWidth + gap), reversed = state.chart.splitMirror && groups.length === 2 && gi === 0;
      const [min, max] = ranges[gi];
      const pos = (value) => x + (reversed ? panelWidth - scaleRange(value, min, max, panelWidth) : scaleRange(value, min, max, panelWidth));
      let previousTickRight = -Infinity;
      const custom = configuredTicks("axisTicks", min, max);
      const tickValues = (custom ? custom.map((tick) => tick.value) : [min, ...(min < 0 && max > 0 ? [0] : []), max]).sort((a, b) => pos(a) - pos(b));
      const formatTick = axisTickFormatter(tickValues.map((value) => ({ value })), "number", tickMode("axisTicks") !== "uniform");
      const ticks = tickValues.map((value) => {
        const tx = pos(value);
        const anchor = value === min ? (reversed ? "end" : "start") : value === max ? (reversed ? "start" : "end") : "middle";
        const text = formatTick(value), estimatedWidth = text.length * 5.5;
        const left = tx - (anchor === "end" ? estimatedWidth : anchor === "middle" ? estimatedWidth / 2 : 0);
        const right = left + estimatedWidth;
        const fits = left >= x - 1 && right <= x + panelWidth + 1 && left >= previousTickRight + 5;
        if (fits) previousTickRight = right;
        return `${gridEnabled("vertical") ? `<line class="grid-vertical" x1="${tx}" x2="${tx}" y1="${plotY}" y2="${plotY + plotHeight}" stroke="${fg}" opacity="0.13"/>` : ""}${fits ? `<text x="${tx}" y="${plotY + plotHeight + 16}" text-anchor="${anchor}" font-size="10" fill="${fg}">${esc(text)}</text>` : ""}`;
      }).join("");
      const labelCandidates = [];
      const bars = matrix[gi].map((value, index) => {
        if (value === null) return "";
        const zero = pos(0), end = pos(value), y = plotY + index * rowHeight + rowHeight * 0.2;
        const barHeight = Math.max(1, rowHeight * 0.6);
        if (state.chart.showLabels && panelWidth >= 64) labelCandidates.push({ x: (zero + end) / 2, y: y + barHeight / 2 + 4, text: format(value), color: colors[gi % colors.length], inside: true, offsets: [[0, 0], [0, -13], [0, 13]] });
        return `<rect class="split-bar" x="${Math.min(zero, end)}" y="${y}" width="${Math.max(1, Math.abs(end - zero))}" height="${barHeight}" fill="${colors[gi % colors.length]}" rx="${state.style.rounded}"><title>${esc(xValues[index])} / ${esc(group)}: ${format(value)}</title></rect>`;
      }).join("");
      return `<text x="${x + panelWidth / 2}" y="20" text-anchor="middle" font-size="12" font-weight="650" fill="${fg}">${esc(shorten(group, Math.max(4, Math.floor(panelWidth / 7))))}<title>${esc(group)}</title></text>${categoryGridForValues({ x, y: plotY, w: panelWidth, h: plotHeight }, xValues, "horizontal")}${ticks}<line x1="${pos(0)}" x2="${pos(0)}" y1="${plotY}" y2="${plotY + plotHeight}" stroke="${fg}" opacity="0.35"/>${bars}${labelLayer(labelCandidates, { x, y: plotY, w: panelWidth, h: plotHeight }, fg)}`;
    }).join("");
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(state.meta.title)}">${rowLabels}${panels}</svg>`;
  }

  function backgroundComparisonAvailable() {
    return ["bar", "barHorizontal"].includes(state.chart.type) && state.chart.seriesLayout === "long" && !state.chart.group && !state.chart.smallMultiples && !state.chart.stacked && !state.chart.stackedPercent && !state.chart.lollipop;
  }

  function backgroundComparisonEnabled() {
    return backgroundComparisonAvailable() && Boolean(state.chart.backgroundColumn);
  }

  function backgroundComparisonValues(xValues) {
    if (!backgroundComparisonEnabled()) return [];
    const buckets = new Map();
    state.data.rows.forEach((row, index) => {
      const raw = row[state.chart.backgroundColumn];
      if (String(raw ?? "").trim() === "") return;
      const value = parseNumber(raw);
      if (!Number.isFinite(value)) return;
      const key = String(row[state.chart.x] ?? `${t("row")} ${index + 1}`);
      const bucket = buckets.get(key) || { sum: 0, count: 0 };
      bucket.sum += value;
      bucket.count += 1;
      buckets.set(key, bucket);
    });
    return xValues.map((x) => {
      const bucket = buckets.get(String(x));
      return !bucket ? null : state.chart.aggregate === "avg" ? bucket.sum / bucket.count : bucket.sum;
    });
  }

  function confidenceEnabled() {
    return (state.chart.type === "scatter" || (["line", "area", "dot"].includes(state.chart.type) && !stackedAreaEnabled() && state.chart.seriesLayout === "long")) && Boolean(state.chart.confidenceLower || state.chart.confidenceUpper);
  }

  function stackedAreaEnabled() {
    return state.chart.type === "area" && !state.chart.smallMultiples && ["stacked", "percent"].includes(state.chart.areaStackMode);
  }

  function stackedAreaData(matrix, percent) {
    if (!matrix.length) return [];
    const layers = matrix.map(() => []);
    for (let index = 0; index < matrix[0].length; index += 1) {
      const values = matrix.map((series) => series[index]);
      const total = values.reduce((sum, value) => sum + (value ?? 0), 0);
      if (values.some((value) => value === null || !Number.isFinite(value) || value < 0) || !Number.isFinite(total) || (percent && total === 0)) {
        layers.forEach((layer) => layer.push(null));
        continue;
      }
      let base = 0;
      values.forEach((value, series) => {
        const height = percent ? value / total * 100 : value;
        layers[series].push({ bottom: base, top: base + height, value, share: total ? value / total * 100 : null });
        base += height;
      });
    }
    return layers;
  }

  function confidenceProblem() {
    if (!confidenceEnabled()) return false;
    const { confidenceLower: lower, confidenceUpper: upper, x, y, group, aggregate } = state.chart;
    if (!lower || !upper || lower === upper || lower === y || upper === y || !isNumericColumn(lower) || !isNumericColumn(upper) || (state.chart.type !== "scatter" && aggregate === "count")) return true;
    const seen = new Set();
    return state.data.rows.some((row, index) => {
      const key = JSON.stringify([String(row[x] ?? `${t("row")} ${index + 1}`), String(group ? row[group] || t("noGroup") : t("value"))]);
      if (state.chart.type === "scatter" && (String(row[x] ?? "").trim() === "" || String(row[y] ?? "").trim() === "" || !Number.isFinite(parseNumber(row[x])) || !Number.isFinite(parseNumber(row[y])))) return false;
      if (state.chart.type !== "scatter" && seen.has(key)) return true;
      seen.add(key);
      const values = [row[lower], row[y], row[upper]];
      if (values.every((value) => String(value ?? "").trim() === "")) return false;
      if (values.some((value) => String(value ?? "").trim() === "")) return true;
      const [lo, middle, hi] = values.map(parseNumber);
      return ![lo, middle, hi].every(Number.isFinite) || lo > middle || middle > hi || ((state.chart.type === "line" && state.chart.axisScale === "log" || state.chart.type === "scatter" && state.chart.scatterYScale === "log") && lo <= 0);
    });
  }

  function confidenceMatrix(xValues, groups) {
    if (!confidenceEnabled() || confidenceProblem()) return [];
    const cells = new Map();
    state.data.rows.forEach((row, index) => {
      const key = JSON.stringify([String(row[state.chart.x] ?? `${t("row")} ${index + 1}`), String(state.chart.group ? row[state.chart.group] || t("noGroup") : t("value"))]);
      if (String(row[state.chart.confidenceLower] ?? "").trim() !== "") cells.set(key, [parseNumber(row[state.chart.confidenceLower]), parseNumber(row[state.chart.confidenceUpper])]);
    });
    return groups.map((group) => xValues.map((x) => cells.get(JSON.stringify([String(x), String(group)])) || null));
  }

  function confidencePath(values, xValues, plot, min, max, color, logarithmic = false) {
    const scaleY = (value) => plot.y + plot.h - scaleRange(logarithmic ? Math.log10(value) : value, logarithmic ? Math.log10(min) : min, logarithmic ? Math.log10(max) : max, plot.h);
    const segments = [[]];
    values.forEach((bounds, index) => {
      if (!bounds) { segments.push([]); return; }
      segments[segments.length - 1].push([xPosition(xValues, index, plot), scaleY(bounds[0]), scaleY(bounds[1])]);
    });
    const band = segments.filter((segment) => segment.length).map((segment) => {
      if (segment.length === 1) return `<line x1="${segment[0][0]}" x2="${segment[0][0]}" y1="${segment[0][1]}" y2="${segment[0][2]}" stroke="${color}" opacity="0.45" stroke-width="3"/>`;
      const top = segment.map((point, index) => `${index ? "L" : "M"}${point[0]},${point[2]}`).join(" ");
      const bottom = segment.slice().reverse().map((point) => `L${point[0]},${point[1]}`).join(" ");
      return `<path class="confidence-band" d="${top} ${bottom} Z" fill="${color}" opacity="0.2"/>`;
    }).join("");
    const style = state.chart.confidenceStyle || "band";
    const bars = segments.flat().map(([x, lower, upper]) => confidenceErrorBar(x, lower, upper, color)).join("");
    return `${style !== "bars" ? band : ""}${style !== "band" ? bars : ""}`;
  }

  function confidenceErrorBar(x, lower, upper, color) {
    return `<g class="confidence-error-bar" stroke="${color}" stroke-width="${lineWidth()}" fill="none"><line x1="${x}" x2="${x}" y1="${lower}" y2="${upper}"/><line x1="${x - 5}" x2="${x + 5}" y1="${lower}" y2="${lower}"/><line x1="${x - 5}" x2="${x + 5}" y1="${upper}" y2="${upper}"/></g>`;
  }

  function dateValue(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value ?? "").trim());
    if (!match) return null;
    const date = new Date(0);
    date.setUTCFullYear(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    date.setUTCHours(0, 0, 0, 0);
    return date.getUTCFullYear() === Number(match[1]) && date.getUTCMonth() === Number(match[2]) - 1 && date.getUTCDate() === Number(match[3]) ? date.getTime() : null;
  }

  function temporalData(data) {
    if (!["line", "area"].includes(state.chart.type) || state.chart.xScaleMode !== "date") return data;
    const order = data.xValues.map((_, index) => index).sort((a, b) => dateValue(data.xValues[a]) - dateValue(data.xValues[b]));
    return { xValues: order.map((index) => data.xValues[index]), groups: data.groups, matrix: data.matrix.map((series) => order.map((index) => series[index])) };
  }

  function tickMode(key) {
    const prefix = key.replace(/Ticks$/, "");
    return state.chart[`${prefix}TickMode`] || (String(state.chart[key] ?? "").trim() ? "custom" : "auto");
  }

  function intervalTicks(min, max, step, logarithmic = false) {
    if (!Number.isFinite(step) || step <= 0 || !Number.isFinite(min) || !Number.isFinite(max) || min >= max) return null;
    const first = Math.ceil(min / step - 1e-10), last = Math.floor(max / step + 1e-10);
    if (!Number.isSafeInteger(first) || !Number.isSafeInteger(last) || last - first > 199) return null;
    const low = logarithmic ? Math.log10(min) : min, high = logarithmic ? Math.log10(max) : max;
    const result = [];
    for (let index = first; index <= last; index++) {
      const value = Number((index * step).toPrecision(14));
      if (logarithmic && value <= 0) continue;
      const position = logarithmic ? Math.log10(value) : value;
      result.push({ value: Object.is(value, -0) ? 0 : value, ratio: (position - low) / (high - low) });
    }
    return result.length ? result : null;
  }

  function niceTicks(min, max) {
    const raw = (max - min) / 4;
    if (!(raw > 0) || !Number.isFinite(raw)) return [];
    const power = 10 ** Math.floor(Math.log10(raw));
    if (!(power > 0) || !Number.isFinite(power)) return [];
    const fraction = raw / power;
    const factor = fraction < 1.5 ? 1 : fraction < 3.5 ? 2 : fraction < 7.5 ? 5 : 10;
    return intervalTicks(min, max, factor * power) || Array.from({ length: 5 }, (_, index) => ({ value: min + (max - min) * index / 4, ratio: index / 4 }));
  }

  function configuredTicks(key, min, max, logarithmic = false, date = false) {
    const raw = String(state.chart[key] ?? "").trim();
    const mode = date ? (raw ? "custom" : "auto") : tickMode(key);
    if (!date && mode === "uniform") return undefined;
    if (!date && mode === "step") {
      const prefix = key.replace(/Ticks$/, ""), step = String(state.chart[`${prefix}TickStep`] ?? "").trim();
      if (step) return intervalTicks(min, max, parseNumber(step), logarithmic);
      return logarithmic ? undefined : niceTicks(min, max);
    }
    if (!date && mode === "auto") return logarithmic ? undefined : niceTicks(min, max);
    if (!raw) return date || logarithmic ? undefined : niceTicks(min, max);
    const parts = raw.split(";").map((part) => part.trim());
    if (parts.length > 100 || parts.some((part) => !part)) return null;
    const values = parts.map((part) => date ? dateValue(part) : parseNumber(part));
    if (values.some((value, index) => !Number.isFinite(value) || value < min || value > max || (logarithmic && value <= 0) || (index && value <= values[index - 1]))) return null;
    const transform = logarithmic ? Math.log10 : (value) => value;
    const low = transform(min), high = transform(max);
    return values.map((value, index) => ({ value, label: date ? parts[index] : null, ratio: high === low ? 0.5 : (transform(value) - low) / (high - low) }));
  }

  function dateAxisRange(values) {
    const dates = values.map(dateValue);
    if (!dates.length || dates.some((value) => value === null)) return null;
    const first = Math.min(...dates), last = Math.max(...dates);
    const rawMin = String(state.chart.dateXMin || "").trim(), rawMax = String(state.chart.dateXMax || "").trim();
    const min = rawMin ? dateValue(rawMin) : first, max = rawMax ? dateValue(rawMax) : last;
    if (min === null || max === null || min > first || max < last || min > max || (min === max && (rawMin || rawMax))) return null;
    return [min, max];
  }

  function xPosition(values, index, plot) {
    if (["line", "area"].includes(state.chart.type) && state.chart.xScaleMode === "date") {
      const [first, last] = dateAxisRange(values) || [dateValue(values[0]), dateValue(values[values.length - 1])];
      return first === last ? plot.x + plot.w / 2 : plot.x + 12 + (dateValue(values[index]) - first) / (last - first) * (plot.w - 24);
    }
    return plot.x + (index + 0.5) * plot.w / Math.max(1, values.length);
  }

  function xCategoryGrid(plot, values) {
    const dated = ["line", "area"].includes(state.chart.type) && state.chart.xScaleMode === "date";
    const range = dated ? dateAxisRange(values) : null;
    const ticks = range && configuredTicks("dateXTicks", ...range, false, true);
    const positions = ticks ? ticks.map((tick) => (12 + tick.ratio * (plot.w - 24)) / plot.w) : values.map((value, index) => !dated && !categoryTickVisible("X", value) ? null : (xPosition(values, index, plot) - plot.x) / plot.w).filter((value) => value !== null);
    return categoryGrid(plot, positions.length, "vertical", positions);
  }

  function renderXYChart(type) {
    const rawData = temporalData(["line", "area"].includes(type) && state.chart.seriesLayout === "long" ? logSeriesData() : groupedData());
    const { xValues, groups, matrix } = ["line", "area"].includes(type) && state.chart.xScaleMode === "date" ? rawData : categoryFilterData(rawData);
    const areaLayers = stackedAreaEnabled() ? stackedAreaData(matrix, state.chart.areaStackMode === "percent") : [];
    const backgroundValues = backgroundComparisonValues(xValues);
    const hasBackground = backgroundComparisonEnabled();
    const width = Number(state.style.width) || 860;
    const height = Number(state.style.height) || 440;
    const pad = Number(state.style.chartPadding) || 34;
    const legendHeight = state.chart.showLegend && (groups.length > 1 || hasBackground) ? 34 : 0;
    const xAxisTitle = axisTitle("x");
    const yAxisTitle = axisTitle("y");
    const horizontal = type === "barHorizontal" || (type === "bar" && state.chart.horizontal);
    const leftTitle = horizontal ? xAxisTitle : yAxisTitle;
    const bottomTitle = horizontal ? yAxisTitle : xAxisTitle;
    const yAxisTitleSpace = leftTitle ? 28 + Math.max(0, axisGap("y")) : 0;
    const labelExtra = bottomTitle && !horizontal ? axisTitleLabelExtra(xValues, width - pad * 2 - 38 - yAxisTitleSpace) : 0;
    const xAxisTitleSpace = bottomTitle ? 24 + Math.max(0, axisGap("x")) + labelExtra : 0;
    const plot = {
      x: pad + 38 + yAxisTitleSpace,
      y: 20,
      w: width - pad * 2 - 38 - yAxisTitleSpace,
      h: height - pad - 46 - xAxisTitleSpace - legendHeight
    };
    const stackTotals = type === "bar" && !horizontal && isStackedSeries() && state.chart.showStackTotals;
    const zeroLabels = stackTotals && state.chart.showLabels && state.chart.labelDensity !== "none" ? Math.max(0, ...xValues.map((_, index) => matrix.reduce((count, row) => count + Number(row[index] === 0), 0))) : 0;
    const labelHeadroom = stackTotals ? Math.min(plot.h * 0.5, (zeroLabels + 2) * (labelFontSize("valueFontSize") * 1.1 + 7)) : (type === "line" || (type === "area" && !areaLayers.length)) ? valueLabelHeadroom(groups.length, plot.h) : 0;
    plot.y += labelHeadroom;
    plot.h -= labelHeadroom;
    const labelBounds = { ...plot, y: plot.y - labelHeadroom, h: plot.h + labelHeadroom };
    const totals = xValues.map((_, index) => matrix.reduce((sum, row) => sum + Math.abs(row[index]), 0));
    const percentStacked = state.chart.stackedPercent && ["bar", "barHorizontal"].includes(type);
    const displayMatrix = percentStacked ? matrix.map((row) => row.map((value, index) => value === null ? null : totals[index] ? value / totals[index] * 100 : 0)) : matrix;
    const stacked = ["bar", "barHorizontal"].includes(type) && isStackedSeries();
    const intervalValues = confidenceMatrix(xValues, groups).flat(2).filter(Number.isFinite);
    const positive = xValues.map((_, index) => displayMatrix.reduce((sum, row) => sum + Math.max(0, row[index]), 0));
    const negative = xValues.map((_, index) => displayMatrix.reduce((sum, row) => sum + Math.min(0, row[index]), 0));
    const comparisonValues = backgroundValues.filter(Number.isFinite);
    let min = Math.min(0, ...comparisonValues, ...intervalValues, ...(stacked ? negative : displayMatrix.flat()));
    let max = areaLayers.length ? (state.chart.areaStackMode === "percent" ? 100 : Math.max(0, ...areaLayers[areaLayers.length - 1].filter(Boolean).map((cell) => cell.top)) || 1) : Math.max(0, ...comparisonValues, ...intervalValues, ...(stacked ? positive : displayMatrix.flat())) || (min === 0 ? 1 : 0);
    const range = configuredAxisRange(min, max);
    if (!range) return `<div class="empty-state">${esc(t("invalidRange"))}</div>`;
    [min, max] = range;
    if (configuredTicks("axisTicks", min, max) === null) return `<div class="empty-state">${esc(t("invalidTicks"))}</div>`;
    const colors = chartColors();
    const fg = state.style.dark ? "#f7f7f1" : state.style.textColor;
    const muted = state.style.dark ? "#8d949b" : "#6b7077";
    const grid = gridLinesRange(plot, min, max, fg, horizontal ? "x" : "y", stackedAreaEnabled() && state.chart.areaStackMode === "percent");
    const showZero = ["bar", "barHorizontal"].includes(type) && state.chart.lollipop && !isStackedSeries();
    const zero = horizontal ? plot.x + scaleRange(0, min, max, plot.w) : plot.y + plot.h - scaleRange(0, min, max, plot.h);
    const zeroLine = !showZero ? "" : horizontal ? `<line x1="${zero}" x2="${zero}" y1="${plot.y}" y2="${plot.y + plot.h}" stroke="${fg}" opacity="0.45"/>` : `<line x1="${plot.x}" x2="${plot.x + plot.w}" y1="${zero}" y2="${zero}" stroke="${fg}" opacity="0.45"/>`;

    let body = "";
    if (type === "bar") body = state.chart.horizontal ? horizontalBars(xValues, groups, displayMatrix, plot, min, max, colors, fg, percentStacked) : verticalBars(xValues, groups, displayMatrix, plot, min, max, colors, fg, percentStacked, matrix, labelBounds);
    if (type === "barHorizontal") body = horizontalBars(xValues, groups, displayMatrix, plot, min, max, colors, fg, percentStacked);
    if (type === "line" || type === "area") body = areaLayers.length ? stackedAreaChart(xValues, groups, areaLayers, plot, min, max, colors, fg) : lineChart(type, xValues, groups, matrix, plot, min, max, colors, fg, labelBounds);
    if (hasBackground) body = backgroundBars(xValues, backgroundValues, plot, min, max, colors[1 % colors.length], horizontal) + body;

    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(state.meta.title)}">
      ${horizontal ? categoryGridForValues(plot, xValues, "horizontal") : xCategoryGrid(plot, xValues)}${grid}${zeroLine}
      ${horizontal ? horizontalAxisTitles(plot, fg, xAxisTitle, yAxisTitle) : axisLabels(xValues, plot, fg, muted, xAxisTitle, yAxisTitle)}
      ${body}
      ${hasBackground ? legend([state.chart.y, state.chart.backgroundColumn], colors, width, height, fg, false, legendAxisStart(plot, leftTitle, horizontal ? xValues.map((value) => shorten(value, 14)) : [format(min), format(max)], horizontal)) : legend(groups, colors, width, height, fg, false, legendAxisStart(plot, leftTitle, horizontal ? xValues.map((value) => shorten(value, 14)) : [format(min), format(max)], horizontal))}
    </svg>`;
  }

  function logSeriesData() {
    if (state.chart.seriesLayout === "wide") return groupedData();
    const categories = unique(state.data.rows.map((row, index) => row[state.chart.x] ?? `${t("row")} ${index + 1}`));
    const groups = unique(state.data.rows.map((row) => state.chart.group ? row[state.chart.group] || t("noGroup") : t("value")));
    const cells = new Map();
    state.data.rows.forEach((row, index) => {
      const raw = row[state.chart.y];
      if (String(raw ?? "").trim() === "") return;
      const value = parseNumber(raw);
      if (!Number.isFinite(value)) return;
      const category = String(row[state.chart.x] ?? `${t("row")} ${index + 1}`);
      const group = String(state.chart.group ? row[state.chart.group] || t("noGroup") : t("value"));
      const key = JSON.stringify([category, group]);
      const cell = cells.get(key) || { sum: 0, count: 0 };
      cell.sum += state.chart.aggregate === "count" ? 1 : value;
      cell.count += 1;
      cells.set(key, cell);
    });
    const matrix = groups.map((group) => categories.map((category) => {
      const cell = cells.get(JSON.stringify([category, group]));
      return !cell ? null : state.chart.aggregate === "avg" ? cell.sum / cell.count : cell.sum;
    }));
    if (state.chart.sort !== "none" && groups.length) {
      const order = categories.map((_, index) => index).sort((a, b) => {
        const left = matrix[0][a], right = matrix[0][b];
        if (left === null) return right === null ? 0 : 1;
        if (right === null) return -1;
        return state.chart.sort === "asc" ? left - right : right - left;
      });
      return { xValues: order.map((index) => categories[index]), groups, matrix: matrix.map((row) => order.map((index) => row[index])) };
    }
    return { xValues: categories, groups, matrix };
  }

  function logAxisRange(values) {
    if (!values.length || values.some((value) => !Number.isFinite(value) || value <= 0)) return null;
    const actualMin = Math.min(...values);
    const actualMax = Math.max(...values);
    const rawMin = String(state.chart.axisMin ?? "").trim();
    const rawMax = String(state.chart.axisMax ?? "").trim();
    const min = rawMin === "" ? 10 ** Math.floor(Math.log10(actualMin)) : parseNumber(rawMin);
    let max = rawMax === "" ? 10 ** Math.ceil(Math.log10(actualMax)) : parseNumber(rawMax);
    if (max === min && rawMax === "") max *= 10;
    if (!Number.isFinite(min) || !Number.isFinite(max) || min <= 0 || min >= max || min > actualMin || max < actualMax) return null;
    return [min, max];
  }

  function renderLogLine() {
    const rawData = temporalData(logSeriesData());
    const { xValues, groups, matrix } = state.chart.xScaleMode === "date" ? rawData : categoryFilterData(rawData);
    const intervals = confidenceMatrix(xValues, groups);
    const values = matrix.flat().filter((value) => value !== null).concat(intervals.flat(2).filter(Number.isFinite));
    const range = logAxisRange(values);
    if (!range) return `<div class="empty-state">${esc(t("invalidLog"))}</div>`;
    const [min, max] = range;
    const ticks = configuredTicks("axisTicks", min, max, true);
    if (ticks === null) return `<div class="empty-state">${esc(t("invalidTicks"))}</div>`;
    const width = Number(state.style.width) || 860;
    const height = Number(state.style.height) || 440;
    const pad = Number(state.style.chartPadding) || 34;
    const xTitle = axisTitle("x"), yTitle = axisTitle("y");
    const leftSpace = yTitle ? 28 + Math.max(0, axisGap("y")) : 0;
    const plotWidth = width - pad * 2 - 38 - leftSpace;
    const bottomSpace = xTitle ? 24 + Math.max(0, axisGap("x")) + axisTitleLabelExtra(xValues, plotWidth) : 0;
    const plot = { x: pad + 38 + leftSpace, y: 20, w: plotWidth, h: height - pad - 46 - bottomSpace - (state.chart.showLegend && groups.length > 1 ? 34 : 0) };
    const labelHeadroom = valueLabelHeadroom(groups.length, plot.h);
    plot.y += labelHeadroom;
    plot.h -= labelHeadroom;
    const labelBounds = { ...plot, y: plot.y - labelHeadroom, h: plot.h + labelHeadroom };
    const fg = state.style.dark ? "#f7f7f1" : state.style.textColor;
    const muted = state.style.dark ? "#8d949b" : "#6b7077";
    const colors = chartColors();
    const logMin = Math.log10(min), logMax = Math.log10(max);
    const logTicks = ticks || Array.from({ length: 5 }, (_, i) => ({ ratio: i / 4, value: 10 ** (logMin + (logMax - logMin) * i / 4) }));
    const formatTick = axisTickFormatter(logTicks, "number", tickMode("axisTicks") !== "uniform");
    const grid = logTicks.map(({ ratio, value }) => {
      const y = plot.y + plot.h * (1 - ratio);
      return `${gridEnabled("horizontal") ? `<line class="grid-horizontal" x1="${plot.x}" y1="${y}" x2="${plot.x + plot.w}" y2="${y}" stroke="${fg}" opacity="0.12"/>` : ""}<text x="${plot.x - 8}" y="${y + 4}" text-anchor="end" font-size="${labelFontSize("axisFontSize")}" fill="${fg}" opacity="0.62">${esc(formatTick(value))}</text>`;
    }).join("");
    const transformed = matrix.map((row) => row.map((value) => value === null ? null : Math.log10(value) - logMin));
    const labels = [], lineSegments = [];
    const step = plot.w / Math.max(1, xValues.length);
    const body = groups.map((group, gi) => {
      const points = transformed[gi].map((value, xi) => value === null ? null : [xPosition(xValues, xi, plot), plot.y + plot.h - value / (logMax - logMin) * plot.h, matrix[gi][xi]]);
      const segments = [[]];
      points.forEach((point) => { if (point) segments[segments.length - 1].push(point); else segments.push([]); });
      const path = segments.filter((segment) => segment.length).map((segment) => state.chart.curve ? smoothLinePath(segment) : segment.map((point, index) => `${index ? "L" : "M"}${point[0]},${point[1]}`).join(" ")).join(" ");
      if (state.chart.showLabels) points.forEach((point, i) => { if (point) labels.push({ ...lineLabelCandidate(point, i, points.length, gi, groups.length), color: colors[gi % colors.length] }); });
      const markers = state.chart.showSymbols || state.chart.linePointsOnly ? points.map((point, index) => point ? `<circle cx="${point[0]}" cy="${point[1]}" r="${markerRadius()}" fill="${colors[gi % colors.length]}"><title>${esc(xValues[index])} / ${esc(group)}: ${format(point[2])}</title></circle>` : "").join("") : "";
      const band = intervals[gi] ? confidencePath(intervals[gi], xValues, plot, min, max, colors[gi % colors.length], true) : "";
      if (!state.chart.linePointsOnly) segments.forEach((segment) => appendLabelLineSegments(lineSegments, segment));
      if (state.chart.showSymbols || state.chart.linePointsOnly) appendLabelMarkers(lineSegments, points);
      return `${band}${state.chart.linePointsOnly ? "" : `<path d="${path}" fill="none" stroke="${colors[gi % colors.length]}" stroke-width="${lineWidth()}"/>`}${markers}`;
    }).join("");
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(state.meta.title)}">${xCategoryGrid(plot, xValues)}${grid}${axisLabels(xValues, plot, fg, muted, xTitle, yTitle)}${body}${labelLayer(labels, labelBounds, fg, lineSegments)}${legend(groups, colors, width, height, fg, false, legendAxisStart(plot, yTitle, [format(min), format(max)]))}</svg>`;
  }

  function configuredAxisRange(min, max, key = "axis") {
    const rawMin = String(state.chart[`${key}Min`] ?? "").trim();
    const rawMax = String(state.chart[`${key}Max`] ?? "").trim();
    const nextMin = rawMin === "" ? min : parseNumber(rawMin);
    const nextMax = rawMax === "" ? max : parseNumber(rawMax);
    if (!Number.isFinite(nextMin) || !Number.isFinite(nextMax) || nextMin >= nextMax || nextMin > min || nextMax < max) return null;
    return [nextMin, nextMax];
  }

  function gridLines(plot, max, fg, percent) {
    let out = "";
    for (let i = 0; i <= 4; i += 1) {
      const y = plot.y + plot.h - (plot.h * i / 4);
      out += `<line x1="${plot.x}" y1="${y}" x2="${plot.x + plot.w}" y2="${y}" stroke="${fg}" opacity="0.12"/>`;
      const value = max * i / 4;
      out += `<text x="${plot.x - 8}" y="${y + 4}" text-anchor="end" font-size="${labelFontSize("axisFontSize")}" fill="${fg}" opacity="0.62">${percent ? `${format(value)} %` : format(value)}</text>`;
    }
    return out;
  }

  function isStackedSeries() {
    return state.chart.stacked || state.chart.stackedPercent;
  }

  function axisTitle(axis) {
    const mode = state.chart[`${axis}AxisLabelMode`];
    if (mode === "column") return String(state.chart[axis] || "");
    if (mode === "custom") return String(state.chart[`${axis}AxisLabel`] || "").trim();
    return "";
  }

  function horizontalAxisTitles(plot, fg, xAxisTitle, yAxisTitle) {
    const left = 18 - Math.min(0, axisGap("y"));
    const categoryTitle = xAxisTitle ? `<text x="${left}" y="${plot.y + plot.h / 2}" text-anchor="middle" font-size="${labelFontSize("axisFontSize")}" font-weight="650" fill="${fg}" transform="rotate(-90 ${left} ${plot.y + plot.h / 2})">${esc(xAxisTitle)}</text>` : "";
    const valueTitle = yAxisTitle ? `<text x="${plot.x + plot.w / 2}" y="${plot.y + plot.h + 44 + axisGap("x")}" text-anchor="middle" font-size="${labelFontSize("axisFontSize")}" font-weight="650" fill="${fg}">${esc(yAxisTitle)}</text>` : "";
    return categoryTitle + valueTitle;
  }

  function axisLabels(xValues, plot, fg, muted, xAxisTitle, yAxisTitle) {
    const step = plot.w / Math.max(1, xValues.length);
    const stride = Math.max(1, Math.ceil(xValues.length / Math.max(2, Math.floor(plot.w / (64 * labelFontSize("axisFontSize") / 11)))));
    const dated = ["line", "area"].includes(state.chart.type) && state.chart.xScaleMode === "date";
    let previousTick = -Infinity;
    const dateRange = dated ? dateAxisRange(xValues) : null;
    const customDates = dateRange && configuredTicks("dateXTicks", ...dateRange, false, true);
    const categoryValues = customDates ? customDates.map((tick) => tick.label) : xValues;
    const categories = categoryValues.map((x, index) => {
      const cx = customDates ? (dateRange[0] === dateRange[1] ? plot.x + plot.w / 2 : plot.x + 12 + (dateValue(x) - dateRange[0]) / (dateRange[1] - dateRange[0]) * (plot.w - 24)) : xPosition(xValues, index, plot);
      if (customDates) return `<text x="${cx}" y="${plot.y + plot.h + 24}" text-anchor="middle" font-size="${labelFontSize("axisFontSize")}" fill="${muted}">${esc(x)}</text>`;
      if (!dated && !categoryTickVisible("X", x)) return "";
      if (dated ? cx - previousTick < 72 : state.chart.categoryXTicksMode !== "custom" && index % stride && index !== xValues.length - 1) return "";
      previousTick = cx;
      const rotate = step < 54 ? ` transform="rotate(-35 ${cx} ${plot.y + plot.h + 24})" text-anchor="end"` : " text-anchor=\"middle\"";
      return `<text x="${cx}" y="${plot.y + plot.h + 24}"${rotate} font-size="${labelFontSize("axisFontSize")}" fill="${muted}">${esc(dated ? x : shorten(x, step < 54 ? 16 : 12))}</text>`;
    }).join("");
    const xTitle = xAxisTitle
      ? `<text x="${plot.x + plot.w / 2}" y="${plot.y + plot.h + 48 + axisGap("x") + axisTitleLabelExtra(xValues, plot.w)}" text-anchor="middle" font-size="${labelFontSize("axisFontSize")}" font-weight="650" fill="${fg}">${esc(xAxisTitle)}</text>`
      : "";
    const yTitle = yAxisTitle
      ? `<text x="${plot.x - 42 - axisGap("y")}" y="${plot.y + plot.h / 2}" text-anchor="middle" font-size="${labelFontSize("axisFontSize")}" font-weight="650" fill="${fg}" transform="rotate(-90 ${plot.x - 42 - axisGap("y")} ${plot.y + plot.h / 2})">${esc(yAxisTitle)}</text>`
      : "";
    return categories + `<line x1="${plot.x}" y1="${plot.y + plot.h}" x2="${plot.x + plot.w}" y2="${plot.y + plot.h}" stroke="${fg}" opacity="0.25"/>` + xTitle + yTitle;
  }

  function axisTitleLabelExtra(values, width) {
    const size = labelFontSize("axisFontSize");
    const rotated = width / Math.max(1, values.length) < 54;
    const maxLength = Math.max(0, ...values.map((value) => Math.min(16, String(value).length)));
    return Math.max(0, Math.ceil((rotated ? maxLength * size * 0.32 : size) - 11));
  }

  function appendLabelLineSegments(target, points, curved = state.chart.curve) {
    for (let i = 0; i + 1 < points.length; i++) {
      const a = points[i], b = points[i + 1];
      if (!curved || points.length < 3) { target.push([a, b]); continue; }
      const cx = (a[0] + b[0]) / 2;
      let previous = a;
      for (let j = 1; j <= 12; j++) {
        const t = j / 12, u = 1 - t;
        const next = [u ** 3 * a[0] + 3 * u ** 2 * t * cx + 3 * u * t ** 2 * cx + t ** 3 * b[0], u ** 3 * a[1] + 3 * u ** 2 * t * a[1] + 3 * u * t ** 2 * b[1] + t ** 3 * b[1]];
        target.push([previous, next]); previous = next;
      }
    }
  }

  function appendLabelMarkers(target, points) {
    const r = markerRadius() + 2;
    points.filter(Boolean).forEach((point) => {
      target.push([[point[0] - r, point[1]], [point[0] + r, point[1]]]);
      target.push([[point[0], point[1] - r], [point[0], point[1] + r]]);
    });
  }

  function labelIntersectsLine(box, segment) {
    const [a, b] = segment, dx = b[0] - a[0], dy = b[1] - a[1];
    if (Math.max(a[0], b[0]) < box.left || Math.min(a[0], b[0]) > box.right || Math.max(a[1], b[1]) < box.top || Math.min(a[1], b[1]) > box.bottom) return false;
    let start = 0, end = 1;
    for (const [p, q] of [[-dx, a[0] - box.left], [dx, box.right - a[0]], [-dy, a[1] - box.top], [dy, box.bottom - a[1]]]) {
      if (p === 0) { if (q < 0) return false; continue; }
      const r = q / p;
      if (p < 0) start = Math.max(start, r); else end = Math.min(end, r);
      if (start > end) return false;
    }
    return true;
  }

  function labelLeaderPieces(leader, boxes) {
    const dx = leader.x2 - leader.x1, dy = leader.y2 - leader.y1;
    let spans = [[0, 1]];
    boxes.forEach((box) => {
      let start = 0, end = 1;
      for (const [p, q] of [[-dx, leader.x1 - box.left], [dx, box.right - leader.x1], [-dy, leader.y1 - box.top], [dy, box.bottom - leader.y1]]) {
        if (p === 0) { if (q < 0) return; continue; }
        const ratio = q / p;
        if (p < 0) start = Math.max(start, ratio); else end = Math.min(end, ratio);
        if (start >= end) return;
      }
      spans = spans.flatMap(([a, b]) => end <= a || start >= b ? [[a, b]] : [[a, Math.max(a, start)], [Math.min(b, end), b]].filter(([lo, hi]) => hi - lo > 0.001));
    });
    return spans.map(([a, b]) => `<line class="value-label-leader" x1="${leader.x1 + dx * a}" y1="${leader.y1 + dy * a}" x2="${leader.x1 + dx * b}" y2="${leader.y1 + dy * b}" data-anchor-x="${leader.x1}" data-anchor-y="${leader.y1}" stroke="${esc(leader.color)}" stroke-width="0.8" opacity="0.65"/>`).join("");
  }

  function labelLayer(candidates, bounds, fg, lineSegments = null, preferValueOrder = true) {
    const placed = [], leaders = [], backgrounds = [], texts = [];
    const margin = 3;
    const fontSize = labelFontSize("valueFontSize");
    const orderedPoints = preferValueOrder && state.chart.labelDensity === "all" && ["line", "area", "scatter", "dual"].includes(state.chart.type);
    let hasOverlap = false;
    const placementCandidates = [...candidates];
    if (orderedPoints) {
      const positions = new Map();
      candidates.forEach((candidate, index) => {
        if (!Number.isFinite(candidate.anchorX) || !Number.isFinite(candidate.anchorY)) return;
        const key = candidate.anchorX.toFixed(2);
        if (!positions.has(key)) positions.set(key, []);
        positions.get(key).push(index);
      });
      positions.forEach((indices) => {
        const sorted = indices.map((index) => candidates[index]).sort((a, b) => b.anchorY - a.anchorY);
        indices.forEach((index, i) => { placementCandidates[index] = sorted[i]; });
      });
    }
    placementCandidates.forEach((candidate) => {
      if (state.chart.labelDensity === "none" && !candidate.always) return;
      const text = String(candidate.text ?? "");
      const width = Math.max(12, text.length * fontSize * 0.56);
      const height = fontSize * 1.1;
      const allOffsets = candidate.offsets || [[0, 0]];
      const searchAll = state.chart.labelDensity === "all" || candidate.forceSearch;
      const offsets = searchAll ? [...allOffsets] : [allOffsets[0]];
      const verticalFirst = searchAll && Number.isFinite(candidate.anchorX) && Number.isFinite(candidate.anchorY);
      const baseX = verticalFirst ? candidate.anchorX : candidate.x;
      const baseY = verticalFirst ? candidate.anchorY - (candidate.anchorRadius ?? markerRadius()) - 6 : candidate.y;
      if (verticalFirst) {
        offsets.length = 0;
        const rows = Math.ceil(bounds.h / (height + 7));
        for (let row = 0; row <= rows; row++) offsets.push([0, -row * (height + 7)]);
        for (let col = 1; col <= Math.min(12, Math.ceil(bounds.w / (width + 7))); col++) for (let row = 0; row <= rows; row++) offsets.push([-col * (width + 7), -row * (height + 7)], [col * (width + 7), -row * (height + 7)]);
      } else if (searchAll) {
        for (let ring = 1; ring <= 5; ring++) {
          for (let ix = -ring; ix <= ring; ix++) for (let iy = -ring; iy <= ring; iy++) {
            if (Math.max(Math.abs(ix), Math.abs(iy)) === ring) offsets.push([ix * (width + 7), iy * (height + 7)]);
          }
        }
        offsets.sort((a, b) => a[0] ** 2 + a[1] ** 2 - b[0] ** 2 - b[1] ** 2 || a[1] - b[1]);
      }
      let fallback = null, chosen = null;
      for (const offset of offsets) {
        const x = Math.max(bounds.x + width / 2, Math.min(bounds.x + bounds.w - width / 2, baseX + offset[0]));
        const y = Math.max(bounds.y + height, Math.min(bounds.y + bounds.h, baseY + offset[1]));
        if (verticalFirst && y > baseY) continue;
        const box = { left: x - width / 2 - margin, right: x + width / 2 + margin, top: y - height - margin, bottom: y + margin };
        if (candidate.segmentBounds && (x - width / 2 < candidate.segmentBounds.left || x + width / 2 > candidate.segmentBounds.right || y - height < candidate.segmentBounds.top || y + 2 > candidate.segmentBounds.bottom)) continue;
        const overlap = placed.reduce((sum, other) => sum + Math.max(0, Math.min(box.right, other.right) - Math.max(box.left, other.left)) * Math.max(0, Math.min(box.bottom, other.bottom) - Math.max(box.top, other.top)), 0);
        const orderConflicts = orderedPoints && verticalFirst ? placed.reduce((sum, other) => sum + Number(Number.isFinite(other.anchorX) && Math.abs(other.anchorX - candidate.anchorX) < 0.01 && other.anchorY > candidate.anchorY && box.left < other.right && box.right > other.left && box.bottom > other.top), 0) : 0;
        const lineHits = !overlap && lineSegments ? lineSegments.reduce((sum, segment) => sum + Number(labelIntersectsLine(box, segment)), 0) : 0;
        const distance = Math.hypot(x - baseX, y - baseY);
        const score = (overlap ? 1e12 + overlap * 10000 : 0) + orderConflicts * 1e9 + lineHits * 100 + distance;
        if (!fallback || score < fallback.score) fallback = { x, y, box, score, overlap };
        if (!overlap && !lineHits && !orderConflicts) { chosen = { x, y, box }; break; }
      }
      chosen ||= searchAll && !candidate.avoidOverlap ? fallback : null;
      if (!chosen) return;
      if (chosen.overlap) hasOverlap = true;
      const { x, y, box } = chosen;
      placed.push({ ...box, anchorX: candidate.anchorX, anchorY: candidate.anchorY });
      const color = state.chart.valueLabelsSeriesColor && candidate.color ? candidate.color : fg;
      if (searchAll && Number.isFinite(candidate.anchorX) && Number.isFinite(candidate.anchorY)) {
        const endX = Math.max(x - width / 2 - 2, Math.min(x + width / 2 + 2, candidate.anchorX));
        const endY = Math.max(y - height, Math.min(y + 2, candidate.anchorY));
        if (Math.hypot(endX - candidate.anchorX, endY - candidate.anchorY) > Math.max(25, markerRadius() + 12)) leaders.push({ x1: candidate.anchorX, y1: candidate.anchorY, x2: endX, y2: endY, color: candidate.color || fg });
      }
      if (state.chart.valueLabelBackground !== false && state.chart.type !== "heatmap") backgrounds.push(`<rect class="value-label-background" x="${x - width / 2 - 2}" y="${y - height}" width="${width + 4}" height="${height + 2}" fill="${esc(state.style.dark ? "#161819" : state.style.background)}"/>`);
      texts.push(`<text class="value-label${candidate.total ? " stack-total-label" : ""}" x="${x}" y="${y}" text-anchor="middle" font-size="${fontSize}" font-weight="650" fill="${esc(color)}">${esc(text)}</text>`);
    });
    if (orderedPoints && hasOverlap) return labelLayer(candidates, bounds, fg, lineSegments, false);
    return leaders.map((leader) => labelLeaderPieces(leader, placed)).join("") + backgrounds.join("") + texts.join("");
  }

  function labelFontSize(key) {
    return Math.max(8, Math.min(24, Number(state.chart[key]) || 11));
  }

  function valueLabelHeadroom(seriesCount, plotHeight) {
    if (!state.chart.showLabels || state.chart.labelDensity !== "all" || plotHeight <= 0) return 0;
    return Math.min(plotHeight * 0.4, (Math.min(7, Math.max(1, seriesCount)) + 1) * (labelFontSize("valueFontSize") * 1.1 + 7));
  }

  function lineWidth() { return Math.max(0.5, Math.min(12, Number(state.chart.lineWidth) || 3)); }
  function markerRadius() { return Math.max(1, Math.min(16, Number(state.chart.markerSize) || 4)); }
  function axisGap(axis) { return Math.max(-12, Math.min(40, Number(state.chart[`${axis}TitleGap`]) || 0)); }

  function gridEnabled(direction) {
    const explicit = state.chart[direction === "horizontal" ? "gridHorizontal" : "gridVertical"];
    if (typeof explicit === "boolean") return explicit;
    if (!state.chart.showGrid) return false;
    if (state.chart.type === "scatter") return true;
    const horizontalValueAxis = ["barHorizontal", "splitBars", "dot", "interval", "arrow", "bullet"].includes(state.chart.type) || (state.chart.type === "bar" && state.chart.horizontal);
    return direction === (horizontalValueAxis ? "vertical" : "horizontal");
  }

  function categoryGrid(plot, count, direction, positions = null) {
    if (!gridEnabled(direction)) return "";
    const color = state.style.dark ? "#f7f7f1" : state.style.textColor;
    return Array.from({ length: count }, (_, index) => {
      const position = positions ? positions[index] : (index + 0.5) / Math.max(1, count);
      if (direction === "vertical") {
        const x = plot.x + position * plot.w;
        return `<line class="grid-vertical" x1="${x}" x2="${x}" y1="${plot.y}" y2="${plot.y + plot.h}" stroke="${color}" opacity="0.12"/>`;
      }
      const y = plot.y + position * plot.h;
      return `<line class="grid-horizontal" x1="${plot.x}" x2="${plot.x + plot.w}" y1="${y}" y2="${y}" stroke="${color}" opacity="0.12"/>`;
    }).join("");
  }

  function categoryTickPositions(values, axis = "X") {
    return values.map((value, index) => categoryTickVisible(axis, value) ? (index + 0.5) / Math.max(1, values.length) : null).filter((value) => value !== null);
  }

  function categoryGridForValues(plot, values, direction) {
    const positions = categoryTickPositions(values);
    return categoryGrid(plot, positions.length, direction, positions);
  }

  function stackedBarSegment(crossStart, crossSize, stackStart, stackEnd, segmentStart, segmentEnd, horizontal, color, title, roundStart = true, roundEnd = true) {
    const length = stackEnd - stackStart;
    const a = Math.max(0, Math.min(length, segmentStart - stackStart));
    const b = Math.max(a, Math.min(length, segmentEnd - stackStart));
    const radius = Math.max(0, Math.min(Number(state.style.rounded) || 0, crossSize / 2, length / (roundStart && roundEnd ? 2 : 1)));
    const startRadius = roundStart ? radius : 0, endRadius = roundEnd ? radius : 0;
    if (b <= a || crossSize <= 0) return "";
    const point = (s, t) => horizontal ? `${stackStart + t},${crossStart + s}` : `${crossStart + s},${stackStart + t}`;
    const inset = (t) => {
      const r = t < startRadius ? startRadius : length - t < endRadius ? endRadius : 0;
      const d = t < startRadius ? t : length - t;
      return !r ? 0 : r - Math.sqrt(Math.max(0, r * r - (r - d) ** 2));
    };
    const at = (t, right) => point(right ? crossSize - inset(t) : inset(t), t);
    const breaks = [a, startRadius, length - endRadius, b].filter((t) => t >= a && t <= b).sort((x, y) => x - y).filter((t, i, list) => !i || t - list[i - 1] > 1e-9);
    const sweep = horizontal ? 1 : 0;
    let path = `M${at(a, false)}`;
    for (let i = 1; i < breaks.length; i++) {
      const previous = breaks[i - 1], current = breaks[i];
      path += radius && ((startRadius && current <= startRadius) || (endRadius && previous >= length - endRadius)) ? ` A${radius},${radius} 0 0 ${sweep} ${at(current, false)}` : ` L${at(current, false)}`;
    }
    path += ` L${at(b, true)}`;
    for (let i = breaks.length - 2; i >= 0; i--) {
      const current = breaks[i], previous = breaks[i + 1];
      path += radius && ((startRadius && previous <= startRadius) || (endRadius && current >= length - endRadius)) ? ` A${radius},${radius} 0 0 ${sweep} ${at(current, true)}` : ` L${at(current, true)}`;
    }
    return `<path class="stacked-bar-segment" d="${path} Z" fill="${color}"><title>${title}</title></path>`;
  }

  function verticalBars(xValues, groups, matrix, plot, min, max, colors, fg, percent, originalMatrix = matrix, labelBounds = plot) {
    const step = plot.w / Math.max(1, xValues.length);
    const gap = Math.min(18, step * 0.22);
    const lollipop = state.chart.lollipop && !state.chart.smallMultiples && !isStackedSeries();
    let out = "";
    const labels = [];
    xValues.forEach((_, xi) => {
      let positive = 0;
      let negative = 0;
      const values = matrix.map((row) => row[xi]).filter(Number.isFinite);
      const positiveTotal = values.reduce((sum, value) => sum + Math.max(0, value), 0);
      const negativeTotal = values.reduce((sum, value) => sum + Math.min(0, value), 0);
      const stackTop = plot.y + plot.h - scaleRange(positiveTotal, min, max, plot.h);
      const stackBottom = plot.y + plot.h - scaleRange(negativeTotal, min, max, plot.h);
      groups.forEach((group, gi) => {
        const value = matrix[gi][xi];
        if (value === null) return;
        const stacked = isStackedSeries();
        const start = stacked ? (value >= 0 ? positive : negative) : 0;
        const end = start + value;
        if (value >= 0) positive = end; else negative = end;
        const startY = plot.y + plot.h - scaleRange(start, min, max, plot.h);
        const endY = plot.y + plot.h - scaleRange(end, min, max, plot.h);
        const h = Math.abs(endY - startY);
        const barW = stacked ? step - gap : (step - gap) / groups.length;
        const x = plot.x + step * xi + gap / 2 + (stacked ? 0 : gi * barW) + (backgroundComparisonEnabled() ? barW * 0.22 : 0);
        const y = Math.min(startY, endY);
        const title = `${esc(group)}: ${format(value)}`;
        const segmentWidth = Math.max(1, barW * (backgroundComparisonEnabled() ? 0.56 : 1) - 2);
        out += lollipop ? `<line class="lollipop-stem" x1="${x + barW / 2}" y1="${startY}" x2="${x + barW / 2}" y2="${endY}" stroke="${colors[gi % colors.length]}" stroke-width="${lineWidth()}"/><circle class="lollipop-dot" cx="${x + barW / 2}" cy="${endY}" r="${markerRadius()}" fill="${colors[gi % colors.length]}"><title>${title}</title></circle>` : stacked ? stackedBarSegment(x, segmentWidth, stackTop, stackBottom, y, y + h, false, colors[gi % colors.length], title, positiveTotal > 0, negativeTotal < 0) : `<rect x="${x}" y="${y}" width="${segmentWidth}" height="${h}" rx="${state.style.rounded}" fill="${colors[gi % colors.length]}"><title>${title}</title></rect>`;
        if (state.chart.showLabels) {
          const labelSize = labelFontSize("valueFontSize");
          const labelText = percent ? `${format(value)} %` : format(value);
          const labelWidth = Math.max(12, labelText.length * labelSize * 0.56);
          const inside = !lollipop && (stacked ? h >= labelSize * 1.1 + 4 && segmentWidth >= labelWidth + 4 : h >= 22);
          const labelY = lollipop ? endY + (value < 0 ? 17 : -9) : inside ? y + h / 2 + (labelSize * 1.1 - 2) / 2 : Math.max(plot.y + 11, y - 4);
          const centerX = x + barW * (backgroundComparisonEnabled() ? 0.28 : 0.5);
          labels.push({ x: centerX, y: labelY, text: labelText, color: colors[gi % colors.length], inside, zero: value === 0, forceSearch: stacked, avoidOverlap: stacked, ...(inside && stacked ? { segmentBounds: { left: x, right: x + segmentWidth, top: y, bottom: y + h } } : {}), ...(!inside && stacked ? { anchorX: centerX, anchorY: (startY + endY) / 2, anchorRadius: 0 } : {}), offsets: inside ? [[0, 0]] : [[0, 0], [0, -13], [0, 13]] });
        }
      });
      const originalValues = originalMatrix.map((row) => row[xi]).filter(Number.isFinite);
      if (isStackedSeries() && state.chart.showStackTotals && originalValues.length) {
        const x = plot.x + step * (xi + 0.5);
        const y = plot.y + plot.h - scaleRange(positive, min, max, plot.h) - 7;
        labels.push({ x, y, anchorX: x, anchorY: y + 6, anchorRadius: 0, text: format(originalValues.reduce((sum, value) => sum + value, 0)), total: true, always: true, forceSearch: true, avoidOverlap: true });
      }
    });
    if (isStackedSeries()) {
      const priority = (label) => label.inside ? 0 : label.total ? 3 : label.zero ? 2 : 1;
      labels.sort((a, b) => priority(a) - priority(b) || (priority(a) === 1 ? b.anchorY - a.anchorY : 0));
    }
    return out + labelLayer(labels, labelBounds, fg);
  }

  function horizontalBars(xValues, groups, matrix, plot, min, max, colors, fg, percent) {
    const step = plot.h / Math.max(1, xValues.length);
    const lollipop = state.chart.lollipop && !state.chart.smallMultiples && !isStackedSeries();
    const labels = [];
    const bars = xValues.map((category, index) => {
      const stacked = isStackedSeries();
      const groupHeight = Math.max(1, (step - 6) / (stacked ? 1 : Math.max(1, groups.length)));
      let positive = 0;
      let negative = 0;
      const values = matrix.map((row) => row[index]).filter(Number.isFinite);
      const positiveTotal = values.reduce((sum, value) => sum + Math.max(0, value), 0);
      const negativeTotal = values.reduce((sum, value) => sum + Math.min(0, value), 0);
      const stackLeft = plot.x + scaleRange(negativeTotal, min, max, plot.w);
      const stackRight = plot.x + scaleRange(positiveTotal, min, max, plot.w);
      const categoryLabel = categoryTickVisible("X", category) ? `<text x="${plot.x - 8}" y="${plot.y + index * step + step / 2 + 4}" text-anchor="end" font-size="${labelFontSize("axisFontSize")}" fill="${fg}" opacity="0.72">${esc(shorten(category, 14))}</text>` : "";
      return categoryLabel + groups.map((group, gi) => {
        const value = matrix[gi][index];
        if (value === null) return "";
        const from = stacked ? (value >= 0 ? positive : negative) : 0;
        const to = from + value;
        if (value >= 0) positive = to; else negative = to;
        const start = plot.x + scaleRange(from, min, max, plot.w);
        const end = plot.x + scaleRange(to, min, max, plot.w);
        const y = plot.y + index * step + 3 + (stacked ? 0 : gi * groupHeight) + (backgroundComparisonEnabled() ? groupHeight * 0.22 : 0);
        if (state.chart.showLabels) labels.push({ x: stacked ? (start + end) / 2 : end + (value < 0 ? -18 : 18), y: y + groupHeight * (backgroundComparisonEnabled() ? 0.28 : 0.5) + 4, text: percent ? `${format(value)} %` : format(value), color: colors[gi % colors.length], inside: stacked, offsets: [[0, 0], [0, -12], [0, 12]] });
        const title = `${esc(category)} / ${esc(group)}: ${format(value)}${percent ? " %" : ""}`;
        const segmentHeight = Math.max(1, groupHeight * (backgroundComparisonEnabled() ? 0.56 : 1) - 2);
        return lollipop ? `<line class="lollipop-stem" x1="${start}" y1="${y + groupHeight / 2}" x2="${end}" y2="${y + groupHeight / 2}" stroke="${colors[gi % colors.length]}" stroke-width="${lineWidth()}"/><circle class="lollipop-dot" cx="${end}" cy="${y + groupHeight / 2}" r="${markerRadius()}" fill="${colors[gi % colors.length]}"><title>${title}</title></circle>` : stacked ? stackedBarSegment(y, segmentHeight, stackLeft, stackRight, Math.min(start, end), Math.max(start, end), true, colors[gi % colors.length], title, negativeTotal < 0, positiveTotal > 0) : `<rect x="${Math.min(start, end)}" y="${y}" width="${Math.abs(end - start)}" height="${segmentHeight}" rx="${state.style.rounded}" fill="${colors[gi % colors.length]}"><title>${title}</title></rect>`;
      }).join("");
    }).join("");
    return bars + labelLayer(labels, plot, fg);
  }

  function backgroundBars(xValues, values, plot, min, max, color, horizontal) {
    const step = (horizontal ? plot.h : plot.w) / Math.max(1, xValues.length);
    const gap = horizontal ? 6 : Math.min(18, step * 0.22);
    const zero = horizontal ? plot.x + scaleRange(0, min, max, plot.w) : plot.y + plot.h - scaleRange(0, min, max, plot.h);
    return values.map((value, index) => {
      if (value === null) return "";
      const end = horizontal ? plot.x + scaleRange(value, min, max, plot.w) : plot.y + plot.h - scaleRange(value, min, max, plot.h);
      const x = horizontal ? Math.min(zero, end) : plot.x + step * index + gap / 2;
      const y = horizontal ? plot.y + step * index + gap / 2 : Math.min(zero, end);
      const width = horizontal ? Math.abs(end - zero) : Math.max(1, step - gap - 2);
      const height = horizontal ? Math.max(1, step - gap - 2) : Math.abs(end - zero);
      return `<rect class="background-comparison" x="${x}" y="${y}" width="${width}" height="${height}" rx="${state.style.rounded}" fill="${color}" opacity="0.35"><title>${esc(xValues[index])} / ${esc(state.chart.backgroundColumn)}: ${format(value)}</title></rect>`;
    }).join("");
  }

  function lineChart(type, xValues, groups, matrix, plot, min, max, colors, fg, labelBounds = plot) {
    const step = plot.w / Math.max(1, xValues.length);
    const labels = [], lineSegments = [], pointsOnly = type === "line" && state.chart.linePointsOnly;
    const intervals = confidenceMatrix(xValues, groups);
    const lines = groups.map((group, gi) => {
      const points = matrix[gi].map((value, xi) => {
        if (value === null) return null;
        const x = xPosition(xValues, xi, plot);
        const y = plot.y + plot.h - scaleRange(value, min, max, plot.h);
        return [x, y, value];
      });
      const segments = [];
      points.forEach((point) => {
        if (!point) { segments.push([]); return; }
        if (!segments.length) segments.push([]);
        segments[segments.length - 1].push(point);
      });
      const paths = segments.filter((segment) => segment.length).map((segment) => state.chart.curve ? smoothLinePath(segment) : segment.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" "));
      const d = paths.join(" ");
      const zeroY = plot.y + plot.h - scaleRange(0, min, max, plot.h);
      const area = type === "area" ? segments.filter((segment) => segment.length).map((segment, i) => `<path d="${paths[i]} L${segment[segment.length - 1][0]},${zeroY} L${segment[0][0]},${zeroY} Z" fill="${colors[gi % colors.length]}" opacity="0.16"/>`).join("") : "";
      const dots = state.chart.showSymbols || pointsOnly ? points.filter(Boolean).map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="${markerRadius()}" fill="${colors[gi % colors.length]}"><title>${esc(group)}: ${format(p[2])}</title></circle>`).join("") : "";
      if (state.chart.showLabels) points.forEach((point, index) => { if (point) labels.push({ ...lineLabelCandidate(point, index, points.length, gi, groups.length), color: colors[gi % colors.length] }); });
      const band = intervals[gi] ? confidencePath(intervals[gi], xValues, plot, min, max, colors[gi % colors.length]) : "";
      if (!pointsOnly) segments.forEach((segment) => appendLabelLineSegments(lineSegments, segment));
      if (state.chart.showSymbols || pointsOnly) appendLabelMarkers(lineSegments, points);
      return `${area}${band}${pointsOnly ? "" : `<path d="${d}" fill="none" stroke="${colors[gi % colors.length]}" stroke-width="${lineWidth()}" stroke-linecap="round" stroke-linejoin="round"/>`}${dots}`;
    }).join("");
    return lines + labelLayer(labels, labelBounds, fg, lineSegments);
  }

  function stackedAreaChart(xValues, groups, layers, plot, min, max, colors, fg) {
    const labels = [];
    const markerLayers = [];
    const percent = state.chart.areaStackMode === "percent";
    const digits = Math.max(0, Math.min(6, Number(state.chart.decimalPlaces) || 0));
    const number = new Intl.NumberFormat(language() === "en" ? "en-US" : "de-DE", { minimumFractionDigits: state.chart.fixedDecimals ? digits : 0, maximumFractionDigits: digits });
    const y = (value) => plot.y + plot.h - scaleRange(value, min, max, plot.h);
    const areas = layers.map((series, gi) => {
      const points = series.map((cell, index) => cell ? { x: xPosition(xValues, index, plot), top: y(cell.top), bottom: y(cell.bottom), cell, index } : null);
      const segments = [[]];
      points.forEach((point) => { if (point) segments[segments.length - 1].push(point); else segments.push([]); });
      const color = colors[gi % colors.length];
      const isolated = new Set(segments.filter((segment) => segment.length === 1).map((segment) => segment[0].index));
      const paths = segments.filter((segment) => segment.length >= 2).map((segment) => {
        const top = segment.map((point) => [point.x, point.top]);
        const bottom = segment.slice().reverse().map((point) => [point.x, point.bottom]);
        const path = (line) => state.chart.curve ? smoothLinePath(line) : line.map((point, index) => `${index ? "L" : "M"}${point[0]},${point[1]}`).join(" ");
        return `<path class="stacked-area" d="${path(top)} ${path(bottom).replace(/^M/, "L")} Z" fill="${color}" fill-opacity="0.7" stroke="${color}" stroke-width="${lineWidth()}"/>`;
      }).join("");
      const markers = points.map((point) => {
        if (!point) return "";
        const share = point.cell.share === null ? "" : ` (${number.format(point.cell.share)} %) `;
        const title = `${xValues[point.index]} / ${groups[gi]}: ${format(point.cell.value)}${share}`;
        if (state.chart.showLabels && point.cell.value !== 0) labels.push({ x: point.x, y: (point.top + point.bottom) / 2 + 4, text: percent ? `${number.format(point.cell.share)} %` : format(point.cell.value), color, inside: true, offsets: [[0, 0], [0, -13], [0, 13]] });
        const visible = state.chart.showSymbols || isolated.has(point.index);
        return `<circle cx="${point.x}" cy="${point.top}" r="${visible ? markerRadius() : Math.max(6, markerRadius())}" fill="${color}" opacity="${visible ? 1 : 0}"><title>${esc(title)}</title></circle>`;
      }).join("");
      markerLayers.push(markers);
      return paths;
    }).join("");
    return areas + markerLayers.join("") + labelLayer(labels, plot, fg, []);
  }

  function smoothLinePath(points) {
    if (points.length < 3) return points.map((point, index) => `${index ? "L" : "M"}${point[0]},${point[1]}`).join(" ");
    let path = `M${points[0][0]},${points[0][1]}`;
    for (let index = 0; index < points.length - 1; index += 1) {
      const current = points[index];
      const next = points[index + 1];
      const controlX = (current[0] + next[0]) / 2;
      path += ` C${controlX},${current[1]} ${controlX},${next[1]} ${next[0]},${next[1]}`;
    }
    return path;
  }

  function lineLabelCandidate(point, index, pointCount, groupIndex, groupCount) {
    const verticalOffset = -9 + (groupIndex - (groupCount - 1) / 2) * 14;
    const y = point[1] + verticalOffset;
    const atStart = index === 0;
    const atEnd = index === pointCount - 1;
    const x = atStart ? point[0] + 6 : atEnd ? point[0] - 6 : point[0];
    return { x, y, anchorX: point[0], anchorY: point[1], text: format(point[2]), offsets: [[0, 0], [0, -13], [0, 13], [12, 0], [-12, 0]] };
  }

  let legendMeasureContext;
  function legendTextWidth(text, size = 12) {
    if (legendMeasureContext === undefined) {
      try { legendMeasureContext = document.createElement("canvas").getContext("2d"); } catch { legendMeasureContext = null; }
    }
    if (legendMeasureContext && typeof legendMeasureContext.measureText === "function") {
      legendMeasureContext.font = `${size}px ${fontStack()}`;
      return legendMeasureContext.measureText(String(text)).width;
    }
    return Array.from(String(text)).length * size * 0.6;
  }

  function legendAxisStart(plot, title, labels, horizontal = false) {
    const size = labelFontSize("axisFontSize");
    const titleX = horizontal ? 18 - Math.min(0, axisGap("y")) : plot.x - 42 - axisGap("y");
    const x = title ? titleX - size / 2 : plot.x - 8 - Math.max(0, ...labels.map((label) => legendTextWidth(label, size)));
    return Math.max(4, x);
  }

  function legend(groups, colors, width, height, fg, force = false, start = 22) {
    if ((!force && !state.chart.showLegend) || groups.length < (force ? 1 : 2)) return "";
    const available = Math.max(32, width - start - 22);
    const maxTextWidth = Math.max(1, available - 37);
    const entries = groups.map((group, index) => {
      const words = String(group).split(/\s+/u).filter(Boolean);
      const lines = [];
      let line = "";
      for (const word of words) {
        const parts = Array.from(word);
        if (line && legendTextWidth(`${line} ${word}`) > maxTextWidth) { lines.push(line); line = ""; }
        while (parts.length) {
          const separator = line ? " " : "";
          if (legendTextWidth(line + separator + parts.join("")) <= maxTextWidth) { line += separator + parts.join(""); break; }
          let part = "";
          while (parts.length && (!part || legendTextWidth(part + parts[0]) <= maxTextWidth)) part += parts.shift();
          lines.push(part);
        }
      }
      if (line || !lines.length) lines.push(line);
      return { index, lines, width: Math.min(available, 37 + Math.max(...lines.map((text) => legendTextWidth(text)))) };
    });
    const rows = [];
    let row = { entries: [], width: 0, height: 18 };
    entries.forEach((entry) => {
      if (row.entries.length && row.width + entry.width > available) { rows.push(row); row = { entries: [], width: 0, height: 18 }; }
      entry.x = row.width;
      row.entries.push(entry);
      row.width += entry.width;
      row.height = Math.max(row.height, entry.lines.length * 16 + 2);
    });
    rows.push(row);
    let y = 0, lastBaseline = 0;
    const items = rows.map((current) => {
      const content = current.entries.map((entry) => {
        lastBaseline = Math.max(lastBaseline, y + (entry.lines.length - 1) * 16);
        return `<rect x="${entry.x}" y="${y - 10}" width="11" height="11" fill="${colors[entry.index % colors.length]}" rx="2"/>${entry.lines.map((line, index) => `<text x="${entry.x + 17}" y="${y + index * 16}" font-size="12" fill="${fg}" opacity="0.72">${esc(line)}</text>`).join("")}`;
      }).join("");
      y += current.height;
      return content;
    }).join("");
    return `<g data-legend-extra="${lastBaseline}" transform="translate(${start} ${height - 22})">${items}</g>`;
  }

  function renderPie() {
    const data = aggregateRows({ useGroup: false }).slice(0, 10);
    const width = Number(state.style.width) || 860;
    const height = Number(state.style.height) || 440;
    const radius = Math.min(width, height) * 0.32;
    const cx = width * 0.5;
    const cy = height * 0.5;
    const total = data.reduce((sum, d) => sum + Math.max(0, d.value), 0) || 1;
    const colors = chartColors();
    const fg = state.style.dark ? "#f7f7f1" : state.style.textColor;
    let angle = -Math.PI / 2;
    const slices = data.map((d, index) => {
      const part = Math.max(0, d.value) / total;
      const next = angle + part * Math.PI * 2;
      const path = arcPath(cx, cy, radius, angle, Math.min(next, angle + Math.PI * 2 - 0.00001), state.chart.donut ? radius * 0.58 : 0);
      angle = next;
      return `<path d="${path}" fill="${colors[index % colors.length]}"><title>${esc(d.x)}: ${format(d.value)}</title></path>`;
    }).join("");
    const labels = legend(data.map((d) => `${d.x} ${format(d.value)}`), colors, width, height, fg, true);
    return `<svg viewBox="0 0 ${width} ${height}" role="img">${slices}${labels}</svg>`;
  }

  function renderSmallMultiples() {
    const logarithmic = state.chart.type === "line" && state.chart.axisScale === "log";
    const data = state.chart.type === "pie" ? (() => {
      const entries = aggregateRows();
      const xValues = unique(entries.map((entry) => entry.x));
      const groups = unique(entries.map((entry) => entry.group));
      return { xValues, groups, matrix: groups.map((group) => xValues.map((x) => {
        const found = entries.find((entry) => entry.x === x && entry.group === group);
        return found ? found.value : null;
      })) };
    })() : logarithmic || (["line", "area"].includes(state.chart.type) && state.chart.seriesLayout === "long") ? logSeriesData() : groupedData();
    const rawData = temporalData(data);
    const { xValues, groups, matrix } = state.chart.type === "pie" || (["line", "area"].includes(state.chart.type) && state.chart.xScaleMode === "date") ? rawData : categoryFilterData(rawData);
    const intervals = confidenceMatrix(xValues, groups);
    const width = Number(state.style.width) || 860;
    const columnsCount = Math.max(1, Math.min(4, Math.floor(Number(state.chart.multipleColumns) || 2), groups.length || 1));
    const rows = Math.ceil(groups.length / columnsCount);
    const panelWidth = width / columnsCount;
    const panelHeight = Math.max(190, (Number(state.style.height) || 440) / Math.max(1, rows));
    const height = Math.max(Number(state.style.height) || 440, panelHeight * rows + (state.chart.type === "pie" ? 32 : 0)) + (state.chart.type !== "pie" && axisTitle("x") ? 24 : 0);
    const colors = chartColors();
    const fg = state.style.dark ? "#f7f7f1" : state.style.textColor;
    const allValues = matrix.flat().filter((value) => value !== null && Number.isFinite(value)).concat(intervals.flat(2).filter(Number.isFinite));
    const sharedLogRange = logarithmic ? logAxisRange(allValues) : null;
    if (logarithmic && (!sharedLogRange || matrix.flat().some((value) => value !== null && (!Number.isFinite(value) || value <= 0)))) return `<div class="empty-state">${esc(t("invalidLog"))}</div>`;
    const panelLogRanges = logarithmic ? matrix.map((series) => {
      const observed = series.filter((value) => value !== null).concat((intervals[matrix.indexOf(series)] || []).flat().filter(Number.isFinite));
      return state.chart.multipleScale === "independent" && observed.length ? logAxisRange(observed) : sharedLogRange;
    }) : [];
    if (logarithmic && panelLogRanges.some((range) => !range)) return `<div class="empty-state">${esc(t("invalidLog"))}</div>`;
    const sharedMin = Math.min(0, ...allValues);
    const sharedMax = Math.max(0, ...allValues) || 1;
    if (!logarithmic && state.chart.type !== "pie" && !configuredAxisRange(sharedMin, sharedMax)) return `<div class="empty-state">${esc(t("invalidRange"))}</div>`;
    const linearRanges = matrix.map((series, index) => {
      const observed = series.filter((value) => value !== null && Number.isFinite(value)).concat((intervals[index] || []).flat().filter(Number.isFinite));
      const min = state.chart.multipleScale === "independent" ? Math.min(0, ...observed) : sharedMin;
      const max = state.chart.multipleScale === "independent" ? Math.max(0, ...observed) || 1 : sharedMax;
      return state.chart.type === "pie" ? [min, max] : configuredAxisRange(min, max);
    });
    if (!logarithmic && linearRanges.some((range) => !range)) return `<div class="empty-state">${esc(t("invalidRange"))}</div>`;
    if (state.chart.type !== "pie" && (logarithmic ? panelLogRanges : linearRanges).some((range) => configuredTicks("axisTicks", ...range, logarithmic) === null)) return `<div class="empty-state">${esc(t("invalidTicks"))}</div>`;
    const panels = groups.map((group, gi) => {
      const ox = (gi % columnsCount) * panelWidth;
      const oy = Math.floor(gi / columnsCount) * panelHeight;
      const inner = { x: 43, y: 30, w: panelWidth - 60, h: panelHeight - 65 };
      const labelHeadroom = ["line", "area"].includes(state.chart.type) ? valueLabelHeadroom(1, inner.h) : 0;
      inner.y += labelHeadroom;
      inner.h -= labelHeadroom;
      const labelBounds = { ...inner, y: inner.y - labelHeadroom, h: inner.h + labelHeadroom };
      const values = matrix[gi];
      const valid = values.filter((value) => value !== null && Number.isFinite(value)).concat((intervals[gi] || []).flat().filter(Number.isFinite));
      const autoMin = state.chart.multipleScale === "independent" ? Math.min(0, ...valid) : sharedMin;
      const autoMax = state.chart.multipleScale === "independent" ? Math.max(0, ...valid) || 1 : sharedMax;
      const [min, max] = logarithmic ? panelLogRanges[gi] : linearRanges[gi];
      let marks = "";
      if (state.chart.type === "pie") {
        const total = valid.reduce((sum, value) => sum + value, 0);
        let angle = -Math.PI / 2;
        const radius = Math.max(5, Math.min(inner.w, inner.h) * 0.38);
        const cx = panelWidth / 2;
        const cy = inner.y + inner.h / 2;
        marks = values.map((value, index) => {
          if (value === null || value <= 0 || !total) return "";
          const end = angle + value / total * Math.PI * 2;
          const path = arcPath(cx, cy, radius, angle, Math.min(end, angle + Math.PI * 2 - 0.00001), state.chart.donut ? radius * 0.55 : 0);
          angle = end;
          return `<path d="${path}" fill="${colors[index % colors.length]}"><title>${esc(xValues[index])}: ${format(value)}</title></path>`;
        }).join("");
      } else if (state.chart.type === "barHorizontal") {
        const step = inner.h / Math.max(1, xValues.length);
        const zero = inner.x + scaleRange(0, min, max, inner.w);
        marks = values.map((value, index) => {
          if (value === null) return "";
          const end = inner.x + scaleRange(value, min, max, inner.w);
          const y = inner.y + (index + 0.5) * step;
          return `${categoryTickVisible("X", xValues[index]) ? `<text x="${inner.x - 6}" y="${y + 3}" text-anchor="end" font-size="9" fill="${fg}">${esc(shorten(xValues[index], 5))}</text>` : ""}<rect x="${Math.min(zero, end)}" y="${y - step * 0.3}" width="${Math.abs(end - zero)}" height="${Math.max(1, step * 0.6)}" fill="${colors[gi % colors.length]}"><title>${esc(xValues[index])}: ${format(value)}</title></rect>`;
        }).join("");
        if (state.chart.showLabels) marks += labelLayer(values.map((value, index) => value === null ? null : ({ x: inner.x + scaleRange(value, min, max, inner.w), y: inner.y + (index + 0.5) * step, text: format(value), color: colors[gi % colors.length], offsets: [[0, 0], [0, -13], [0, 13]] })).filter(Boolean), inner, fg);
        marks = `${categoryGridForValues(inner, xValues, "horizontal")}${gridLinesRange(inner, min, max, fg, "x")}<line x1="${zero}" x2="${zero}" y1="${inner.y}" y2="${inner.y + inner.h}" stroke="${fg}" opacity="0.3"/>${marks}`;
      } else {
        const step = inner.w / Math.max(1, xValues.length);
        const labelLines = [];
        const zero = logarithmic ? inner.y + inner.h : inner.y + inner.h - scaleRange(0, min, max, inner.h);
        const points = values.map((value, index) => value === null ? null : [xPosition(xValues, index, inner), inner.y + inner.h - (logarithmic ? scaleRange(Math.log10(value), Math.log10(min), Math.log10(max), inner.h) : scaleRange(value, min, max, inner.h)), value]);
        if (state.chart.type === "bar") marks = points.map((point, index) => point ? `<rect x="${point[0] - step * 0.3}" y="${Math.min(zero, point[1])}" width="${Math.max(1, step * 0.6)}" height="${Math.abs(zero - point[1])}" fill="${colors[gi % colors.length]}"><title>${esc(xValues[index])}: ${format(point[2])}</title></rect>` : "").join("");
        else {
          const segments = [[]];
          points.forEach((point) => { if (point) segments[segments.length - 1].push(point); else segments.push([]); });
          const path = segments.filter((segment) => segment.length).map((segment) => state.chart.curve ? smoothLinePath(segment) : segment.map((point, index) => `${index ? "L" : "M"}${point[0]},${point[1]}`).join(" ")).join(" ");
          const area = state.chart.type === "area" ? segments.filter((segment) => segment.length).map((segment) => { const line = state.chart.curve ? smoothLinePath(segment) : segment.map((point, index) => `${index ? "L" : "M"}${point[0]},${point[1]}`).join(" "); return `<path d="${line} L${segment[segment.length - 1][0]},${zero} L${segment[0][0]},${zero} Z" fill="${colors[gi % colors.length]}" opacity="0.18"/>`; }).join("") : "";
          const band = intervals[gi] ? confidencePath(intervals[gi], xValues, inner, min, max, colors[gi % colors.length], logarithmic) : "";
          const pointsOnly = state.chart.type === "line" && state.chart.linePointsOnly;
          if (!pointsOnly) segments.forEach((segment) => appendLabelLineSegments(labelLines, segment));
          if (state.chart.showSymbols || pointsOnly) appendLabelMarkers(labelLines, points);
          marks = `${area}${band}${pointsOnly ? "" : `<path d="${path}" fill="none" stroke="${colors[gi % colors.length]}" stroke-width="${lineWidth()}"/>`}${points.map((point, index) => point && (state.chart.showSymbols || pointsOnly) ? `<circle cx="${point[0]}" cy="${point[1]}" r="${markerRadius()}" fill="${colors[gi % colors.length]}"><title>${esc(xValues[index])}: ${format(point[2])}</title></circle>` : "").join("")}`;
        }
        if (state.chart.showLabels) marks += labelLayer(points.filter(Boolean).map((point) => ({ x: point[0], y: point[1] - 7, ...(state.chart.type === "bar" ? {} : { anchorX: point[0], anchorY: point[1] }), text: format(point[2]), color: colors[gi % colors.length], offsets: [[0, 0], [0, -13], [0, 13]] })), labelBounds, fg, state.chart.type === "bar" ? null : labelLines);
        const stride = Math.max(1, Math.ceil(xValues.length / Math.max(1, Math.floor(inner.w / 50))));
        let lastTick = -Infinity;
        const dated = ["line", "area"].includes(state.chart.type) && state.chart.xScaleMode === "date";
        const dateRange = dated ? dateAxisRange(xValues) : null;
        const customDates = dateRange && configuredTicks("dateXTicks", ...dateRange, false, true);
        const tickValues = customDates ? customDates.map((tick) => tick.label) : xValues;
        const ticks = tickValues.map((value, index) => {
          const x = customDates ? (dateRange[0] === dateRange[1] ? inner.x + inner.w / 2 : inner.x + 12 + (dateValue(value) - dateRange[0]) / (dateRange[1] - dateRange[0]) * (inner.w - 24)) : xPosition(xValues, index, inner);
          if (customDates) return `<text x="${x}" y="${inner.y + inner.h + 16}" text-anchor="middle" font-size="9" fill="${fg}">${esc(value)}</text>`;
          if (!dated && !categoryTickVisible("X", value)) return "";
          if (dated ? x - lastTick < 64 : state.chart.categoryXTicksMode !== "custom" && index % stride) return "";
          lastTick = x;
          return `<text x="${x}" y="${inner.y + inner.h + 16}" text-anchor="middle" font-size="${dated ? 9 : 10}" fill="${fg}">${esc(dated ? value : shorten(value, 8))}</text>`;
        }).join("");
        const grid = logarithmic ? (configuredTicks("axisTicks", min, max, true) || scatterTicks(min, max, true)).map(({ ratio, value }) => {
          const y = inner.y + inner.h * (1 - ratio);
          return `${gridEnabled("horizontal") ? `<line class="grid-horizontal" x1="${inner.x}" y1="${y}" x2="${inner.x + inner.w}" y2="${y}" stroke="${fg}" opacity="0.12"/>` : ""}<text x="${inner.x - 8}" y="${y + 4}" text-anchor="end" font-size="9" fill="${fg}" opacity="0.62">${format(value)}</text>`;
        }).join("") : gridLinesRange(inner, min, max, fg, "y");
        marks = `${xCategoryGrid(inner, xValues)}${grid}<line x1="${inner.x}" x2="${inner.x + inner.w}" y1="${zero}" y2="${zero}" stroke="${fg}" opacity="0.3"/>${marks}${ticks}`;
      }
      return `<g transform="translate(${ox} ${oy})"><text x="${panelWidth / 2}" y="17" text-anchor="middle" font-size="12" font-weight="650" fill="${fg}">${esc(shorten(group, Math.max(8, Math.floor(panelWidth / 8))))}</text>${marks}</g>`;
    }).join("");
    const pieLegend = state.chart.type === "pie" ? legend(xValues, colors, width, height, fg) : "";
    const xTitle = state.chart.type !== "pie" && axisTitle("x") ? `<text x="${width / 2}" y="${height - 6}" text-anchor="middle" font-size="12" font-weight="650" fill="${fg}">${esc(axisTitle("x"))}</text>` : "";
    const yTitle = state.chart.type !== "pie" && axisTitle("y") ? `<text x="11" y="${panelHeight * rows / 2}" transform="rotate(-90 11 ${panelHeight * rows / 2})" text-anchor="middle" font-size="12" font-weight="650" fill="${fg}">${esc(axisTitle("y"))}</text>` : "";
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(state.meta.title)}">${panels}${pieLegend}${xTitle}${yTitle}</svg>`;
  }

  function renderSeatChart() {
    const sums = new Map();
    state.data.rows.forEach((row) => {
      const name = String(row[state.chart.x] ?? "");
      sums.set(name, (sums.get(name) || 0) + parseNumber(row[state.chart.y]));
    });
    let data = Array.from(sums, ([x, value]) => ({ x, value })).filter((row) => row.value > 0);
    if (state.chart.sort === "asc") data.sort((a, b) => a.value - b.value);
    if (state.chart.sort === "desc") data.sort((a, b) => b.value - a.value);
    const total = data.reduce((sum, row) => sum + row.value, 0);
    const width = Number(state.style.width) || 860;
    const height = Number(state.style.height) || 440;
    const colors = chartColors();
    const fg = state.style.dark ? "#f7f7f1" : state.style.textColor;
    const outer = Math.max(20, Math.min((width - 56) / 2, height - 90));
    const inner = outer * 0.4;
    const ringCount = Math.max(1, Math.min(30, Math.ceil(Math.sqrt(total / 4))));
    const spacing = ringCount > 1 ? (outer - inner) / (ringCount - 1) : 0;
    const radii = Array.from({ length: ringCount }, (_, index) => ringCount === 1 ? outer * 0.72 : inner + index * spacing);
    const radiusSum = radii.reduce((sum, value) => sum + value, 0);
    const counts = radii.map((value) => Math.floor(total * value / radiusSum));
    let remaining = total - counts.reduce((sum, value) => sum + value, 0);
    const remainders = radii.map((value, index) => ({ index, fraction: total * value / radiusSum - counts[index] })).sort((a, b) => b.fraction - a.fraction);
    remainders.forEach(({ index }) => { if (remaining > 0) { counts[index] += 1; remaining -= 1; } });
    const points = radii.flatMap((ringRadius, ring) => Array.from({ length: counts[ring] }, (_, index) => {
      const angle = Math.PI - (index + 0.5) * Math.PI / counts[ring];
      return { x: width / 2 + ringRadius * Math.cos(angle), y: height - 62 - ringRadius * Math.sin(angle), angle };
    })).sort((a, b) => b.angle - a.angle);
    const angularSpacing = Math.min(...radii.map((value, index) => counts[index] ? Math.PI * value / counts[index] : Infinity));
    const radius = Math.max(0.7, Math.min(7, angularSpacing * 0.37, ringCount > 1 ? spacing * 0.37 : 7));
    let position = 0;
    const dots = data.map((item, index) => Array.from({ length: item.value }, () => {
      const point = points[position++];
      return `<circle cx="${point.x}" cy="${point.y}" r="${radius}" fill="${colors[index % colors.length]}"><title>${esc(item.x)}</title></circle>`;
    }).join("")).join("");
    const legendItems = data.map((item) => `${item.x}: ${format(item.value)}`);
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(state.meta.title)}">${dots}${legend(legendItems, colors, width, height, fg)}</svg>`;
  }

  function aggregateColumnByCategory(column) {
    const values = new Map();
    state.data.rows.forEach((row, index) => {
      const category = String(row[state.chart.x] ?? `${t("row")} ${index + 1}`);
      const entry = values.get(category) || { x: category, sum: 0, count: 0 };
      const raw = row[column];
      if (String(raw ?? "").trim() !== "" && Number.isFinite(parseNumber(raw))) {
        entry.sum += state.chart.aggregate === "count" ? 1 : parseNumber(raw);
        entry.count += 1;
      }
      values.set(category, entry);
    });
    const rows = Array.from(values.values()).map((entry) => ({
      x: entry.x,
      value: entry.count === 0 ? null : state.chart.aggregate === "avg" ? entry.sum / entry.count : entry.sum
    }));
    if (state.chart.sort === "asc") rows.sort((left, right) => left.value - right.value);
    if (state.chart.sort === "desc") rows.sort((left, right) => right.value - left.value);
    return rows;
  }

  function renderDualAxis() {
    const allPrimary = aggregateColumnByCategory(state.chart.y);
    const selectedCategories = new Set(categorySlice("X", allPrimary.map((row) => row.x)));
    const primary = allPrimary.filter((row) => selectedCategories.has(row.x));
    const secondaryByCategory = new Map(aggregateColumnByCategory(state.chart.y2).map((row) => [row.x, row.value]));
    const types = dualSeriesTypes();
    const additional = (state.chart.dualExtraSeries || []).filter((entry) => entry && columns().includes(entry.column) && isNumericColumn(entry.column)).map((entry) => ({ column: entry.column, type: ["bar", "line", "area", "points"].includes(entry.type) ? entry.type : "line", axis: entry.axis === "right" ? "right" : "left", values: new Map(aggregateColumnByCategory(entry.column).map((row) => [row.x, row.value])) }));
    const width = Number(state.style.width) || 860;
    const height = Number(state.style.height) || 440;
    const xTitle = axisTitle("x");
    const yTitle = axisTitle("y");
    const y2Title = String(state.chart.y2AxisLabel || state.chart.y2 || "");
    const leftSpace = yTitle ? Math.max(0, axisGap("y")) : 0;
    const bottomSpace = xTitle ? Math.max(0, axisGap("x")) : 0;
    const rightSpace = y2Title ? Math.max(0, axisGap("y2")) : 0;
    const plot = { x: 76 + (yTitle ? 20 : 0) + leftSpace, y: 20, w: width - 152 - (yTitle ? 20 : 0) - (y2Title ? 20 : 0) - leftSpace - rightSpace, h: height - 78 - (xTitle ? 22 : 0) - bottomSpace };
    const primaryValues = primary.map((row) => row.value);
    const secondaryValues = primary.map((row) => secondaryByCategory.get(row.x) ?? null);
    const seriesConfig = [{ column: state.chart.y, type: types[0], axis: "left", values: primaryValues }, { column: state.chart.y2, type: types[1], axis: "right", values: secondaryValues }, ...additional.map((entry) => ({ ...entry, values: primary.map((row) => entry.values.get(row.x) ?? null) }))];
    const labelHeadroom = valueLabelHeadroom(seriesConfig.length, plot.h);
    plot.y += labelHeadroom; plot.h -= labelHeadroom;
    const labelBounds = { ...plot, y: plot.y - labelHeadroom, h: plot.h + labelHeadroom };
    const leftValues = seriesConfig.filter((entry) => entry.axis === "left").flatMap((entry) => entry.values).filter((value) => value !== null);
    const rightValues = seriesConfig.filter((entry) => entry.axis === "right").flatMap((entry) => entry.values).filter((value) => value !== null);
    const autoMinPrimary = Math.min(0, ...leftValues), autoMinSecondary = Math.min(0, ...rightValues);
    const leftRange = configuredAxisRange(autoMinPrimary, Math.max(0, ...leftValues) || (autoMinPrimary === 0 ? 1 : 0), "dualLeft");
    const rightRange = configuredAxisRange(autoMinSecondary, Math.max(0, ...rightValues) || (autoMinSecondary === 0 ? 1 : 0), "dualRight");
    if (!leftRange || !rightRange) return `<div class="empty-state">${esc(t("invalidRange"))}</div>`;
    const [minPrimary, maxPrimary] = leftRange, [minSecondary, maxSecondary] = rightRange;
    const leftTicks = configuredTicks("dualLeftTicks", ...leftRange), rightTicks = configuredTicks("dualRightTicks", ...rightRange);
    if (leftTicks === null || rightTicks === null) return `<div class="empty-state">${esc(t("invalidTicks"))}</div>`;
    const colors = chartColors();
    const fg = state.style.dark ? "#f7f7f1" : state.style.textColor;
    const muted = state.style.dark ? "#8d949b" : "#6b7077";
    const steps = primary.length;
    const step = plot.w / Math.max(1, steps);
    const defaultTicks = (min, max) => Array.from({ length: 5 }, (_, index) => ({ ratio: index / 4, value: min + (max - min) * index / 4 }));
    const leftTickSet = leftTicks || defaultTicks(minPrimary, maxPrimary), rightTickSet = rightTicks || defaultTicks(minSecondary, maxSecondary);
    const formatLeftTick = axisTickFormatter(leftTickSet, "left", tickMode("dualLeftTicks") !== "uniform"), formatRightTick = axisTickFormatter(rightTickSet, "right", tickMode("dualRightTicks") !== "uniform");
    const grid = leftTickSet.map(({ ratio, value }) => {
      const y = plot.y + plot.h - plot.h * ratio;
      return `${gridEnabled("horizontal") ? `<line class="grid-horizontal" x1="${plot.x}" y1="${y}" x2="${plot.x + plot.w}" y2="${y}" stroke="${fg}" opacity="0.12"/>` : ""}<text x="${plot.x - 8}" y="${y + 4}" text-anchor="end" font-size="${labelFontSize("axisFontSize")}" fill="${muted}">${esc(formatLeftTick(value))}</text>`;
    }).join("") + rightTickSet.map(({ ratio, value }) => `<text x="${plot.x + plot.w + 8}" y="${plot.y + plot.h * (1 - ratio) + 4}" font-size="${labelFontSize("axisFontSize")}" fill="${muted}">${esc(formatRightTick(value))}</text>`).join("");
    const labels = [], labelLines = [];
    const barSeries = seriesConfig.filter((entry) => entry.type === "bar");
    const layers = seriesConfig.map((entry, series) => {
      const { values, type } = entry;
      const axis = entry.axis === "left" ? 0 : 1;
      const min = axis === 0 ? minPrimary : minSecondary;
      const max = axis === 0 ? maxPrimary : maxSecondary;
      const color = colors[series % colors.length];
      const name = entry.column;
      const zeroY = plot.y + plot.h - scaleRange(0, min, max, plot.h);
      const barIndex = barSeries.indexOf(entry);
      const barWidth = step * 0.65 / Math.max(1, barSeries.length);
      const offset = type === "bar" ? (barIndex - (barSeries.length - 1) / 2) * barWidth : 0;
      const points = values.map((value, index) => value === null ? null : [plot.x + (index + 0.5) * step + offset, plot.y + plot.h - scaleRange(value, min, max, plot.h), value, index]);
      if (state.chart.showLabels) points.forEach((point) => { if (point) labels.push({ x: point[0], y: point[1] - 8, ...(type === "bar" ? {} : { anchorX: point[0], anchorY: point[1] }), text: formatDual(point[2], axis), color, offsets: [[0, 0], [0, -13], [0, 13]] }); });
      if (type === "bar") {
        return points.map((point) => point ? `<rect x="${point[0] - barWidth / 2}" y="${Math.min(zeroY, point[1])}" width="${barWidth}" height="${Math.abs(point[1] - zeroY)}" rx="${state.style.rounded}" fill="${color}" opacity="0.85"><title>${esc(primary[point[3]].x)} / ${esc(name)}: ${formatDual(point[2], axis)}</title></rect>` : "").join("");
      }
      const segments = [[]];
      points.forEach((point) => { if (point) segments[segments.length - 1].push(point); else segments.push([]); });
      const validSegments = segments.filter((segment) => segment.length);
      if (type !== "points") validSegments.forEach((segment) => appendLabelLineSegments(labelLines, segment, false));
      appendLabelMarkers(labelLines, points);
      const path = validSegments.map((segment) => segment.map((point, index) => `${index ? "L" : "M"}${point[0]},${point[1]}`).join(" ")).join(" ");
      const area = type === "area" ? validSegments.map((segment) => `<path d="${segment.map((point, index) => `${index ? "L" : "M"}${point[0]},${point[1]}`).join(" ")} L${segment[segment.length - 1][0]},${zeroY} L${segment[0][0]},${zeroY} Z" fill="${color}" opacity="0.18"/>`).join("") : "";
      const line = type === "points" ? "" : `<path d="${path}" fill="none" stroke="${color}" stroke-width="${lineWidth()}"/>`;
      const markers = points.map((point) => point ? `<circle cx="${point[0]}" cy="${point[1]}" r="${markerRadius()}" fill="${color}"><title>${esc(primary[point[3]].x)} / ${esc(name)}: ${formatDual(point[2], axis)}</title></circle>` : "").join("");
      return area + line + markers;
    });
    const categoryLabels = primary.map((row, index) => categoryTickVisible("X", row.x) ? `<text x="${plot.x + index * step + step / 2}" y="${plot.y + plot.h + 21}" text-anchor="middle" font-size="${labelFontSize("axisFontSize")}" fill="${muted}">${esc(shorten(row.x, 12))}</text>` : "").join("");
    const xAxis = `<line x1="${plot.x}" y1="${plot.y + plot.h}" x2="${plot.x + plot.w}" y2="${plot.y + plot.h}" stroke="${fg}" opacity="0.25"/>`;
    const xLabel = xTitle ? `<text x="${plot.x + plot.w / 2}" y="${height - 8 + Math.min(0, axisGap("x"))}" text-anchor="middle" font-size="${labelFontSize("axisFontSize")}" font-weight="650" fill="${fg}">${esc(xTitle)}</text>` : "";
    const leftX = 18 - Math.min(0, axisGap("y"));
    const leftLabel = yTitle ? `<text x="${leftX}" y="${plot.y + plot.h / 2}" text-anchor="middle" font-size="${labelFontSize("axisFontSize")}" font-weight="650" fill="${fg}" transform="rotate(-90 ${leftX} ${plot.y + plot.h / 2})">${esc(yTitle)}</text>` : "";
    const rightX = width - 16 + Math.min(0, axisGap("y2"));
    const rightLabel = y2Title ? `<text x="${rightX}" y="${plot.y + plot.h / 2}" text-anchor="middle" font-size="${labelFontSize("axisFontSize")}" font-weight="650" fill="${fg}" transform="rotate(90 ${rightX} ${plot.y + plot.h / 2})">${esc(y2Title)}</text>` : "";
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(state.meta.title)}">${categoryGridForValues(plot, primary.map((row) => row.x), "vertical")}${grid}${xAxis}${layers.join("")}${labelLayer(labels, labelBounds, fg, labelLines)}${categoryLabels}${xLabel}${leftLabel}${rightLabel}${legend(seriesConfig.map((entry) => entry.column), colors, width, height, fg, false, yTitle ? 18 - Math.min(0, axisGap("y")) - labelFontSize("axisFontSize") / 2 : legendAxisStart(plot, "", [formatDual(minPrimary, 0), formatDual(maxPrimary, 0)]))}</svg>`;
  }

  function dualLine(points, color, fg, label, showValues) {
    if (!points.length) return "";
    const d = points.map((point, index) => `${index ? "L" : "M"}${point[0]},${point[1]}`).join(" ");
    const labels = showValues ? points.map((point, index) => `<text x="${point[0]}" y="${Math.max(12, point[1] - 9 - (index % 2) * 12)}" text-anchor="middle" font-size="${labelFontSize("valueFontSize")}" font-weight="650" fill="${fg}">${format(point[2])}</text>`).join("") : "";
    return `<path d="${d}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${points.map((point) => `<circle cx="${point[0]}" cy="${point[1]}" r="4" fill="${color}"><title>${esc(label)}: ${format(point[2])}</title></circle>`).join("")}${labels}`;
  }

  function arcPath(cx, cy, r, start, end, inner) {
    const large = end - start > Math.PI ? 1 : 0;
    const p1 = polar(cx, cy, r, start);
    const p2 = polar(cx, cy, r, end);
    if (!inner) return `M${cx},${cy} L${p1.x},${p1.y} A${r},${r} 0 ${large} 1 ${p2.x},${p2.y} Z`;
    const q1 = polar(cx, cy, inner, end);
    const q2 = polar(cx, cy, inner, start);
    return `M${p1.x},${p1.y} A${r},${r} 0 ${large} 1 ${p2.x},${p2.y} L${q1.x},${q1.y} A${inner},${inner} 0 ${large} 0 ${q2.x},${q2.y} Z`;
  }

  function polar(cx, cy, r, angle) {
    return { x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r };
  }

  function renderDotPlot() {
    const grouped = categoryFilterData(groupedData());
    const intervals = confidenceMatrix(grouped.xValues, grouped.groups);
    const data = grouped.xValues.flatMap((x, xi) => grouped.groups.map((group, gi) => ({ x, group, value: grouped.matrix[gi][xi] }))).filter((row) => row.value !== null);
    const categories = unique(data.map((row) => row.x));
    const groups = unique(data.map((row) => row.group));
    const width = Number(state.style.width) || 860;
    const height = Number(state.style.height) || 440;
    const plot = { x: 124, y: 24, w: width - 154, h: height - 80 };
    const values = data.map((row) => row.value).concat(intervals.flat(2).filter(Number.isFinite));
    const range = configuredAxisRange(Math.min(0, ...values), Math.max(1, ...values));
    if (!range) return `<div class="empty-state">${esc(t("invalidRange"))}</div>`;
    const [min, max] = range;
    if (configuredTicks("axisTicks", min, max) === null) return `<div class="empty-state">${esc(t("invalidTicks"))}</div>`;
    const fg = state.style.dark ? "#f7f7f1" : state.style.textColor;
    const muted = state.style.dark ? "#8d949b" : "#6b7077";
    const colors = chartColors();
    const yStep = plot.h / Math.max(1, categories.length);
    const grid = gridLinesRange(plot, min, max, fg, "x");
    const labels = [];
    const points = data.map((row) => {
      const categoryIndex = categories.indexOf(row.x);
      const groupIndex = groups.indexOf(row.group);
      const groupOffset = (groupIndex - (groups.length - 1) / 2) * Math.min(12, yStep / Math.max(2, groups.length));
      const x = plot.x + scaleRange(row.value, min, max, plot.w);
      const y = plot.y + yStep * categoryIndex + yStep / 2 + groupOffset;
      if (state.chart.showLabels) labels.push({ x: x + 18, y: y + 4, text: format(row.value), color: colors[groupIndex % colors.length], offsets: [[0, 0], [0, -13], [0, 13], [14, 0]] });
      const bounds = intervals[grouped.groups.indexOf(row.group)]?.[grouped.xValues.indexOf(row.x)];
      const color = colors[groupIndex % colors.length];
      const bar = bounds ? `<g class="confidence-error-bar" stroke="${color}" stroke-width="${lineWidth()}" fill="none"><line x1="${plot.x + scaleRange(bounds[0], min, max, plot.w)}" x2="${plot.x + scaleRange(bounds[1], min, max, plot.w)}" y1="${y}" y2="${y}"/><line x1="${plot.x + scaleRange(bounds[0], min, max, plot.w)}" x2="${plot.x + scaleRange(bounds[0], min, max, plot.w)}" y1="${y - 5}" y2="${y + 5}"/><line x1="${plot.x + scaleRange(bounds[1], min, max, plot.w)}" x2="${plot.x + scaleRange(bounds[1], min, max, plot.w)}" y1="${y - 5}" y2="${y + 5}"/></g>` : "";
      return `${bar}<circle cx="${x}" cy="${y}" r="${markerRadius()}" fill="${color}"><title>${esc(row.x)} / ${esc(row.group)}: ${format(row.value)}</title></circle>`;
    }).join("");
    const categoryLabels = categories.map((category, index) => categoryTickVisible("X", category) ? `<text x="${plot.x - 10}" y="${plot.y + yStep * index + yStep / 2 + 4}" text-anchor="end" font-size="${labelFontSize("axisFontSize")}" fill="${muted}">${esc(shorten(category, 18))}</text>` : "").join("");
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(state.meta.title)}">
      ${categoryGridForValues(plot, categories, "horizontal")}${grid}<line x1="${plot.x}" y1="${plot.y + plot.h}" x2="${plot.x + plot.w}" y2="${plot.y + plot.h}" stroke="${fg}" opacity="0.25"/>
      ${categoryLabels}${points}${labelLayer(labels, plot, fg)}${legend(groups, colors, width, height, fg, false, legendAxisStart(plot, "", categories.map((value) => shorten(value, 18))))}
    </svg>`;
  }

  function comparisonRows() {
    const { x, y, y2, aggregate, sort } = state.chart;
    const entries = new Map();
    state.data.rows.forEach((row, index) => {
      const startRaw = row[y];
      const endRaw = row[y2];
      if (String(startRaw ?? "").trim() === "" || String(endRaw ?? "").trim() === "") return;
      const start = parseNumber(startRaw);
      const end = parseNumber(endRaw);
      if (!Number.isFinite(start) || !Number.isFinite(end)) return;
      const name = String(row[x] ?? `${t("row")} ${index + 1}`);
      const item = entries.get(name) || { name, start: 0, end: 0, count: 0 };
      item.start += start;
      item.end += end;
      item.count += 1;
      entries.set(name, item);
    });
    const result = Array.from(entries.values()).map((item) => ({ ...item, start: aggregate === "avg" ? item.start / item.count : item.start, end: aggregate === "avg" ? item.end / item.count : item.end }));
    if (sort === "asc") result.sort((a, b) => a.end - b.end);
    if (sort === "desc") result.sort((a, b) => b.end - a.end);
    return result;
  }

  function renderComparisonChart() {
    const allRows = comparisonRows();
    const selectedCategories = new Set(categorySlice("X", allRows.map((row) => row.name)));
    const rows = allRows.filter((row) => selectedCategories.has(row.name));
    const width = Number(state.style.width) || 860;
    const height = Math.max(Number(state.style.height) || 440, 90 + rows.length * 38);
    const xTitle = axisTitle("x"), yTitle = axisTitle("y");
    const leftSpace = xTitle ? Math.max(0, axisGap("y")) : 0;
    const bottomSpace = yTitle ? Math.max(0, axisGap("x")) : 0;
    const plot = { x: 140 + leftSpace, y: 28, w: Math.max(50, width - 190 - leftSpace), h: height - 90 - bottomSpace };
    const values = rows.flatMap((row) => [row.start, row.end]);
    const autoMin = Math.min(0, ...values), autoMax = Math.max(0, ...values);
    const range = configuredAxisRange(autoMin, autoMax === autoMin ? autoMax + 1 : autoMax);
    if (!range) return `<div class="empty-state">${esc(t("invalidRange"))}</div>`;
    const [min, max] = range;
    if (configuredTicks("axisTicks", min, max) === null) return `<div class="empty-state">${esc(t("invalidTicks"))}</div>`;
    const colors = chartColors();
    const fg = state.style.dark ? "#f7f7f1" : state.style.textColor;
    const grid = gridLinesRange(plot, min, max, fg, "x");
    const x = (value) => plot.x + scaleRange(value, min, max, plot.w);
    const zero = x(0);
    const step = plot.h / Math.max(1, rows.length);
    const labels = [];
    const body = rows.map((row, index) => {
      const start = x(row.start);
      const end = x(row.end);
      const cy = plot.y + (index + 0.5) * step;
      let mark = "";
      if (state.chart.type === "bullet") {
        mark = `<rect x="${Math.min(zero, start)}" y="${cy - 7}" width="${Math.abs(start - zero)}" height="14" fill="${colors[0]}"/><line x1="${end}" x2="${end}" y1="${cy - 12}" y2="${cy + 12}" stroke="${colors[1 % colors.length]}" stroke-width="3"/>`;
      } else if (state.chart.type === "arrow") {
        const direction = end >= start ? 1 : -1;
        const arrowLength = Math.min(8, Math.abs(end - start));
        mark = `<line x1="${start}" x2="${end}" y1="${cy}" y2="${cy}" stroke="${colors[0]}" stroke-width="${lineWidth()}"/><path d="M${end},${cy} l${-direction * arrowLength},-5 v10 Z" fill="${colors[0]}"/><circle cx="${start}" cy="${cy}" r="${markerRadius()}" fill="${colors[0]}"/>`;
      } else {
        mark = `<line x1="${start}" x2="${end}" y1="${cy}" y2="${cy}" stroke="${colors[0]}" stroke-width="${lineWidth()}"/><circle cx="${start}" cy="${cy}" r="${markerRadius()}" fill="${colors[0]}"/><circle cx="${end}" cy="${cy}" r="${markerRadius()}" fill="${colors[1 % colors.length]}"/>`;
      }
      if (state.chart.showLabels) {
        const diff = row.end - row.start;
        const display = state.chart.comparisonLabels === "difference" ? format(diff) : state.chart.comparisonLabels === "percent" ? (row.start === 0 ? "–" : `${format(diff / Math.abs(row.start) * 100)} %`) : `${format(row.start)} / ${format(row.end)}`;
        labels.push({ x: (start + end) / 2, y: cy - 10, text: display, color: colors[0], offsets: [[0, 0], [0, -13], [0, 13]] });
      }
      return `<g><title>${esc(row.name)}: ${esc(state.chart.y)} ${format(row.start)}; ${esc(state.chart.y2)} ${format(row.end)}</title>${categoryTickVisible("X", row.name) ? `<text x="${plot.x - 10}" y="${cy + 4}" text-anchor="end" font-size="${labelFontSize("axisFontSize")}" fill="${fg}">${esc(shorten(row.name, 20))}</text>` : ""}${mark}</g>`;
    }).join("");
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(state.meta.title)}">${categoryGridForValues(plot, rows.map((row) => row.name), "horizontal")}${grid}<line x1="${zero}" x2="${zero}" y1="${plot.y}" y2="${plot.y + plot.h}" stroke="${fg}" opacity="0.35"/>${body}${labelLayer(labels, plot, fg)}${horizontalAxisTitles(plot, fg, xTitle, yTitle)}</svg>`;
  }

  function renderWaterfall() {
    const data = aggregateRows({ useGroup: false }).slice(0, 24);
    const width = Number(state.style.width) || 860;
    const height = Number(state.style.height) || 440;
    const plot = { x: 72, y: 20, w: width - 102, h: height - 78 };
    const fg = state.style.dark ? "#f7f7f1" : state.style.textColor;
    const muted = state.style.dark ? "#8d949b" : "#6b7077";
    const colors = chartColors();
    let cumulative = 0;
    const steps = data.map((row) => {
      const start = cumulative;
      cumulative += row.value;
      return { ...row, start, end: cumulative };
    });
    const total = cumulative;
    const allItems = state.chart.waterfallTotal ? [...steps, { x: t("waterfallTotal"), value: total, start: 0, end: total, total: true }] : steps;
    const selectedCategories = new Set(categorySlice("X", allItems.map((item) => item.x)));
    const items = allItems.filter((item) => selectedCategories.has(item.x));
    const allValues = [0, ...items.flatMap((step) => [step.start, step.end])];
    const range = configuredAxisRange(Math.min(...allValues), Math.max(1, ...allValues));
    if (!range) return `<div class="empty-state">${esc(t("invalidRange"))}</div>`;
    const [min, max] = range;
    if (configuredTicks("axisTicks", min, max) === null) return `<div class="empty-state">${esc(t("invalidTicks"))}</div>`;
    const stepWidth = plot.w / Math.max(1, items.length);
    const barWidth = Math.max(4, stepWidth * 0.66);
    const grid = gridLinesRange(plot, min, max, fg, "y");
    const labels = [];
    const bars = items.map((step, index) => {
      const x = plot.x + index * stepWidth + (stepWidth - barWidth) / 2;
      const startY = plot.y + plot.h - scaleRange(step.start, min, max, plot.h);
      const endY = plot.y + plot.h - scaleRange(step.end, min, max, plot.h);
      const y = Math.min(startY, endY);
      const h = Math.max(1, Math.abs(endY - startY));
      const fill = step.total ? colors[0] : step.value >= 0 ? colors[3 % colors.length] : colors[1 % colors.length];
      const labelY = step.value >= 0 ? y - 5 : y + h + 13;
      if (state.chart.showLabels) labels.push({ x: x + barWidth / 2, y: Math.max(plot.y + 11, Math.min(plot.y + plot.h - 3, labelY)), text: format(step.total ? step.end : step.value), color: fill, offsets: [[0, 0], [0, -13], [0, 13]] });
      const connector = !step.total && index < items.length - 1 && !items[index + 1].total ? `<line x1="${x + barWidth}" y1="${endY}" x2="${plot.x + (index + 1) * stepWidth + (stepWidth - barWidth) / 2}" y2="${endY}" stroke="${muted}" stroke-dasharray="3 3" opacity="0.65"/>` : "";
      return `${connector}<rect x="${x}" y="${y}" width="${barWidth}" height="${h}" rx="${state.style.rounded}" fill="${fill}"><title>${esc(step.x)}: ${format(step.total ? step.end : step.value)}</title></rect>${categoryTickVisible("X", step.x) ? `<text x="${x + barWidth / 2}" y="${plot.y + plot.h + 20}" text-anchor="middle" font-size="${labelFontSize("axisFontSize")}" fill="${muted}">${esc(shorten(step.x, 12))}</text>` : ""}`;
    }).join("");
    const zeroY = plot.y + plot.h - scaleRange(0, min, max, plot.h);
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(state.meta.title)}">
      ${categoryGridForValues(plot, items.map((item) => item.x), "vertical")}${grid}<line x1="${plot.x}" y1="${zeroY}" x2="${plot.x + plot.w}" y2="${zeroY}" stroke="${fg}" opacity="0.32"/>${bars}${labelLayer(labels, plot, fg)}
    </svg>`;
  }

  function scaleRange(value, min, max, size) {
    if (max === min) return size / 2;
    return (value - min) / (max - min) * size;
  }

  function gridLinesRange(plot, min, max, fg, direction, percent = false) {
    let out = "";
    const values = configuredTicks("axisTicks", min, max) || Array.from({ length: 5 }, (_, index) => ({ value: min + (max - min) * index / 4 }));
    const formatTick = axisTickFormatter(values, percent ? "percent" : "number", tickMode("axisTicks") !== "uniform");
    for (const { value } of values) {
      const tick = esc(formatTick(value));
      if (direction === "x") {
        const x = plot.x + scaleRange(value, min, max, plot.w);
        out += `${gridEnabled("vertical") ? `<line class="grid-vertical" x1="${x}" y1="${plot.y}" x2="${x}" y2="${plot.y + plot.h}" stroke="${fg}" opacity="0.12"/>` : ""}<text x="${x}" y="${plot.y + plot.h + 18}" text-anchor="middle" font-size="${labelFontSize("axisFontSize")}" fill="${fg}" opacity="0.62">${tick}</text>`;
      } else {
        const y = plot.y + plot.h - scaleRange(value, min, max, plot.h);
        out += `${gridEnabled("horizontal") ? `<line class="grid-horizontal" x1="${plot.x}" y1="${y}" x2="${plot.x + plot.w}" y2="${y}" stroke="${fg}" opacity="0.12"/>` : ""}<text x="${plot.x - 8}" y="${y + 4}" text-anchor="end" font-size="${labelFontSize("axisFontSize")}" fill="${fg}" opacity="0.62">${tick}</text>`;
      }
    }
    return out;
  }

  function scatterRows() {
    const groupColumn = columns().includes(state.chart.scatterGroup) ? state.chart.scatterGroup : "";
    const sizeColumn = columns().includes(state.chart.scatterSize) ? state.chart.scatterSize : "";
    return state.data.rows.map((row) => {
      const rawX = row[state.chart.x], rawY = row[state.chart.y], rawSize = sizeColumn ? row[sizeColumn] : "";
      if (String(rawX ?? "").trim() === "" || String(rawY ?? "").trim() === "") return null;
      const x = parseNumber(rawX), y = parseNumber(rawY);
      if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
      const size = String(rawSize ?? "").trim() === "" ? null : parseNumber(rawSize);
      const rawGroup = groupColumn ? row[groupColumn] : "";
      return { x, y, lower: confidenceEnabled() ? parseNumber(row[state.chart.confidenceLower]) : null, upper: confidenceEnabled() ? parseNumber(row[state.chart.confidenceUpper]) : null, size: Number.isFinite(size) ? size : null, group: groupColumn ? String(rawGroup ?? "").trim() || t("noGroup") : "", label: String(row[state.chart.label] ?? "") };
    }).filter(Boolean);
  }

  function scatterYValues(rows) {
    return rows.flatMap((row) => confidenceEnabled() ? [row.y, row.lower, row.upper] : [row.y]);
  }

  function scatterRegressions(rows) {
    const grouped = state.chart.scatterTrend === "groups" && state.chart.scatterGroup;
    const groups = grouped ? unique(rows.map((row) => row.group)) : [""];
    return groups.map((group) => {
      const points = grouped ? rows.filter((row) => row.group === group) : rows;
      if (points.length < 2) return null;
      const minX = Math.min(...points.map((point) => point.x));
      const maxX = Math.max(...points.map((point) => point.x));
      if (minX === maxX) return null;
      const meanX = points.reduce((sum, point) => sum + point.x / points.length, 0);
      const meanY = points.reduce((sum, point) => sum + point.y / points.length, 0);
      const xx = points.reduce((sum, point) => sum + (point.x - meanX) ** 2, 0);
      const xy = points.reduce((sum, point) => sum + (point.x - meanX) * (point.y - meanY), 0);
      const yy = points.reduce((sum, point) => sum + (point.y - meanY) ** 2, 0);
      if (!Number.isFinite(xx) || !Number.isFinite(xy) || xx <= 0) return null;
      const slope = xy / xx;
      const r2 = yy > 0 && Number.isFinite(yy) ? Math.min(1, (xy / Math.sqrt(xx) / Math.sqrt(yy)) ** 2) : null;
      return Number.isFinite(slope) ? { group, count: points.length, meanX, meanY, slope, minX, maxX, r2 } : null;
    }).filter(Boolean);
  }

  function scatterAxisRange(values, axis) {
    const logarithmic = state.chart[`scatter${axis}Scale`] === "log";
    if (!values.length || values.some((value) => !Number.isFinite(value) || (logarithmic && value <= 0))) return null;
    const actualMin = Math.min(...values), actualMax = Math.max(...values);
    const transform = logarithmic ? Math.log10 : (value) => value;
    const inverse = logarithmic ? (value) => 10 ** value : (value) => value;
    const low = transform(actualMin), high = transform(actualMax);
    const padding = low === high ? (logarithmic ? 0.5 : Math.abs(low) * 0.05 || 1) : (high - low) * (axis === "X" ? 0.05 : 0.08);
    const rawMin = String(state.chart[`scatter${axis}Min`] ?? "").trim();
    const rawMax = String(state.chart[`scatter${axis}Max`] ?? "").trim();
    const min = rawMin === "" ? inverse(low - padding) : parseNumber(rawMin);
    const max = rawMax === "" ? inverse(high + padding) : parseNumber(rawMax);
    return Number.isFinite(min) && Number.isFinite(max) && min < max && min <= actualMin && max >= actualMax && (!logarithmic || min > 0) ? [min, max] : null;
  }

  function scatterTick(value) {
    const digits = Math.max(0, Math.min(6, Number(state.chart.decimalPlaces) || 0));
    if (!state.chart.fixedDecimals && value !== 0 && Math.abs(value) < 0.5 * (10 ** -digits)) {
      const clean = (text) => String(text ?? "").replace(/[<>&"']/g, "").slice(0, 24);
      return `${clean(state.chart.valuePrefix)}${value.toExponential(2)}${clean(state.chart.valueSuffix)}`;
    }
    return format(value);
  }

  function scatterTicks(min, max, logarithmic) {
    const low = logarithmic ? Math.log10(min) : min, high = logarithmic ? Math.log10(max) : max;
    if (logarithmic) {
      const first = Math.ceil(low), last = Math.floor(high);
      if (last > first) {
        const step = Math.max(1, Math.ceil((last - first) / 5));
        const exponents = [];
        for (let exponent = first; exponent <= last; exponent += step) exponents.push(exponent);
        if (exponents[exponents.length - 1] !== last) exponents.push(last);
        return exponents.map((exponent) => ({ value: 10 ** exponent, ratio: (exponent - low) / (high - low) }));
      }
    }
    return Array.from({ length: 5 }, (_, i) => {
      const ratio = i / 4, transformed = low + ratio * (high - low);
      return { ratio, value: logarithmic ? 10 ** transformed : transformed };
    });
  }

  function renderScatter() {
    const width = Number(state.style.width) || 860;
    const height = Number(state.style.height) || 440;
    const rows = scatterRows();
    const [minX, maxX] = scatterAxisRange(rows.map((row) => row.x), "X");
    const [minY, maxY] = scatterAxisRange(scatterYValues(rows), "Y");
    const logX = state.chart.scatterXScale === "log", logY = state.chart.scatterYScale === "log";
    const tx = logX ? Math.log10 : (value) => value, ty = logY ? Math.log10 : (value) => value;
    const groups = unique(rows.map((row) => row.group));
    const showLegend = Boolean(state.chart.scatterGroup && state.chart.showLegend && groups.length > 1);
    const xAxisTitle = axisTitle("x"), yAxisTitle = axisTitle("y");
    const leftSpace = yAxisTitle ? Math.max(0, axisGap("y")) : 0;
    const bottomSpace = xAxisTitle ? Math.max(0, axisGap("x")) : 0;
    const plot = { x: 82 + leftSpace, y: 26, w: width - 122 - leftSpace, h: height - 108 - (showLegend ? 34 : 0) - bottomSpace };
    const labelHeadroom = valueLabelHeadroom(groups.length || 1, plot.h);
    plot.y += labelHeadroom; plot.h -= labelHeadroom;
    const labelBounds = { ...plot, y: plot.y - labelHeadroom, h: plot.h + labelHeadroom };
    const maxSize = Math.max(0, ...rows.map((row) => row.size ?? 0));
    const colors = chartColors();
    const fg = state.style.dark ? "#f7f7f1" : state.style.textColor;
    const labels = [], labelLines = [];
    const trends = state.chart.scatterTrend === "none" ? "" : scatterRegressions(rows).map((line) => {
      const predict = (x) => line.meanY + line.slope * (x - line.meanX);
      let left = line.minX, right = line.maxX;
      if (line.slope) {
        const crossings = [(minY - line.meanY) / line.slope + line.meanX, (maxY - line.meanY) / line.slope + line.meanX].sort((a, b) => a - b);
        left = Math.max(left, crossings[0]);
        right = Math.min(right, crossings[1]);
      }
      if (left > right) return "";
      const x1 = plot.x + scaleRange(left, minX, maxX, plot.w), x2 = plot.x + scaleRange(right, minX, maxX, plot.w);
      const y1 = plot.y + plot.h - scaleRange(predict(left), minY, maxY, plot.h), y2 = plot.y + plot.h - scaleRange(predict(right), minY, maxY, plot.h);
      labelLines.push([[x1, y1], [x2, y2]]);
      const color = state.chart.scatterTrend === "groups" && state.chart.scatterGroup ? colors[groups.indexOf(line.group) % colors.length] : fg;
      const slopeText = new Intl.NumberFormat(language() === "en" ? "en-US" : "de-DE", { maximumSignificantDigits: 4 }).format(line.slope);
      const title = `${t("trendLabel")}${line.group ? ` (${line.group})` : ""}; n=${line.count}; ${t("trendSlope")}: ${slopeText}${line.r2 === null ? "" : `; R²=${line.r2.toFixed(3)}`}`;
      return `<line class="scatter-trend" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${lineWidth()}" stroke-dasharray="6 4"><title>${esc(title)}</title></line>`;
    }).join("");
    const points = rows.map((row) => {
      const x = plot.x + scaleRange(tx(row.x), tx(minX), tx(maxX), plot.w);
      const y = plot.y + plot.h - scaleRange(ty(row.y), ty(minY), ty(maxY), plot.h);
      const radius = (row.size === null || !state.chart.scatterSize ? 5 : Math.max(2, maxSize ? Math.sqrt(row.size / maxSize) * 18 : 0)) * markerRadius() / 4;
      labelLines.push([[x - radius - 2, y], [x + radius + 2, y]], [[x, y - radius - 2], [x, y + radius + 2]]);
      if (state.chart.showLabels) labels.push({ x: x + 12, y: y - radius - 4, anchorX: x, anchorY: y, anchorRadius: radius, text: format(row.y), color: colors[groups.indexOf(row.group) % colors.length], offsets: [[0, 0], [-24, 0], [0, 15], [0, -15], [20, 12]] });
      const description = `${row.label ? `${row.label}: ` : ""}${format(row.x)} / ${format(row.y)}${row.group ? ` (${row.group})` : ""}${row.size !== null ? `, ${format(row.size)}` : ""}`;
      const color = colors[groups.indexOf(row.group) % colors.length];
      const bar = confidenceEnabled() ? confidenceErrorBar(x, plot.y + plot.h - scaleRange(ty(row.lower), ty(minY), ty(maxY), plot.h), plot.y + plot.h - scaleRange(ty(row.upper), ty(minY), ty(maxY), plot.h), color) : "";
      return `${bar}<circle cx="${x}" cy="${y}" r="${radius}" fill="${color}" opacity="0.78"><title>${esc(description)}</title></circle>`;
    }).join("");
    const xTickSet = configuredTicks("scatterXTicks", minX, maxX, logX) || scatterTicks(minX, maxX, logX), yTickSet = configuredTicks("scatterYTicks", minY, maxY, logY) || scatterTicks(minY, maxY, logY);
    const formatXTick = axisTickFormatter(xTickSet, "number", tickMode("scatterXTicks") !== "uniform"), formatYTick = axisTickFormatter(yTickSet, "number", tickMode("scatterYTicks") !== "uniform");
    const xTicks = xTickSet.map(({ ratio, value }) => {
      const x = plot.x + ratio * plot.w;
      return `${gridEnabled("vertical") ? `<line class="grid-vertical" x1="${x}" y1="${plot.y}" x2="${x}" y2="${plot.y + plot.h}" stroke="${fg}" opacity="0.12"/>` : ""}<text x="${x}" y="${plot.y + plot.h + 18}" text-anchor="middle" font-size="${labelFontSize("axisFontSize")}" fill="${fg}">${esc(formatXTick(value))}</text>`;
    }).join("");
    const yTicks = yTickSet.map(({ ratio, value }) => {
      const y = plot.y + plot.h * (1 - ratio);
      return `${gridEnabled("horizontal") ? `<line class="grid-horizontal" x1="${plot.x}" y1="${y}" x2="${plot.x + plot.w}" y2="${y}" stroke="${fg}" opacity="0.12"/>` : ""}<text x="${plot.x - 8}" y="${y + 4}" text-anchor="end" font-size="${labelFontSize("axisFontSize")}" fill="${fg}">${esc(formatYTick(value))}</text>`;
    }).join("");
    return `<svg viewBox="0 0 ${width} ${height}" role="img">
      ${xTicks}${yTicks}<line x1="${plot.x}" y1="${plot.y + plot.h}" x2="${plot.x + plot.w}" y2="${plot.y + plot.h}" stroke="${fg}" opacity="0.25"/>
      <line x1="${plot.x}" y1="${plot.y}" x2="${plot.x}" y2="${plot.y + plot.h}" stroke="${fg}" opacity="0.25"/>
      ${xAxisTitle ? `<text x="${plot.x + plot.w / 2}" y="${plot.y + plot.h + 42 + axisGap("x")}" text-anchor="middle" font-size="${labelFontSize("axisFontSize")}" font-weight="650" fill="${fg}">${esc(xAxisTitle)}</text>` : ""}
      ${yAxisTitle ? `<text x="${18 - Math.min(0, axisGap("y"))}" y="${plot.y + plot.h / 2}" text-anchor="middle" font-size="${labelFontSize("axisFontSize")}" font-weight="650" fill="${fg}" transform="rotate(-90 ${18 - Math.min(0, axisGap("y"))} ${plot.y + plot.h / 2})">${esc(yAxisTitle)}</text>` : ""}
      ${trends}${points}${labelLayer(labels, labelBounds, fg, labelLines)}${showLegend ? legend(groups, colors, width, height, fg, false, yAxisTitle ? 18 - Math.min(0, axisGap("y")) - labelFontSize("axisFontSize") / 2 : legendAxisStart(plot, "", [scatterTick(minY), scatterTick(maxY)])) : ""}
    </svg>`;
  }

  function validHeatmapStops() {
    const stops = state.chart.heatmapStops;
    return Array.isArray(stops) && stops.length >= 2 && stops.length <= 8 && Number.isFinite(Number(stops[stops.length - 1].value) - Number(stops[0].value)) && stops.every((stop, index) => {
      const value = String(stop.value ?? "").trim();
      return value !== "" && Number.isFinite(Number(value)) && /^#[0-9a-f]{6}$/i.test(stop.color) && (!index || Number(value) > Number(stops[index - 1].value));
    });
  }

  function interpolateHeatmapColor(start, end, ratio) {
    return "#" + [1, 3, 5].map((offset) => {
      const a = parseInt(start.slice(offset, offset + 2), 16), b = parseInt(end.slice(offset, offset + 2), 16);
      return Math.round(a + (b - a) * ratio).toString(16).padStart(2, "0");
    }).join("");
  }

  function heatmapColor(value) {
    const stops = state.chart.heatmapStops;
    if (value <= Number(stops[0].value)) return stops[0].color;
    for (let index = 1; index < stops.length; index += 1) {
      const lower = stops[index - 1], upper = stops[index];
      if (value < Number(upper.value)) return state.chart.heatmapInterpolation === "steps" ? lower.color : interpolateHeatmapColor(lower.color, upper.color, (value - Number(lower.value)) / (Number(upper.value) - Number(lower.value)));
    }
    return stops[stops.length - 1].color;
  }

  function heatmapTextColor(color) {
    const channels = [1, 3, 5].map((offset) => parseInt(color.slice(offset, offset + 2), 16) / 255).map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722 > 0.179 ? "#151515" : "#ffffff";
  }

  function heatmapBarIndex() {
    const data = heatmapBarData(), names = data.columns;
    const x = state.chart.heatmapBarX || names[0], value = state.chart.heatmapBarValue || names[1], n = state.chart.heatmapBarN;
    const panel = state.chart.type === "heatmap" && state.chart.smallMultiples ? state.chart.heatmapBarPanel : "";
    if (data.invalid || !data.rows.length || !names.includes(x) || !names.includes(value) || x === value || (n && !names.includes(n)) || (panel && !names.includes(panel))) return null;
    const entries = new Map();
    for (const row of data.rows) {
      const category = String(row[x] ?? "").trim(), group = panel ? String(row[panel] ?? "").trim() : "";
      const raw = String(row[value] ?? "").trim();
      if (!category || (panel && !group)) return null;
      const key = JSON.stringify([group, category]);
      if (entries.has(key)) return null;
      const parsed = raw && !/^#+$/.test(raw) ? parseNumber(raw) : null;
      if (parsed !== null && !Number.isFinite(parsed)) return null;
      entries.set(key, { value: parsed, n: n ? String(row[n] ?? "").trim() : "" });
    }
    return { entries, panel: Boolean(panel) };
  }

  function heatmapBarOverlay(index, xValues, groups, panel, left, top, cellW, fg) {
    if (!index) return "";
    const lookup = (group, x) => index.entries.get(JSON.stringify([index.panel ? group : "", String(x)]));
    const values = groups.flatMap((group) => xValues.map((x) => lookup(group, x)?.value)).filter(Number.isFinite);
    const min = Math.min(0, ...values), max = Math.max(0, ...values), span = max - min || 1;
    const plotY = top + 32, plotHeight = 62, zero = plotY + max / span * plotHeight;
    const color = /^#[0-9a-f]{6}$/i.test(chartColors()[0]) ? chartColors()[0] : "#1b73e8";
    const size = labelFontSize("valueFontSize");
    return `<line x1="${left}" x2="${left + xValues.length * cellW}" y1="${zero}" y2="${zero}" stroke="${fg}" stroke-opacity="0.25"/>` + xValues.map((x, i) => {
      const item = lookup(panel, x); if (!item) return "";
      const center = left + (i + 0.5) * cellW, text = item.value === null ? "" : format(item.value), nText = item.n ? `n=${item.n}` : "";
      const font = (value) => Math.max(2, Math.min(size, (cellW - 4) / Math.max(1, value.length * 0.6)));
      const labels = `${text ? `<text class="heatmap-bar-value" x="${center}" y="${top + 12}" text-anchor="middle" font-size="${font(text)}" fill="${fg}">${esc(text)}</text>` : ""}${nText ? `<text class="heatmap-bar-n" x="${center}" y="${top + 27}" text-anchor="middle" font-size="${font(nText)}" fill="${fg}">${esc(nText)}</text>` : ""}`;
      if (item.value === null) return labels;
      const end = plotY + (max - item.value) / span * plotHeight;
      return `${labels}<rect class="heatmap-bar" x="${center - cellW * 0.3}" y="${Math.min(zero, end)}" width="${cellW * 0.6}" height="${Math.abs(zero - end)}" fill="${color}"><title>${esc(x)}: ${esc(text)}${nText ? ` (${esc(nText)})` : ""}</title></rect>`;
    }).join("");
  }

  function heatmapHatch(value, x, y, width, height) {
    const op = state.chart.heatmapHatchCondition, threshold = parseNumber(state.chart.heatmapHatchThreshold);
    if (!Number.isFinite(value) || !Number.isFinite(threshold) || !({ "<": value < threshold, "<=": value <= threshold, ">": value > threshold, ">=": value >= threshold, "=": value === threshold })[op]) return "";
    const spacing = Math.max(3, Math.min(30, Number(state.chart.heatmapHatchSpacing) || 8));
    const lineWidth = Math.max(0.3, Math.min(5, Number(state.chart.heatmapHatchWidth) || 1));
    const color = /^#[0-9a-f]{6}$/i.test(state.chart.heatmapHatchColor) ? state.chart.heatmapHatchColor : "#151515";
    let path = "";
    for (let offset = -height; offset <= width; offset += spacing) {
      const a = Math.max(0, offset), b = Math.min(width, offset + height);
      if (b <= a) continue;
      const ay = height - (a - offset), by = height - (b - offset);
      path += `M${x + a},${y + (state.chart.heatmapHatchDirection === "backward" ? height - ay : ay)} L${x + b},${y + (state.chart.heatmapHatchDirection === "backward" ? height - by : by)} `;
    }
    return `<path class="heatmap-hatch" d="${path}" fill="none" stroke="${color}" stroke-opacity="0.65" stroke-width="${lineWidth}"/>`;
  }

  function heatmapAxisValues(values) {
    if (!state.chart.fixedDecimals || values.some((value) => String(value).trim() === "" || !Number.isFinite(parseNumber(value)))) return values;
    const digits = Math.max(0, Math.min(6, Number(state.chart.decimalPlaces) || 0));
    const number = new Intl.NumberFormat(language() === "en" ? "en-US" : "de-DE", { minimumFractionDigits: digits, maximumFractionDigits: digits });
    const formatted = values.map((value) => number.format(parseNumber(value)));
    return new Set(formatted).size === new Set(values).size ? formatted : values;
  }

  function matrixDataProblem() {
    const { matrixRow, matrixColumn, matrixColor, matrixText, matrixColorMode } = state.chart;
    if (![matrixRow, matrixColumn, matrixColor].every((column) => column && columns().includes(column)) || (matrixText && !columns().includes(matrixText))) return t("matrixInvalid");
    const seen = new Set();
    for (const row of state.data.rows) {
      const rowName = String(row[matrixRow] ?? "").trim(), columnName = String(row[matrixColumn] ?? "").trim();
      if (!rowName || !columnName) return t("matrixInvalid");
      const key = JSON.stringify([rowName, columnName]);
      if (seen.has(key)) return t("matrixDuplicate");
      seen.add(key);
      const color = String(row[matrixColor] ?? "").trim();
      if (color && ((matrixColorMode === "numeric" && !Number.isFinite(parseNumber(color))) || (matrixColorMode === "direct" && !/^#[0-9a-f]{6}$/i.test(color)))) return t("matrixInvalidColor");
    }
    return "";
  }

  function renderMatrixHeatmap() {
    const { matrixRow, matrixColumn, matrixColor, matrixText, matrixColorMode } = state.chart;
    const axes = matrixAxisValues();
    const rowNames = categorySlice("Y", axes.Y), columnNames = categorySlice("X", axes.X);
    const entries = new Map(state.data.rows.map((row) => [JSON.stringify([String(row[matrixRow]).trim(), String(row[matrixColumn]).trim()]), row]));
    const numericValues = state.data.rows.map((row) => String(row[matrixColor] ?? "").trim()).filter(Boolean).map(parseNumber).filter(Number.isFinite);
    const minimum = Math.min(...numericValues), maximum = Math.max(...numericValues);
    const categories = matrixCategories(), categoryColors = categories.map(matrixCategoryColor);
    const font = labelFontSize("axisFontSize"), angle = ["0", "45", "90"].includes(String(state.chart.matrixAngle)) ? Number(state.chart.matrixAngle) : 90;
    const maxRowWidth = Math.max(0, ...rowNames.map((name) => legendTextWidth(name, font)));
    const maxColumnWidth = Math.max(0, ...columnNames.map((name) => legendTextWidth(name, font)));
    const cell = Math.max(16, Math.min(80, Number(state.chart.matrixCellSize) || 32));
    const cellW = Math.max(cell, angle === 0 ? maxColumnWidth + 10 : angle === 45 ? maxColumnWidth * Math.SQRT1_2 + font : cell);
    const barIndex = state.chart.heatmapBars ? heatmapBarIndex() : null, barBlock = barIndex ? 112 : 0;
    const left = Math.ceil(maxRowWidth + 18), top = barBlock + Math.ceil(angle === 90 ? maxColumnWidth + 18 : angle === 45 ? maxColumnWidth * Math.SQRT1_2 + 22 : font + 18);
    const numericLegend = matrixColorMode === "numeric" && state.chart.heatmapPalette !== "theme" && state.chart.heatmapShowLegend;
    const categoricalLegend = matrixColorMode === "categorical" && categories.length > 0;
    const width = Math.max(320, Math.ceil(left + columnNames.length * cellW + 24 + (angle === 45 ? maxColumnWidth * Math.SQRT1_2 : 0)));
    const height = Math.ceil(top + rowNames.length * cell + (numericLegend ? 70 : categoricalLegend ? 45 : 24));
    if (width > 12000 || height > 12000 || rowNames.length * columnNames.length > 90000) return `<div class="empty-state">${esc(t("matrixTooLarge"))}</div>`;
    const fg = state.style.dark ? "#f7f7f1" : state.style.textColor;
    const axisText = rowNames.map((name, index) => categoryTickVisible("Y", name) ? `<text x="${left - 8}" y="${top + index * cell + cell / 2 + font * 0.35}" text-anchor="end" font-size="${font}" fill="${fg}">${esc(name)}</text>` : "").join("") + columnNames.map((name, index) => {
      if (!categoryTickVisible("X", name)) return "";
      const x = left + index * cellW + cellW / 2, y = top - 7;
      return angle ? `<text x="${x}" y="${y}" transform="rotate(-${angle} ${x} ${y})" text-anchor="start" font-size="${font}" fill="${fg}">${esc(name)}</text>` : `<text x="${x}" y="${y}" text-anchor="middle" font-size="${font}" fill="${fg}">${esc(name)}</text>`;
    }).join("");
    const baseColor = /^#[0-9a-f]{6}$/i.test(chartColors()[0]) ? chartColors()[0] : "#1b73e8";
    const cells = rowNames.map((rowName, rowIndex) => columnNames.map((columnName, columnIndex) => {
      if (state.chart.matrixLower && axes.X.indexOf(columnName) > axes.Y.indexOf(rowName)) return "";
      const entry = entries.get(JSON.stringify([rowName, columnName]));
      const value = entry ? String(entry[matrixColor] ?? "").trim() : "";
      const label = entry && matrixText ? String(entry[matrixText] ?? "") : "";
      let color = "";
      if (value) {
        if (matrixColorMode === "direct") color = value;
        else if (matrixColorMode === "categorical") color = categoryColors[categories.indexOf(value)];
        else if (state.chart.heatmapPalette !== "theme") color = heatmapColor(parseNumber(value));
        else color = interpolateHeatmapColor("#eef2f4", baseColor, minimum === maximum ? 0.6 : (parseNumber(value) - minimum) / (maximum - minimum));
      }
      const x = left + columnIndex * cellW, y = top + rowIndex * cell;
      const title = `${rowName} / ${columnName}${value ? `: ${value}` : ""}${label ? ` (${label})` : ""}`;
      const size = Math.max(2, Math.min(labelFontSize("valueFontSize"), (cellW - 8) / Math.max(1, legendTextWidth(label, 1))));
      const hatch = color && matrixColorMode === "numeric" ? heatmapHatch(parseNumber(value), x, y, cellW, cell) : "";
      return `<rect class="${color ? "matrix-colored" : "matrix-missing"}" x="${x}" y="${y}" width="${cellW}" height="${cell}" fill="${color || "none"}" stroke="${state.style.dark ? "#606060" : "#d8dcdd"}" stroke-width="0.7"><title>${esc(title)}</title></rect>${hatch}${label ? `<text x="${x + cellW / 2}" y="${y + cell / 2 + size * 0.35}" text-anchor="middle" font-size="${size}" font-weight="650" fill="${color ? heatmapTextColor(color) : fg}">${esc(label)}</text>` : ""}`;
    }).join("")).join("");
    const key = numericLegend ? heatmapLegend(width, height, fg) : categoricalLegend ? legend(categories, categoryColors, width, height, fg, true, left) : "";
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(state.meta.title)}">${heatmapBarOverlay(barIndex, columnNames, [""], "", left, 0, cellW, fg)}${axisText}${cells}${key}</svg>`;
  }

  function heatmapLegend(width, height, fg) {
    const stops = state.chart.heatmapStops;
    const barWidth = Math.max(80, Math.min(380, width - 140)), left = (width - barWidth) / 2, y = height - 36;
    const first = Number(stops[0].value), last = Number(stops[stops.length - 1].value);
    if (state.chart.heatmapInterpolation === "steps") {
      const step = barWidth / stops.length;
      return stops.map((stop, index) => {
        const label = format(Number(stop.value));
        return `<rect x="${left + index * step}" y="${y}" width="${step}" height="10" fill="${stop.color}"><title>≥ ${esc(label)}</title></rect>${label.length * 5.5 + 6 <= step ? `<text x="${left + (index + 0.5) * step}" y="${y + 24}" text-anchor="middle" font-size="10" fill="${fg}">${esc(label)}</text>` : ""}`;
      }).join("");
    }
    const blocks = 64;
    const gradient = Array.from({ length: blocks }, (_, index) => `<rect x="${left + index * barWidth / blocks}" y="${y}" width="${barWidth / blocks + 0.75}" height="10" fill="${heatmapColor(first + (last - first) * (index + 0.5) / blocks)}"/>`).join("");
    let lastRight = -Infinity;
    const labels = stops.map((stop, index) => {
      const x = left + (Number(stop.value) - first) / (last - first) * barWidth;
      const label = format(Number(stop.value)), estimated = label.length * 5.5;
      const anchor = index === 0 ? "start" : index === stops.length - 1 ? "end" : "middle";
      const start = x - (anchor === "end" ? estimated : anchor === "middle" ? estimated / 2 : 0), end = start + estimated;
      if (start < lastRight + 5 || (index !== stops.length - 1 && end > left + barWidth - format(last).length * 5.5 - 5)) return "";
      lastRight = end;
      return `<text x="${x}" y="${y + 24}" text-anchor="${anchor}" font-size="10" fill="${fg}">${esc(label)}</text>`;
    }).join("");
    return gradient + labels;
  }

  function renderHeatmap() {
    if (state.chart.smallMultiples) return renderHeatmapMultiples();
    const { xValues, groups, matrix } = categoryFilterData(state.chart.seriesLayout === "wide" ? groupedData() : logSeriesData(), true);
    const xAxisValues = heatmapAxisValues(xValues), yAxisValues = heatmapAxisValues(groups);
    const barIndex = state.chart.heatmapBars ? heatmapBarIndex() : null, barBlock = barIndex ? 112 : 0;
    const width = Number(state.style.width) || 860, height = (Number(state.style.height) || 440) + barBlock;
    const top = 20 + barBlock, xAxisTitle = axisTitle("x");
    const yAxisTitle = state.chart.yAxisLabelMode === "column" && state.chart.seriesLayout === "long" ? state.chart.group || "" : axisTitle("y");
    const pad = 80 + (yAxisTitle ? Math.max(0, axisGap("y")) : 0);
    const custom = state.chart.heatmapPalette !== "theme", showLegend = custom && state.chart.heatmapShowLegend;
    const plotHeight = Math.max(40, height - top - 32 - (xAxisTitle ? 24 + Math.max(0, axisGap("x")) : 0) - (showLegend ? 48 : 0));
    const cellW = (width - pad - 20) / Math.max(1, xValues.length), cellH = plotHeight / Math.max(1, groups.length);
    const max = Math.max(1, ...matrix.flat().filter(Number.isFinite).map(Math.abs));
    const fg = state.style.dark ? "#f7f7f1" : state.style.textColor, cells = [], labels = [];
    groups.forEach((group, gi) => matrix[gi].forEach((value, xi) => {
      const x = pad + xi * cellW + 1, y = top + gi * cellH, w = Math.max(1, cellW - 2), h = Math.max(1, cellH - 2);
      if (value === null) { cells.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${fg}" opacity="0.16"/>`); return; }
      const color = custom ? heatmapColor(value) : chartColors()[0];
      const opacity = custom ? 1 : 0.12 + Math.abs(value) / max * 0.78;
      const text = format(value);
      if (state.chart.showLabels && text.length * labelFontSize("valueFontSize") * 0.56 + 6 <= w && h >= labelFontSize("valueFontSize") + 7) labels.push(labelLayer([{ x: x + w / 2, y: y + h / 2 + 4, text }], { x, y, w, h }, custom ? heatmapTextColor(color) : fg));
      cells.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${color}" opacity="${opacity}"><title>${esc(yAxisValues[gi])} / ${esc(xAxisValues[xi])}: ${esc(text)}</title></rect>${heatmapHatch(value, x, y, w, h)}`);
    }));
    const xStride = Math.max(1, Math.ceil(42 / cellW)), yStride = Math.max(1, Math.ceil(15 / cellH));
    const xLabels = xAxisValues.map((value, i) => !categoryTickVisible("X", xValues[i]) || (state.chart.categoryXTicksMode !== "custom" && i % xStride) ? "" : `<text x="${pad + i * cellW + cellW / 2}" y="${top + plotHeight + 18}" text-anchor="middle" font-size="${labelFontSize("axisFontSize")}" fill="${fg}" opacity="0.68">${esc(shorten(value, Math.max(4, Math.floor(cellW * xStride / 7))))}</text>`).join("");
    const yLabels = yAxisValues.map((value, i) => !categoryTickVisible("Y", groups[i]) || (state.chart.categoryYTicksMode !== "custom" && i % yStride) ? "" : `<text x="${pad - 8}" y="${top + i * cellH + cellH / 2 + 4}" text-anchor="end" font-size="${labelFontSize("axisFontSize")}" fill="${fg}" opacity="0.68">${esc(shorten(value, 10))}</text>`).join("");
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(state.meta.title)}">${heatmapBarOverlay(barIndex, xValues, [""], "", pad, 20, cellW, fg)}${cells.join("")}${labels.join("")}${xLabels}${yLabels}${xAxisTitle ? `<text x="${pad + (width - pad - 20) / 2}" y="${top + plotHeight + 38 + axisGap("x")}" text-anchor="middle" font-size="${labelFontSize("axisFontSize")}" font-weight="650" fill="${fg}">${esc(xAxisTitle)}</text>` : ""}${yAxisTitle ? `<text x="${18 - Math.min(0, axisGap("y"))}" y="${top + plotHeight / 2}" text-anchor="middle" font-size="${labelFontSize("axisFontSize")}" font-weight="650" fill="${fg}" transform="rotate(-90 ${18 - Math.min(0, axisGap("y"))} ${top + plotHeight / 2})">${esc(yAxisTitle)}</text>` : ""}${showLegend ? heatmapLegend(width, height, fg) : ""}</svg>`;
  }

  function renderHeatmapMultiples() {
    const data = heatmapMultiplesData();
    if (!data.panels.length || !data.xValues.length || !data.yValues.length) return `<div class="empty-state">${esc(t("previewAfterUpload"))}</div>`;
    const xValues = categorySlice("X", data.xValues), yValues = categorySlice("Y", data.yValues);
    const xIndices = xValues.map((value) => data.xValues.indexOf(value)), yIndices = yValues.map((value) => data.yValues.indexOf(value));
    const panels = data.panels.map((panel) => ({ ...panel, matrix: yIndices.map((y) => xIndices.map((x) => panel.matrix[y][x])) }));
    const shared = panels.flatMap((panel) => panel.matrix.flat().filter(Number.isFinite));
    const columnsCount = Math.max(1, Math.min(6, Number(state.chart.multipleColumns) || 2, panels.length));
    const rowsCount = Math.ceil(panels.length / columnsCount);
    const labelSize = labelFontSize("axisFontSize"), valueSize = labelFontSize("valueFontSize");
    const swapped = state.chart.heatmapSwapAxes;
    const xTitle = swapped && state.chart.xAxisLabelMode === "column" ? (state.chart.seriesLayout === "long" ? state.chart.group || "" : "") : axisTitle("x");
    const yTitle = state.chart.yAxisLabelMode === "column" ? (swapped ? state.chart.x || "" : state.chart.seriesLayout === "long" ? state.chart.group || "" : "") : axisTitle("y");
    const left = Math.max(70, Math.max(...yValues.map((v) => String(v).length), 1) * labelSize * 0.65 + 12) + (yTitle ? 24 + Math.max(0, axisGap("y")) : 0);
    const cellW = Math.max(46, Math.min(100, (Math.max(860, Number(state.style.width) || 860) / columnsCount - left - 24) / Math.max(1, xValues.length)));
    const cellH = Math.max(22, valueSize + 8), panelWidth = left + xValues.length * cellW + 16;
    const showLegend = state.chart.heatmapShowLegend;
    const xLabelWidth = Math.max(...xValues.map((value) => String(value).length), 1) * labelSize * 0.65;
    const rotateX = xLabelWidth > cellW - 8;
    const bottom = (rotateX ? xLabelWidth + 12 : labelSize + 12) + (xTitle ? 24 + Math.max(0, axisGap("x")) : 0);
    const barIndex = state.chart.heatmapBars ? heatmapBarIndex() : null, barBlock = barIndex ? 112 : 0;
    const panelHeight = 32 + barBlock + yValues.length * cellH + bottom + (showLegend ? 34 : 0);
    const width = Math.max(Number(state.style.width) || 860, panelWidth * columnsCount), height = Math.max(Number(state.style.height) || 440, panelHeight * rowsCount);
    const fg = state.style.dark ? "#f7f7f1" : state.style.textColor, base = chartColors()[0];
    const custom = state.chart.heatmapPalette !== "theme", independent = state.chart.multipleScale === "independent";
    const domain = (values) => values.length ? [Math.min(...values), Math.max(...values)] : [0, 1];
    const colorFor = (value, range) => {
      const ratio = range[1] === range[0] ? 0.5 : Math.max(0, Math.min(1, (value - range[0]) / (range[1] - range[0])));
      if (!custom) return interpolateHeatmapColor("#eef2f4", base, ratio);
      if (!independent) return heatmapColor(value);
      const stops = state.chart.heatmapStops;
      return heatmapColor(Number(stops[0].value) + ratio * (Number(stops[stops.length - 1].value) - Number(stops[0].value)));
    };
    const content = panels.map((panel, index) => {
      const ox = index % columnsCount * panelWidth, oy = Math.floor(index / columnsCount) * panelHeight, top = oy + 28 + barBlock;
      const values = panel.matrix.flat().filter(Number.isFinite), range = domain(independent ? values : shared);
      const title = (state.chart.heatmapPanelLabels || []).find((entry) => entry.key === panel.key)?.label || panel.key;
      const marks = panel.matrix.map((row, yi) => row.map((value, xi) => {
        const x = ox + left + xi * cellW + 0.5, y = top + yi * cellH, w = cellW - 1, h = cellH - 1;
        if (value === null) return `<rect class="heatmap-missing" x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${fg}" stroke-opacity="0.16"/>`;
        const color = colorFor(value, range), text = format(value);
        const label = state.chart.showLabels && text.length * valueSize * 0.56 + 6 <= w && h >= valueSize + 6 ? `<text x="${x + w / 2}" y="${y + h / 2 + valueSize * 0.35}" text-anchor="middle" font-size="${valueSize}" fill="${heatmapTextColor(color)}">${esc(text)}</text>` : "";
        return `<rect class="heatmap-cell" x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}"><title>${esc(title)} / ${esc(yValues[yi])} / ${esc(xValues[xi])}: ${esc(text)}</title></rect>${heatmapHatch(value, x, y, w, h)}${label}`;
      }).join("")).join("");
      const yLabels = yValues.map((value, i) => categoryTickVisible("Y", value) ? `<text x="${ox + left - 7}" y="${top + (i + 0.5) * cellH + labelSize * 0.35}" text-anchor="end" font-size="${labelSize}" fill="${fg}">${esc(value)}</text>` : "").join("");
      const xLabels = xValues.map((value, i) => { if (!categoryTickVisible("X", value)) return ""; const x = ox + left + (i + 0.5) * cellW, y = top + yValues.length * cellH + (rotateX ? 5 : labelSize + 3); return `<text x="${x}" y="${y}" text-anchor="${rotateX ? "end" : "middle"}" font-size="${labelSize}" fill="${fg}"${rotateX ? ` transform="rotate(-90 ${x} ${y})"` : ""}>${esc(value)}</text>`; }).join("");
      let scale = "";
      if (showLegend && values.length) {
        const legendRange = custom && !independent ? [Number(state.chart.heatmapStops[0].value), Number(state.chart.heatmapStops[state.chart.heatmapStops.length - 1].value)] : range;
        const legendWidth = Math.min(180, xValues.length * cellW), legendY = top + yValues.length * cellH + bottom + 2;
        scale = Array.from({ length: 24 }, (_, i) => { const val = legendRange[0] + (legendRange[1] - legendRange[0]) * (i + 0.5) / 24; return `<rect x="${ox + left + i * legendWidth / 24}" y="${legendY}" width="${legendWidth / 24 + 0.2}" height="8" fill="${colorFor(val, range)}"/>`; }).join("") + `<text x="${ox + left}" y="${legendY + 22}" text-anchor="start" font-size="${labelSize}" fill="${fg}">${esc(format(legendRange[0]))}</text><text x="${ox + left + legendWidth}" y="${legendY + 22}" text-anchor="end" font-size="${labelSize}" fill="${fg}">${esc(format(legendRange[1]))}</text>`;
      }
      const axisTitles = `${xTitle ? `<text x="${ox + left + xValues.length * cellW / 2}" y="${top + yValues.length * cellH + bottom - 6}" text-anchor="middle" font-size="${labelSize}" font-weight="650" fill="${fg}">${esc(xTitle)}</text>` : ""}${yTitle ? `<text x="${ox + 12}" y="${top + yValues.length * cellH / 2}" transform="rotate(-90 ${ox + 12} ${top + yValues.length * cellH / 2})" text-anchor="middle" font-size="${labelSize}" font-weight="650" fill="${fg}">${esc(yTitle)}</text>` : ""}`;
      return `<g class="heatmap-panel"><text x="${ox + left}" y="${oy + 18}" font-size="${Math.max(12, labelSize + 1)}" font-weight="650" fill="${fg}">${esc(title)}</text>${heatmapBarOverlay(barIndex, xValues, panels.map((item) => item.key), panel.key, ox + left, oy + 28, cellW, fg)}${marks}${xLabels}${yLabels}${axisTitles}${scale}</g>`;
    }).join("");
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(state.meta.title)}">${content}</svg>`;
  }

  function renderMap() {
    const width = Number(state.style.width) || 860;
    const height = Number(state.style.height) || 440;
    const colors = chartColors();
    const fg = state.style.dark ? "#f7f7f1" : state.style.textColor;
    const theme = mapTheme();
    const land = theme.land;
    const coast = theme.coast;
    if (state.chart.mapMode === "choropleth") return renderChoroplethMap(width, height, colors, fg, land, coast);
    const rows = state.data.rows.filter((row) => {
      const lat = parseNumber(row[state.chart.lat]);
      const lon = parseNumber(row[state.chart.lon]);
      return Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180;
    });
    const lon2Column = columns().find((col) => /lon.*(2|max|end|bis)|lng.*(2|max|end|bis)|longitude.*(2|max|end|bis)/i.test(col));
    const lat2Column = columns().find((col) => /lat.*(2|max|end|bis)|latitude.*(2|max|end|bis)|breite.*(2|max|end|bis)/i.test(col));
    const viewport = mapViewport(width, height, rows);
    const markerRows = state.chart.mapCluster ? clusterMapRows(rows) : rows;
    const ranges = state.chart.mapMode === "symbol" && lat2Column && lon2Column ? rows.map((row, index) => {
      const lat1 = parseNumber(row[state.chart.lat]);
      const lon1 = parseNumber(row[state.chart.lon]);
      const lat2 = parseNumber(row[lat2Column]);
      const lon2 = parseNumber(row[lon2Column]);
      const x1 = (Math.min(lon1, lon2) + 180) / 360 * width;
      const x2 = (Math.max(lon1, lon2) + 180) / 360 * width;
      const y1 = (90 - Math.max(lat1, lat2)) / 180 * height;
      const y2 = (90 - Math.min(lat1, lat2)) / 180 * height;
      return `<rect x="${x1}" y="${y1}" width="${Math.max(2, x2 - x1)}" height="${Math.max(2, y2 - y1)}" fill="${colors[index % colors.length]}" opacity="0.18" stroke="${colors[index % colors.length]}" stroke-width="1.6"><title>${esc(row[state.chart.label] || row[state.chart.x])}</title></rect>`;
    }).join("") : "";
    const labels = [];
    const points = markerRows.map((row, index) => {
      const lat = parseNumber(row[state.chart.lat]);
      const lon = parseNumber(row[state.chart.lon]);
      const x = (lon + 180) / 360 * width;
      const y = (90 - lat) / 180 * height;
      const value = parseNumber(row[state.chart.y]);
      const r = state.chart.mapMode === "locator" ? 6 : 5 + (Number.isFinite(value) ? Math.sqrt(Math.abs(value)) * 0.8 : 2);
      const label = row[state.chart.label] || row[state.chart.x] || t("point");
      if (state.chart.mapShowLabels) labels.push({ x: x * viewport.zoom + viewport.tx, y: y * viewport.zoom + viewport.ty - Math.min(26, r) - 5, text: String(label), offsets: [[0, 0], [0, -13], [12, 0], [-12, 0]] });
      return mapMarker(x, y, Math.min(26, r), colors[index % colors.length], label, Number.isFinite(value) ? value : null);
    }).join("");
    const mapDescription = state.chart.mapMode === "locator" ? t("mapLocatorDescription") : t("mapSymbolDescription");
    const legendTitle = state.chart.mapLegendTitle || state.chart.y;
    const legend = state.chart.mapShowLegend && state.chart.mapMode === "symbol" && state.chart.y ? `<g transform="translate(18 ${height - 20})"><circle cx="6" cy="-5" r="6" fill="${colors[0]}" opacity="0.72"/><text x="18" y="0" font-size="12" fill="${fg}">${esc(legendTitle)}</text></g>` : "";
    const annotation = state.chart.mapAnnotation ? `<text x="16" y="25" font-size="13" font-weight="650" fill="${fg}">${esc(state.chart.mapAnnotation)}</text>` : "";
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(mapDescription)}">
      ${mapSvgMetadata(mapDescription)}
      <defs><clipPath id="map-clip"><rect width="${width}" height="${height}"/></clipPath></defs>
      <rect x="0" y="0" width="${width}" height="${height}" fill="${theme.water}"/>
      <g clip-path="url(#map-clip)" transform="translate(${viewport.tx} ${viewport.ty}) scale(${viewport.zoom})">
        ${[-120, -60, 0, 60, 120].map((lon) => `<line x1="${(lon + 180) / 360 * width}" y1="0" x2="${(lon + 180) / 360 * width}" y2="${height}" stroke="${fg}" opacity="0.08"/>`).join("")}
        ${[-60, -30, 0, 30, 60].map((lat) => `<line x1="0" y1="${(90 - lat) / 180 * height}" x2="${width}" y2="${(90 - lat) / 180 * height}" stroke="${fg}" opacity="0.08"/>`).join("")}
        ${worldMapShapes(width, height, land, coast)}${ranges}${points}
      </g>
      ${labelLayer(labels, { x: 6, y: 6, w: width - 12, h: height - 12 }, fg)}${annotation}${legend}
    </svg>`;
  }

  function mapTheme() {
    if (state.chart.mapStyle === "dark" || state.style.dark) return { water: "#202629", land: "#384247", coast: "#67757d" };
    if (state.chart.mapStyle === "muted") return { water: "#ebe7dd", land: "#cbd4c4", coast: "#9ca89a" };
    return { water: "#eef3f5", land: "#d8e0d7", coast: "#b9c4b7" };
  }

  function mapViewport(width, height, rows) {
    let zoom = Math.max(1, Math.min(8, Number(state.chart.mapZoom) || 1));
    let lat = Math.max(-85, Math.min(85, Number(state.chart.mapCenterLat) || 0));
    let lon = Math.max(-180, Math.min(180, Number(state.chart.mapCenterLon) || 0));
    if (state.chart.mapFitData && rows.length) {
      const lats = rows.map((row) => parseNumber(row[state.chart.lat])).filter(Number.isFinite);
      const lons = rows.map((row) => parseNumber(row[state.chart.lon])).filter(Number.isFinite);
      lat = (Math.min(...lats) + Math.max(...lats)) / 2;
      lon = (Math.min(...lons) + Math.max(...lons)) / 2;
      const lonSpan = Math.max(12, Math.max(...lons) - Math.min(...lons));
      const latSpan = Math.max(8, Math.max(...lats) - Math.min(...lats));
      zoom = Math.max(1, Math.min(8, Math.min(300 / lonSpan, 145 / latSpan)));
    }
    return { zoom, tx: width / 2 - mapX(lon, width) * zoom, ty: height / 2 - mapY(lat, height) * zoom };
  }

  function clusterMapRows(rows) {
    const buckets = new Map();
    rows.forEach((row) => {
      const key = `${Math.round(parseNumber(row[state.chart.lat]) * 2) / 2}|${Math.round(parseNumber(row[state.chart.lon]) * 2) / 2}`;
      const entry = buckets.get(key) || { ...row, __count: 0, __lat: 0, __lon: 0, __value: 0 };
      entry.__count += 1;
      entry.__lat += parseNumber(row[state.chart.lat]);
      entry.__lon += parseNumber(row[state.chart.lon]);
      entry.__value += Number.isFinite(parseNumber(row[state.chart.y])) ? parseNumber(row[state.chart.y]) : 0;
      buckets.set(key, entry);
    });
    return Array.from(buckets.values()).map((entry) => ({ ...entry, [state.chart.lat]: entry.__lat / entry.__count, [state.chart.lon]: entry.__lon / entry.__count, [state.chart.y]: entry.__value, [state.chart.label]: entry.__count > 1 ? `${entry.__count} ${t("point")}` : entry[state.chart.label] }));
  }

  function mapMarker(x, y, radius, color, label, value) {
    const title = `<title>${esc(label)}${value === null ? "" : `: ${format(value)}`}</title>`;
    if (state.chart.mapShape === "square") return `<rect x="${x - radius}" y="${y - radius}" width="${radius * 2}" height="${radius * 2}" rx="2" fill="${color}" opacity="0.72" stroke="white" stroke-width="1.5">${title}</rect>`;
    if (state.chart.mapShape === "diamond") return `<path d="M${x},${y - radius} L${x + radius},${y} L${x},${y + radius} L${x - radius},${y} Z" fill="${color}" opacity="0.72" stroke="white" stroke-width="1.5">${title}</path>`;
    return `<circle cx="${x}" cy="${y}" r="${radius}" fill="${color}" opacity="0.72" stroke="white" stroke-width="1.5">${title}</circle>`;
  }

  function renderChoroplethMap(width, height, colors, fg, land, coast) {
    if (!worldMapData) {
      loadWorldMap();
      return `<svg viewBox="0 0 ${width} ${height}" role="img"><rect width="${width}" height="${height}" fill="${mapTheme().water}"/><text x="18" y="28" font-size="13" fill="${fg}" opacity="0.58">${esc(t("loadingChoropleth"))}</text></svg>`;
    }
    const data = choroplethValues();
    const max = Math.max(1, ...Array.from(data.values()).map((entry) => Math.abs(entry.value)));
    const color = colors[0];
    const negativeColor = colors[1 % colors.length];
    const viewport = mapViewport(width, height, []);
    const shapes = worldGeoFeatures(worldMapData, width, height).map((feature) => {
      const entry = data.get(normalizeCountryKey(feature.id)) || data.get(normalizeCountryKey(feature.name));
      const opacity = entry ? 0.18 + Math.abs(entry.value) / max * 0.72 : 1;
      const fill = entry ? (state.chart.mapColorScale === "diverging" && entry.value < 0 ? negativeColor : color) : land;
      const title = entry ? `${feature.name}: ${format(entry.value)}` : feature.name;
      return `<path d="${feature.path}" fill="${fill}" opacity="${opacity}" stroke="${coast}" stroke-width="0.6"><title>${esc(title)}</title></path>`;
    }).join("");
    const mapDescription = t("mapChoroplethDescription");
    const legendTitle = state.chart.mapLegendTitle || state.chart.y;
    const legend = state.chart.mapShowLegend ? `<g transform="translate(18 ${height - 20})"><rect x="0" y="-11" width="72" height="11" fill="url(#choropleth-gradient)"/><text x="80" y="0" font-size="12" fill="${fg}">${esc(legendTitle)}</text></g>` : "";
    const annotation = state.chart.mapAnnotation ? `<text x="16" y="25" font-size="13" font-weight="650" fill="${fg}">${esc(state.chart.mapAnnotation)}</text>` : "";
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(mapDescription)}">
      ${mapSvgMetadata(mapDescription)}
      <defs><clipPath id="map-clip"><rect width="${width}" height="${height}"/></clipPath><linearGradient id="choropleth-gradient">${state.chart.mapColorScale === "diverging" ? `<stop offset="0" stop-color="${negativeColor}"/><stop offset="1" stop-color="${color}"/>` : `<stop offset="0" stop-color="${color}" stop-opacity="0.18"/><stop offset="1" stop-color="${color}"/>`}</linearGradient></defs>
      <rect x="0" y="0" width="${width}" height="${height}" fill="${mapTheme().water}"/>
      <g clip-path="url(#map-clip)" transform="translate(${viewport.tx} ${viewport.ty}) scale(${viewport.zoom})">${shapes}</g>
      ${annotation}${legend}
    </svg>`;
  }

  function mapSvgMetadata(description) {
    return `<title>${esc(state.meta.title)}</title><desc>${esc(description)}</desc>`;
  }

  function choroplethValues() {
    const values = new Map();
    state.data.rows.forEach((row) => {
      const key = normalizeCountryKey(row[state.chart.mapRegion]);
      if (!key) return;
      const entry = values.get(key) || { sum: 0, count: 0, value: 0 };
      entry.sum += state.chart.aggregate === "count" ? 1 : num(row[state.chart.y]);
      entry.count += 1;
      entry.value = state.chart.aggregate === "avg" ? entry.sum / entry.count : entry.sum;
      values.set(key, entry);
    });
    return values;
  }

  function normalizeCountryKey(value) {
    return String(value ?? "").trim().toLocaleLowerCase("en").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/^0+/, "");
  }

  function worldMapShapes(width, height, land, coast) {
    if (!worldMapData) {
      loadWorldMap();
      return "";
    }
    return worldGeoFeatures(worldMapData, width, height)
      .map((feature) => `<path d="${feature.path}" fill="${land}" stroke="${coast}" stroke-width="0.6" opacity="0.9"/>`).join("");
  }

  async function loadWorldMap() {
    if (worldMapData || worldMapLoading) return;
    worldMapLoading = true;
    try {
      const response = await fetch(`${appBase}assets/data/world-countries.geojson?v=${encodeURIComponent(boot.worldVersion || "")}`);
      if (!response.ok) throw new Error("World map could not be loaded.");
      worldMapData = await response.json();
      const frame = document.querySelector(".preview-frame");
      if (frame && state.chart.type === "map") { frame.innerHTML = renderVisualization(); bindChartInteraction(); }
    } catch (error) {
      console.warn(error);
    } finally {
      worldMapLoading = false;
    }
  }

  function worldGeoFeatures(data, width, height) {
    if (!data || !Array.isArray(data.features)) return [];
    return data.features.map((feature) => ({
      id: String(feature.properties && (feature.properties.ISO_N3_EH || feature.properties.ISO_N3) || ""),
      name: String(feature.properties && feature.properties.NAME_EN || t("unknown")),
      path: geoJsonPath(feature.geometry, width, height)
    })).filter((feature) => feature.path);
  }

  function geoJsonPath(geometry, width, height) {
    if (!geometry) return "";
    const polygons = geometry.type === "Polygon" ? [geometry.coordinates] : geometry.type === "MultiPolygon" ? geometry.coordinates : [];
    return polygons.map((polygon) => polygon.map((ring) => {
      return ring.map((point, index) => `${index ? "L" : "M"}${mapX(point[0], width)},${mapY(point[1], height)}`).join("") + "Z";
    }).join("")).join("");
  }

  function mapX(lon, width) {
    return ((lon + 180) / 360) * width;
  }

  function mapY(lat, height) {
    return ((90 - lat) / 180) * height;
  }

  function renderTableViz(exportAll = false) {
    const limit = Number(state.chart.tableLimit) || 100;
    const allRows = tableRows().slice(0, limit);
    const query = String(state.chart.tableSearch || "").trim().toLocaleLowerCase(language());
    const filtered = query ? allRows.filter((row) => Object.values(row).some((value) => String(value ?? "").toLocaleLowerCase(language()).includes(query))) : allRows;
    const pageSize = Math.max(1, Number(state.chart.tablePageSize) || 10);
    const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const page = Math.min(Math.max(1, Number(state.chart.tablePage) || 1), pages);
    const visibleRows = state.chart.tablePagination && !exportAll ? filtered.slice((page - 1) * pageSize, page * pageSize) : filtered;
    const search = state.chart.tableSearchable ? `<label class="table-search"><span class="visually-hidden">${esc(t("searchTable"))}</span><input data-table-search type="search" value="${esc(state.chart.tableSearch || "")}" placeholder="${esc(t("searchTable"))}"></label>` : "";
    const pager = state.chart.tablePagination && filtered.length > pageSize ? `<nav class="table-pagination" aria-label="${esc(t("pagination"))}"><button data-table-page="${page - 1}"${page === 1 ? " disabled" : ""}>${esc(t("previous"))}</button><span>${esc(t("page", { page, pages }))}</span><button data-table-page="${page + 1}"${page === pages ? " disabled" : ""}>${esc(t("next"))}</button></nav>` : "";
    return `<div class="table-visualization-shell">${search}${renderDataTable(visibleRows, state.chart.tableColumns, true)}${pager}</div>`;
  }

  function tableRows() {
    const rows = state.data.rows.slice();
    const column = state.chart.tableSort;
    if (!column || !columns().includes(column)) return rows;
    const direction = state.chart.tableSortDirection === "desc" ? -1 : 1;
    const numeric = isNumericColumn(column);
    return rows.sort((left, right) => {
      if (numeric) return direction * (parseNumber(left[column]) - parseNumber(right[column]));
      return direction * String(left[column] ?? "").localeCompare(String(right[column] ?? ""), language());
    });
  }

  function renderCards() {
    const data = aggregateRows({ useGroup: false }).slice(0, 8);
    const colors = chartColors();
    return `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px">${data.map((d, i) => `
      <div style="border-top:4px solid ${colors[i % colors.length]};padding:14px 0;border-bottom:1px solid currentColor">
        <div style="font-size:13px;opacity:.62">${esc(d.x)}</div>
        <div style="font-size:34px;font-weight:760;line-height:1.1">${format(d.value)}</div>
      </div>`).join("")}</div>`;
  }

  function scale(value, min, max, size) {
    if (max === min) return size / 2;
    return (value - min) / (max - min) * size;
  }

  function format(value) {
    const digits = Math.max(0, Math.min(6, Number(state.chart.decimalPlaces) || 0));
    const clean = (text) => String(text ?? "").replace(/[<>&"']/g, "").slice(0, 24);
    const percentStack = ["bar", "barHorizontal"].includes(state.chart.type) && state.chart.stackedPercent;
    const decorate = !["table", "seats", "map", "dual"].includes(state.chart.type) && !percentStack;
    return `${decorate ? clean(state.chart.valuePrefix) : ""}${new Intl.NumberFormat(language() === "en" ? "en-US" : "de-DE", { minimumFractionDigits: state.chart.fixedDecimals ? digits : 0, maximumFractionDigits: digits }).format(num(value))}${decorate ? clean(state.chart.valueSuffix) : ""}`;
  }

  function formatDual(value, series) {
    const digits = Math.max(0, Math.min(6, Number(state.chart.decimalPlaces) || 0));
    const unit = String(series === 0 ? state.chart.dualPrimaryUnit || "" : state.chart.dualSecondaryUnit || "").replace(/[<>&"']/g, "").slice(0, 24);
    return `${new Intl.NumberFormat(language() === "en" ? "en-US" : "de-DE", { minimumFractionDigits: state.chart.fixedDecimals ? digits : 0, maximumFractionDigits: digits }).format(num(value))}${unit ? ` ${unit}` : ""}`;
  }

  function axisTickFormatter(ticks, kind = "number", ensurePrecision = true) {
    const base = Math.max(0, Math.min(6, Number(state.chart.decimalPlaces) || 0));
    const values = ticks.map((tick) => tick.value);
    let digits = base;
    if (!state.chart.fixedDecimals && ensurePrecision) {
      while (digits < 12) {
        const scale = 10 ** digits;
        const rounded = values.map((value) => Math.round(value * scale));
        if (new Set(rounded).size === new Set(values).size && values.every((value, i) => Math.abs(value * scale - rounded[i]) <= 1e-8 + Math.abs(value * scale) * Number.EPSILON * 8)) break;
        digits++;
      }
    }
    const formatter = new Intl.NumberFormat(language() === "en" ? "en-US" : "de-DE", { minimumFractionDigits: state.chart.fixedDecimals ? base : 0, maximumFractionDigits: digits });
    const clean = (text) => String(text ?? "").replace(/[<>&"']/g, "").slice(0, 24);
    return (value) => {
      const number = ensurePrecision && !state.chart.fixedDecimals && value !== 0 && Math.abs(value) < 0.5 * 10 ** -digits ? value.toExponential(2) : formatter.format(value);
      if (kind === "percent") return `${number} %`;
      if (kind === "left" || kind === "right") { const unit = clean(kind === "left" ? state.chart.dualPrimaryUnit : state.chart.dualSecondaryUnit); return `${number}${unit ? ` ${unit}` : ""}`; }
      return `${clean(state.chart.valuePrefix)}${number}${clean(state.chart.valueSuffix)}`;
    };
  }

  function shorten(value, length) {
    const text = String(value ?? "");
    return text.length > length ? `${text.slice(0, length - 1)}...` : text;
  }

  function downloadSvg() {
    const svg = document.querySelector(".chart-host svg");
    if (!svg) return;
    const blob = new Blob([visualizationSvgForExport(svg)], { type: "image/svg+xml" });
    downloadBlob(blob, safeName("dataflow") + ".svg");
  }

  function exportStage() {
    const stage = document.querySelector(".viz-stage");
    if (!stage || !stage.querySelector(".chart-host") || stage.querySelector(".empty-state")) throw new Error(t("previewAfterUpload"));
    const settings = pngExportDimensions();
    const clone = stage.cloneNode(true);
    const cloneSvg = clone.querySelector(".chart-host svg");
    if (cloneSvg) applyChartExportInset(cloneSvg, settings.chartLeftInset, settings.chartRightInset);
    if (state.chart.type === "table") clone.querySelector(".chart-host").innerHTML = renderTableViz(true);
    if (state.chart.type === "table") { const host = clone.querySelector(".chart-host"); host.style.minHeight = host.style.height; host.style.height = "auto"; }
    clone.querySelectorAll(".data-table.mobile-cards").forEach((element) => element.classList.remove("mobile-cards"));
    clone.querySelectorAll(".table-search, .table-pagination, .chart-tooltip").forEach((element) => element.remove());
    clone.querySelectorAll(".data-table-wrap, .chart-host").forEach((element) => { element.style.maxHeight = "none"; element.style.overflow = "visible"; });
    clone.querySelectorAll(".data-table.sticky-first").forEach((element) => element.classList.remove("sticky-first"));
    clone.querySelectorAll(".data-table th, .data-table td").forEach((element) => { element.style.position = "static"; });
    clone.querySelectorAll(".viz-footer").forEach((element) => { element.style.lineHeight = "1.4"; });
    Object.assign(clone.style, { position: "fixed", left: "0", top: "0", zIndex: "-1", pointerEvents: "none", width: `${settings.chartWidth + settings.margin * 2}px`, maxWidth: "none", boxSizing: "border-box", padding: `${settings.margin}px` });
    document.body.appendChild(clone);
    return clone;
  }

  async function tikzSource() {
    const clone = exportStage();
    try {
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      const settings = pngExportDimensions();
      if (clone.scrollWidth > clone.clientWidth) clone.style.width = `${clone.scrollWidth + settings.margin}px`;
      return await window.figureTikzExport(clone, document.querySelector("[data-tikz-caption]").checked, { environment: state.chart.type === "table" ? "table" : "figure" });
    } finally { clone.remove(); }
  }

  let tikzPreviewTimer, tikzPreviewVersion = 0;
  function scheduleTikzPreview() {
    const output = document.querySelector("[data-tikz-result]");
    if (!output) return;
    const version = ++tikzPreviewVersion;
    clearTimeout(tikzPreviewTimer);
    tikzPreviewTimer = setTimeout(async () => {
      try {
        const source = await tikzSource();
        if (version === tikzPreviewVersion && output.isConnected) output.value = source;
      } catch (error) {
        if (version === tikzPreviewVersion && output.isConnected) output.value = t("tikzError") + error.message;
      }
    }, 100);
  }

  async function downloadTikz(copy = false) {
    try {
      const source = await tikzSource();
      if (copy) {
        const output = document.querySelector("[data-tikz-result]");
        output.value = source;
        await navigator.clipboard.writeText(source);
        setStatus(t("copied"));
      }
      else downloadBlob(new Blob([source], { type: "application/x-tex;charset=utf-8" }), safeName("figure") + ".tex");
    } catch (error) {
      window.alert(t("tikzError") + error.message);
    }
  }

  async function downloadPng() {
    try {
      const canvas = await exportCanvas();
      canvas.toBlob((blob) => blob ? downloadBlob(blob, safeName("dataflow") + ".png") : window.alert(t("pngExportError") + "Canvas encoding failed."));
    } catch (error) { window.alert(t("pngExportError") + error.message); }
  }

  async function downloadPdf() {
    try {
      const canvas = await exportCanvas();
      const scale = pngExportDimensions().scale;
      const width = canvas.width / scale * 0.75, height = canvas.height / scale * 0.75;
      const pdf = new window.jspdf.jsPDF({ orientation: width > height ? "landscape" : "portrait", unit: "pt", format: [width, height], compress: true });
      pdf.addImage(canvas, "PNG", 0, 0, width, height);
      downloadBlob(pdf.output("blob"), safeName("dataflow") + ".pdf");
    } catch (error) { window.alert(t("pngExportError") + error.message); }
  }

  async function exportCanvas() {
    if (["table", "cards"].includes(state.chart.type)) return htmlExportCanvas();
    const svg = document.querySelector(".chart-host svg");
    if (!svg) throw new Error(t("previewAfterUpload"));
    const dimensions = pngExportDimensions();
    const source = visualizationSvgForExport(svg);
    const img = new Image();
    const url = URL.createObjectURL(new Blob([source], { type: "image/svg+xml" }));
    return new Promise((resolve, reject) => {
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = dimensions.pixelWidth;
      canvas.height = dimensions.pixelHeight;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = state.style.dark ? "#161819" : state.style.background;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("SVG rendering failed.")); };
    img.src = url;
    });
  }

  async function htmlExportCanvas() {
    const settings = pngExportDimensions();
    const clone = exportStage();
    try {
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      await Promise.all(Array.from(clone.querySelectorAll("img")).map((image) => new Promise((resolve, reject) => {
        const probe = new Image();
        const timer = setTimeout(() => reject(new Error("Image loading timed out.")), 15000);
        probe.crossOrigin = "anonymous";
        probe.referrerPolicy = "no-referrer";
        probe.onload = () => { clearTimeout(timer); resolve(); };
        probe.onerror = () => { clearTimeout(timer); reject(new Error("Image access failed; the image server must allow CORS.")); };
        probe.src = image.currentSrc || image.src;
      })));
      const requiredWidth = clone.scrollWidth > clone.clientWidth ? clone.scrollWidth + settings.margin : clone.offsetWidth;
      clone.style.width = `${requiredWidth}px`;
      const canvas = await window.html2canvas(clone, {
        scale: settings.scale, useCORS: true, logging: false, foreignObjectRendering: true,
        backgroundColor: state.style.dark ? "#161819" : state.style.background,
        onclone: (documentCopy, root) => {
          const convert = (value) => {
            const match = String(value).match(/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+))?\s*\)$/);
            return match ? `rgba(${Math.round(+match[1] * 255)}, ${Math.round(+match[2] * 255)}, ${Math.round(+match[3] * 255)}, ${match[4] ?? 1})` : value;
          };
          [root, ...root.querySelectorAll("*")].forEach((element) => {
            const style = documentCopy.defaultView.getComputedStyle(element);
            ["color", "backgroundColor", "borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor"].forEach((property) => {
              const converted = convert(style[property]);
              if (converted !== style[property]) element.style[property] = converted;
            });
          });
        }
      });
      const size = document.querySelector("[data-export-size]");
      if (size) size.textContent = `${t("exportSize")}: ${canvas.width} × ${canvas.height} px`;
      return canvas;
    } finally {
      clone.remove();
    }
  }

  function visualizationSvgForExport(chartSvg) {
    const dimensions = pngExportDimensions();
    const { width, chartWidth, chartHeight, margin: pad, headerHeight, height } = dimensions;
    const titleSize = Number(state.style.titleSize) || 28;
    const descriptionSize = Number(state.style.descriptionSize) || 16;
    const descriptionLines = wrapText(state.meta.description || "", 86);
    const footerGap = dimensions.hasFooter ? 42 : 0;
    const bg = state.style.dark ? "#161819" : state.style.background;
    const fg = state.style.dark ? "#f7f7f1" : state.style.textColor;
    const muted = state.style.dark ? "#b6bcc2" : "#666b73";
    const chartSource = chartSvgForExport(chartSvg, chartWidth, chartHeight, headerHeight, pad, dimensions.chartLeftInset, dimensions.chartRightInset);
    const footerY = headerHeight + chartHeight + footerGap;

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${dimensions.pixelWidth}" height="${dimensions.pixelHeight}" viewBox="0 0 ${width} ${height}">
      <rect width="100%" height="100%" fill="${esc(bg)}"/>
      <style>text{font-family:${fontStack()};letter-spacing:0}</style>
      <text x="${pad}" y="${pad + titleSize}" font-size="${titleSize}" font-weight="750" fill="${esc(fg)}">${esc(state.meta.title)}</text>
      ${descriptionLines.map((line, index) => `<text x="${pad}" y="${pad + (dimensions.hasTitle ? titleSize + 30 : descriptionSize) + index * (descriptionSize + 6)}" font-size="${descriptionSize}" fill="${esc(muted)}">${esc(line)}</text>`).join("")}
      ${chartSource}
      <text x="${pad}" y="${footerY}" font-size="12" fill="${esc(muted)}">${esc(state.meta.source)}</text>
      <text x="${width - pad}" y="${footerY}" font-size="12" text-anchor="end" fill="${esc(muted)}">${esc(state.meta.byline)}</text>
    </svg>`;
  }

  function pngExportDimensions() {
    const marginValue = Number(state.style.exportMargin), scaleValue = Number(state.style.exportScale);
    const margin = Number.isFinite(marginValue) ? Math.max(0, Math.min(100, marginValue)) : 32;
    const scale = Number.isFinite(scaleValue) ? Math.max(1, Math.min(4, scaleValue)) : 1;
    const chart = document.querySelector(".chart-host svg");
    const viewBox = chart && chart.getAttribute && chart.getAttribute("viewBox");
    const viewBoxParts = viewBox && viewBox.trim().split(/\s+/).map(Number);
    const viewBoxWidth = viewBoxParts && viewBoxParts.length === 4 && viewBoxParts[2] > 0 ? viewBoxParts[2] : 0;
    const insets = ["table", "cards"].includes(state.chart.type) ? { left: 0, right: 0 } : chartExportInsets(chart, viewBoxParts);
    const chartLeftInset = insets.left, chartRightInset = insets.right;
    const expandedHeatmap = ["matrixHeatmap", "bubbleHeatmap"].includes(state.chart.type) || (state.chart.type === "heatmap" && state.chart.smallMultiples);
    const originalWidth = expandedHeatmap ? Math.max(Number(state.style.width) || 860, viewBoxWidth) : Number(state.style.width) || 860;
    const chartWidth = Math.max(1, originalWidth - 64);
    const naturalHeight = viewBoxParts && viewBoxParts.length === 4 && viewBoxParts[3] > 0 ? viewBoxParts[3] : state.chart.type === "splitBars" ? splitChartHeight(splitData().xValues.length) : Number(state.style.height) || 440;
    const chartHeight = naturalHeight * chartWidth / Math.max(1, (expandedHeatmap && viewBoxWidth ? viewBoxWidth : originalWidth) - chartLeftInset - chartRightInset);
    const width = chartWidth + margin * 2;
    const titleSize = Number(state.style.titleSize) || 28;
    const descriptionSize = Number(state.style.descriptionSize) || 16;
    const descriptionLines = wrapText(state.meta.description || "", 86);
    const hasTitle = Boolean(state.meta.title), hasFooter = Boolean(state.meta.source || state.meta.byline);
    const headerHeight = margin + (hasTitle ? titleSize + 28 : 0) + descriptionLines.length * (descriptionSize + 6) + (hasTitle || descriptionLines.length ? 18 : 0);
    const height = headerHeight + chartHeight + (hasFooter ? 46 : 0) + margin;
    return { margin, scale, width, chartWidth, chartHeight, chartLeftInset, chartRightInset, headerHeight, height, hasTitle, hasFooter, pixelWidth: Math.round(width * scale), pixelHeight: Math.round(height * scale) };
  }

  function chartExportInsets(svg, viewBox) {
    const none = { left: 0, right: 0 };
    if (!svg || !viewBox || viewBox.length !== 4 || !viewBox.every(Number.isFinite) || !(viewBox[2] > 0) || typeof svg.getBBox !== "function") return none;
    try {
      const box = svg.getBBox();
      if (!Number.isFinite(box.x) || !Number.isFinite(box.width) || !(box.width > 0)) return none;
      const stroke = typeof svg.querySelectorAll === "function" ? Array.from(svg.querySelectorAll("[stroke-width]")).reduce((maximum, element) => Math.max(maximum, Number(element.getAttribute("stroke-width")) || 0), 0) : 0;
      const clearance = Math.max(2, stroke / 2 + 1);
      const left = Math.max(0, Math.min(viewBox[2] - 1, Math.floor(box.x - viewBox[0] - clearance)));
      const right = Math.max(0, Math.min(viewBox[2] - left - 1, Math.floor(viewBox[0] + viewBox[2] - box.x - box.width - clearance)));
      return { left, right };
    } catch { return none; }
  }

  function applyChartExportInset(svg, left, right = 0) {
    if (!(left > 0 || right > 0)) return;
    const viewBox = String(svg.getAttribute("viewBox") || "").trim().split(/\s+/).map(Number);
    if (viewBox.length !== 4 || !(viewBox[2] > left + right)) return;
    svg.setAttribute("viewBox", `${viewBox[0] + left} ${viewBox[1]} ${viewBox[2] - left - right} ${viewBox[3]}`);
  }

  function chartSvgForExport(chartSvg, width, height, y, x = 0, left = 0, right = 0) {
    const cloneSvg = chartSvg.cloneNode(true);
    applyChartExportInset(cloneSvg, left, right);
    cloneSvg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    cloneSvg.setAttribute("x", String(x));
    cloneSvg.setAttribute("y", String(y));
    cloneSvg.setAttribute("width", String(width));
    cloneSvg.setAttribute("height", String(height));
    cloneSvg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    return new XMLSerializer().serializeToString(cloneSvg);
  }

  function wrapText(text, maxLength) {
    const words = String(text || "").split(/\s+/).filter(Boolean);
    const lines = [];
    let line = "";
    words.forEach((word) => {
      if ((line + " " + word).trim().length > maxLength && line) {
        lines.push(line);
        line = word;
      } else {
        line = (line + " " + word).trim();
      }
    });
    if (line) lines.push(line);
    return lines.slice(0, 4);
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  function safeName(fallback) {
    return (state.meta.title || fallback).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || fallback;
  }

  function iconBars() { return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20V4"/><path d="M4 20h16"/><rect x="7" y="11" width="3" height="6"/><rect x="12" y="7" width="3" height="10"/><rect x="17" y="13" width="3" height="4"/></svg>`; }
  function iconHorizontalBars() { return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4v16"/><path d="M4 20h16"/><rect x="7" y="6" width="10" height="3"/><rect x="7" y="11" width="6" height="3"/><rect x="7" y="16" width="13" height="3"/></svg>`; }
  function iconLine() { return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 18 9 11l4 3 7-9"/><path d="M4 20h16"/></svg>`; }
  function iconArea() { return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 18 9 11l4 3 7-9v15H4Z" fill="currentColor" opacity=".18"/></svg>`; }
  function iconDot() { return `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 5h16v1H4zm0 7h16v1H4zm0 7h16v1H4z" opacity=".25"/><circle cx="9" cy="5.5" r="2"/><circle cx="15" cy="12.5" r="2"/><circle cx="12" cy="19.5" r="2"/></svg>`; }
  function iconScatter() { return `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="7" cy="15" r="2"/><circle cx="12" cy="9" r="2"/><circle cx="17" cy="13" r="2"/><circle cx="19" cy="5" r="2"/></svg>`; }
  function iconPie() { return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a9 9 0 1 1-8 5"/><path d="M12 3v9h9"/></svg>`; }
  function iconDualAxis() { return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4v16M20 4v16M4 20h16"/><rect x="7" y="11" width="3" height="7" fill="currentColor" opacity=".25"/><rect x="12" y="7" width="3" height="11" fill="currentColor" opacity=".25"/><path d="m6 15 5-6 4 3 4-7"/></svg>`; }
  function iconWaterfall() { return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="12" width="4" height="7"/><rect x="10" y="7" width="4" height="8"/><rect x="16" y="10" width="4" height="9"/><path d="M8 12h2m4-5h2" stroke-dasharray="2 2"/></svg>`; }
  function iconTable() { return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="5" width="16" height="14"/><path d="M4 10h16M9 5v14M15 5v14"/></svg>`; }
  function iconCards() { return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="5" width="7" height="14"/><rect x="13" y="5" width="7" height="14"/></svg>`; }
  function iconHeat() { return `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="4" width="5" height="5" opacity=".3"/><rect x="10" y="4" width="5" height="5" opacity=".6"/><rect x="16" y="4" width="5" height="5"/><rect x="4" y="10" width="5" height="5" opacity=".7"/><rect x="10" y="10" width="5" height="5" opacity=".2"/><rect x="16" y="10" width="5" height="5" opacity=".5"/><rect x="4" y="16" width="5" height="5"/><rect x="10" y="16" width="5" height="5" opacity=".5"/><rect x="16" y="16" width="5" height="5" opacity=".25"/></svg>`; }
  function iconMap() { return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18 3 21V6l6-3 6 3 6-3v15l-6 3-6-3Z"/><path d="M9 3v15M15 6v15"/></svg>`; }

  loadProject();
}());
