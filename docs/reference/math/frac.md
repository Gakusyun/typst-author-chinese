# Fraction

# math.frac

A mathematical fraction.

## Example

```typst
$ 1/2 < (x+1)/2 $
$ ((x+1)) / 2 = frac(a, b) $
```

## Syntax

This function also has dedicated syntax: Use a slash to turn neighbouring expressions into a fraction. Multiple atoms can be grouped into a single expression using round grouping parentheses. Such parentheses are removed from the output, but you can nest multiple to force them.

## Parameters

```typst
math.frac(
  num: content,
  denom: content,
  style: str,
) -> content
```

### `num`

[content](../foundations/content.md)

The fraction’s numerator.

### `denom`

[content](../foundations/content.md)

The fraction’s denominator.

### `style`

[str](../foundations/str.md)

Default: "vertical"

How the fraction should be laid out.

```typst
$ frac(x, y, style: "vertical") $
$ frac(x, y, style: "skewed") $
$ frac(x, y, style: "horizontal") $
```

```typst
#set math.frac(style: "skewed")
$ a / b $
```

```typst
// Grouping parentheses are removed.
#set math.frac(style: "vertical")
$ (a + b) / b $

// Grouping parentheses are removed.
#set math.frac(style: "skewed")
$ (a + b) / b $

// Grouping parentheses are retained.
#set math.frac(style: "horizontal")
$ (a + b) / b $
```

```typst
// This changes the style for inline equations only.
#show math.equation.where(block: false): set math.frac(style: "horizontal")

This $(x-y)/z = 3$ is inline math, and this is block math:
$ (x-y)/z = 3 $
```

```typst
// Change the default style.
#set math.frac(style: "horizontal")
// Define a shorthand with the original style.
#let frac = math.frac.with(style: "vertical")

$ p/q = frac(p, q) $

// The shadowed definition can still be accessed.
#assert.eq($p/q$, $std.math.frac(p, q)$)
```

| **Variant** | **Details** |
| --- | --- |
| `"vertical"` | Stacked numerator and denominator with a bar. |
| `"skewed"` | Numerator and denominator separated by a slash. |
| `"horizontal"` | Numerator and denominator placed inline and parentheses are not absorbed. |
