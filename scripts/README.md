# 文档同步脚本

把 typst.app 的官方文档抓取并转换为本 skill 使用的 Markdown，输出到 `../docs/`。

## 安装

需要 Node.js 18+。

```bash
cd scripts
npm ci
```

## 使用

```bash
# 抓取最新官方文档，写入 ../docs
npm run fetch

# 只从上次缓存的 HTML 重新转换（不联网）
npm run offline

# 先输出到临时目录检查，再手动替换
node fetch-docs.js --out /tmp/typst-docs-new

# 删除网站上已不存在的旧 .md（例如某个函数文档被移除）
node fetch-docs.js --prune

# 检查仓库内 Markdown 链接与 docs/ 路径是否有效
npm run check
```

常用选项：

| 选项 | 说明 |
|------|------|
| `--out <dir>` | 输出目录，默认 `../docs` |
| `--cache <dir>` | HTML 缓存目录，默认 `.cache/` |
| `--base <url>` | 文档站点，默认 `https://typst.app` |
| `--concurrency <n>` | 并发抓取数，默认 5 |
| `--offline` | 用 `.cache/manifest.json` 重新转换，不联网 |
| `--prune` | 删除输出目录中网站上已不存在的 `.md` |

## 脚本做了什么

- 从 `/docs/` 页面的导航提取全部文档 URL（tutorial、guides、reference、changelog）。
- 抓取 HTML 并转换为 Markdown：
  - 函数页生成 `# 页面标题` + `# 函数名`；类型页保留 `# Boolean` 形式。
  - `math.` / `html.` / `pdf.` 命名空间会补全到函数名。
  - 参数类型、默认值、示例、代码块保留；符号/表情页从模板中提取完整表格。
  - changelog 去掉贡献者头像列表；链接图标简化为 `[link](…)`。
  - 参考首页的图例定义列表转为 `**Element** — …` 段落。
- 将文档内部的 `/docs/...` 绝对链接改写为相对 `.md` 链接。
- 输出 HTML 缓存和 `manifest.json`，可用 `--offline` 重复转换。

## 注意事项

- 脚本总是同步 typst.app 上的**最新**文档，不指定 Typst 版本；升级 Typst 后运行即可。
- 若官方新增 `reference/<新分类>/` 分类页，请在 `fetch-docs.js` 的 `CATEGORY_URLS` 中补一行。
- 默认写入 `../docs` 前会先抓取全部页面；若有页面抓取失败，默认目录不会被修改。
- `docs/` 中的图片仍使用 `/assets/...` 网站路径，图片资源未打包进仓库。
- 更新后建议运行 `npm run check`，并抽查 `docs/changelog/` 与新增页面。
