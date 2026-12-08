# Color

A color in a specific color space.

Typst supports:

-   sRGB through the [`rgb` function](#definitions-rgb)
-   Device CMYK through the [`cmyk` function](#definitions-cmyk)
-   D65 Gray through the [`luma` function](#definitions-luma)
-   Oklab through the [`oklab` function](#definitions-oklab)
-   Oklch through the [`oklch` function](#definitions-oklch)
-   Linear RGB through the [`color.linear-rgb` function](#definitions-linear-rgb)
-   HSL through the [`color.hsl` function](#definitions-hsl)
-   HSV through the [`color.hsv` function](#definitions-hsv)
-   Color spaces described by spot colorants through the [`color.spot` type](#definitions-spot)

All color spaces except for CMYK and spot colorants have alpha channels.

Throughout the documentation, we use the term _process color_ for colors that can be blended with each other (currently all colors other than spot colors). In this term, _process_ signifies that the shade is being created throughout the printing process instead of ahead of time.

## Example

```typst
#rect(fill: aqua)
```

## Predefined colors

Typst defines the following built-in colors:

| **Color** | **Definition** |
| --- | --- |
| `black` | `luma(0)` |
| `gray` | `luma(170)` |
| `silver` | `luma(221)` |
| `white` | `luma(255)` |
| `navy` | `rgb("#001f3f")` |
| `blue` | `rgb("#0074d9")` |
| `aqua` | `rgb("#7fdbff")` |
| `teal` | `rgb("#39cccc")` |
| `eastern` | `rgb("#239dad")` |
| `purple` | `rgb("#b10dc9")` |
| `fuchsia` | `rgb("#f012be")` |
| `maroon` | `rgb("#85144b")` |
| `red` | `rgb("#ff4136")` |
| `orange` | `rgb("#ff851b")` |
| `yellow` | `rgb("#ffdc00")` |
| `olive` | `rgb("#3d9970")` |
| `green` | `rgb("#2ecc40")` |
| `lime` | `rgb("#01ff70")` |

The predefined colors and the most important color constructors are available globally and also in the color type’s scope, so you can write either `color.red` or just `red`.

## Predefined color maps

Typst also includes a number of preset color maps that can be used for [gradients](gradient.md#stops). These are simply arrays of colors defined in the module `color.map`.

```typst
#circle(fill: gradient.linear(..color.map.crest))
```

| **Map** | **Details** |
| --- | --- |
| `turbo` | A perceptually uniform rainbow-like color map. Read [this blog post](https://ai.googleblog.com/2019/08/turbo-improved-rainbow-colormap-for.html) for more details. |
| `cividis` | A blue to gray to yellow color map. See [this blog post](https://bids.github.io/colormap/) for more details. |
| `rainbow` | Cycles through the full color spectrum. This color map is best used by setting the interpolation color space to [HSL](#definitions-hsl). The rainbow gradient is **not suitable** for data visualization because it is not perceptually uniform, so the differences between values become unclear to your readers. It should only be used for decorative purposes. |
| `spectral` | Red to yellow to blue color map. |
| `viridis` | A purple to teal to yellow color map. |
| `inferno` | A black to red to yellow color map. |
| `magma` | A black to purple to yellow color map. |
| `plasma` | A purple to pink to yellow color map. |
| `rocket` | A black to red to white color map. |
| `mako` | A black to teal to white color map. |
| `coolwarm` | A blue to white to red color map with smooth transitions. |
| `vlag` | A light blue to white to red color map. |
| `icefire` | A light teal to black to orange color map. |
| `flare` | A orange to purple color map that is perceptually uniform. |
| `crest` | A light green to blue color map. |

Some popular presets are not included because they are not available under a free licence. Others, like [Jet](https://jakevdp.github.io/blog/2014/10/16/how-bad-is-your-colormap/), are not included because they are not color blind friendly. Feel free to use or create a package with other presets that are useful to you!

## Definitions

### `color.luma`

Create a grayscale color.

A grayscale color is represented internally by a single `lightness` component.

These components are also available using the [`components`](#definitions-components) method.

```typst
#for x in range(250, step: 50) {
  box(square(fill: luma(x)))
}
```

```typst
color.luma(
  lightness: int | ratio,
  alpha: ratio,
  color: color,
) -> color
```

#### `lightness`

[int](../foundations/int.md) or [ratio](../layout/ratio.md)

The lightness component.

#### `alpha`

[ratio](../layout/ratio.md)

The alpha component.

#### `color`

[color](color.md)

Alternatively: The color to convert to grayscale.

If this is given, the `lightness` should not be given.

### `color.oklab`

Create an [Oklab](https://bottosson.github.io/posts/oklab/) color.

This color space is well suited for the following use cases:

-   Color manipulation such as saturating while keeping perceived hue
-   Creating grayscale images with uniform perceived lightness
-   Creating smooth and uniform color transition and gradients

A linear Oklab color is represented internally by an array of four components:

-   lightness ([`ratio`](../layout/ratio.md))
-   a ([`float`](../foundations/float.md) or [`ratio`](../layout/ratio.md). Ratios are relative to `0.4`; meaning `50%` is equal to `0.2`)
-   b ([`float`](../foundations/float.md) or [`ratio`](../layout/ratio.md). Ratios are relative to `0.4`; meaning `50%` is equal to `0.2`)
-   alpha ([`ratio`](../layout/ratio.md))

These components are also available using the [`components`](#definitions-components) method.

```typst
#square(
  fill: oklab(27%, 20%, -3%, 50%)
)
```

```typst
color.oklab(
  lightness: ratio,
  a: float | ratio,
  b: float | ratio,
  alpha: ratio,
  color: color,
) -> color
```

#### `lightness`

[ratio](../layout/ratio.md)

The lightness component.

#### `a`

[float](../foundations/float.md) or [ratio](../layout/ratio.md)

The a (“green/red”) component.

#### `b`

[float](../foundations/float.md) or [ratio](../layout/ratio.md)

The b (“blue/yellow”) component.

#### `alpha`

[ratio](../layout/ratio.md)

The alpha component.

#### `color`

[color](color.md)

Alternatively: The color to convert to Oklab.

If this is given, the individual components should not be given.

### `color.oklch`

Create an [Oklch](https://bottosson.github.io/posts/oklab/) color.

This color space is well suited for the following use cases:

-   Color manipulation involving lightness, chroma, and hue
-   Creating grayscale images with uniform perceived lightness
-   Creating smooth and uniform color transition and gradients

A linear Oklch color is represented internally by an array of four components:

-   lightness ([`ratio`](../layout/ratio.md))
-   chroma ([`float`](../foundations/float.md) or [`ratio`](../layout/ratio.md). Ratios are relative to `0.4`; meaning `50%` is equal to `0.2`)
-   hue ([`angle`](../layout/angle.md))
-   alpha ([`ratio`](../layout/ratio.md))

These components are also available using the [`components`](#definitions-components) method.

```typst
#square(
  fill: oklch(40%, 0.2, 160deg, 50%)
)
```

```typst
color.oklch(
  lightness: ratio,
  chroma: float | ratio,
  hue: angle,
  alpha: ratio,
  color: color,
) -> color
```

#### `lightness`

[ratio](../layout/ratio.md)

The lightness component.

#### `chroma`

[float](../foundations/float.md) or [ratio](../layout/ratio.md)

The chroma component.

#### `hue`

[angle](../layout/angle.md)

The hue component.

#### `alpha`

[ratio](../layout/ratio.md)

The alpha component.

#### `color`

[color](color.md)

Alternatively: The color to convert to Oklch.

If this is given, the individual components should not be given.

### `color.linear-rgb`

Create an RGB(A) color with linear luma.

This color space is similar to sRGB, but with the distinction that the color component are not gamma corrected. This makes it easier to perform color operations such as blending and interpolation. Although, you should prefer to use the [`oklab` function](#definitions-oklab) for these.

A linear RGB(A) color is represented internally by an array of four components:

-   red ([`ratio`](../layout/ratio.md))
-   green ([`ratio`](../layout/ratio.md))
-   blue ([`ratio`](../layout/ratio.md))
-   alpha ([`ratio`](../layout/ratio.md))

These components are also available using the [`components`](#definitions-components) method.

```typst
#square(fill: color.linear-rgb(
  30%, 50%, 10%,
))
```

```typst
color.linear-rgb(
  red: int | ratio,
  green: int | ratio,
  blue: int | ratio,
  alpha: int | ratio,
  color: color,
) -> color
```

#### `red`

[int](../foundations/int.md) or [ratio](../layout/ratio.md)

The red component.

#### `green`

[int](../foundations/int.md) or [ratio](../layout/ratio.md)

The green component.

#### `blue`

[int](../foundations/int.md) or [ratio](../layout/ratio.md)

The blue component.

#### `alpha`

[int](../foundations/int.md) or [ratio](../layout/ratio.md)

The alpha component.

#### `color`

[color](color.md)

Alternatively: The color to convert to linear RGB(A).

If this is given, the individual components should not be given.

### `color.rgb`

Create an RGB(A) color.

The color is specified in the sRGB color space.

An RGB(A) color is represented internally by an array of four components:

-   red ([`ratio`](../layout/ratio.md))
-   green ([`ratio`](../layout/ratio.md))
-   blue ([`ratio`](../layout/ratio.md))
-   alpha ([`ratio`](../layout/ratio.md))

These components are also available using the [`components`](#definitions-components) method.

```typst
#square(fill: rgb("#b1f2eb"))
#square(fill: rgb(87, 127, 230))
#square(fill: rgb(25%, 13%, 65%))
```

```typst
color.rgb(
  red: int | ratio,
  green: int | ratio,
  blue: int | ratio,
  alpha: int | ratio,
  hex: str,
  color: color,
) -> color
```

#### `red`

[int](../foundations/int.md) or [ratio](../layout/ratio.md)

The red component.

#### `green`

[int](../foundations/int.md) or [ratio](../layout/ratio.md)

The green component.

#### `blue`

[int](../foundations/int.md) or [ratio](../layout/ratio.md)

The blue component.

#### `alpha`

[int](../foundations/int.md) or [ratio](../layout/ratio.md)

The alpha component.

#### `hex`

[str](../foundations/str.md)

Alternatively: The color in hexadecimal notation.

Accepts three, four, six or eight hexadecimal digits and optionally a leading hash.

If this is given, the individual components should not be given.

```typst
#text(16pt, rgb("#239dad"))[
  *Typst*
]
```

#### `color`

[color](color.md)

Alternatively: The color to convert to RGB(a).

If this is given, the individual components should not be given.

### `color.cmyk`

Create a CMYK color.

This is useful if you want to target a specific printer. The conversion to RGB for display preview might differ from how your printer reproduces the color.

A CMYK color is represented internally by an array of four components:

-   cyan ([`ratio`](../layout/ratio.md))
-   magenta ([`ratio`](../layout/ratio.md))
-   yellow ([`ratio`](../layout/ratio.md))
-   key ([`ratio`](../layout/ratio.md))

These components are also available using the [`components`](#definitions-components) method.

Note that CMYK colors are not currently supported when PDF/A output is enabled.

```typst
#square(
  fill: cmyk(27%, 0%, 3%, 5%)
)
```

```typst
color.cmyk(
  cyan: ratio,
  magenta: ratio,
  yellow: ratio,
  key: ratio,
  color: color,
) -> color
```

#### `cyan`

[ratio](../layout/ratio.md)

The cyan component.

#### `magenta`

[ratio](../layout/ratio.md)

The magenta component.

#### `yellow`

[ratio](../layout/ratio.md)

The yellow component.

#### `key`

[ratio](../layout/ratio.md)

The key component.

#### `color`

[color](color.md)

Alternatively: The color to convert to CMYK.

If this is given, the individual components should not be given.

### `color.hsl`

Create an HSL color.

This color space is useful for specifying colors by hue, saturation and lightness. It is also useful for color manipulation, such as saturating while keeping perceived hue.

An HSL color is represented internally by an array of four components:

-   hue ([`angle`](../layout/angle.md))
-   saturation ([`ratio`](../layout/ratio.md))
-   lightness ([`ratio`](../layout/ratio.md))
-   alpha ([`ratio`](../layout/ratio.md))

These components are also available using the [`components`](#definitions-components) method.

```typst
#square(
  fill: color.hsl(30deg, 50%, 60%)
)
```

```typst
color.hsl(
  hue: angle,
  saturation: int | ratio,
  lightness: int | ratio,
  alpha: int | ratio,
  color: color,
) -> color
```

#### `hue`

[angle](../layout/angle.md)

The hue angle.

#### `saturation`

[int](../foundations/int.md) or [ratio](../layout/ratio.md)

The saturation component.

#### `lightness`

[int](../foundations/int.md) or [ratio](../layout/ratio.md)

The lightness component.

#### `alpha`

[int](../foundations/int.md) or [ratio](../layout/ratio.md)

The alpha component.

#### `color`

[color](color.md)

Alternatively: The color to convert to HSL.

If this is given, the individual components should not be given.

### `color.hsv`

Create an HSV color.

This color space is useful for specifying colors by hue, saturation and value. It is also useful for color manipulation, such as saturating while keeping perceived hue.

An HSV color is represented internally by an array of four components:

-   hue ([`angle`](../layout/angle.md))
-   saturation ([`ratio`](../layout/ratio.md))
-   value ([`ratio`](../layout/ratio.md))
-   alpha ([`ratio`](../layout/ratio.md))

These components are also available using the [`components`](#definitions-components) method.

```typst
#square(
  fill: color.hsv(30deg, 50%, 60%)
)
```

```typst
color.hsv(
  hue: angle,
  saturation: int | ratio,
  value: int | ratio,
  alpha: int | ratio,
  color: color,
) -> color
```

#### `hue`

[angle](../layout/angle.md)

The hue angle.

#### `saturation`

[int](../foundations/int.md) or [ratio](../layout/ratio.md)

The saturation component.

#### `value`

[int](../foundations/int.md) or [ratio](../layout/ratio.md)

The value component.

#### `alpha`

[int](../foundations/int.md) or [ratio](../layout/ratio.md)

The alpha component.

#### `color`

[color](color.md)

Alternatively: The color to convert to HSL.

If this is given, the individual components should not be given.

### `color.components`

Extracts the components of this color.

The size and values of this array depends on the color space. You can obtain the color space using [`space`](#definitions-space). Below is a table of the color spaces and their components:

| **Color space** | **C1** | **C2** | **C3** | **C4** |
| --- | --- | --- | --- | --- |
| [`luma`](#definitions-luma) | Lightness |  |  |  |
| [`oklab`](#definitions-oklab) | Lightness | `a` | `b` | Alpha |
| [`oklch`](#definitions-oklch) | Lightness | Chroma | Hue | Alpha |
| [`linear-rgb`](#definitions-linear-rgb) | Red | Green | Blue | Alpha |
| [`rgb`](#definitions-rgb) | Red | Green | Blue | Alpha |
| [`cmyk`](#definitions-cmyk) | Cyan | Magenta | Yellow | Key |
| [`hsl`](#definitions-hsl) | Hue | Saturation | Lightness | Alpha |
| [`hsv`](#definitions-hsv) | Hue | Saturation | Value | Alpha |
| [`spot`](#definitions-spot) | Tint |  |  |  |

For the meaning and type of each individual value, see the documentation of the corresponding color space. The alpha component is optional and only included if the `alpha` argument is `true`. The length of the returned array depends on the number of components and whether the alpha component is included.

```typst
// note that the alpha component is included by default
#rgb(40%, 60%, 80%).components()
```

```typst
color.components(alpha: bool) -> array
```

#### `alpha`

[bool](../foundations/bool.md)

Default: true

Whether to include the alpha component.

### `color.space`

Returns the constructor function for this color’s space.

Returns one of:

-   [`luma`](#definitions-luma)
-   [`oklab`](#definitions-oklab)
-   [`oklch`](#definitions-oklch)
-   [`linear-rgb`](#definitions-linear-rgb)
-   [`rgb`](#definitions-rgb)
-   [`cmyk`](#definitions-cmyk)
-   [`hsl`](#definitions-hsl)
-   [`hsv`](#definitions-hsv)

```typst
#let color = cmyk(1%, 2%, 3%, 4%)
#(color.space() == cmyk)
```

```typst
color.space() -> spot | any
```

### `color.to-hex`

Returns the color’s RGB(A) hex representation (such as `#ffaa32` or `#020304fe`). The alpha component (last two digits in `#020304fe`) is omitted if it is equal to `ff` (255 / 100%).

```typst
color.to-hex() -> str
```

### `color.lighten`

Lightens a color by a given factor.

```typst
color.lighten(factor: ratio) -> color
```

#### `factor`

[ratio](../layout/ratio.md)

The factor to lighten the color by.

### `color.darken`

Darkens a color by a given factor.

```typst
color.darken(factor: ratio) -> color
```

#### `factor`

[ratio](../layout/ratio.md)

The factor to darken the color by.

### `color.saturate`

Increases the saturation of a color by a given factor.

Only process colors can be saturated. If you want to saturate a spot color, convert it into a process color first.

```typst
color.saturate(factor: ratio) -> color
```

#### `factor`

[ratio](../layout/ratio.md)

The factor to saturate the color by.

### `color.desaturate`

Decreases the saturation of a color by a given factor.

Only process colors can be desaturated. If you want to desaturate a spot color, convert it into a process color first.

```typst
color.desaturate(factor: ratio) -> color
```

#### `factor`

[ratio](../layout/ratio.md)

The factor to desaturate the color by.

### `color.negate`

Produces the complementary color using a provided color space. You can think of it as the opposite side on a color wheel.

```typst
#square(fill: yellow)
#square(fill: yellow.negate())
#square(fill: yellow.negate(space: rgb))
```

```typst
color.negate(space: auto | spot | any) -> color
```

#### `space`

[auto](../foundations/auto.md) or [spot](#definitions-spot) or any

Default: auto

The color space used for the transformation. By default, a perceptual color space is used.

### `color.rotate`

Rotates the hue of the color by a given angle.

This function only works on color models with a well-defined hue component, i.e. Oklch, HSL, and HSV.

```typst
color.rotate(
  angle: angle,
  space: any,
) -> color
```

#### `angle`

[angle](../layout/angle.md)

The angle to rotate the hue by.

#### `space`

any

Default: oklch

The color space used to rotate. By default, this happens in a perceptual color space ([`oklch`](#definitions-oklch)).

### `color.mix`

Create a color by mixing two or more colors.

In color spaces with a hue component (HSL, HSV, Oklch), only two colors can be mixed at once. Mixing more than two colors in such a space will result in an error!

```typst
#set block(height: 20pt, width: 100%)
#block(fill: red.mix(blue))
#block(fill: red.mix(blue, space: rgb))
#block(fill: color.mix(red, blue, white))
#block(fill: color.mix((red, 70%), (blue, 30%)))
```

```typst
color.mix(
  colors: color | array,
  space: auto | spot | any,
) -> color
```

#### `colors`

[color](color.md) or [array](../foundations/array.md)

The colors, optionally with weights, specified as a pair (array of length two) of color and weight (float or ratio).

The weights do not need to add to `100%`, they are relative to the sum of all weights.

#### `space`

[auto](../foundations/auto.md) or [spot](#definitions-spot) or any

Default: auto

The color space to mix in. By default, this happens in a perceptual color space ([`oklab`](#definitions-oklab)) or, if all colors use the same spot colorant, using that colorant.

All colors will be converted into this color space.

### `color.transparentize`

Makes a color more transparent by a given factor.

This method is relative to the existing alpha value. If the scale is positive, calculates `alpha - alpha * scale`. Negative scales behave like `color.opacify(-scale)`.

```typst
#block(fill: red)[opaque]
#block(fill: red.transparentize(50%))[half red]
#block(fill: red.transparentize(75%))[quarter red]
```

```typst
color.transparentize(scale: ratio) -> color
```

#### `scale`

[ratio](../layout/ratio.md)

The factor to change the alpha value by.

### `color.opacify`

Makes a color more opaque by a given scale.

This method is relative to the existing alpha value. If the scale is positive, calculates `alpha + scale - alpha * scale`. Negative scales behave like `color.transparentize(-scale)`.

```typst
#let half-red = red.transparentize(50%)
#block(fill: half-red.opacify(100%))[opaque]
#block(fill: half-red.opacify(50%))[three quarters red]
#block(fill: half-red.opacify(-50%))[one quarter red]
```

```typst
color.opacify(scale: ratio) -> color
```

#### `scale`

[ratio](../layout/ratio.md)

The scale to change the alpha value by.

### spot

A spot colorant from which spot colors can be created.

Use spot colors to request a precise pigment in a professional print environment. Once you have created a spot colorant, you can create colors using its [`tint` method](#definitions-spot-definitions-tint).

#### Constructor

Create a new spot colorant.

```typst
color.spot(
  spot: none | str,
  color,
) -> spot
```

##### `name`

[none](../foundations/none.md) or [str](../foundations/str.md)

Name of the spot colorant to use.

In production, this name will be manually checked and matched to a colorant, so this value needs to be unambiguous. It’s best to reference a color from a registry like PANTONE, HKS, RAL, Toyo & DIC, etc.

Values in here may be treated case-sensitively during production: `"PANTONE 2221 C"` and `"PANTONE 2221 c"` may be treated as separate colors. Ensure that you are using a consistent naming convention, either referencing a registry or through coordination with your production printing experts.

If this value is `"all"` and your print will involve multiple [color plates](https://en.wikipedia.org/wiki/Offset_printing#Plates), use of this colorant will result in the specified tint being applied equally to all plates. If you choose `none`, no colorant will be applied when using this color. This special value is often used to indicate cuts or varnishes. Be sure to discuss this with your production printer!

We do not recommend using the names `"Cyan"`, `"Magenta"`, `"Yellow"`, `"Key"`, `"Black"`, or their translations to your local language. Depending on your printer, they may or may not be interpreted as CMYK process colors.

| **Variant** | **Details** |
| --- | --- |
| `"all"` | Use all available color plates instead of only a specific colorant. |

##### `fallback`

[color](color.md)

How to render this color if the specified colorant is not available.

Many mediums, like on-screen preview and household printers, will not have this specific spot colorant available. To display an approximation of the intended print, another, available color is used instead.

#### Definitions on `spot`

##### `tint`

Create a spot color at a specific tint of this colorant.

The tint represents what percentage of the colorant is applied. A tint of `100%` means the colorant is applied at full strength, while `0%` means no colorant is applied.

```typst
#let pantone = color.spot(
  "PANTONE 2221 C",
  rgb("#239dad")
)

#square(fill: pantone.tint(100%))
#square(fill: pantone.tint(70%))
#square(fill: pantone.tint(40%))
```

```typst
tint(ratio) -> color
```

###### `value`

[ratio](../layout/ratio.md)

The tint percentage, between `0%` and `100%`.
