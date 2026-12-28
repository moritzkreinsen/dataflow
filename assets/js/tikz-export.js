/* Convert the rendered preview into a self-contained TikZ figure. */
(() => {
  "use strict";

  const texSpecial = { "\\": "\\textbackslash{}", "{": "\\{", "}": "\\}", "%": "\\%", "$": "\\$", "&": "\\&", "#": "\\#", "_": "\\_", "^": "\\textasciicircum{}", "~": "\\textasciitilde{}" };
  const texUnicode = {
    "ß": "\\ss{}", "ẞ": "SS", "æ": "\\ae{}", "Æ": "\\AE{}", "œ": "\\oe{}", "Œ": "\\OE{}", "ø": "\\o{}", "Ø": "\\O{}", "ł": "\\l{}", "Ł": "\\L{}", "ı": "\\i{}", "ð": "d", "Ð": "D", "þ": "th", "Þ": "Th",
    "–": "--", "—": "---", "‘": "`", "’": "'", "“": "``", "”": "''", "…": "\\ldots{}", " ": "~", "€": "EUR", "£": "\\pounds{}", "¥": "JPY",
    "°": "\\ensuremath{^{\\circ}}", "±": "\\ensuremath{\\pm}", "×": "\\ensuremath{\\times}", "÷": "\\ensuremath{\\div}", "≤": "\\ensuremath{\\leq}", "≥": "\\ensuremath{\\geq}", "≠": "\\ensuremath{\\neq}", "∞": "\\ensuremath{\\infty}", "µ": "\\ensuremath{\\mu}"
  };
  const texAccents = { "\u0300": "`", "\u0301": "'", "\u0302": "^", "\u0303": "~", "\u0304": "=", "\u0306": "u", "\u0307": ".", "\u0308": '"', "\u030a": "r", "\u030b": "H", "\u030c": "v", "\u0327": "c", "\u0328": "k" };
  const greek = { α: "alpha", β: "beta", γ: "gamma", δ: "delta", ε: "epsilon", ζ: "zeta", η: "eta", θ: "theta", ι: "iota", κ: "kappa", λ: "lambda", μ: "mu", ν: "nu", ξ: "xi", π: "pi", ρ: "rho", σ: "sigma", ς: "varsigma", τ: "tau", υ: "upsilon", φ: "phi", χ: "chi", ψ: "psi", ω: "omega", Γ: "Gamma", Δ: "Delta", Θ: "Theta", Λ: "Lambda", Ξ: "Xi", Π: "Pi", Σ: "Sigma", Υ: "Upsilon", Φ: "Phi", Ψ: "Psi", Ω: "Omega" };

  function escapeTex(value) {
    const text = String(value).replace(/([\u{1f1e6}-\u{1f1ff}])([\u{1f1e6}-\u{1f1ff}])/gu, (_, first, second) => `[${String.fromCharCode(first.codePointAt(0) - 0x1f1e6 + 65, second.codePointAt(0) - 0x1f1e6 + 65)}]`);
    const chars = Array.from(text.normalize("NFD"));
    const result = [];
    for (let i = 0; i < chars.length; i++) {
      const character = chars[i];
      let output = texSpecial[character] || texUnicode[character] || (greek[character] ? `\\ensuremath{\\${greek[character]}}` : character.codePointAt(0) < 128 ? character : `\\texttt{[U+${character.codePointAt(0).toString(16).toUpperCase()}]}`);
      while (i + 1 < chars.length && texAccents[chars[i + 1]]) {
        const accent = texAccents[chars[++i]];
        if (output === "i") output = "\\i{}";
        else if (output === "j") output = "\\j{}";
        output = `\\${accent}{${output}}`;
      }
      result.push(output);
    }
    return result.join("");
  }
  const number = (n) => (Math.round(n * 100) / 100).toString();
  const point = (x, y) => `(${number(x)},${number(y)})`;

  function color(value) {
    const raw = String(value);
    const srgb = raw.match(/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+))?\s*\)$/);
    const match = srgb || raw.match(/^rgba?\(\s*([\d.]+)[, ]+\s*([\d.]+)[, ]+\s*([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)$/);
    if (!match) return null;
    const multiplier = srgb ? 255 : 1;
    const rgb = [1, 2, 3].map((index) => Math.round(+match[index] * multiplier));
    return { tikz: `{rgb,255:red,${rgb[0]};green,${rgb[1]};blue,${rgb[2]}}`, rgb, alpha: match[4] === undefined ? 1 : +match[4] };
  }

  async function loadImage(element) {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.referrerPolicy = "no-referrer";
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("Image loading timed out.")), 15000);
      image.onload = () => { clearTimeout(timer); resolve(); };
      image.onerror = () => { clearTimeout(timer); reject(new Error("Image access failed. The image server must allow cross-origin access (CORS).")); };
      image.src = element.currentSrc || element.src;
    });
    return image;
  }

  async function figure(stage, includeCaption, options = {}) {
    const bounds = stage.getBoundingClientRect();
    if (!bounds.width || !bounds.height) throw new Error("The preview is not visible.");
    if (stage.querySelector("image, foreignObject, canvas")) throw new Error("SVG images and canvas cannot be converted to TikZ.");
    const elements = Array.from(stage.querySelectorAll("img"));
    if (elements.length > 50) throw new Error("At most 50 images can be exported at once.");
    const images = new Map(await Promise.all(elements.map(async (element) => [element, await loadImage(element)])));
    const environment = options.environment === "table" ? "table" : "figure";
    const out = [`\\begin{${environment}}`, "\\centering", "\\resizebox{\\linewidth}{!}{%", "\\begin{tikzpicture}[x=0.75pt,y=-0.75pt]"];
    out.push(`\\clip ${point(0, 0)} rectangle ${point(bounds.width, bounds.height)};`);

    function rect(element, style, opacity) {
      const box = element.getBoundingClientRect();
      const x = box.left - bounds.left, y = box.top - bounds.top;
      const background = color(style.backgroundColor);
      if (background && background.alpha > 0) out.push(`\\path[fill=${background.tikz},fill opacity=${number(opacity * background.alpha)}] ${point(x, y)} rectangle ${point(x + box.width, y + box.height)};`);
      for (const [side, a, b] of [
        ["Top", [x, y], [x + box.width, y]], ["Right", [x + box.width, y], [x + box.width, y + box.height]],
        ["Bottom", [x, y + box.height], [x + box.width, y + box.height]], ["Left", [x, y], [x, y + box.height]]
      ]) {
        const width = parseFloat(style[`border${side}Width`]), stroke = color(style[`border${side}Color`]);
        if (width > 0 && style[`border${side}Style`] !== "none" && stroke && stroke.alpha > 0) out.push(`\\draw[draw=${stroke.tikz},draw opacity=${number(opacity * stroke.alpha)},line width=${number(width * 0.75)}pt] ${point(...a)} -- ${point(...b)};`);
      }
    }

    function textNode(text, x, y, style, opacity, anchor, angle = 0, scale = 1, svg = false) {
      if (!text.trim()) return;
      const fill = color(svg ? style.fill : style.color);
      if (!fill || !fill.alpha) return;
      const size = (parseFloat(style.fontSize) || 12) * scale * 0.75;
      const weight = parseInt(style.fontWeight, 10) >= 600 || style.fontWeight === "bold" ? "\\bfseries" : "";
      const italic = style.fontStyle === "italic" ? "\\itshape" : "";
      out.push(`\\node[anchor=${anchor},inner sep=0pt,text=${fill.tikz},text opacity=${number(opacity * fill.alpha)},rotate=${number(-angle)},font=\\fontsize{${number(size)}pt}{${number(size * 1.2)}pt}\\selectfont${weight}${italic}] at ${point(x, y)} {${escapeTex(text)}};`);
    }

    function svgNode(el, opacity) {
      const tag = el.localName;
      if (["defs", "title", "desc", "clipPath"].includes(tag)) return;
      const style = getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden") return;
      opacity *= Number(style.opacity);
      if (tag === "svg") {
        const box = el.getBoundingClientRect();
        out.push(`\\begin{scope}\\clip ${point(box.left - bounds.left, box.top - bounds.top)} rectangle ${point(box.right - bounds.left, box.bottom - bounds.top)};`);
        Array.from(el.children).forEach((child) => svgNode(child, opacity));
        out.push("\\end{scope}");
        return;
      }
      if (tag === "g" || tag === "a") {
        Array.from(el.children).forEach((child) => svgNode(child, opacity));
        return;
      }
      const matrix = el.getScreenCTM();
      if (!matrix) return;
      const transform = (p) => [matrix.a * p.x + matrix.c * p.y + matrix.e - bounds.left, matrix.b * p.x + matrix.d * p.y + matrix.f - bounds.top];
      const scale = Math.sqrt(Math.abs(matrix.a * matrix.d - matrix.b * matrix.c));
      if (tag === "text") {
        const [x, y] = transform({ x: parseFloat(el.getAttribute("x")) || 0, y: parseFloat(el.getAttribute("y")) || 0 });
        const anchor = style.textAnchor === "middle" ? "base" : style.textAnchor === "end" ? "base east" : "base west";
        textNode(el.textContent, x, y, style, opacity, anchor, Math.atan2(matrix.b, matrix.a) * 180 / Math.PI, scale, true);
        return;
      }
      if (!["path", "rect", "circle", "ellipse", "line", "polyline", "polygon"].includes(tag)) throw new Error(`Unsupported SVG element: ${tag}`);
      if (style.fill.startsWith("url(")) {
        const id = (el.getAttribute("fill") || "").match(/^url\(#([^)]*)\)$/);
        const gradient = id && el.ownerSVGElement.querySelector(`linearGradient[id="${CSS.escape(id[1])}"]`);
        const stops = gradient && gradient.querySelectorAll("stop");
        if (tag !== "rect" || !stops || stops.length !== 2) throw new Error("This SVG gradient cannot be converted.");
        const firstStyle = getComputedStyle(stops[0]), lastStyle = getComputedStyle(stops[1]);
        const first = color(firstStyle.stopColor), last = color(lastStyle.stopColor);
        if (!first || !last) throw new Error("Invalid SVG gradient colors.");
        const x = parseFloat(el.getAttribute("x")) || 0, y = parseFloat(el.getAttribute("y")) || 0;
        const w = parseFloat(el.getAttribute("width")), h = parseFloat(el.getAttribute("height"));
        const a = transform({ x, y }), b = transform({ x: x + w, y: y + h });
        const fade = (c, stop) => {
          const alpha = c.alpha * (parseFloat(stop.stopOpacity) || 0);
          const rgb = c.rgb.map((channel) => Math.round(255 + (channel - 255) * alpha));
          return `{rgb,255:red,${rgb[0]};green,${rgb[1]};blue,${rgb[2]}}`;
        };
        out.push(`\\shade[left color=${fade(first, firstStyle)},right color=${fade(last, lastStyle)},opacity=${number(opacity)}] ${point(...a)} rectangle ${point(...b)};`);
        return;
      }
      const fill = color(style.fill), stroke = color(style.stroke);
      const options = [];
      if (fill && fill.alpha) options.push(`fill=${fill.tikz}`, `fill opacity=${number(opacity * fill.alpha * (parseFloat(style.fillOpacity) || 0))}`);
      else options.push("fill=none");
      if (stroke && stroke.alpha) options.push(`draw=${stroke.tikz}`, `draw opacity=${number(opacity * stroke.alpha * (parseFloat(style.strokeOpacity) || 0))}`, `line width=${number((parseFloat(style.strokeWidth) || 1) * scale * 0.75)}pt`);
      else options.push("draw=none");
      options.push("even odd rule", "line join=round", "line cap=round");
      const attr = (name) => parseFloat(el.getAttribute(name)) || 0;
      if (tag === "line") {
        out.push(`\\path[${options.join(",")}] ${point(...transform({ x: attr("x1"), y: attr("y1") }))} -- ${point(...transform({ x: attr("x2"), y: attr("y2") }))};`);
        return;
      }
      if (tag === "rect" && !attr("rx") && !attr("ry")) {
        const x = attr("x"), y = attr("y"), w = attr("width"), h = attr("height");
        if (w > 0 && h > 0) {
          const corners = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(([px, py]) => point(...transform({ x: px, y: py })));
          out.push(`\\path[${options.join(",")}] ${corners.join(" -- ")} -- cycle;`);
        }
        return;
      }
      const parts = tag === "path" ? (el.getAttribute("d") || "").match(/[Mm][^Mm]*/g) || [] : [null];
      const paths = [];
      for (const part of parts) {
        let geometry = el;
        if (part !== null) {
          geometry = document.createElementNS("http://www.w3.org/2000/svg", "path");
          geometry.setAttribute("d", part);
        }
        const length = geometry.getTotalLength();
        if (!Number.isFinite(length) || length <= 0) continue;
        const minimumSteps = tag === "circle" || tag === "ellipse" ? 16 : 1;
        const steps = Math.max(minimumSteps, Math.min(12000, Math.ceil(length * Math.max(scale, 0.1) / 2)));
        const points = [];
        for (let i = 0; i <= steps; i++) points.push(point(...transform(geometry.getPointAtLength(length * i / steps))));
        paths.push(points.join(" -- ") + ((part && /[zZ]\s*$/.test(part)) || ["rect", "circle", "ellipse", "polygon"].includes(tag) ? " -- cycle" : ""));
      }
      if (paths.length) out.push(`\\path[${options.join(",")}] ${paths.join(" ")};`);
    }

    function htmlNode(el, opacity) {
      const style = getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden" || el.classList.contains("chart-tooltip") || el.classList.contains("visually-hidden") || el.getAttribute("aria-hidden") === "true") return;
      opacity *= Number(style.opacity);
      if (el.namespaceURI === "http://www.w3.org/2000/svg") { svgNode(el, opacity / (Number(style.opacity) || 1)); return; }
      if (["INPUT", "NAV"].includes(el.tagName)) return;
      rect(el, style, opacity);
      if (el.classList.contains("table-header-rotated")) {
        const box = el.getBoundingClientRect();
        textNode(el.textContent, (box.left + box.right) / 2 - bounds.left, (box.top + box.bottom) / 2 - bounds.top, style, opacity, "center", el.classList.contains("table-header-counterclockwise") ? -90 : 90);
        return;
      }
      if (el.tagName === "IMG") {
        const image = images.get(el), box = el.getBoundingClientRect();
        const width = Math.max(1, Math.min(64, Math.ceil(box.width))), height = Math.max(1, Math.min(64, Math.ceil(box.height)));
        const canvas = document.createElement("canvas");
        canvas.width = width; canvas.height = height;
        const ctx = canvas.getContext("2d");
        const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
        const w = image.naturalWidth * scale, h = image.naturalHeight * scale;
        ctx.drawImage(image, (width - w) / 2, (height - h) / 2, w, h);
        let pixels;
        try { pixels = ctx.getImageData(0, 0, width, height).data; }
        catch (_) { throw new Error("Image pixels are unavailable. The image server must allow cross-origin access (CORS)."); }
        const x = box.left - bounds.left, y = box.top - bounds.top;
        for (let row = 0; row < height; row++) {
          for (let col = 0; col < width;) {
            const i = (row * width + col) * 4;
            let end = col + 1;
            while (end < width && [0, 1, 2, 3].every((offset) => pixels[i + offset] === pixels[(row * width + end) * 4 + offset])) end++;
            if (pixels[i + 3]) {
              const fill = `{rgb,255:red,${pixels[i]};green,${pixels[i + 1]};blue,${pixels[i + 2]}}`;
              out.push(`\\path[fill=${fill},fill opacity=${number(opacity * pixels[i + 3] / 255)},draw=none] ${point(x + col * box.width / width, y + row * box.height / height)} rectangle ${point(x + end * box.width / width, y + (row + 1) * box.height / height)};`);
            }
            col = end;
          }
        }
        return;
      }
      for (const node of el.childNodes) {
        if (node.nodeType === Node.ELEMENT_NODE) htmlNode(node, opacity);
        else if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
          const range = document.createRange(), lines = [];
          for (const match of node.textContent.matchAll(/\S+/g)) {
            range.setStart(node, match.index);
            range.setEnd(node, match.index + match[0].length);
            const box = range.getBoundingClientRect();
            const previous = lines[lines.length - 1];
            if (previous && Math.abs(previous.top - box.top) < 1) previous.text += ` ${match[0]}`;
            else lines.push({ text: match[0], left: box.left, top: box.top, height: box.height });
          }
          lines.forEach((line) => textNode(line.text, line.left - bounds.left, line.top - bounds.top + line.height * 0.8, style, opacity, "base west"));
        }
      }
    }
    htmlNode(stage, 1);
    out.push("\\end{tikzpicture}", "}");
    if (includeCaption) out.push("\\caption{Caption}", `\\label{${environment === "table" ? "tab" : "fig"}:placeholder}`);
    out.push(`\\end{${environment}}`);
    return out.join("\n") + "\n";
  }

  window.figureTikzExport = figure;
})();
