# Styles

Alternate letterforms within formulas.

These functions are distinct from the [`text`](../text/text.md) function because math fonts contain multiple variants of each letter.

## Functions

### `upright`

Upright (non-italic) font style in math.

```typst
$ upright(A) != A $
```

```typst
math.upright(body: content) -> content
```

#### `body`

[content](../foundations/content.md)

The content to style.

### `italic`

Italic font style in math.

For roman letters and greek lowercase letters, this is already the default.

```typst
math.italic(body: content) -> content
```

#### `body`

[content](../foundations/content.md)

The content to style.

### `bold`

Bold font style in math.

```typst
$ bold(A) := B^+ $
```

```typst
math.bold(body: content) -> content
```

#### `body`

[content](../foundations/content.md)

The content to style.
