# Location

Identifies an element in the document.

A location uniquely identifies an element in the document and lets you access its absolute position on the pages. You can retrieve the current location with the [`here`](here.md) function and the location of a queried or shown element with the [`location()`](../foundations/content.md#definitions-location) method on content.

## Locatable elements

Elements that are automatically assigned a location are called _locatable_ and can be found with [queries](query.md):

-   In the [Model category](../model/index.md), the following elements are locatable: [`asset`](../model/asset.md), [`bibliography`](../model/bibliography.md), [`cite`](../model/cite.md), [`document`](../model/document.md), [`emph`](../model/emph.md), [`enum`](../model/enum.md), [`figure`](../model/figure.md), [`figure.caption`](../model/figure.md#definitions-caption), [`footnote`](../model/footnote.md), [`footnote.entry`](../model/footnote.md#definitions-entry), [`heading`](../model/heading.md), [`link`](../model/link.md), [`list`](../model/list.md), [`outline`](../model/outline.md), [`outline.entry`](../model/outline.md#definitions-entry), [`par`](../model/par.md), [`quote`](../model/quote.md), [`ref`](../model/ref.md), [`strong`](../model/strong.md), [`table`](../model/table.md), [`terms`](../model/terms.md), and [`title`](../model/title.md). Most of the elements in the _Model_ category are locatable because semantic elements like headings and figures are often used with introspection.

-   In the [Text category](../text/index.md), the [`raw`](../text/raw.md) element and the decoration elements [`underline`](../text/underline.md), [`overline`](../text/overline.md), [`strike`](../text/strike.md), and [`highlight`](../text/highlight.md) are locatable as these are also quite semantic in nature.

-   In the [Introspection category](index.md), the [`metadata`](metadata.md) element is locatable as being queried for is its primary purpose.

-   In the other categories, most elements are not locatable. Exceptions are [`math.equation`](../math/equation.md), [`image`](../visualize/image.md), and [`pdf.attach`](../pdf/attach.md).

To find out whether a specific element is locatable, you can try to [`query`](query.md) for it.

Note that you can still observe elements that are not locatable in queries through other means, for instance, when they have a label attached to them.

## Definitions

### `location.page`

Returns the page number for this location.

Note that this does not return the value of the [page counter](counter.md) at this location, but the true page number (starting from one).

If you want to know the value of the page counter, use `counter(page).at(loc)` instead.

Can be used with [`here`](here.md) to retrieve the physical page position of the current context:

```typst
#context [
  I am located on
  page #here().page()
]
```

```typst
location.page() -> int
```

### `location.position`

Returns a dictionary with the page number and the x, y position for this location. The page number starts at one and the coordinates are measured from the top-left of the page.

If you only need the page number, use `page()` instead as it allows Typst to skip unnecessary work.

```typst
location.position() -> dictionary
```

### `location.page-numbering`

Returns the page numbering pattern of the page at this location. This can be used when displaying the page counter in order to obtain the local numbering. This is useful if you are building custom indices or outlines.

If the page numbering is set to `none` at that location, this function returns `none`.

```typst
location.page-numbering() -> none | str | function
```
