# Fraction

Defines how the remaining space in a layout is distributed.

Each fractionally sized element gets space based on the ratio of its fraction to the sum of all fractions.

For more details, also see the [`h`](h.md) and [`v`](v.md) functions and the [`grid` function](grid.md).

## Example

```typst
Left #h(1fr) Left-ish #h(2fr) Right
```
