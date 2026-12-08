# Dictionary

A map from string keys to values.

You can construct a dictionary by enclosing comma-separated `key: value` pairs in parentheses. The values do not have to be of the same type. Since empty parentheses already yield an empty array, you have to use the special `(:)` syntax to create an empty dictionary.

A dictionary is conceptually similar to an [array](array.md), but it is indexed by strings instead of integers. You can access and create dictionary entries with the `.at()` method. If you know the key statically, you can alternatively use [field access notation](../scripting.md#fields) (`.key`) to access the value. To check whether a key is present in the dictionary, use the `in` keyword.

You can iterate over the pairs in a dictionary using a [for loop](../scripting.md#loops). This will iterate in the order the pairs were inserted / declared initially.

Dictionaries can be added with the `+` operator and [joined together](../scripting.md#blocks). They can also be [spread](arguments.md#spreading) into a function call or another dictionary[1](#loc-2) with the `..spread` operator. In each case, if a key appears multiple times, the last value will override the others.

## Example

```typst
#let dict = (
  name: "Typst",
  born: 2019,
)

#dict.name \
#(dict.launch = 20)
#dict.len() \
#dict.keys() \
#dict.values() \
#dict.at("born") \
#dict.insert("city", "Berlin")
#("name" in dict)
```

1.  [1](#loc-1)When spreading into a dictionary, if all items between the parentheses are spread, you have to begin the container with `(:`, as in `(: ..dict, ..other_dict)`. Otherwise the container is inferred to be an array and an error is raised.

## Constructor

Converts a value into a dictionary.

Note that this function is only intended for conversion of a dictionary-like value to a dictionary, not for creation of a dictionary from individual pairs. Use the dictionary syntax `(key: value)` instead. Also see [`array.to-dict`](array.md#definitions-to-dict) for converting arrays to dictionaries.

```typst
#dictionary(sys).at("version")
```

```typst
dictionary(value: module) -> dictionary
```

### `value`

[module](module.md)

The value that should be converted to a dictionary.

## Definitions

### `dictionary.len`

The number of pairs in the dictionary.

```typst
dictionary.len() -> int
```

### `dictionary.at`

Returns the value associated with the specified key in the dictionary.

May be used on the left-hand side of an assignment if the key is already present in the dictionary. Returns the default value if the key is not part of the dictionary or fails with an error if no default value was specified.

Values may also be accessed with field syntax (e.g. `(key: 42).key`) if no default is needed.

```typst
dictionary.at(
  key: str,
  default: any,
) -> any
```

#### `key`

[str](str.md)

The key at which to retrieve the item.

#### `default`

any

A default value to return if the key is not part of the dictionary.

### `dictionary.insert`

Inserts a new pair into the dictionary. If the dictionary already contains this key, the value is updated.

To insert multiple pairs at once, you can alternatively add another dictionary with the `+=` operator.

```typst
dictionary.insert(
  key: str,
  value: any,
) -> none
```

#### `key`

[str](str.md)

The key of the pair that should be inserted.

#### `value`

any

The value of the pair that should be inserted.

### `dictionary.remove`

Removes a pair from the dictionary by key and return the value.

```typst
dictionary.remove(
  key: str,
  default: any,
) -> any
```

#### `key`

[str](str.md)

The key of the pair to remove.

#### `default`

any

A default value to return if the key does not exist.

### `dictionary.keys`

Returns the keys of the dictionary as an array in insertion order.

```typst
dictionary.keys() -> array
```

### `dictionary.values`

Returns the values of the dictionary as an array in insertion order.

```typst
dictionary.values() -> array
```

### `dictionary.pairs`

Returns the keys and values of the dictionary as an array of pairs. Each pair is represented as an array of length two.

```typst
dictionary.pairs() -> array
```

### `dictionary.filter`

Produces a new dictionary with only the pairs from the original one for which the given function returns `true`.

```typst
#{
  (a: 0, b: 1, c: 2)
    .filter(v => v > 0)
}
```

```typst
#{
  (a: 0, b: 1, c: 2)
    .pairs()
    .filter(((k, v)) => k != "a")
    .to-dict()
}
```

```typst
dictionary.filter(test: function) -> dictionary
```

#### `test`

[function](function.md)

The function to apply to each value. Must return a boolean.

### `dictionary.map`

Produces a new dictionary where the keys are the same, but the values are transformed with the given function.

```typst
#(a: 0, b: 1, c: 2).map(v => v + 1)
```

```typst
dictionary.map(mapper: function) -> dictionary
```

#### `mapper`

[function](function.md)

The function to apply to each value.
