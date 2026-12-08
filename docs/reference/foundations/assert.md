# Assert

# assert

Ensures that a condition is fulfilled.

Fails with an error if the condition is not fulfilled. Does not produce any output in the document.

If you wish to test equality between two values, see [`assert.eq`](#definitions-eq) and [`assert.ne`](#definitions-ne).

## Example

```typst
#assert(1 < 2, message: "math broke")
```

## Parameters

```typst
assert(
  condition: bool,
  message: str,
) -> none
```

### `condition`

[bool](bool.md)

The condition that must be true for the assertion to pass.

### `message`

[str](str.md)

The error message when the assertion fails.

## Definitions

### `assert.eq`

Ensures that two values are equal.

Fails with an error if the first value is not equal to the second. Does not produce any output in the document.

```typst
#assert.eq(10, 10)
```

```typst
assert.eq(
  left: any,
  right: any,
  message: str,
) -> none
```

#### `left`

any

The first value to compare.

#### `right`

any

The second value to compare.

#### `message`

[str](str.md)

An optional message to display on error instead of the representations of the compared values.

### `assert.ne`

Ensures that two values are not equal.

Fails with an error if the first value is equal to the second. Does not produce any output in the document.

```typst
#assert.ne(3, 4)
```

```typst
assert.ne(
  left: any,
  right: any,
  message: str,
) -> none
```

#### `left`

any

The first value to compare.

#### `right`

any

The second value to compare.

#### `message`

[str](str.md)

An optional message to display on error instead of the representations of the compared values.
