# Typst 0.15 迁移与新特性

本 skill 的 `docs/` 已更新到 Typst 0.15.1。以下是从 0.14 升级时最需要注意的变化。完整内容见 `docs/changelog/0.15.0.md` 和 `docs/changelog/0.15.1.md`。

## 破坏性变更（必须修改）

| 旧写法 | 0.15 写法 | 说明 |
|--------|-----------|------|
| `pattern` 类型 | `tiling` | 填充图案统一用 tiling |
| `path(...)` 元素 | `curve(...)` | 可视化中的路径元素删除，曲线用 curve |
| `pdf.embed` | `pdf.attach` | PDF 附件 |
| `image.decode()` | `image(bytes)` | 所有 `*.decode()` 函数删除，直接把 bytes 传给顶层函数 |
| `cbor.decode` / `csv.decode` / `json.decode` / `toml.decode` / `xml.decode` / `yaml.decode` | 对应顶层函数 | 同上 |
| 路径中的 `\` | 路径中的 `/` | 0.15 起反斜杠会直接报错 |
| `slice(end: .., count: ..)` | 二选一 | 同时指定 `end` 和 `count` 会报错 |
| `--timings`（无参数） | `--timings out.json` | 必须显式给出输出文件名 |
| `math.class` 递归作用 | 只作用于直接内容 | 依赖递归行为的公式需要调整 |
| `lr(size: ..)` 相对整体高度 | 相对内部内容高度 | 分隔符不参与 size 计算 |

其他破坏性变更：

- HTML 导出的 `box` / `block` 语义与分页导出一致：`box` 把块级内容变为行内，`block` 把行内内容变为块级。
- `html.script` / `html.style` 只接受字符串，不再接受任意 content。
- HTML 段落分组规则调整；自定义 HTML 元素建议按需包一层 `box` 或 `block`。
- SVG 导出不再输出 `typst-frame`、`typst-doc`、`typst-group`、`typst-shape`、`typst-text` 这些 class。
- CLI 不再支持非 Unicode 路径；Windows 盘符路径和保留文件名会显式报错。
- raw 语言标签、部分编号体系和符号名称有弃用或重命名，编译时会给出提示。

## 新特性

- **可变字体**：`text(variations: ...)`，常见轴 `wght` / `wdth` / `ital` / `slnt` / `opsz` 自动设置。字体族名中的 `Variable`、`Var`、`VF` 后缀会被去掉。
- **HTML 公式**：HTML 导出默认用 MathML，不再需要 `html.frame` 包公式。
- **bundle 导出**：`--features bundle` + `--format bundle`，一个项目输出多个 HTML/PDF/PNG/SVG/资源文件；用 `document("path")[...]` 和 `asset("path", bytes)` 创建。输出 HTML 时需同时启用 `html`，即 `--features bundle,html`。
- **多篇参考文献**：`bibliography` 新增 `target` 和 `group` 参数。
- **多 PDF 标准**：`--pdf-standard a-2a,ua-1` 可同时指定多个。
- **`within` 选择器**：`selector(...).within(ancestor)`，用于把查询限制在某个组件内。
- **`divider` 元素**：`#divider()` 表示主题分隔线，可用 show/set 规则定制。
- **专色**：支持 spot color / separation color。
- **文件 `path` 类型**：新增 `path` 类型，可跨文件和包边界传递项目相对路径；所有原来接受路径字符串的地方也接受它。
- **`typst eval`**：新的求值命令，取代 `typst query`；`query` 仍可用但已弃用。
- **列表与页面**：`list.marker-align`、`page.bleed`。
- **集合与计算**：字典和 `arguments` 支持 `map` / `filter`；`arguments` 支持命名字段访问；`range` 新增 `inclusive`；`calc` 新增 `asinh` / `acosh` / `atanh` / `erf` 与 `int.min` / `int.max`。
- **日期时间**：`datetime.today(offset: ..)` 的 offset 接受 duration，支持小时以下精度。
- **输出美化**：HTML、SVG、PDF 默认压缩输出；需要可读输出时加 `--pretty`。

## 与中文排版相关的修复

- 修复两端对齐时 CJK-Latin 间距不均的问题。
- 避免 `SimSun-ExtB` 被错误合并到 `SimSun` 字体族。
- `context text.font` 现在会反映 `covers` 字段。
- 改进 guillemets 等字符的断行；更新 Unicode 数据。
- 列表标记与首行基线对齐，跨页列表的标记/编号对齐问题修复。

## 升级检查清单

1. 全局搜索 `pattern`、`path(`（可视化）、`pdf.embed`、`*.decode(`、路径字符串中的 `\`。
2. 含多张文献表时改用 `target` / `group`，不要依赖旧的单表行为。
3. 若使用 `html.script` / `html.style`，改为传字符串。
4. CLI 脚本中的 `typst query` 改为 `typst eval`；`--timings` 补上文件名。
5. 对公式依赖 `math.class` 递归或 `lr(size:)` 旧行为的文档做视觉回归。
6. 用 `typst compile` 重新编译并检查警告中的弃用提示。
