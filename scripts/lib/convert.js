const fs = require("fs");
const domino = require("@mixmark-io/domino");
const TurndownService = require("turndown");
const { gfm } = require("turndown-plugin-gfm");

function hasClass(el, cls) {
  return (" " + (el.getAttribute("class") || "") + " ").indexOf(" " + cls + " ") !== -1;
}

function all(root, tag) {
  return Array.from(root.getElementsByTagName(tag || "*"));
}

function removeAll(root, pred) {
  for (const el of all(root)) if (pred(el)) el.parentNode.removeChild(el);
}

function unwrap(el) {
  const parent = el.parentNode;
  while (el.firstChild) parent.insertBefore(el.firstChild, el);
  parent.removeChild(el);
}

function replaceWith(el, node) {
  el.parentNode.replaceChild(node, el);
}

function collectParamNames(main) {
  const map = { top: [], constructor: [], defs: {} };
  let current = null;
  for (const h of all(main)) {
    if (h.tagName !== "H3" && h.tagName !== "H4") continue;
    const id = h.getAttribute("id") || "";
    const code = h.getElementsByTagName("code")[0];
    const name = (code ? code.textContent : "").trim();
    if (id.startsWith("parameters-") && h.tagName === "H3") {
      map.top.push(name || id.slice("parameters-".length));
    } else if (id.startsWith("constructor-") && h.tagName === "H3") {
      map.constructor.push(name || id.slice("constructor-".length));
    } else if (id.startsWith("definitions-") || id.startsWith("functions-")) {
      const prefix = id.startsWith("definitions-") ? "definitions-" : "functions-";
      const rest = id.slice(prefix.length);
      if (h.tagName === "H3") {
        current = name || rest;
        map.defs[current] = [];
      } else if (h.tagName === "H4" && current && rest.startsWith(current + "-")) {
        map.defs[current].push(name || rest.slice(current.length + 1));
      }
    }
  }
  return map;
}

function inside(node, ancestor) {
  while (node) {
    if (node === ancestor) return true;
    node = node.parentNode;
  }
  return false;
}

function signatureBlock(doc, el, pageType, paramMap, nsPrefix) {
  const fnEl = all(el, "span").find((s) => hasClass(s, "typ-func"));
  const fnName = fnEl ? fnEl.textContent.trim() : "";
  const argsEl = all(el).find((d) => hasClass(d, "arguments"));
  const names = paramMap.defs[fnName] || (paramMap.top.length ? paramMap.top : paramMap.constructor);
  const used = new Set();
  const lines = [];
  if (argsEl) {
    const params = all(argsEl, "span").filter((s) => hasClass(s, "overview-param"));
    for (const p of params) {
      const anchors = all(p, "a");
      const nameAnchor = anchors.find((a) => {
        const href = a.getAttribute("href") || "";
        return href.startsWith("#parameters-") || href.startsWith("#definitions-") || href.startsWith("#constructor-") || href.startsWith("#functions-");
      });
      const types = all(p)
        .filter((n) => hasClass(n, "pill") && n !== nameAnchor)
        .map((n) => n.textContent.trim())
        .filter(Boolean);
      const typeStr = types.join(" | ");
      if (nameAnchor) {
        const n = nameAnchor.textContent.trim();
        used.add(n);
        lines.push(n + (typeStr ? ": " + typeStr : ""));
      } else {
        const inferred = names.find((n) => !used.has(n)) || "";
        if (inferred) used.add(inferred);
        lines.push((inferred ? inferred + ": " : "") + typeStr);
      }
    }
  }

  // Return type: pills after the argument list.
  const retTypes = all(el)
    .filter((n) => hasClass(n, "pill") && (!argsEl || !inside(n, argsEl)))
    .map((n) => n.textContent.trim())
    .filter(Boolean);
  const ret = retTypes.join(" | ");

  let qualified = fnName;
  if (paramMap.defs[fnName] && pageType && fnName !== pageType) qualified = pageType + "." + fnName;
  if (nsPrefix) qualified = nsPrefix + qualified;

  let signature;
  if (lines.length > 1) {
    signature = qualified + "(\n" + lines.map((l) => "  " + l + ",").join("\n") + "\n)" + (ret ? " -> " + ret : "");
  } else {
    const inner = lines.length ? lines[0] : "";
    signature = qualified + "(" + inner + ")" + (ret ? " -> " + ret : "");
  }
  const pre = doc.createElement("pre");
  const code = doc.createElement("code");
  code.setAttribute("class", "language-typst");
  code.textContent = signature;
  pre.appendChild(code);
  return pre;
}

function convert(html, url, pageTitleFallback) {
  const doc = domino.createDocument(html);
  const main = doc.getElementsByTagName("main")[0];
  if (!main) throw new Error("no <main> in " + url);

  const titleEl = doc.getElementsByTagName("title")[0];
  const pageTitle = ((titleEl && titleEl.textContent) || pageTitleFallback || "")
    .replace(/\s*-\s*Typst Documentation\s*$/, "")
    .trim();

  // Chrome inside main.
  removeAll(main, (el) => hasClass(el, "breadcrumbs") || hasClass(el, "page-end-buttons") || hasClass(el, "tooltip-context") || hasClass(el, "preview") || hasClass(el, "sources-link") || (el.tagName === "BUTTON" && hasClass(el, "copy")) || (el.tagName === "IMG" && (el.getAttribute("src") || "").includes("16-search")));

  // Previewed code: keep the <pre> only.
  for (const el of all(main)) {
    if (hasClass(el, "previewed-code")) {
      const pre = el.getElementsByTagName("pre")[0];
      if (pre) replaceWith(el, pre);
      else unwrap(el);
    }
  }

  // Details: drop summary, keep body.
  for (const el of Array.from(main.getElementsByTagName("details"))) {
    removeAll(el, (x) => x.tagName === "SUMMARY");
    unwrap(el);
  }

  // Category index cards: separate function link from its description.
  for (const li of all(main, "li")) {
    const children = Array.from(li.children || []);
    if (children.length >= 2 && children[0].tagName === "A" && children[1].tagName === "SPAN") {
      li.insertBefore(doc.createTextNode(" — "), children[1]);
    }
  }

  // Definition lists (e.g. the label glossary on the reference index):
  // turn <dt>/<dd> pairs into "**label** — description" paragraphs.
  // The first <p> inside a <dd> is merged into the label paragraph.
  for (const dl of Array.from(main.getElementsByTagName("dl"))) {
    let label = "";
    for (const child of Array.from(dl.children || [])) {
      if (child.tagName === "DT") {
        label = child.textContent.trim();
      } else if (child.tagName === "DD") {
        const isStrPill = label === "str" && child.textContent.trim().startsWith("These pills");
        const first = doc.createElement("p");
        if (label && !isStrPill) {
          const strong = doc.createElement("strong");
          strong.textContent = label;
          first.appendChild(strong);
          first.appendChild(doc.createTextNode(" — "));
        }
        if (isStrPill) {
          const code = doc.createElement("code");
          code.textContent = "str";
          first.appendChild(code);
          first.appendChild(doc.createTextNode("（类型 pill）"));
        }
        const paragraphs = [first];
        let current = first;
        let mergeNextParagraph = !isStrPill;
        for (const node of Array.from(child.childNodes)) {
          if (node.nodeType === 1 && node.tagName === "P") {
            if (mergeNextParagraph) {
              while (node.firstChild) current.appendChild(node.firstChild);
              mergeNextParagraph = false;
            } else {
              current = doc.createElement("p");
              paragraphs.push(current);
              while (node.firstChild) current.appendChild(node.firstChild);
            }
          } else {
            current.appendChild(node);
            if (current === first && !isStrPill) mergeNextParagraph = false;
          }
        }
        for (const paragraph of paragraphs) dl.parentNode.insertBefore(paragraph, dl);
        label = "";
      }
    }
    dl.parentNode.removeChild(dl);
  }

  // Parameter modifiers.
  removeAll(main, (el) => el.tagName === "SMALL" && hasClass(el, "mod"));
  for (const el of Array.from(main.getElementsByTagName("small"))) {
    if (hasClass(el, "default")) {
      const p = doc.createElement("p");
      p.textContent = "Default: " + el.textContent.replace(/^Default:\s*/, "").trim();
      replaceWith(el, p);
    }
  }

  // Function page heading.
  const h1 = main.getElementsByTagName("h1")[0];
  let pageType = "";
  let nsPrefix = "";
  if (url.includes("/reference/math/")) nsPrefix = "math.";
  else if (url.includes("/reference/html/")) nsPrefix = "html.";
  else if (url.includes("/reference/pdf/")) nsPrefix = "pdf.";

  if (h1) {
    const code = h1.getElementsByTagName("code")[0];
    const pill = all(h1, "span").find((s) => hasClass(s, "pill"));
    if (pill) pageType = pill.textContent.trim();
    if (code) {
      const fnName = nsPrefix + code.textContent.trim();
      const h = doc.createElement("h1");
      h.textContent = pageTitle;
      const h2 = doc.createElement("h1");
      h2.textContent = fnName;
      main.insertBefore(h, main.firstChild);
      main.insertBefore(h2, h.nextSibling);
      main.removeChild(h1);
    } else if (pill) {
      const h = doc.createElement("h1");
      h.textContent = pageTitle;
      replaceWith(h1, h);
    }
  }

  const paramMap = collectParamNames(main);
  if (!pageType && !nsPrefix && Object.keys(paramMap.defs).length) {
    const last = url.replace(/\/$/, "").split("/").pop();
    if (last) pageType = last;
  }

  // Qualify definition headings with the type/module name.
  if (pageType) {
    for (const h of all(main, "h3")) {
      const id = h.getAttribute("id") || "";
      if (!id.startsWith("definitions-") && !id.startsWith("functions-")) continue;
      const prefix = id.startsWith("definitions-") ? "definitions-" : "functions-";
      const code = h.getElementsByTagName("code")[0];
      const fn = code ? code.textContent.trim() : id.slice(prefix.length);
      if (code && fn !== pageType) code.textContent = pageType + "." + fn;
    }
  }

  // Code definitions become fenced code blocks.
  for (const el of all(main)) {
    if (hasClass(el, "code-definition")) {
      replaceWith(el, signatureBlock(doc, el, pageType, paramMap, nsPrefix));
    }
  }
  for (const el of Array.from(main.getElementsByTagName("code"))) {
    const lang = el.getAttribute("data-lang");
    if (lang) el.setAttribute("class", "language-" + lang);
    // Flatten syntax-highlighting markup inside inline code.
    if (el.parentNode && el.parentNode.tagName !== "PRE") {
      el.textContent = el.textContent;
    }
  }
  removeAll(main, (el) => el.tagName === "BUTTON");

  const turndown = new TurndownService({
    headingStyle: "atx",
    codeBlockStyle: "fenced",
    bulletListMarker: "-",
    emDelimiter: "_",
    strongDelimiter: "**",
  });
  turndown.use(gfm);
  turndown.addRule("fencedCodeWithLang", {
    filter: (node) => node.nodeName === "PRE",
    replacement: (content, node) => {
      const code = node.querySelector("code");
      if (!code) return "\n\n```\n" + node.textContent.replace(/\n$/, "") + "\n```\n\n";
      let lang = "";
      const cls = (code.getAttribute("class") || "").split(/\s+/);
      for (const c of cls) if (c.startsWith("language-")) lang = c.slice(9);
      if (lang === "typ") lang = "typst";
      const text = code.textContent.replace(/\n$/, "");
      return "\n\n```" + lang + "\n" + text + "\n```\n\n";
    },
  });

  let md = turndown.turndown(main.innerHTML || "");
  if (url.includes("/changelog/")) {
    md = md.replace(/\n## Contributors\s*[\s\S]*$/i, "");
    md = md.replace(/\[!\[Link\]\(\/assets\/icons\/16-link\.svg\)\]\(([^)]*)\)/g, "[link]($1)");
  }
  if (url.replace(/\/$/, "") === "https://typst.app/docs") {
    // The overview page has two icon cards; flatten them into plain links.
    md = md.replace(
      /\[!\[[^\]]*\]\(\/assets\/icons\/[^)]*\)\*\*([^*]+)\*\*\n\n([^\n]+)\n\n\]\(([^)]+)\)/g,
      "[**$1**]($3) — $2\n\n"
    );
  }
  md = md
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  // Symbol and emoji pages render their tables from <template> grids.
  const symbolItems = all(doc, "li").filter((li) => li.getAttribute("data-codex-name"));
  if (symbolItems.length) {
    const esc = (s) => (s || "").replace(/\|/g, "\\|").replace(/\s*\n\s*/g, " ");
    const rows = symbolItems.map((li) => {
      const value = li.getAttribute("data-value") || "";
      const name = li.getAttribute("data-codex-name") || "";
      const cls = li.getAttribute("data-math-class") || "None";
      return "| " + esc(value) + " | " + esc(name) + " | " + esc(cls) + " |";
    });
    md += "\n\n| Symbol | Name | Math Class |\n| --- | --- | --- |\n" + rows.join("\n");
  }

  return { pageTitle, md: md + "\n" };
}

if (require.main === module) {
  const [htmlFile, url] = process.argv.slice(2);
  const res = convert(fs.readFileSync(htmlFile, "utf8"), url || htmlFile);
  process.stdout.write(res.md);
}

module.exports = { convert };
