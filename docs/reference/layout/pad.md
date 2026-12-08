# Padding

# pad

Adds spacing around content.

The spacing can be specified for each side individually, or for all sides at once by specifying a positional argument.

## Example

```typst
#set align(center)

#pad(x: 16pt, image("typing.jpg"))
_Typing speeds can be
 measured in words per minute._
```

## Parameters

```typst
pad(
  left: relative,
  top: relative,
  right: relative,
  bottom: relative,
  x: relative,
  y: relative,
  rest: relative,
  body: content,
) -> content
```

### `left`

[relative](relative.md)

Default: 0% + 0pt

The padding at the left side.

### `top`

[relative](relative.md)

Default: 0% + 0pt

The padding at the top side.

### `right`

[relative](relative.md)

Default: 0% + 0pt

The padding at the right side.

### `bottom`

[relative](relative.md)

Default: 0% + 0pt

The padding at the bottom side.

### `x`

[relative](relative.md)

Default: 0% + 0pt

A shorthand to set `left` and `right` to the same value.

### `y`

[relative](relative.md)

Default: 0% + 0pt

A shorthand to set `top` and `bottom` to the same value.

### `rest`

[relative](relative.md)

Default: 0% + 0pt

A shorthand to set all four sides to the same value.

### `body`

[content](../foundations/content.md)

The content to pad at the sides.
