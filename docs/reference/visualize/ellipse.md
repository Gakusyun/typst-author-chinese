# Ellipse

# ellipse

An ellipse with optional content.

## Example

```typst
// Without content.
#ellipse(width: 35%, height: 30pt)

// With content.
#ellipse[
  #set align(center)
  Automatically sized \
  to fit the content.
]
```

## Parameters

```typst
ellipse(
  width: auto | relative,
  height: auto | relative | fraction,
  fill: none | color | gradient | tiling,
  stroke: none | auto | length | color | gradient | stroke | tiling | dictionary,
  inset: relative | dictionary,
  outset: relative | dictionary,
  body: none | content,
) -> content
```

### `width`

[auto](../foundations/auto.md) or [relative](../layout/relative.md)

Default: auto

The ellipse’s width, relative to its parent container.

### `height`

[auto](../foundations/auto.md) or [relative](../layout/relative.md) or [fraction](../layout/fraction.md)

Default: auto

The ellipse’s height, relative to its parent container.

### `fill`

[none](../foundations/none.md) or [color](color.md) or [gradient](gradient.md) or [tiling](tiling.md)

Default: none

How to fill the ellipse. See the [rectangle’s documentation](rect.md#parameters-fill) for more details.

### `stroke`

[none](../foundations/none.md) or [auto](../foundations/auto.md) or [length](../layout/length.md) or [color](color.md) or [gradient](gradient.md) or [stroke](stroke.md) or [tiling](tiling.md) or [dictionary](../foundations/dictionary.md)

Default: auto

How to stroke the ellipse. See the [rectangle’s documentation](rect.md#parameters-stroke) for more details.

### `inset`

[relative](../layout/relative.md) or [dictionary](../foundations/dictionary.md)

Default: 0% + 5pt

How much to pad the ellipse’s content. See the [box’s documentation](../layout/box.md#parameters-inset) for more details.

### `outset`

[relative](../layout/relative.md) or [dictionary](../foundations/dictionary.md)

Default: (:)

How much to expand the ellipse’s size without affecting the layout. See the [box’s documentation](../layout/box.md#parameters-outset) for more details.

### `body`

[none](../foundations/none.md) or [content](../foundations/content.md)

Default: none

The content to place into the ellipse.

When this is omitted, the ellipse takes on a default size of at most `45pt` by `30pt`.
