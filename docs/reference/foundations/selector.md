# Selector

A filter for selecting elements within the document.

To construct a selector you can:

-   use an [element function](function.md#element-functions)
-   filter for an element function with [specific fields](function.md#definitions-where)
-   use a [string](str.md) or [regular expression](regex.md)
-   use a [`<label>`](label.md)
-   use a [`location`](../introspection/location.md)
-   call the [`selector`](selector.md) constructor to convert any of the above types into a selector value and use the methods below to refine it

Selectors are used to [apply styling rules](../styling.md#show-rules) to elements. You can also use selectors to [query](../introspection/query.md) the document for certain types of elements.

Furthermore, you can pass a selector to several of Typst’s built-in functions to configure their behaviour. One such example is the [outline](../model/outline.md) where it can be used to change which elements are listed within the outline.

Multiple selectors can be combined using the methods shown below. However, not all kinds of selectors are supported in all places, at the moment.

## Example

```typst
#context query(
  heading.where(level: 1)
    .or(heading.where(level: 2))
)

= This will be found
== So will this
=== But this will not.
```

## Constructor

Turns a value into a selector. The following values are accepted:

-   An element function like a `heading` or `figure`.
-   A [string](str.md) or [regular expression](regex.md).
-   A `<label>`.
-   A [`location`](../introspection/location.md).
-   A more complex selector like `heading.where(level: 1)`.

```typst
selector(target: str | regex | label | selector | location | function) -> selector
```

### `target`

[str](str.md) or [regex](regex.md) or [label](label.md) or [selector](selector.md) or [location](../introspection/location.md) or [function](function.md)

Can be an element function like a `heading` or `figure`, a `<label>` or a more complex selector like `heading.where(level: 1)`.

## Definitions

### `selector.or`

Selects all elements that match this or any of the other selectors.

```typst
selector.or(others: str | regex | label | selector | location | function) -> selector
```

#### `others`

[str](str.md) or [regex](regex.md) or [label](label.md) or [selector](selector.md) or [location](../introspection/location.md) or [function](function.md)

The other selectors to match on.

### `selector.and`

Selects all elements that match this and all of the other selectors.

```typst
selector.and(others: str | regex | label | selector | location | function) -> selector
```

#### `others`

[str](str.md) or [regex](regex.md) or [label](label.md) or [selector](selector.md) or [location](../introspection/location.md) or [function](function.md)

The other selectors to match on.

### `selector.before`

Returns a modified selector that will only match elements that occur before the first match of `end`.

_Note:_ This selector is currently only supported with introspection functions, not in show rules.

```typst
selector.before(
  end: label | selector | location | function,
  inclusive: bool,
) -> selector
```

#### `end`

[label](label.md) or [selector](selector.md) or [location](../introspection/location.md) or [function](function.md)

The original selection will end at the first match of `end`.

#### `inclusive`

[bool](bool.md)

Default: true

Whether `end` itself should match or not. This is only relevant if both selectors match the same type of element. Defaults to `true`.

### `selector.after`

Returns a modified selector that will only match elements that occur after the first match of `start`.

_Note:_ This selector is currently only supported with introspection functions, not in show rules.

```typst
selector.after(
  start: label | selector | location | function,
  inclusive: bool,
) -> selector
```

#### `start`

[label](label.md) or [selector](selector.md) or [location](../introspection/location.md) or [function](function.md)

The original selection will start at the first match of `start`.

#### `inclusive`

[bool](bool.md)

Default: true

Whether `start` itself should match or not. This is only relevant if both selectors match the same type of element. Defaults to `true`.

### `selector.within`

Returns a modified selector that will only match elements that are contained within any elements matching the `ancestor` selector.

```typst
*Strong emphasis* that does not count.

- An *important* word
- Another *key* word

Strong elements in lists:
#context {
  query(selector(strong).within(list))
    .map(it => it.body)
    .join[, ]
}
```

This can also be used in combination with [`here`](../introspection/here.md) to find all matches of a selector within a [context](../context.md) expression. This can be quite useful to have an introspection return results local to some component you are building.

```typst
#let count(sel, body) = context {
  let n = query(selector(sel).within(here())).len()
  [#body (#n matches)]
}

- #count(emph)[Has _two_ matching _elements_]
- #count(strong)[Has *one* matching element]
```

_Note:_ This selector is currently only supported with introspection functions, not in show rules.

```typst
selector.within(ancestor: label | selector | location | function) -> selector
```

#### `ancestor`

[label](label.md) or [selector](selector.md) or [location](../introspection/location.md) or [function](function.md)

Only matches of `self` that are descendants of any element matching this selector will be included in the output.

An element is not considered its own ancestor.
