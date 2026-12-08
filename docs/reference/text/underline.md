# Underline

# underline

Underlines text.

## Example

```typst
This is #underline[important].
```

## Parameters

```typst
underline(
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
Take #underline(
  stroke: 1.5pt + red,
  offset: 2pt,
  [care],
)
```

### `offset`

[auto](../foundations/auto.md) or [length](../layout/length.md)

Default: auto

The position of the line relative to the baseline, read from the font tables if `auto`.

```typst
#underline(offset: 5pt)[
  The Tale Of A Faraway Line I
]
```

### `extent`

[length](../layout/length.md)

Default: 0pt

The amount by which to extend the line beyond (or within if negative) the content.

```typst
#align(center,
  underline(extent: 2pt)[Chapter 1]
)
```

### `evade`

[bool](../foundations/bool.md)

Default: true

Whether the line skips sections in which it would collide with the glyphs.

```typst
This #underline(evade: true)[is great].
This #underline(evade: false)[is less great].
```

### `background`

[bool](../foundations/bool.md)

Default: false

Whether the line is placed behind the content it underlines.

```typst
#set underline(stroke: aqua + 5pt, evade: false)
#underline(background: true)[Fully visible.] \
#underline(background: false)[Partially hidden.]
```

### `body`

[content](../foundations/content.md)

The content to underline.
