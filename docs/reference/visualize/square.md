# Square

# square

A square with optional content.

## Example

```typst
// Without content.
#square(size: 40pt)

// With content.
#square[
  Automatically \
  sized to fit.
]
```

## Parameters

```typst
square(
  size: auto | length,
  width: auto | relative,
  height: auto | relative | fraction,
  fill: none | color | gradient | tiling,
  stroke: none | auto | length | color | gradient | stroke | tiling | dictionary,
  radius: relative | dictionary,
  inset: relative | dictionary,
  outset: relative | dictionary,
  body: none | content,
) -> content
```

### `size`

[auto](../foundations/auto.md) or [length](../layout/length.md)

Default: auto

The square’s side length. This is mutually exclusive with `width` and `height`.

### `width`

[auto](../foundations/auto.md) or [relative](../layout/relative.md)

Default: auto

The square’s width. This is mutually exclusive with `size` and `height`.

In contrast to `size`, this can be relative to the parent container’s width.

### `height`

[auto](../foundations/auto.md) or [relative](../layout/relative.md) or [fraction](../layout/fraction.md)

Default: auto

The square’s height. This is mutually exclusive with `size` and `width`.

In contrast to `size`, this can be relative to the parent container’s height.

### `fill`

[none](../foundations/none.md) or [color](color.md) or [gradient](gradient.md) or [tiling](tiling.md)

Default: none

How to fill the square. See the [rectangle’s documentation](rect.md#parameters-fill) for more details.

### `stroke`

[none](../foundations/none.md) or [auto](../foundations/auto.md) or [length](../layout/length.md) or [color](color.md) or [gradient](gradient.md) or [stroke](stroke.md) or [tiling](tiling.md) or [dictionary](../foundations/dictionary.md)

Default: auto

How to stroke the square. See the [rectangle’s documentation](rect.md#parameters-stroke) for more details.

### `radius`

[relative](../layout/relative.md) or [dictionary](../foundations/dictionary.md)

Default: (:)

How much to round the square’s corners. See the [rectangle’s documentation](rect.md#parameters-radius) for more details.

### `inset`

[relative](../layout/relative.md) or [dictionary](../foundations/dictionary.md)

Default: 0% + 5pt

How much to pad the square’s content. See the [box’s documentation](../layout/box.md#parameters-inset) for more details.

### `outset`

[relative](../layout/relative.md) or [dictionary](../foundations/dictionary.md)

Default: (:)

How much to expand the square’s size without affecting the layout. See the [box’s documentation](../layout/box.md#parameters-outset) for more details.

### `body`

[none](../foundations/none.md) or [content](../foundations/content.md)

Default: none

The content to place into the square. The square expands to fit this content, keeping the 1-1 aspect ratio.

When this is omitted, the square takes on a default size of at most `30pt`.
