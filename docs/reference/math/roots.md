# Roots

Square and non-square roots.

## Example

```typst
$ sqrt(3 - 2 sqrt(2)) = sqrt(2) - 1 $
$ root(3, x) $
```

## Functions

### `root`Element

A general root.

```typst
$ root(3, x) $
```

```typst
math.root(
  index: none | content,
  radicand: content,
) -> content
```

#### `index`

[none](../foundations/none.md) or [content](../foundations/content.md)

Default: none

Which root of the radicand to take.

#### `radicand`

[content](../foundations/content.md)

The expression to take the root of.

### `sqrt`

A square root.

```typst
$ sqrt(3 - 2 sqrt(2)) = sqrt(2) - 1 $
```

```typst
math.sqrt(radicand: content) -> content
```

#### `radicand`

[content](../foundations/content.md)

The expression to take the square root of.
