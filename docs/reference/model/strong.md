# Strong Emphasis

# strong

Strongly emphasizes content by increasing the font weight.

Increases the current font weight by a given `delta`.

## Example

```typst
This is *strong.* \
This is #strong[too.] \

#show strong: set text(red)
And this is *evermore.*
```

## Syntax

This function also has dedicated syntax: To strongly emphasize content, simply enclose it in stars/asterisks (`*`). Note that this only works at word boundaries. To strongly emphasize part of a word, you have to use the function.

## Parameters

```typst
strong(
  delta: int,
  body: content,
) -> content
```

### `delta`

[int](../foundations/int.md)

Default: 300

The delta to apply on the font weight.

```typst
#set strong(delta: 0)
No *effect!*
```

### `body`

[content](../foundations/content.md)

The content to strongly emphasize.
