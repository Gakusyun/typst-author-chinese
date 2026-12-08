# Read

# read

Reads plain text or data from a file.

By default, the file will be read as UTF-8 and returned as a [string](../foundations/str.md).

If you specify `encoding: none`, this returns raw [bytes](../foundations/bytes.md) instead.

## Example

```typst
An example for a HTML file: \
#let text = read("example.html")
#raw(text, block: true, lang: "html")

Raw bytes:
#read("tiger.jpg", encoding: none)
```

## Parameters

```typst
read(
  path: str | path,
  encoding: none | str,
) -> str | bytes
```

### `path`

[str](../foundations/str.md) or [path](../foundations/path.md)

Path to a file.

### `encoding`

[none](../foundations/none.md) or [str](../foundations/str.md)

Default: "utf8"

The encoding to read the file with.

If set to `none`, this function returns raw bytes.

| **Variant** | **Details** |
| --- | --- |
| `"utf8"` | The Unicode UTF-8 encoding. |
