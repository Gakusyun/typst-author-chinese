# Angle

An angle describing a rotation.

Typst supports the following angular units:

-   Degrees: `180deg`
-   Radians: `3.14rad`

## Example

```typst
#rotate(10deg)[Hello there!]
```

## Definitions

### `angle.rad`

Converts this angle to radians.

```typst
angle.rad() -> float
```

### `angle.deg`

Converts this angle to degrees.

```typst
angle.deg() -> float
```
