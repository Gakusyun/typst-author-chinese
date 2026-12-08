# 参考文献与引用

## 基本用法

```typst
引用文献 @key。

#bibliography("refs.bib")
```

`@key` 语法等价于 `#cite(<key>)`。

## 内联参考文献

用 `bytes()` 在 .typ 文件内嵌入文献，无需单独 .bib 文件：

````typst
引用文献 @key。

#let bib = ```bib
@misc{key,
  title = {Title},
  author = {Author},
  year = {2025},
}
```.text
#bibliography(bytes(bib), style: "gb-7714-2015-numeric")
````

## 引用样式

在 `#bibliography()` 中指定 CSL 样式：

```typst
// 国标数值引用
#bibliography("refs.bib", style: "gb-7714-2015-numeric")

// 国标作者-年份
#bibliography("refs.bib", style: "gb-7714-2015-author-date")

// IEEE
#bibliography("refs.bib", style: "ieee")
```

Typst 0.15 起重命名了部分 CSL 样式：`vancouver` → `nlm-citation-sequence`，`vancouver-superscript` → `nlm-citation-sequence-superscript`，`council-of-science-editors` → `cse-citation-sequence-brackets-8th-edition`，`modern-language-association-8`/`mla-8` → `modern-language-association`/`mla`。旧名会给出弃用提示。

## 多篇参考文献（0.15+）

一个文档可以包含多篇文献表。默认 `target: auto` 时，Typst 会把引用分配给最近的、包含该 key 的文献表（优先后续，其次前面），因此按章节放多个 `bibliography` 通常即可：

```typst
= 第一章
引用 @a。

#bibliography("refs1.bib")

= 第二章
引用 @b。

#bibliography("refs2.bib", group: none)
```

需要精确限定某篇文献表收录哪些引用时，用 `target` 选择器。下面的组件让每章拥有独立文献表，只收录本章内的引用：

```typst
#let chapter-bib(body) = context block[
  #body
  #bibliography(
    "refs.bib",
    target: selector(cite).within(here()),
    group: none,
  )
]

= 第一章
#chapter-bib[
  引用 @a。
]
```

`target` 接受标签、选择器、位置或函数。`group` 为 `none` 时各组独立编号，为字符串时同名组共享编号。

## 引用编号上标

引用编号飞出括号时，禁用排版上标：

```typst
#show cite: set super(typographic: false)
```

## "et al." / "等" 语言

使用中文 CSL 样式（如 `gb-7714-2015-numeric`）配合 `#set text(lang: "zh")` 通常会将 "et al." 显示为 "等"，具体行为取决于 CSL 样式。

## 缺失引用处理

多文件项目中，注释掉部分章节后引用可能失效。用 show rule 容错：

```typst
#show ref: it => {
  if query(it.target).len() == 0 {
    return text(fill: red, "<未找到引用 " + str(it.target.key) + ">")
  }
  it
}
```

## 常见编译错误

| 错误提示 | 原因 | 修复 |
|----------|------|------|
| missing group delimiter | .bib 中 `{}` 不配对 | 检查花括号嵌套 |
| missing page delimiter | 页码范围缺少 `--` | 用 `pages = {1--10}` |
| missing school | thesis 类型缺少学校字段 | 添加 `school = {...}` |
| duplicate key | 两个条目 key 相同 | 修改 key 使其唯一 |
