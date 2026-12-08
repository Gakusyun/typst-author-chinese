# Under/Over

Delimiters above or below parts of an equation.

The braces and brackets further allow you to add an optional annotation below or above themselves.

## Functions

### `underline`Element

A horizontal line under content.

```typst
$ underline(1 + 2 + ... + 5) $
```

```typst
math.underline(body: content) -> content
```

#### `body`

[content](../foundations/content.md)

The content above the line.

### `overline`Element

A horizontal line over content.

```typst
$ overline(1 + 2 + ... + 5) $
```

```typst
math.overline(body: content) -> content
```

#### `body`

[content](../foundations/content.md)

The content below the line.

### `underbrace`Element

A horizontal brace under content, with an optional annotation below.

```typst
$ underbrace(0 + 1 + dots.c + n, n + 1 "numbers") $
```

```typst
math.underbrace(
  body: content,
  annotation: none | content,
) -> content
```

#### `body`

[content](../foundations/content.md)

The content above the brace.

#### `annotation`

[none](../foundations/none.md) or [content](../foundations/content.md)

Default: none

The optional content below the brace.

### `overbrace`Element

A horizontal brace over content, with an optional annotation above.

```typst
$ overbrace(0 + 1 + dots.c + n, n + 1 "numbers") $
```

```typst
math.overbrace(
  body: content,
  annotation: none | content,
) -> content
```

#### `body`

[content](../foundations/content.md)

The content below the brace.

#### `annotation`

[none](../foundations/none.md) or [content](../foundations/content.md)

Default: none

The optional content above the brace.

### `underbracket`Element

A horizontal bracket under content, with an optional annotation below.

```typst
$ underbracket(0 + 1 + dots.c + n, n + 1 "numbers") $
```

```typst
math.underbracket(
  body: content,
  annotation: none | content,
) -> content
```

#### `body`

[content](../foundations/content.md)

The content above the bracket.

#### `annotation`

[none](../foundations/none.md) or [content](../foundations/content.md)

Default: none

The optional content below the bracket.

### `overbracket`Element

A horizontal bracket over content, with an optional annotation above.

```typst
$ overbracket(0 + 1 + dots.c + n, n + 1 "numbers") $
```

```typst
math.overbracket(
  body: content,
  annotation: none | content,
) -> content
```

#### `body`

[content](../foundations/content.md)

The content below the bracket.

#### `annotation`

[none](../foundations/none.md) or [content](../foundations/content.md)

Default: none

The optional content above the bracket.

### `underparen`Element

A horizontal parenthesis under content, with an optional annotation below.

```typst
$ underparen(0 + 1 + dots.c + n, n + 1 "numbers") $
```

```typst
math.underparen(
  body: content,
  annotation: none | content,
) -> content
```

#### `body`

[content](../foundations/content.md)

The content above the parenthesis.

#### `annotation`

[none](../foundations/none.md) or [content](../foundations/content.md)

Default: none

The optional content below the parenthesis.

### `overparen`Element

A horizontal parenthesis over content, with an optional annotation above.

```typst
$ overparen(0 + 1 + dots.c + n, n + 1 "numbers") $
```

```typst
math.overparen(
  body: content,
  annotation: none | content,
) -> content
```

#### `body`

[content](../foundations/content.md)

The content below the parenthesis.

#### `annotation`

[none](../foundations/none.md) or [content](../foundations/content.md)

Default: none

The optional content above the parenthesis.

### `undershell`Element

A horizontal tortoise shell bracket under content, with an optional annotation below.

```typst
$ undershell(0 + 1 + dots.c + n, n + 1 "numbers") $
```

```typst
math.undershell(
  body: content,
  annotation: none | content,
) -> content
```

#### `body`

[content](../foundations/content.md)

The content above the tortoise shell bracket.

#### `annotation`

[none](../foundations/none.md) or [content](../foundations/content.md)

Default: none

The optional content below the tortoise shell bracket.

### `overshell`Element

A horizontal tortoise shell bracket over content, with an optional annotation above.

```typst
$ overshell(0 + 1 + dots.c + n, n + 1 "numbers") $
```

```typst
math.overshell(
  body: content,
  annotation: none | content,
) -> content
```

#### `body`

[content](../foundations/content.md)

The content below the tortoise shell bracket.

#### `annotation`

[none](../foundations/none.md) or [content](../foundations/content.md)

Default: none

The optional content above the tortoise shell bracket.
