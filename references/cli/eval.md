# typst eval — 求值表达式

求值一段 Typst 代码，可选地在某个文档的上下文中执行。Typst 0.15 起取代已弃用的 `typst query`。

```
typst eval [OPTIONS] <EXPRESSION>
```

## 参数

| 参数 | 说明 |
|------|------|
| `<EXPRESSION>` | 要执行的 Typst 代码表达式 |

## 选项

| 选项 | 说明 |
|------|------|
| `--in <FILE>` | 在该文档的上下文中求值，可做文档内省；`-` 表示从 stdin 读取 |
| `--target <paged\|html\|bundle>` | 编译目标（默认 paged） |
| `--format <json\|yaml>` | 输出格式（默认 json） |
| `--pretty` | 美化 JSON 输出 |
| `--root <DIR>` | 项目根目录 [env: TYPST_ROOT=] |
| `--input <key=value>` | 传入键值对，代码中通过 `sys.inputs` 访问 |
| `--font-path <DIR>` | 额外字体搜索目录 [env: TYPST_FONT_PATHS=] |
| `--ignore-system-fonts` | 不搜索系统字体 [env: TYPST_IGNORE_SYSTEM_FONTS=] |
| `--ignore-embedded-fonts` | 不使用内嵌字体 [env: TYPST_IGNORE_EMBEDDED_FONTS=] |
| `--package-path <DIR>` | 本地包路径 [env: TYPST_PACKAGE_PATH=] |
| `--package-cache-path <DIR>` | 包缓存路径 [env: TYPST_PACKAGE_CACHE_PATH=] |
| `--creation-timestamp <UNIX>` | 文档创建时间戳 [env: SOURCE_DATE_EPOCH=] |
| `-j, --jobs <N>` | 并行编译线程数，默认等于 CPU 核心数，`1` 禁用并行 |
| `--features <FEATURES>` | 启用实验性功能 [env: TYPST_FEATURES=]，可选：`html`, `bundle`, `a11y-extras` |
| `--diagnostic-format <human\|short>` | 诊断信息格式（默认 human） |

## 常用示例

```bash
# 直接求值
typst eval '1 + 2'

# 在文档上下文中查询所有标题
typst eval --in doc.typ 'query(heading).len()'

# 提取 metadata 的 value 字段（stdin 探测）
echo '#metadata(1 + 2) <probe>' | typst eval --in - 'query(<probe>).first().value'

# 查询指定标签的元素
typst eval --in doc.typ 'query(<my-label>)'

# YAML 格式输出
typst eval --in doc.typ --format yaml --pretty 'query(heading)'

# 在 bundle 目标下求值（需启用实验性功能）
typst eval --in doc.typ --target bundle --features bundle,html 'query(document).len()'
```

## 与 `typst query` 的对应关系

| 旧命令 | 新命令 |
|--------|--------|
| `typst query doc.typ "<heading>"` | `typst eval --in doc.typ 'query(heading)'` |
| `typst query doc.typ "<x>" --field value --one` | `typst eval --in doc.typ 'query(<x>).first().value'` |
| `typst query - "<probe>" --field value --one` | `echo ... \| typst eval --in - 'query(<probe>).first().value'` |

求值失败时 `typst eval` 以退出码 1 结束，适合在脚本中做断言。
