# Page Break

# pagebreak

A manual page break.

Must not be used inside any containers.

## Example

```typst
The next page contains
more details on compound theory.
#pagebreak()

== Compound Theory
In 1984, the first ...
```

Even without manual page breaks, content will be automatically paginated based on the configured page size. You can set [the page height](page.md#parameters-height) to `auto` to let the page grow dynamically until a manual page break occurs.

Pagination tries to avoid single lines of text at the top or bottom of a page (these are called _widows_ and _orphans_). You can adjust the [`text.costs`](../text/text.md#parameters-costs) parameter to disable this behavior.

## Parameters

```typst
pagebreak(
  weak: bool,
  to: none | str,
) -> content
```

### `weak`

[bool](../foundations/bool.md)

Default: false

If `true`, the page break is skipped if the current page is already empty.

### `to`

[none](../foundations/none.md) or [str](../foundations/str.md)

Default: none

If given, ensures that the next page will be an even/odd page, with an empty page in between if necessary.

```typst
#set page(height: 30pt)

First.
#pagebreak(to: "odd")
Third.
```

| **Variant** | **Details** |
| --- | --- |
| `"even"` | Next page will be an even page. |
| `"odd"` | Next page will be an odd page. |
