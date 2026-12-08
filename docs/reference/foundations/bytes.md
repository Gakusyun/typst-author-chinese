# Bytes

A sequence of bytes.

This is conceptually similar to an array of [integers](int.md) between `0` and `255`, but represented much more efficiently. You can iterate over it using a [for loop](../scripting.md#loops).

You can convert

-   a [string](str.md) or an [array](array.md) of integers to bytes with the [`bytes`](bytes.md) constructor
-   bytes to a string with the [`str`](str.md) constructor, with UTF-8 encoding
-   bytes to an array of integers with the [`array`](array.md) constructor

When [reading](../data-loading/read.md) data from a file, you can decide whether to load it as a string or as raw bytes.

```typst
#bytes((123, 160, 22, 0)) \
#bytes("Hello 😃")

#let data = read(
  "rhino.png",
  encoding: none,
)

// Magic bytes.
#array(data.slice(0, 4)) \
#str(data.slice(1, 4))
```

## Constructor

Converts a value to bytes.

-   Strings are encoded in UTF-8.
-   Arrays of integers between `0` and `255` are converted directly. The dedicated byte representation is much more efficient than the array representation and thus typically used for large byte buffers (e.g. image data).

```typst
#bytes("Hello 😃") \
#bytes((123, 160, 22, 0))
```

```typst
bytes(value: str | bytes | array) -> bytes
```

### `value`

[str](str.md) or [bytes](bytes.md) or [array](array.md)

The value that should be converted to bytes.

## Definitions

### `bytes.len`

The length in bytes.

```typst
bytes.len() -> int
```

### `bytes.at`

Returns the byte at the specified index. Returns the default value if the index is out of bounds or fails with an error if no default value was specified.

```typst
bytes.at(
  index: int,
  default: any,
) -> any
```

#### `index`

[int](int.md)

The index at which to retrieve the byte.

#### `default`

any

A default value to return if the index is out of bounds.

### `bytes.slice`

Extracts a subslice of the bytes. Fails with an error if the start or end index is out of bounds.

```typst
bytes.slice(
  start: int,
  end: none | int,
  count: int,
) -> bytes
```

#### `start`

[int](int.md)

The start index (inclusive).

#### `end`

[none](none.md) or [int](int.md)

Default: none

The end index (exclusive). If omitted, the whole slice until the end is extracted.

#### `count`

[int](int.md)

The number of items to extract. This is equivalent to passing `start + count` as the `end` position. Mutually exclusive with `end`.
