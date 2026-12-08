# 间距

## 行距

Typst 的 `par.leading` 是相邻两行文字框之间的**间隙**，不是 Word 的“倍数行距”。基线间距可按下式估算：

```
基线间距 = leading + top-edge - bottom-edge
```

默认 `top-edge: "cap-height"`、`bottom-edge: "baseline"`、`leading: 0.65em`，基线间距约为 1.35em，已接近中文常用的 1.4–1.5 倍行高。**多数情况直接用默认值**；需要精确控制时，固定边缘值再计算 `leading`：

```typst
// 小四号（12pt）正文，目标基线间距 1.5em
#set text(size: 12pt, top-edge: 0.8em, bottom-edge: -0.2em)
#set par(leading: 0.5em)  // 0.5 + 0.8 - (-0.2) = 1.5em
```

⚠️ 不要直接把 `leading` 写成 `1.5em`：在默认边缘值下会得到约 2.2em 的基线间距，行距过松。若改用中文字体度量（`ascender` / `descender`），按同一公式重新计算。

## "行"的视觉定义

行的可见高度受 `text` 的 `top-edge` 和 `bottom-edge` 影响。西文默认用 `cap-height` / `baseline`，中文习惯用 `ascender` / `descender`：

```typst
// 西文习惯（默认）
#set text(top-edge: "cap-height", bottom-edge: "baseline")

// 中文习惯（推荐）
#set text(top-edge: "ascender", bottom-edge: "descender")
```

## 段距

段间距 > 行高，清晰区分段落。不要用空行控制段距。

```typst
#set par(spacing: 2em)  // 段距应明显大于行距；默认 spacing 为 1.2em
// 标题段前段后距
#show heading.where(level: 1): set block(above: 24pt, below: 18pt)
#show heading.where(level: 2): set block(above: 12pt, below: 6pt)
```


## 两端对齐

```typst
#set par(justify: true)
```

中文方块字必须两端对齐，右侧参差不齐破坏版面。

## 字距

正文用默认。短标题可加宽（≤3pt）：

```typst
#show heading.where(level: 1): set text(tracking: 1.5pt)
```

## 字距加宽

在字符间均匀插入空隙（`tracking`），适合短标题。注意：这不是真正的"分散对齐"（后者需根据行宽动态调整间距），而是固定宽度的字距加宽：

```typst
#set text(tracking: 2pt)
分散对齐效果
```

⚠️ 正文不建议使用，仅用于标题等短文本。

## 行内公式与中文间距

Typst 不自动在行内公式与中文间插入间距：

```typst
#show math.equation.where(block: false): it => {
  h(0.25em, weak: true) + it + h(0.25em, weak: true)
}
```

