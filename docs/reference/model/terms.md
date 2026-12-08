# Term List

# terms

A list of terms and their descriptions.

Displays a sequence of terms and their descriptions vertically. When the descriptions span over multiple lines, they use hanging indent to communicate the visual hierarchy.

## Example

```typst
/ Ligature: A merged glyph.
/ Kerning: A spacing adjustment
  between two adjacent letters.
```

## Syntax

This function also has dedicated syntax: Starting a line with a slash, followed by a term, a colon and a description creates a term list item.

## Parameters

```typst
terms(
  tight: bool,
  separator: content,
  indent: length,
  hanging-indent: length,
  spacing: auto | length,
  children: content | array,
) -> content
```

### `tight`

[bool](../foundations/bool.md)

Default: true

Defines the default [spacing](#parameters-spacing) of the term list. If it is `false`, the items are spaced apart with [paragraph spacing](par.md#parameters-spacing). If it is `true`, they use [paragraph leading](par.md#parameters-leading) instead. This makes the list more compact, which can look better if the items are short.

In markup mode, the value of this parameter is determined based on whether items are separated with a blank line. If items directly follow each other, this is set to `true`; if items are separated by a blank line, this is set to `false`. The markup-defined tightness cannot be overridden with set rules.

```typst
/ Fact: If a term list has a lot
  of text, and maybe other inline
  content, it should not be tight
  anymore.

/ Tip: To make it wide, simply
  insert a blank line between the
  items.
```

### `separator`

[content](../foundations/content.md)

Default: h(amount: 0.6em, weak: true)

The separator between the item and the description.

If you want to just separate them with a certain amount of space, use `h(2cm, weak: true)` as the separator and replace `2cm` with your desired amount of space.

```typst
#set terms(separator: [: ])

/ Colon: A nice separator symbol.
```

### `indent`

[length](../layout/length.md)

Default: 0pt

The indentation of each item.

### `hanging-indent`

[length](../layout/length.md)

Default: 2em

The hanging indent of the description.

This is in addition to the whole item’s `indent`.

```typst
#set terms(hanging-indent: 0pt)
/ Term: This term list does not
  make use of hanging indents.
```

### `spacing`

[auto](../foundations/auto.md) or [length](../layout/length.md)

Default: auto

The spacing between the items of the term list.

If set to `auto`, uses paragraph [`leading`](par.md#parameters-leading) for tight term lists and paragraph [`spacing`](par.md#parameters-spacing) for wide (non-tight) term lists.

### `children`

[content](../foundations/content.md) or [array](../foundations/array.md)

The term list’s children.

When using the term list syntax, adjacent items are automatically collected into term lists, even through constructs like for loops.

```typst
#for (year, product) in (
  "1978": "TeX",
  "1984": "LaTeX",
  "2019": "Typst",
) [/ #product: Born in #year.]
```

## Definitions

### `terms.item`Element

A term list item.

```typst
terms.item(
  term: content,
  description: content,
) -> content
```

#### `term`

[content](../foundations/content.md)

The term described by the list item.

#### `description`

[content](../foundations/content.md)

The description of the term.
