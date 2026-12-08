# Strikethrough

# strike

Strikes through text.

## Example

```typst
This is #strike[not] relevant.
```

## Parameters

```typst
strike(
  stroke: auto | length | color | gradient | stroke | tiling | dictionary,
  offset: auto | length,
  extent: length,
  background: bool,
  body: content,
) -> content
```

### `stroke`

[auto](../foundations/auto.md) or [length](../layout/length.md) or [color](../visualize/color.md) or [gradient](../visualize/gradient.md) or [stroke](../visualize/stroke.md) or [tiling](../visualize/tiling.md) or [dictionary](../foundations/dictionary.md)

Default: auto

How to [stroke](../visualize/stroke.md) the line.

If set to `auto`, takes on the text’s color and a thickness defined in the current font.

_Note:_ Please don’t use this for real redaction as you can still copy paste the text.

```typst
This is #strike(stroke: 1.5pt + red)[very stricken through]. \
This is #strike(stroke: 10pt)[redacted].
```

### `offset`

[auto](../foundations/auto.md) or [length](../layout/length.md)

Default: auto

The position of the line relative to the baseline. Read from the font tables if `auto`.

This is useful if you are unhappy with the offset your font provides.

```typst
#set text(font: "Inria Serif")
This is #strike(offset: auto)[low-ish]. \
This is #strike(offset: -3.5pt)[on-top].
```

### `extent`

[length](../layout/length.md)

Default: 0pt

The amount by which to extend the line beyond (or within if negative) the content.

```typst
This #strike(extent: -2pt)[skips] parts of the word.
This #strike(extent: 2pt)[extends] beyond the word.
```

### `background`

[bool](../foundations/bool.md)

Default: false

Whether the line is placed behind the content.

```typst
#set strike(stroke: red + 2pt)
#strike(background: true)[This is behind.] \
#strike(background: false)[This is in front.]
```

### `body`

[content](../foundations/content.md)

The content to strike through.
