# Block

# block

A block-level container.

Such a container can be used to separate content, size it, and give it a background or border.

Blocks are also the primary way to control whether text becomes part of a paragraph or not. See [the paragraph documentation](../model/par.md#what-becomes-a-paragraph) for more details.

## Examples

With a block, you can give a background to content while still allowing it to break across multiple pages.

```typst
#set page(height: 100pt)
#block(
  fill: luma(230),
  inset: 8pt,
  radius: 4pt,
  lorem(30),
)
```

Blocks are also useful to force elements that would otherwise be inline to become block-level, especially when writing show rules.

```typst
#show heading: it => it.body
= Blockless
More text.

#show heading: it => block(it.body)
= Blocky
More text.
```

## Parameters

```typst
block(
  width: auto | relative,
  height: auto | relative | fraction,
  breakable: bool,
  fill: none | color | gradient | tiling,
  stroke: none | length | color | gradient | stroke | tiling | dictionary,
  radius: relative | dictionary,
  inset: relative | dictionary,
  outset: relative | dictionary,
  spacing: auto | relative | fraction,
  above: auto | relative | fraction,
  below: auto | relative | fraction,
  clip: bool,
  sticky: bool,
  body: none | content,
) -> content
```

### `width`

[auto](../foundations/auto.md) or [relative](relative.md)

Default: auto

The block’s width.

```typst
#set align(center)
#block(
  width: 60%,
  inset: 8pt,
  fill: silver,
  lorem(10),
)
```

### `height`

[auto](../foundations/auto.md) or [relative](relative.md) or [fraction](fraction.md)

Default: auto

The block’s height. When the height is larger than the remaining space on a page and [`breakable`](#parameters-breakable) is `true`, the block will continue on the next page with the remaining height.

```typst
#set page(height: 80pt)
#set align(center)
#block(
  width: 80%,
  height: 150%,
  fill: aqua,
)
```

### `breakable`

[bool](../foundations/bool.md)

Default: true

Whether the block can be broken and continue on the next page.

```typst
#set page(height: 80pt)
The following block will
jump to its own page.
#block(
  breakable: false,
  lorem(15),
)
```

### `fill`

[none](../foundations/none.md) or [color](../visualize/color.md) or [gradient](../visualize/gradient.md) or [tiling](../visualize/tiling.md)

Default: none

The block’s background color. See the [rectangle’s documentation](../visualize/rect.md#parameters-fill) for more details.

### `stroke`

[none](../foundations/none.md) or [length](length.md) or [color](../visualize/color.md) or [gradient](../visualize/gradient.md) or [stroke](../visualize/stroke.md) or [tiling](../visualize/tiling.md) or [dictionary](../foundations/dictionary.md)

Default: (:)

The block’s border color. See the [rectangle’s documentation](../visualize/rect.md#parameters-stroke) for more details.

### `radius`

[relative](relative.md) or [dictionary](../foundations/dictionary.md)

Default: (:)

How much to round the block’s corners. See the [rectangle’s documentation](../visualize/rect.md#parameters-radius) for more details.

### `inset`

[relative](relative.md) or [dictionary](../foundations/dictionary.md)

Default: (:)

How much to pad the block’s content. See the [box’s documentation](box.md#parameters-inset) for more details.

### `outset`

[relative](relative.md) or [dictionary](../foundations/dictionary.md)

Default: (:)

How much to expand the block’s size without affecting the layout. See the [box’s documentation](box.md#parameters-outset) for more details.

### `spacing`

[auto](../foundations/auto.md) or [relative](relative.md) or [fraction](fraction.md)

Default: 1.2em

The spacing around the block. When `auto`, inherits the paragraph [`spacing`](../model/par.md#parameters-spacing).

For two adjacent blocks, the larger of the first block’s `below` and the second block’s `above` spacing wins. Moreover, block spacing takes precedence over paragraph [`spacing`](../model/par.md#parameters-spacing).

Note that this is only a shorthand to set `above` and `below` to the same value. Since the values for `above` and `below` might differ, a [context](../context.md) block only provides access to `block.above` and `block.below`, not to `block.spacing` directly.

This property can be used in combination with a show rule to adjust the spacing around arbitrary block-level elements.

```typst
#set align(center)
#show math.equation: set block(above: 8pt, below: 16pt)

This sum of $x$ and $y$:
$ x + y = z $
A second paragraph.
```

### `above`

[auto](../foundations/auto.md) or [relative](relative.md) or [fraction](fraction.md)

Default: auto

The spacing between this block and its predecessor.

### `below`

[auto](../foundations/auto.md) or [relative](relative.md) or [fraction](fraction.md)

Default: auto

The spacing between this block and its successor.

### `clip`

[bool](../foundations/bool.md)

Default: false

Whether to clip the content inside the block.

Clipping is useful when the block’s content is larger than the block itself, as any content that exceeds the block’s bounds will be hidden.

```typst
#block(
  width: 50pt,
  height: 50pt,
  clip: true,
  image("tiger.jpg", width: 100pt, height: 100pt)
)
```

### `sticky`

[bool](../foundations/bool.md)

Default: false

Whether this block must stick to the following one, with no break in between.

This is, by default, set on heading blocks to prevent orphaned headings at the bottom of the page.

```typst
// Disable stickiness of headings.
#show heading: set block(sticky: false)
#lorem(20)

= Chapter
#lorem(10)
```

### `body`

[none](../foundations/none.md) or [content](../foundations/content.md)

Default: none

The contents of the block.
