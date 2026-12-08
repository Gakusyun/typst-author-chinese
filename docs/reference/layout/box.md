# Box

# box

An inline-level container that sizes content.

All elements except inline math, text, and boxes are block-level and cannot occur inside of a [paragraph](../model/par.md). The box function can be used to integrate such elements into a paragraph. Boxes take the size of their contents by default but can also be sized explicitly.

## Example

```typst
Refer to the docs
#box(
  height: 9pt,
  image("docs.svg")
)
for more information.
```

## Parameters

```typst
box(
  width: auto | relative | fraction,
  height: auto | relative,
  baseline: auto | relative | dictionary | alignment,
  fill: none | color | gradient | tiling,
  stroke: none | length | color | gradient | stroke | tiling | dictionary,
  radius: relative | dictionary,
  inset: relative | dictionary,
  outset: relative | dictionary,
  clip: bool,
  body: none | content,
) -> content
```

### `width`

[auto](../foundations/auto.md) or [relative](relative.md) or [fraction](fraction.md)

Default: auto

The width of the box.

Boxes can have [fractional](fraction.md) widths, as the example below demonstrates.

_Note:_ Currently, only boxes and only their widths might be fractionally sized within paragraphs. Support for fractionally sized images, shapes, and more might be added in the future.

```typst
Line in #box(width: 1fr, line(length: 100%)) between.
```

### `height`

[auto](../foundations/auto.md) or [relative](relative.md)

Default: auto

The height of the box.

### `baseline`

[auto](../foundations/auto.md) or [relative](relative.md) or [dictionary](../foundations/dictionary.md) or [alignment](alignment.md)

Default: (at: auto, shift: 0% + 0pt)

The vertical position of the box’s baseline. This is used to align the box with the text surrounding it in a paragraph, as the baseline is meant to go right below text by default.

By default, the box’s baseline will match the baseline of its contents (for example, of the text or equation inside it) - this is the `auto` option. However, the baseline can be adjusted in two ways. The first one is to simply pick a vertical [alignment](alignment.md), such as `top`, `horizon` or `bottom`, to place the baseline at that position, relative to the total height of the box (including inset).

The other way to adjust it is to shift the default baseline vertically by some amount, specified as a [relative length](relative.md). For example, a value of `2pt` will move it up by that exact length (causing the contents to go _down_, as the alignment point moves _up_), whereas `-40%` will shift the baseline _down_ by 40% of the box’s total height, including inset (thus causing the contents to move _up_).

Both options can be specified at the same time through a dictionary with the keys `at` and `shift`, respectively. For example, when specifying `(at: bottom, shift: 10pt)`, the box’s baseline will be set to the height exactly `10pt` above the bottom of its contents.

```typst
Image: #box(baseline: 40%, image("tiger.jpg", width: 2cm)).
```

### `fill`

[none](../foundations/none.md) or [color](../visualize/color.md) or [gradient](../visualize/gradient.md) or [tiling](../visualize/tiling.md)

Default: none

The box’s background color. See the [rectangle’s documentation](../visualize/rect.md#parameters-fill) for more details.

### `stroke`

[none](../foundations/none.md) or [length](length.md) or [color](../visualize/color.md) or [gradient](../visualize/gradient.md) or [stroke](../visualize/stroke.md) or [tiling](../visualize/tiling.md) or [dictionary](../foundations/dictionary.md)

Default: (:)

The box’s border color. See the [rectangle’s documentation](../visualize/rect.md#parameters-stroke) for more details.

### `radius`

[relative](relative.md) or [dictionary](../foundations/dictionary.md)

Default: (:)

How much to round the box’s corners. See the [rectangle’s documentation](../visualize/rect.md#parameters-radius) for more details.

### `inset`

[relative](relative.md) or [dictionary](../foundations/dictionary.md)

Default: (:)

How much to pad the box’s content.

This can be a single length for all sides or a dictionary of lengths for individual sides. When passing a dictionary, it can contain the following keys in order of precedence: `top`, `right`, `bottom`, `left` (controlling the respective cell sides), `x`, `y` (controlling vertical and horizontal insets), and `rest` (covers all insets not styled by other dictionary entries). All keys are optional; omitted keys will use their previously set value, or the default value if never set.

[Relative lengths](relative.md) for this parameter are relative to the box size excluding [outset](#parameters-outset). Note that relative insets and outsets are different from relative [widths](#parameters-width) and [heights](#parameters-height), which are relative to the container.

_Note:_ When the box contains text, its exact size depends on the current [text edges](../text/text.md#parameters-top-edge).

```typst
#rect(inset: 0pt)[Tight]
```

### `outset`

[relative](relative.md) or [dictionary](../foundations/dictionary.md)

Default: (:)

How much to expand the box’s size without affecting the layout.

This can be a single length for all sides or a dictionary of lengths for individual sides. [Relative lengths](relative.md) for this parameter are relative to the box size excluding outset. See the documentation for [inset](#parameters-inset) above for further details.

This is useful to prevent padding from affecting line layout. For a generalized version of the example below, see the documentation for the [raw text’s block parameter](../text/raw.md#parameters-block).

```typst
An inline
#box(
  fill: luma(235),
  inset: (x: 3pt, y: 0pt),
  outset: (y: 3pt),
  radius: 2pt,
)[rectangle].
```

### `clip`

[bool](../foundations/bool.md)

Default: false

Whether to clip the content inside the box.

Clipping is useful when the box’s content is larger than the box itself, as any content that exceeds the box’s bounds will be hidden.

```typst
#box(
  width: 50pt,
  height: 50pt,
  clip: true,
  image("tiger.jpg", width: 100pt, height: 100pt)
)
```

### `body`

[none](../foundations/none.md) or [content](../foundations/content.md)

Default: none

The contents of the box.
