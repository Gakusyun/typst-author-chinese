# Arguments

Captured arguments to a function.

Arguments are either _positional_ or _named,_ and can be accessed through the [`pos`](#definitions-pos), [`named`](#definitions-named), and [`at`](#definitions-at) methods.

Additionally, named arguments can be accessed with [field syntax](#definitions-at) similar to [dictionaries](dictionary.md).

## Argument Sinks

Like built-in functions, custom functions can also take a variable number of arguments. You can specify an _argument sink_ which collects all excess arguments as `..sink`. The resulting `sink` value is of the `arguments` type. It exposes methods to access the positional and named arguments.

```typst
#let format(title, ..authors) = {
  let by = authors
    .pos()
    .join(", ", last: " and ")

  [*#title* \ _Written by #by;_]
}

#format("ArtosFlow", "Jane", "Joe")
```

## Spreading

Inversely to an argument sink, you can _spread_ arguments, arrays and dictionaries into a function call with the `..spread` operator:

```typst
#let array = (2, 3, 5)
#calc.min(..array)
#let dict = (fill: blue)
#text(..dict)[Hello]
```

## Constructor

Construct spreadable arguments in place.

This function behaves like `let args(..sink) = sink`.

```typst
#let args = arguments(stroke: red, inset: 1em, [Body])
#box(..args)
```

```typst
arguments(arguments: any) -> arguments
```

### `arguments`

any

The arguments to construct.

## Definitions

### `arguments.len`

The number of arguments, positional or named.

```typst
arguments.len() -> int
```

### `arguments.at`

Returns the positional argument at the specified index, or the named argument with the specified name.

If the key is an [integer](int.md), this is equivalent to first calling [`pos`](#definitions-pos) and then [`array.at`](array.md#definitions-at). If it is a [string](str.md), this is equivalent to first calling [`named`](#definitions-named) and then [`dictionary.at`](dictionary.md#definitions-at).

Named arguments can also be accessed with field syntax (e.g. `arguments(key: 42).key`) if no default is needed. Unlike [dictionaries](dictionary.md), fields on arguments cannot be modified.

```typst
arguments.at(
  key: int | str,
  default: any,
) -> any
```

#### `key`

[int](int.md) or [str](str.md)

The index or name of the argument to get.

#### `default`

any

A default value to return if the key is invalid.

### `arguments.pos`

Returns the captured positional arguments as an array.

```typst
arguments.pos() -> array
```

### `arguments.named`

Returns the captured named arguments as a dictionary.

```typst
arguments.named() -> dictionary
```

### `arguments.filter`

Produces a new `arguments` with only the arguments for which the value passes the test.

```typst
#{
  arguments(-1, a: 0, b: 1, 2)
    .filter(v => v > 0)
}
```

```typst
arguments.filter(test: function) -> arguments
```

#### `test`

[function](function.md)

The function to apply to each value. Must return a boolean.

### `arguments.map`

Produces a new `arguments` by transforming each argument value with the passed function.

```typst
#{
  arguments(0, a: 1, 2)
    .map(v => v + 1)
}
```

```typst
arguments.map(mapper: function) -> arguments
```

#### `mapper`

[function](function.md)

The function to apply to each value.
