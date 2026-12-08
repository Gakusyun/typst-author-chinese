# Overline

# overline

Adds a line over text.

## Example

```typst
#overline[A line over text.]
```

## Parameters

```typst
overline(
  stroke: auto | length | color | gradient | stroke | tiling | dictionary,
  offset: auto | length,
  extent: length,
  evade: bool,
  background: bool,
  body: content,
) -> content
```

### `stroke`

[auto](../foundations/auto.md) or [length](../layout/length.md) or [color](../visualize/color.md) or [gradient](../visualize/gradient.md) or [stroke](../visualize/stroke.md) or [tiling](../visualize/tiling.md) or [dictionary](../foundations/dictionary.md)

Default: auto

How to [stroke](../visualize/stroke.md) the line.

If set to `auto`, takes on the text’s color and a thickness defined in the current font.

```typst
#set text(fill: olive)
#overline(
  stroke: green.darken(20%),
  offset: -12pt,
  [The Forest Theme],
)
```

### `offset`

[auto](../foundations/auto.md) or [length](../layout/length.md)

Default: auto

The position of the line relative to the baseline. Read from the font tables if `auto`.

```typst
#overline(offset: -1.2em)[
  The Tale Of A Faraway Line II
]
```

### `extent`

[length](../layout/length.md)

Default: 0pt

The amount by which to extend the line beyond (or within if negative) the content.

```typst
#set overline(extent: 4pt)
#set underline(extent: 4pt)
#overline(underline[Typography Today])
```

### `evade`

[bool](../foundations/bool.md)

Default: true

Whether the line skips sections in which it would collide with the glyphs.

```typst
#overline(
  evade: false,
  offset: -7.5pt,
  stroke: 1pt,
  extent: 3pt,
  [Temple],
)
```

### `background`

[bool](../foundations/bool.md)

Default: false

Whether the line is placed behind the content it overlines.

```typst
#set overline(stroke: aqua + 5pt)
#overline(background: true)[Fully visible.] \
#overline(background: false)[Partially hidden.]
```

### `body`

[content](../foundations/content.md)

The content to add a line over.
