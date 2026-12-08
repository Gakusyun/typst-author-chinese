const fs = require("fs");
const path = require("path");

const repo = path.resolve(__dirname, "..");
const docsDir = path.join(repo, "docs");

function walk(dir, base = dir, exts = [".md"]) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules" || entry.name === ".cache") continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walk(p, base, exts));
    else if (exts.some((e) => entry.name.endsWith(e)))
      out.push(path.relative(base, p).split(path.sep).join("/"));
  }
  return out;
}

let brokenLinks = 0;
let checkedLinks = 0;

function checkMarkdown(file, rel) {
  // Ignore links that are only examples inside code fences / inline code.
  const text = fs
    .readFileSync(file, "utf8")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`[^`\n]*`/g, "");
  for (const match of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    const target = match[1];
    if (/^(https?:|mailto:|#|\/)/.test(target)) continue;
    const [targetPath, anchor] = target.split("#");
    if (!targetPath) continue;
    checkedLinks++;
    const resolved = path.resolve(path.dirname(file), targetPath);
    if (!fs.existsSync(resolved)) {
      brokenLinks++;
      console.log("BROKEN LINK", rel, "->", target);
    }
  }
}

function checkDocCodePaths(file, rel) {
  const text = fs.readFileSync(file, "utf8");
  for (const match of text.matchAll(/`(docs\/[A-Za-z0-9_./-]+\.md)`/g)) {
    const target = path.join(repo, match[1]);
    checkedLinks++;
    if (!fs.existsSync(target)) {
      brokenLinks++;
      console.log("BROKEN DOC PATH", rel, "->", match[1]);
    }
  }
}

const skillFiles = walk(repo).filter((f) => !f.startsWith("docs/"));
for (const rel of skillFiles) {
  const file = path.join(repo, rel);
  checkMarkdown(file, rel);
  if (rel.startsWith("references/") || rel === "SKILL.md" || rel === "README.md") {
    checkDocCodePaths(file, rel);
  }
}

const docFiles = walk(docsDir);
for (const rel of docFiles) checkMarkdown(path.join(docsDir, rel), "docs/" + rel);

console.log(`checked ${checkedLinks} links, ${brokenLinks} broken`);
process.exitCode = brokenLinks ? 1 : 0;
