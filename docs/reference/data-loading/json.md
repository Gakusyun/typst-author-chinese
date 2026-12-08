# JSON

# json

Reads structured data from a JSON file.

The file must contain a valid JSON value, such as object or array. The JSON values will be converted into corresponding Typst values as listed in the [table below](#conversion).

The function returns a dictionary, an array or, depending on the JSON file, another JSON data type.

The JSON files in the example contain objects with the keys `temperature`, `unit`, and `weather`.

## Example

```typst
#let forecast(day) = block[
  #box(square(
    width: 2cm,
    inset: 8pt,
    fill: if day.weather == "sunny" {
      yellow
    } else {
      aqua
    },
    align(
      bottom + right,
      strong(day.weather),
    ),
  ))
  #h(6pt)
  #set text(22pt, baseline: -8pt)
  #day.temperature °#day.unit
]

#forecast(json("monday.json"))
#forecast(json("tuesday.json"))
```

## Conversion details

| **JSON value** | **Converted into Typst** |
| --- | --- |
| `null` | `none` |
| bool | [`bool`](../foundations/bool.md) |
| number | [`float`](../foundations/float.md) or [`int`](../foundations/int.md) |
| string | [`str`](../foundations/str.md) |
| array | [`array`](../foundations/array.md) |
| object | [`dictionary`](../foundations/dictionary.md) |

| **Typst value** | **Converted into JSON** |
| --- | --- |
| types that can be converted from JSON | corresponding JSON value |
| [`bytes`](../foundations/bytes.md) | string via [`repr`](../foundations/repr.md) |
| [`symbol`](../foundations/symbol.md) | string |
| [`content`](../foundations/content.md) | an object describing the content |
| other types ([`length`](../layout/length.md), etc.) | string via [`repr`](../foundations/repr.md) |

### Notes

-   In most cases, JSON numbers will be converted to floats or integers depending on whether they are whole numbers. However, be aware that integers larger than 263−1 or smaller than −263 will be converted to floating-point numbers, which may result in an approximative value.

-   Bytes are not encoded as JSON arrays for performance and readability reasons. Consider using [`cbor.encode`](cbor.md#definitions-encode) for binary data.

-   The `repr` function is [for debugging purposes only](../foundations/repr.md#debugging-only), and its output is not guaranteed to be stable across Typst versions.

## Parameters

```typst
json(source: str | path | bytes) -> any
```

### `source`

[str](../foundations/str.md) or [path](../foundations/path.md) or [bytes](../foundations/bytes.md)

A path to a JSON file or raw JSON bytes.

## Definitions

### `json.encode`

Encodes structured data into a JSON string.

```typst
json.encode(
  value: any,
  pretty: bool,
) -> str
```

#### `value`

any

Value to be encoded.

#### `pretty`

[bool](../foundations/bool.md)

Default: true

Whether to pretty print the JSON with newlines and indentation.
