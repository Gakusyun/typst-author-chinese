# Cases

# math.cases

A case distinction.

Content across different branches can be aligned with the `&` symbol.

## Example

```typst
$ f(x, y) := cases(
  1 "if" (x dot y)/2 <= 0,
  2 "if" x "is even",
  3 "if" x in NN,
  4 "else",
) $
```

## Parameters

```typst
math.cases(
  delim: none | str | symbol | array,
  reverse: bool,
  gap: relative,
  children: content,
) -> content
```

### `delim`

[none](../foundations/none.md) or [str](../foundations/str.md) or [symbol](../foundations/symbol.md) or [array](../foundations/array.md)

Default: ("{", "}")

The delimiter to use.

Can be a single character specifying the left delimiter, in which case the right delimiter is inferred. Otherwise, can be an array containing a left and a right delimiter.

```typst
#set math.cases(delim: "[")
$ x = cases(1, 2) $
```

### `reverse`

[bool](../foundations/bool.md)

Default: false

Whether the direction of cases should be reversed.

```typst
#set math.cases(reverse: true)
$ cases(1, 2) = x $
```

### `gap`

[relative](../layout/relative.md)

Default: 0% + 0.2em

The gap between branches.

```typst
#set math.cases(gap: 1em)
$ x = cases(1, 2) $
```

### `children`

[content](../foundations/content.md)

The branches of the case distinction.
