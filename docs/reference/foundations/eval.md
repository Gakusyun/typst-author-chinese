# Evaluate

# eval

Evaluates a string as Typst code.

This function should only be used as a last resort.

## Example

```typst
#eval("1 + 1") \
#eval("(1, 2, 3, 4)").len() \
#eval("*Markup!*", mode: "markup") \
```

## Parameters

```typst
eval(
  source: str,
  mode: str,
  scope: dictionary,
) -> any
```

### `source`

[str](str.md)

A string of Typst code to evaluate.

### `mode`

[str](str.md)

Default: "code"

The [syntactical mode](../syntax.md#modes) in which the string is parsed.

```typst
#eval("= Heading", mode: "markup")
#eval("1_2^3", mode: "math")
```

| **Variant** | **Details** |
| --- | --- |
| `"markup"` | Evaluate as markup, as in a Typst file. |
| `"math"` | Evaluate as math, as in an equation. |
| `"code"` | Evaluate as code, as after a hash. |

### `scope`

[dictionary](dictionary.md)

Default: (:)

A scope of definitions that are made available.

```typst
#eval("x + 1", scope: (x: 2)) \
#eval(
  "abc/xyz",
  mode: "math",
  scope: (
    abc: $a + b + c$,
    xyz: $x + y + z$,
  ),
)
```
