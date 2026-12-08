# Highlight

# highlight

Highlights text with a background color.

## Example

```typst
This is #highlight[important].
```

## Parameters

```typst
highlight(
  fill: none | color | gradient | tiling,
  stroke: none | length | color | gradient | stroke | tiling | dictionary,
  top-edge: length | str,
  bottom-edge: length | str,
  extent: length,
  radius: relative | dictionary,
  body: content,
) -> content
```

### `fill`

[none](../foundations/none.md) or [color](../visualize/color.md) or [gradient](../visualize/gradient.md) or [tiling](../visualize/tiling.md)

Default: rgb("#fffd11a1")

The color to highlight the text with.

```typst
This is #highlight(
  fill: blue
)[highlighted with blue].
```

### `stroke`

[none](../foundations/none.md) or [length](../layout/length.md) or [color](../visualize/color.md) or [gradient](../visualize/gradient.md) or [stroke](../visualize/stroke.md) or [tiling](../visualize/tiling.md) or [dictionary](../foundations/dictionary.md)

Default: (:)

The highlight’s border color. See the [rectangle’s documentation](../visualize/rect.md#parameters-stroke) for more details.

```typst
This is a #highlight(
  stroke: fuchsia
)[stroked highlighting].
```

### `top-edge`

[length](../layout/length.md) or [str](../foundations/str.md)

Default: "ascender"

The top end of the background rectangle.

```typst
#set highlight(top-edge: "ascender")
#highlight[a] #highlight[aib]

#set highlight(top-edge: "x-height")
#highlight[a] #highlight[aib]
```

| **Variant** | **Details** |
| --- | --- |
| `"ascender"` | The font’s ascender, which typically exceeds the height of all glyphs. |
| `"cap-height"` | The approximate height of uppercase letters. |
| `"x-height"` | The approximate height of non-ascending lowercase letters. |
| `"baseline"` | The baseline on which the letters rest. |
| `"bounds"` | The top edge of the glyph’s bounding box. |

### `bottom-edge`

[length](../layout/length.md) or [str](../foundations/str.md)

Default: "descender"

The bottom end of the background rectangle.

```typst
#set highlight(bottom-edge: "descender")
#highlight[a] #highlight[ap]

#set highlight(bottom-edge: "baseline")
#highlight[a] #highlight[ap]
```

| **Variant** | **Details** |
| --- | --- |
| `"baseline"` | The baseline on which the letters rest. |
| `"descender"` | The font’s descender, which typically exceeds the depth of all glyphs. |
| `"bounds"` | The bottom edge of the glyph’s bounding box. |

### `extent`

[length](../layout/length.md)

Default: 0pt

The amount by which to extend the background to the sides beyond (or within if negative) the content.

```typst
A long #highlight(extent: 4pt)[background].
```

### `radius`

[relative](../layout/relative.md) or [dictionary](../foundations/dictionary.md)

Default: (:)

How much to round the highlight’s corners. See the [rectangle’s documentation](../visualize/rect.md#parameters-radius) for more details.

```typst
Listen #highlight(
  radius: 5pt, extent: 2pt
)[carefully], it will be on the test.
```

### `body`

[content](../foundations/content.md)

The content that should be highlighted.
