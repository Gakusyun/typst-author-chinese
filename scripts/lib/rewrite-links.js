const fs = require("fs");
const path = require("path");

function walk(dir, base = dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walk(p, base));
    else if (entry.name.endsWith(".md"))
      out.push(path.relative(base, p).split(path.sep).join("/"));
  }
  return out;
}

/**
 * Rewrite absolute typst.app documentation links (`/docs/...`) in Markdown
 * files to relative `.md` links, so the bundled docs work offline.
 *
 * Returns { rewritten, unresolved } where unresolved is a Map of
 * URL path -> occurrence count.
 */
function rewriteDocLinks(docsDir) {
  const files = walk(docsDir);

  function urlToLocal(urlPath) {
    const p = urlPath.replace(/^\/docs\//, "").replace(/\/$/, "");
    if (!p) return "index.md";
    for (const candidate of [p + ".md", p + "/index.md"]) {
      if (fs.existsSync(path.join(docsDir, candidate))) return candidate;
    }
    return null;
  }

  let rewritten = 0;
  const unresolved = new Map();

  for (const rel of files) {
    const file = path.join(docsDir, rel);
    const src = fs.readFileSync(file, "utf8");
    const dir = path.posix.dirname(rel);
    const out = src.replace(/\]\((\/docs\/[^)\s]+)\)/g, (match, url) => {
      const hashIndex = url.indexOf("#");
      const urlPath = hashIndex === -1 ? url : url.slice(0, hashIndex);
      const anchor = hashIndex === -1 ? "" : url.slice(hashIndex);
      const local = urlToLocal(urlPath);
      if (!local) {
        unresolved.set(urlPath, (unresolved.get(urlPath) || 0) + 1);
        return match;
      }
      let relLink = path.posix.relative(dir, local);
      if (!relLink) relLink = path.posix.basename(local);
      rewritten++;
      return "](" + relLink + anchor + ")";
    });
    if (out !== src) fs.writeFileSync(file, out);
  }

  return { rewritten, unresolved };
}

module.exports = { rewriteDocLinks };

if (require.main === module) {
  const docsDir = process.argv[2];
  if (!docsDir) {
    console.error("usage: node rewrite-links.js <docs-dir>");
    process.exit(1);
  }
  const { rewritten, unresolved } = rewriteDocLinks(docsDir);
  console.log("rewritten links:", rewritten);
  if (unresolved.size) {
    console.log("unresolved /docs/ links (left as-is):");
    for (const [url, count] of [...unresolved].sort((a, b) => b[1] - a[1])) {
      console.log(count, url);
    }
  }
}
