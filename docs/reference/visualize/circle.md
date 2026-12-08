# Circle

# circle

A circle with optional content.

## Example

```typst
// Without content.
#circle(radius: 25pt)

// With content.
#circle[
  #set align(center + horizon)
  Automatically \
  sized to fit.
]
```

## Parameters

```typst
circle(
  radius: length,
  width: auto | relative,
  height: auto | relative | fraction,
  fill: none | color | gradient | tiling,
  stroke: none | auto | length | color | gradient | stroke | tiling | dictionary,
  inset: relative | dictionary,
  outset: relative | dictionary,
  body: none | content,
) -> content
```

### `radius`

[length](../layout/length.md)

Default: 0pt

The circle’s radius. This is mutually exclusive with `width` and `height`.

### `width`

[auto](../foundations/auto.md) or [relative](../layout/relative.md)

Default: auto

The circle’s width. This is mutually exclusive with `radius` and `height`.

In contrast to `radius`, this can be relative to the parent container’s width.

### `height`

[auto](../foundations/auto.md) or [relative](../layout/relative.md) or [fraction](../layout/fraction.md)

Default: auto

The circle’s height. This is mutually exclusive with `radius` and `width`.

In contrast to `radius`, this can be relative to the parent container’s height.

### `fill`

[none](../foundations/none.md) or [color](color.md) or [gradient](gradient.md) or [tiling](tiling.md)

Default: none

How to fill the circle. See the [rectangle’s documentation](rect.md#parameters-fill) for more details.

### `stroke`

[none](../foundations/none.md) or [auto](../foundations/auto.md) or [length](../layout/length.md) or [color](color.md) or [gradient](gradient.md) or [stroke](stroke.md) or [tiling](tiling.md) or [dictionary](../foundations/dictionary.md)

Default: auto

How to stroke the circle. See the [rectangle’s documentation](rect.md#parameters-stroke) for more details.

### `inset`

[relative](../layout/relative.md) or [dictionary](../foundations/dictionary.md)

Default: 0% + 5pt

How much to pad the circle’s content. See the [box’s documentation](../layout/box.md#parameters-inset) for more details.

### `outset`

[relative](../layout/relative.md) or [dictionary](../foundations/dictionary.md)

Default: (:)

How much to expand the circle’s size without affecting the layout. See the [box’s documentation](../layout/box.md#parameters-outset) for more details.

### `body`

[none](../foundations/none.md) or [content](../foundations/content.md)

Default: none

The content to place into the circle. The circle expands to fit this content, keeping the 1-1 aspect ratio.
