# Polygon

# polygon

A closed polygon.

The polygon is defined by its corner points and is closed automatically.

## Example

```typst
#polygon(
  fill: blue.lighten(80%),
  stroke: blue,
  (20%, 0pt),
  (60%, 0pt),
  (80%, 2cm),
  (0%,  2cm),
)
```

## Parameters

```typst
polygon(
  fill: none | color | gradient | tiling,
  fill-rule: str,
  stroke: none | auto | length | color | gradient | stroke | tiling | dictionary,
  vertices: array,
) -> content
```

### `fill`

[none](../foundations/none.md) or [color](color.md) or [gradient](gradient.md) or [tiling](tiling.md)

Default: none

How to fill the polygon.

When setting a fill, the default stroke disappears. To create a rectangle with both fill and stroke, you have to configure both.

### `fill-rule`

[str](../foundations/str.md)

Default: "non-zero"

The drawing rule used to fill the polygon.

See the [curve documentation](curve.md#parameters-fill-rule) for an example.

| **Variant** | **Details** |
| --- | --- |
| `"non-zero"` | Specifies that “inside” is computed by a non-zero sum of signed edge crossings. |
| `"even-odd"` | Specifies that “inside” is computed by an odd number of edge crossings. |

### `stroke`

[none](../foundations/none.md) or [auto](../foundations/auto.md) or [length](../layout/length.md) or [color](color.md) or [gradient](gradient.md) or [stroke](stroke.md) or [tiling](tiling.md) or [dictionary](../foundations/dictionary.md)

Default: auto

How to [stroke](stroke.md) the polygon.

Can be set to `none` to disable the stroke or to `auto` for a stroke of `1pt` black if and only if no fill is given.

### `vertices`

[array](../foundations/array.md)

The vertices of the polygon. Each point is specified as an array of two [relative lengths](../layout/relative.md).

## Definitions

### `polygon.regular`

A regular polygon, defined by its size and number of vertices.

```typst
#polygon.regular(
  fill: blue.lighten(80%),
  stroke: blue,
  size: 30pt,
  vertices: 3,
)
```

```typst
polygon.regular(
  fill: none | color | gradient | tiling,
  stroke: none | auto | length | color | gradient | stroke | tiling | dictionary,
  size: length,
  vertices: int,
) -> content
```

#### `fill`

[none](../foundations/none.md) or [color](color.md) or [gradient](gradient.md) or [tiling](tiling.md)

How to fill the polygon. See the general [polygon’s documentation](#parameters-fill) for more details.

#### `stroke`

[none](../foundations/none.md) or [auto](../foundations/auto.md) or [length](../layout/length.md) or [color](color.md) or [gradient](gradient.md) or [stroke](stroke.md) or [tiling](tiling.md) or [dictionary](../foundations/dictionary.md)

How to stroke the polygon. See the general [polygon’s documentation](#parameters-stroke) for more details.

#### `size`

[length](../layout/length.md)

Default: 1em

The diameter of the [circumcircle](https://en.wikipedia.org/wiki/Circumcircle) of the regular polygon.

#### `vertices`

[int](../foundations/int.md)

Default: 3

The number of vertices in the polygon.
