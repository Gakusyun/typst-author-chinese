# Vector

# math.vec

A column vector.

Content in the vector’s elements can be aligned with the [`align`](#parameters-align) parameter, or the `&` symbol.

This function is for typesetting vector components. To typeset a symbol that represents a vector, [`arrow`](accent.md) and [`bold`](styles.md#functions-bold) are commonly used.

## Example

```typst
$ vec(a, b, c) dot vec(1, 2, 3)
    = a + 2b + 3c $
```

## Parameters

```typst
math.vec(
  delim: none | str | symbol | array,
  align: alignment,
  gap: relative,
  children: content,
) -> content
```

### `delim`

[none](../foundations/none.md) or [str](../foundations/str.md) or [symbol](../foundations/symbol.md) or [array](../foundations/array.md)

Default: ("(", ")")

The delimiter to use.

Can be a single character specifying the left delimiter, in which case the right delimiter is inferred. Otherwise, can be an array containing a left and a right delimiter.

```typst
#set math.vec(delim: "[")
$ vec(1, 2) $
```

### `align`

[alignment](../layout/alignment.md)

Default: center

The horizontal alignment that each element should have.

```typst
#set math.vec(align: right)
$ vec(-1, 1, -1) $
```

### `gap`

[relative](../layout/relative.md)

Default: 0% + 0.2em

The gap between elements.

```typst
#set math.vec(gap: 1em)
$ vec(1, 2) $
```

### `children`

[content](../foundations/content.md)

The elements of the vector.
