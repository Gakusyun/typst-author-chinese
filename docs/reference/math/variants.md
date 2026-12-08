# Variants

Alternate typefaces within formulas.

These functions are distinct from the [`text`](../text/text.md) function because math fonts contain multiple variants of each letter.

## Functions

### `serif`

Serif (roman) font style in math.

This is already the default.

```typst
math.serif(body: content) -> content
```

#### `body`

[content](../foundations/content.md)

The content to style.

### `sans`

Sans-serif font style in math.

```typst
$ sans(A B C) $
```

```typst
math.sans(body: content) -> content
```

#### `body`

[content](../foundations/content.md)

The content to style.

### `frak`

Fraktur font style in math.

```typst
$ frak(P) $
```

```typst
math.frak(body: content) -> content
```

#### `body`

[content](../foundations/content.md)

The content to style.

### `mono`

Monospace font style in math.

```typst
$ mono(x + y = z) $
```

```typst
math.mono(body: content) -> content
```

#### `body`

[content](../foundations/content.md)

The content to style.

### `bb`

Blackboard bold (double-struck) font style in math.

For uppercase latin letters, blackboard bold is additionally available through [symbols](../symbols/sym.md) of the form `NN` and `RR`.

```typst
$ bb(b) $
$ bb(N) = NN $
$ f: NN -> RR $
```

```typst
math.bb(body: content) -> content
```

#### `body`

[content](../foundations/content.md)

The content to style.

### `cal`

Calligraphic (chancery) font style in math.

```typst
Let $cal(P)$ be the set of ...
```

This is the default calligraphic/script style for most math fonts. See [`scr`](#functions-scr) for more on how to get the other style (roundhand).

```typst
math.cal(body: content) -> content
```

#### `body`

[content](../foundations/content.md)

The content to style.

### `scr`

Script (roundhand) font style in math.

```typst
$scr(L)$ is not the set of linear
maps $cal(L)$.
```

There are two ways that fonts can support differentiating `cal` and `scr`. The first is using Unicode variation sequences. This works out of the box in Typst, however only a few math fonts currently support this.

The other way is using [font features](../text/text.md#parameters-features). For example, the roundhand style might be available in a font through the _[stylistic set](../text/text.md#parameters-stylistic-set) 1_ (`ss01`) feature. To use it in Typst, you could then define your own version of `scr` like in the example below.

```typst
#let scr(it) = text(
  stylistic-set: 1,
  $cal(it)$,
)

We establish $cal(P) != scr(P)$.
```

```typst
math.scr(body: content) -> content
```

#### `body`

[content](../foundations/content.md)

The content to style.
