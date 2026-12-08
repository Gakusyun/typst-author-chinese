# Attach

Subscript, superscripts, and limits.

Attachments can be displayed either as sub/superscripts, or limits. Typst automatically decides which is more suitable depending on the base, but you can also control this manually with the `scripts` and `limits` functions.

If you want the base to stretch to fit long top and bottom attachments (for example, an arrow with text above it), use the [`stretch`](stretch.md) function.

## Example

```typst
$ sum_(i=0)^n a_i = 2^(1+i) $
```

## Syntax

This function also has dedicated syntax for attachments after the base: Use the underscore (`_`) to indicate a subscript i.e. bottom attachment and the hat (`^`) to indicate a superscript i.e. top attachment.

## Functions

### `attach`Element

A base with optional attachments.

```typst
$ attach(
  Pi, t: alpha, b: beta,
  tl: 1, tr: 2+3, bl: 4+5, br: 6,
) $
```

If you want to add accents (hats, tildes, arrows, etc.) instead of scripts or corner attachments, use the [`accent`](accent.md) function instead.

```typst
math.attach(
  base: content,
  t: none | content,
  b: none | content,
  tl: none | content,
  bl: none | content,
  tr: none | content,
  br: none | content,
) -> content
```

#### `base`

[content](../foundations/content.md)

The base to which things are attached.

#### `t`

[none](../foundations/none.md) or [content](../foundations/content.md)

Default: none

The top attachment, smartly positioned at top-right or above the base.

You can wrap the base in `limits()` or `scripts()` to override the smart positioning.

#### `b`

[none](../foundations/none.md) or [content](../foundations/content.md)

Default: none

The bottom attachment, smartly positioned at the bottom-right or below the base.

You can wrap the base in `limits()` or `scripts()` to override the smart positioning.

#### `tl`

[none](../foundations/none.md) or [content](../foundations/content.md)

Default: none

The top-left attachment (before the base).

#### `bl`

[none](../foundations/none.md) or [content](../foundations/content.md)

Default: none

The bottom-left attachment (before base).

#### `tr`

[none](../foundations/none.md) or [content](../foundations/content.md)

Default: none

The top-right attachment (after the base).

#### `br`

[none](../foundations/none.md) or [content](../foundations/content.md)

Default: none

The bottom-right attachment (after the base).

### `scripts`Element

Forces a base to display attachments as scripts.

```typst
$ scripts(sum)_1^2 != sum_1^2 $
```

```typst
math.scripts(body: content) -> content
```

#### `body`

[content](../foundations/content.md)

The base to attach the scripts to.

### `limits`Element

Forces a base to display attachments as limits.

```typst
$ limits(A)_1^2 != A_1^2 $
```

```typst
math.limits(
  body: content,
  inline: bool,
) -> content
```

#### `body`

[content](../foundations/content.md)

The base to attach the limits to.

#### `inline`

[bool](../foundations/bool.md)

Default: true

Whether to also force limits in inline equations.

When applying limits globally (e.g., through a show rule), it is typically a good idea to disable this.
