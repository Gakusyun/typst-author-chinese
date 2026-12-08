#!/usr/bin/env node
/**
 * Sync the bundled Typst documentation (`docs/`) from typst.app.
 *
 * Usage:
 *   node fetch-docs.js                 # fetch latest docs into ../docs
 *   node fetch-docs.js --out ../docs   # explicit output directory
 *   node fetch-docs.js --offline       # reconvert cached HTML (no network)
 *   node fetch-docs.js --prune         # delete stale .md files not on the site
 *
 * The script always fetches the latest documentation served by typst.app.
 * There is no version pin: run it when a new Typst release is out.
 */

const fs = require("fs");
const path = require("path");
const { convert } = require("./lib/convert");
const { rewriteDocLinks } = require("./lib/rewrite-links");

const repo = path.resolve(__dirname, "..");
const defaults = {
  base: "https://typst.app",
  out: path.join(repo, "docs"),
  cache: path.join(__dirname, ".cache"),
  concurrency: 5,
  offline: false,
  prune: false,
};

function parseArgs(argv) {
  const opts = { ...defaults };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      opts.help = true;
    } else if (arg === "--offline") {
      opts.offline = true;
    } else if (arg === "--prune") {
      opts.prune = true;
    } else if (arg === "--out") {
      opts.out = path.resolve(argv[++i]);
    } else if (arg === "--cache") {
      opts.cache = path.resolve(argv[++i]);
    } else if (arg === "--base") {
      opts.base = argv[++i].replace(/\/$/, "");
    } else if (arg === "--concurrency") {
      opts.concurrency = Math.max(1, Number(argv[++i]) || 1);
    } else {
      throw new Error("unknown argument: " + arg);
    }
  }
  return opts;
}

// Category index pages live at `reference/<category>/index.md`.
// If Typst adds a new category, add it here (the script warns about unknowns).
const CATEGORY_URLS = new Set([
  "reference/data-loading",
  "reference/foundations",
  "reference/html",
  "reference/introspection",
  "reference/layout",
  "reference/math",
  "reference/model",
  "reference/pdf",
  "reference/symbols",
  "reference/text",
  "reference/visualize",
]);
const INDEX_ROOTS = new Set(["reference", "tutorial", "guides", "changelog"]);

function targetPath(url, outDir) {
  if (url === "/docs/") return "index.md";
  const p = url.replace(/^\/docs\//, "").replace(/\/$/, "");
  if (INDEX_ROOTS.has(p) || CATEGORY_URLS.has(p)) return p + "/index.md";
  for (const candidate of [p + ".md", p + "/index.md"]) {
    if (fs.existsSync(path.join(outDir, candidate))) return candidate;
  }
  return p + ".md";
}

function extractDocUrls(html) {
  const urls = new Set();
  for (const match of html.matchAll(/href="(\/docs\/[^"#]*?)"/g)) {
    const url = match[1];
    if (url === "/docs/" || /^\/docs\/(reference|tutorial|guides|changelog)(\/|$)/.test(url)) {
      urls.add(url.replace(/\/$/, "") || url);
    }
  }
  // Keep the overview URL with its trailing slash.
  if (urls.has("/docs")) {
    urls.delete("/docs");
    urls.add("/docs/");
  }
  return [...urls].sort();
}

function cacheFileFor(url) {
  const key = url.replace(/^\/docs\/?/, "").replace(/\/$/, "").replace(/[\\/]+/g, "__") || "index";
  return key + ".html";
}

async function fetchText(url, attempts = 3) {
  let lastError;
  for (let attempt = 0; attempt < attempts; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { "user-agent": "typst-author-chinese docs sync" },
        signal: AbortSignal.timeout ? AbortSignal.timeout(60000) : undefined,
      });
      if (res.ok) return await res.text();
      lastError = new Error("HTTP " + res.status + " for " + url);
    } catch (e) {
      lastError = e;
    }
    await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)));
  }
  throw lastError;
}

async function collectOnline(opts) {
  const navUrl = opts.base + "/docs/";
  console.log("fetching", navUrl);
  const navHtml = await fetchText(navUrl);
  fs.mkdirSync(path.join(opts.cache, "html"), { recursive: true });
  fs.writeFileSync(path.join(opts.cache, "nav.html"), navHtml);

  const urls = extractDocUrls(navHtml);
  console.log("pages:", urls.length);

  const results = [];
  const failures = [];
  const queue = urls.slice();

  async function worker() {
    while (queue.length) {
      const url = queue.shift();
      try {
        const html = await fetchText(opts.base + url);
        const htmlFile = cacheFileFor(url);
        fs.writeFileSync(path.join(opts.cache, "html", htmlFile), html);
        const rel = targetPath(url, opts.out);
        const md = convert(html, opts.base + url).md;
        results.push({ url, rel, htmlFile, md });
        console.log("ok", url, "->", rel);
      } catch (e) {
        failures.push(url + ": " + e.message);
        console.error("FAIL", url, e.message);
      }
    }
  }

  await Promise.all(Array.from({ length: opts.concurrency }, worker));
  results.sort((a, b) => a.rel.localeCompare(b.rel));

  const manifest = results.map(({ url, rel, htmlFile }) => ({ url, rel, htmlFile }));
  fs.mkdirSync(opts.cache, { recursive: true });
  fs.writeFileSync(path.join(opts.cache, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
  return { results, failures };
}

function collectOffline(opts) {
  const manifestFile = path.join(opts.cache, "manifest.json");
  if (!fs.existsSync(manifestFile)) {
    throw new Error("no cache manifest at " + manifestFile + " (run without --offline first)");
  }
  const manifest = JSON.parse(fs.readFileSync(manifestFile, "utf8"));
  const results = [];
  const failures = [];
  for (const item of manifest) {
    try {
      const html = fs.readFileSync(path.join(opts.cache, "html", item.htmlFile), "utf8");
      const md = convert(html, opts.base + item.url).md;
      results.push({ ...item, md });
      console.log("ok", item.url, "->", item.rel);
    } catch (e) {
      failures.push(item.url + ": " + e.message);
      console.error("FAIL", item.url, e.message);
    }
  }
  return { results, failures };
}

function walkMarkdown(dir, base = dir) {
  let out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walkMarkdown(p, base));
    else if (entry.name.endsWith(".md"))
      out.push(path.relative(base, p).split(path.sep).join("/"));
  }
  return out;
}

function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
  if (opts.help) {
    console.log(
      [
        "Usage: node fetch-docs.js [options]",
        "",
        "  --out <dir>          Output directory (default: ../docs)",
        "  --cache <dir>        HTML cache directory (default: .cache)",
        "  --base <url>         Documentation origin (default: https://typst.app)",
        "  --concurrency <n>    Parallel requests (default: 5)",
        "  --offline            Reconvert cached HTML without network access",
        "  --prune              Remove .md files that no longer exist on the site",
      ].join("\n")
    );
    return;
  }

  (async () => {
    const { results, failures } = opts.offline ? collectOffline(opts) : await collectOnline(opts);

    if (failures.length) {
      console.error("\n" + failures.length + " page(s) failed:");
      console.error(failures.join("\n"));
      if (path.resolve(opts.out) === path.resolve(defaults.out)) {
        console.error("Aborting without modifying " + opts.out + " (rerun after fixing the failures).");
        process.exit(1);
      }
    }
    if (!results.length) throw new Error("no pages were converted");

    fs.mkdirSync(opts.out, { recursive: true });
    const targets = new Set(results.map((r) => r.rel));
    for (const { rel, md } of results) {
      const file = path.join(opts.out, rel);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, md);
    }

    const stale = walkMarkdown(opts.out).filter((rel) => !targets.has(rel));
    if (stale.length) {
      if (opts.prune) {
        for (const rel of stale) {
          fs.unlinkSync(path.join(opts.out, rel));
          console.log("pruned", rel);
        }
      } else {
        console.warn("\nStale .md files (use --prune to remove):");
        for (const rel of stale) console.warn("  " + rel);
      }
    }

    const { rewritten, unresolved } = rewriteDocLinks(opts.out);
    console.log("\nwrote " + results.length + " pages to " + opts.out);
    console.log("rewrote " + rewritten + " internal links");
    if (unresolved.size) {
      console.log("unresolved links (left absolute):");
      for (const [url, count] of [...unresolved].sort((a, b) => b[1] - a[1])) {
        console.log("  " + count + " " + url);
      }
    }
    console.log("next: node check-links.js");
    process.exitCode = failures.length ? 1 : 0;
  })().catch((e) => {
    console.error(e.stack || e.message);
    process.exit(1);
  });
}

main();
