# Line

# line

A line from one point to another.

## Example

```typst
#set page(height: 100pt)

#line(length: 100%)
#line(end: (50%, 50%))
#line(
  length: 4cm,
  stroke: 2pt + maroon,
)
```

## Parameters

```typst
line(
  start: array,
  end: none | array,
  length: relative,
  angle: angle,
  stroke: length | color | gradient | stroke | tiling | dictionary,
) -> content
```

### `start`

[array](../foundations/array.md)

Default: (0% + 0pt, 0% + 0pt)

The start point of the line.

Must be an array of exactly two relative lengths.

### `end`

[none](../foundations/none.md) or [array](../foundations/array.md)

Default: none

The point where the line ends.

### `length`

[relative](../layout/relative.md)

Default: 0% + 30pt

The line’s length. This is only respected if `end` is `none`.

### `angle`

[angle](../layout/angle.md)

Default: 0deg

The angle at which the line points away from the origin. This is only respected if `end` is `none`.

### `stroke`

[length](../layout/length.md) or [color](color.md) or [gradient](gradient.md) or [stroke](stroke.md) or [tiling](tiling.md) or [dictionary](../foundations/dictionary.md)

Default: 1pt + black

How to [stroke](stroke.md) the line.

```typst
#set line(length: 100%)
#stack(
  spacing: 1em,
  line(stroke: 2pt + red),
  line(stroke: (paint: blue, thickness: 4pt, cap: "round")),
  line(stroke: (paint: blue, thickness: 1pt, dash: "dashed")),
  line(stroke: (paint: blue, thickness: 1pt, dash: ("dot", 2pt, 4pt, 2pt))),
)
```
