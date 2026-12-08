# Calculation

Module for calculations and processing of numeric values.

These definitions are part of the `calc` module and not imported by default. In addition to the functions listed below, the `calc` module also defines the constants `pi`, `tau`, `e`, and `inf`.

## Functions

### `calc.abs`

Calculates the absolute value of a numeric value.

```typst
#calc.abs(-5) \
#calc.abs(5pt - 2cm) \
#calc.abs(2fr) \
#calc.abs(decimal("-342.440"))
```

```typst
calc.abs(value: int | float | length | angle | ratio | fraction | decimal) -> any
```

#### `value`

[int](int.md) or [float](float.md) or [length](../layout/length.md) or [angle](../layout/angle.md) or [ratio](../layout/ratio.md) or [fraction](../layout/fraction.md) or [decimal](decimal.md)

The value whose absolute value to calculate.

### `calc.pow`

Raises a value to some exponent.

```typst
#calc.pow(2, 3) \
#calc.pow(decimal("2.5"), 2)
```

```typst
calc.pow(
  base: int | float | decimal,
  exponent: int | float,
) -> int | float | decimal
```

#### `base`

[int](int.md) or [float](float.md) or [decimal](decimal.md)

The base of the power.

If this is a [`decimal`](decimal.md), the exponent can only be an [integer](int.md).

#### `exponent`

[int](int.md) or [float](float.md)

The exponent of the power.

### `calc.exp`

Raises a value to some exponent of 𝑒.

```typst
#calc.exp(1)
```

```typst
calc.exp(exponent: int | float) -> float
```

#### `exponent`

[int](int.md) or [float](float.md)

The exponent of the power.

### `calc.sqrt`

Calculates the square root of a number.

```typst
#calc.sqrt(16) \
#calc.sqrt(2.5)
```

```typst
calc.sqrt(value: int | float) -> float
```

#### `value`

[int](int.md) or [float](float.md)

The number whose square root to calculate. Must be non-negative.

### `calc.root`

Calculates the real 𝑛th root of a number.

If the number is negative, then 𝑛 must be odd.

```typst
#calc.root(16.0, 4) \
#calc.root(27.0, 3)
```

```typst
calc.root(
  radicand: float,
  index: int,
) -> float
```

#### `radicand`

[float](float.md)

The expression to take the root of.

#### `index`

[int](int.md)

The value of 𝑛.

### `calc.sin`

Calculates the sine of an angle.

When called with an integer or a float, they will be interpreted as radians.

```typst
#calc.sin(1.5) \
#calc.sin(90deg)
```

```typst
calc.sin(angle: int | float | angle) -> float
```

#### `angle`

[int](int.md) or [float](float.md) or [angle](../layout/angle.md)

The angle whose sine to calculate.

### `calc.cos`

Calculates the cosine of an angle.

When called with an integer or a float, they will be interpreted as radians.

```typst
#calc.cos(1.5) \
#calc.cos(90deg)
```

```typst
calc.cos(angle: int | float | angle) -> float
```

#### `angle`

[int](int.md) or [float](float.md) or [angle](../layout/angle.md)

The angle whose cosine to calculate.

### `calc.tan`

Calculates the tangent of an angle.

When called with an integer or a float, they will be interpreted as radians.

```typst
#calc.tan(1.5) \
#calc.tan(90deg)
```

```typst
calc.tan(angle: int | float | angle) -> float
```

#### `angle`

[int](int.md) or [float](float.md) or [angle](../layout/angle.md)

The angle whose tangent to calculate.

### `calc.asin`

Calculates the arcsine of a number.

```typst
#calc.asin(0) \
#calc.asin(1)
```

```typst
calc.asin(value: int | float) -> angle
```

#### `value`

[int](int.md) or [float](float.md)

The number whose arcsine to calculate. Must be between −1 and 1.

### `calc.acos`

Calculates the arccosine of a number.

```typst
#calc.acos(0) \
#calc.acos(1)
```

```typst
calc.acos(value: int | float) -> angle
```

#### `value`

[int](int.md) or [float](float.md)

The number whose arccosine to calculate. Must be between −1 and 1.

### `calc.atan`

Calculates the arctangent of a number.

```typst
#calc.atan(0) \
#calc.atan(1)
```

```typst
calc.atan(value: int | float) -> angle
```

#### `value`

[int](int.md) or [float](float.md)

The number whose arctangent to calculate.

### `calc.atan2`

Calculates the four-quadrant arctangent of a coordinate.

The four-quadrant arctangent of (𝑥,𝑦) is defined as the argument of the complex number 𝑥+𝑖𝑦.

Returns an [`angle`](../layout/angle.md) between `-180deg` and `180deg`.

Note that this function accepts (𝑥,𝑦), not (𝑦,𝑥).

```typst
#calc.atan2(1, 1) \
#calc.atan2(-2, -3)
```

```typst
calc.atan2(
  x: int | float,
  y: int | float,
) -> angle
```

#### `x`

[int](int.md) or [float](float.md)

The 𝑥 coordinate.

#### `y`

[int](int.md) or [float](float.md)

The 𝑦 coordinate.

### `calc.sinh`

Calculates the hyperbolic sine of a hyperbolic angle.

The hyperbolic sine of 𝑥 is defined as follows:

𝑒𝑥−𝑒−𝑥2

```typst
#calc.sinh(0) \
#calc.sinh(1.5)
```

```typst
calc.sinh(value: float) -> float
```

#### `value`

[float](float.md)

The hyperbolic angle whose hyperbolic sine to calculate.

### `calc.cosh`

Calculates the hyperbolic cosine of a hyperbolic angle.

The hyperbolic cosine of 𝑥 is defined as follows:

𝑒𝑥+𝑒−𝑥2

```typst
#calc.cosh(0) \
#calc.cosh(1.5)
```

```typst
calc.cosh(value: float) -> float
```

#### `value`

[float](float.md)

The hyperbolic angle whose hyperbolic cosine to calculate.

### `calc.tanh`

Calculates the hyperbolic tangent of a hyperbolic angle.

The hyperbolic tangent of 𝑥 is defined as follows:

𝑒𝑥−𝑒−𝑥𝑒𝑥+𝑒−𝑥

```typst
#calc.tanh(0) \
#calc.tanh(1.5)
```

```typst
calc.tanh(value: float) -> float
```

#### `value`

[float](float.md)

The hyperbolic angle whose hyperbolic tangent to calculate.

### `calc.asinh`

Calculates the inverse hyperbolic sine of a number.

The inverse hyperbolic sine of 𝑥 is defined as follows:

ln(𝑥+𝑥2+1)

```typst
#calc.asinh(0) \
#calc.asinh(1)
```

```typst
calc.asinh(value: float) -> float
```

#### `value`

[float](float.md)

The number whose inverse hyperbolic sine to calculate.

### `calc.acosh`

Calculates the inverse hyperbolic cosine of a number.

The inverse hyperbolic cosine of 𝑥 is defined as follows:

ln(𝑥+𝑥2−1)

```typst
#calc.acosh(1) \
#calc.acosh(2.5)
```

```typst
calc.acosh(value: float) -> float
```

#### `value`

[float](float.md)

The number whose inverse hyperbolic cosine to calculate. Must be greater than or equal to 1.

### `calc.atanh`

Calculates the inverse hyperbolic tangent of a number.

The inverse hyperbolic tangent of 𝑥 is defined as follows:

12ln(1+𝑥1−𝑥)

```typst
#calc.atanh(0) \
#calc.atanh(0.5)
```

```typst
calc.atanh(value: float) -> float
```

#### `value`

[float](float.md)

The number whose inverse hyperbolic tangent to calculate. Must be between −1 and 1 (exclusive).

### `calc.log`

Calculates the logarithm of a number.

If the base is not specified, the logarithm is calculated in base ten.

```typst
#calc.log(100)
```

```typst
calc.log(
  value: int | float,
  base: float,
) -> float
```

#### `value`

[int](int.md) or [float](float.md)

The number whose logarithm to calculate. Must be strictly positive.

#### `base`

[float](float.md)

Default: 10.0

The base of the logarithm. May not be zero.

### `calc.ln`

Calculates the natural logarithm of a number.

```typst
#calc.ln(calc.e)
```

```typst
calc.ln(value: int | float) -> float
```

#### `value`

[int](int.md) or [float](float.md)

The number whose logarithm to calculate. Must be strictly positive.

### `calc.erf`

Applies the error function to a number.

The value of the error function at 𝑥 is defined as follows:

2𝜋∫0𝑥𝑒−𝑡2d𝑡

```typst
#calc.erf(0.2)
```

```typst
calc.erf(value: float) -> float
```

#### `value`

[float](float.md)

The number at which to calculate the error function.

### `calc.fact`

Calculates the factorial of a number.

```typst
#calc.fact(5)
```

```typst
calc.fact(number: int) -> int
```

#### `number`

[int](int.md)

The number whose factorial to calculate. Must be non-negative.

### `calc.perm`

Calculates a permutation.

Returns the 𝑘\-permutation of 𝑛, or the number of ways to choose 𝑘 items from a set of 𝑛 with regard to order, defined as follows:

{0if𝑘\>𝑛𝑛!(𝑛−𝑘)!if𝑘≤𝑛

```typst
#calc.perm(5, 3)
```

```typst
calc.perm(
  base: int,
  numbers: int,
) -> int
```

#### `base`

[int](int.md)

The value of 𝑛: The number of items to choose from. Must be non-negative.

#### `numbers`

[int](int.md)

The value of 𝑘: The number of items to choose. Must be non-negative.

### `calc.binom`

Calculates a binomial coefficient.

Returns the 𝑘\-combination of 𝑛, or the number of ways to choose 𝑘 items from a set of 𝑛 without regard to order, defined as follows:

{𝑛!𝑘!(𝑛−𝑘)!if0≤𝑘≤𝑛0otherwise

```typst
#calc.binom(10, 5)
```

```typst
calc.binom(
  n: int,
  k: int,
) -> int
```

#### `n`

[int](int.md)

The value of 𝑛: The numbers of items to choose from. Must be non-negative.

#### `k`

[int](int.md)

The value of 𝑘: The number of items to choose. Must be non-negative.

### `calc.gcd`

Calculates the greatest common divisor of two integers.

This will error if the result of integer division would be larger than the maximum 64-bit signed integer.

```typst
#calc.gcd(7, 42)
```

```typst
calc.gcd(
  a: int,
  b: int,
) -> int
```

#### `a`

[int](int.md)

The first integer.

#### `b`

[int](int.md)

The second integer.

### `calc.lcm`

Calculates the least common multiple of two integers.

```typst
#calc.lcm(96, 13)
```

```typst
calc.lcm(
  a: int,
  b: int,
) -> int
```

#### `a`

[int](int.md)

The first integer.

#### `b`

[int](int.md)

The second integer.

### `calc.floor`

Rounds a number down to the nearest integer.

If the number is already an integer, it is returned unchanged.

Note that this function will always return an [integer](int.md), and will error if the resulting [`float`](float.md) or [`decimal`](decimal.md) is larger than the maximum 64-bit signed integer or smaller than the minimum for that type.

```typst
#calc.floor(500.1)
#assert(calc.floor(3) == 3)
#assert(calc.floor(3.14) == 3)
#assert(calc.floor(decimal("-3.14")) == -4)
```

```typst
calc.floor(value: int | float | decimal) -> int
```

#### `value`

[int](int.md) or [float](float.md) or [decimal](decimal.md)

The number to round down.

### `calc.ceil`

Rounds a number up to the nearest integer.

If the number is already an integer, it is returned unchanged.

Note that this function will always return an [integer](int.md), and will error if the resulting [`float`](float.md) or [`decimal`](decimal.md) is larger than the maximum 64-bit signed integer or smaller than the minimum for that type.

```typst
#calc.ceil(500.1)
#assert(calc.ceil(3) == 3)
#assert(calc.ceil(3.14) == 4)
#assert(calc.ceil(decimal("-3.14")) == -3)
```

```typst
calc.ceil(value: int | float | decimal) -> int
```

#### `value`

[int](int.md) or [float](float.md) or [decimal](decimal.md)

The number to round up.

### `calc.trunc`

Returns the integer part of a number.

If the number is already an integer, it is returned unchanged.

Note that this function will always return an [integer](int.md), and will error if the resulting [`float`](float.md) or [`decimal`](decimal.md) is larger than the maximum 64-bit signed integer or smaller than the minimum for that type.

```typst
#calc.trunc(15.9)
#assert(calc.trunc(3) == 3)
#assert(calc.trunc(-3.7) == -3)
#assert(calc.trunc(decimal("8493.12949582390")) == 8493)
```

```typst
calc.trunc(value: int | float | decimal) -> int
```

#### `value`

[int](int.md) or [float](float.md) or [decimal](decimal.md)

The number to truncate.

### `calc.fract`

Returns the fractional part of a number.

If the number is an integer, returns `0`.

```typst
#calc.fract(-3.1)
#assert(calc.fract(3) == 0)
#assert(calc.fract(decimal("234.23949211")) == decimal("0.23949211"))
```

```typst
calc.fract(value: int | float | decimal) -> int | float | decimal
```

#### `value`

[int](int.md) or [float](float.md) or [decimal](decimal.md)

The number to truncate.

### `calc.round`

Rounds a number to the nearest integer.

Half-integers are rounded away from zero.

Optionally, a number of decimal places can be specified. If negative, its absolute value will indicate the amount of significant integer digits to remove before the decimal point.

Note that this function will return the same type as the operand. That is, applying `round` to a [`float`](float.md) will return a `float`, and to a [`decimal`](decimal.md), another `decimal`. You may explicitly convert the output of this function to an integer with [`int`](int.md), but note that such a conversion will error if the `float` or `decimal` is larger than the maximum 64-bit signed integer or smaller than the minimum integer.

In addition, this function can error if there is an attempt to round beyond the maximum or minimum integer or `decimal`. If the number is a `float`, such an attempt will cause `float.inf` or `-float.inf` to be returned for maximum and minimum respectively.

```typst
#calc.round(3.1415, digits: 2)
#assert(calc.round(3) == 3)
#assert(calc.round(3.14) == 3)
#assert(calc.round(3.5) == 4.0)
#assert(calc.round(3333.45, digits: -2) == 3300.0)
#assert(calc.round(-48953.45, digits: -3) == -49000.0)
#assert(calc.round(3333, digits: -2) == 3300)
#assert(calc.round(-48953, digits: -3) == -49000)
#assert(calc.round(decimal("-6.5")) == decimal("-7"))
#assert(calc.round(decimal("7.123456789"), digits: 6) == decimal("7.123457"))
#assert(calc.round(decimal("3333.45"), digits: -2) == decimal("3300"))
#assert(calc.round(decimal("-48953.45"), digits: -3) == decimal("-49000"))
```

```typst
calc.round(
  value: int | float | decimal,
  digits: int,
) -> int | float | decimal
```

#### `value`

[int](int.md) or [float](float.md) or [decimal](decimal.md)

The number to round.

#### `digits`

[int](int.md)

Default: 0

If positive, the number of decimal places.

If negative, the number of significant integer digits that should be removed before the decimal point.

### `calc.clamp`

Clamps a number between a minimum and maximum value.

```typst
#calc.clamp(5, 0, 4)
#assert(calc.clamp(5, 0, 10) == 5)
#assert(calc.clamp(5, 6, 10) == 6)
#assert(calc.clamp(decimal("5.45"), 2, decimal("45.9")) == decimal("5.45"))
#assert(calc.clamp(decimal("5.45"), decimal("6.75"), 12) == decimal("6.75"))
```

```typst
calc.clamp(
  value: int | float | decimal,
  min: int | float | decimal,
  max: int | float | decimal,
) -> int | float | decimal
```

#### `value`

[int](int.md) or [float](float.md) or [decimal](decimal.md)

The number to clamp.

#### `min`

[int](int.md) or [float](float.md) or [decimal](decimal.md)

The inclusive minimum value.

#### `max`

[int](int.md) or [float](float.md) or [decimal](decimal.md)

The inclusive maximum value.

### `calc.min`

Determines the minimum of a sequence of values.

```typst
#calc.min(1, -3, -5, 20, 3, 6) \
#calc.min("typst", "is", "cool")
```

```typst
calc.min(values: any) -> any
```

#### `values`

any

The sequence of values from which to extract the minimum. Must not be empty.

### `calc.max`

Determines the maximum of a sequence of values.

```typst
#calc.max(1, -3, -5, 20, 3, 6) \
#calc.max("typst", "is", "cool")
```

```typst
calc.max(values: any) -> any
```

#### `values`

any

The sequence of values from which to extract the maximum. Must not be empty.

### `calc.even`

Determines whether an integer is even.

```typst
#calc.even(4) \
#calc.even(5) \
#range(10).filter(calc.even)
```

```typst
calc.even(value: int) -> bool
```

#### `value`

[int](int.md)

The number to check for evenness.

### `calc.odd`

Determines whether an integer is odd.

```typst
#calc.odd(4) \
#calc.odd(5) \
#range(10).filter(calc.odd)
```

```typst
calc.odd(value: int) -> bool
```

#### `value`

[int](int.md)

The number to check for oddness.

### `calc.rem`

Calculates the remainder of two numbers.

The value `calc.rem(x, y)` always has the same sign as `x`, and is smaller in magnitude than `y`.

This can error if given a [`decimal`](decimal.md) input and the dividend is too small in magnitude compared to the divisor.

```typst
#calc.rem(7, 3) \
#calc.rem(7, -3) \
#calc.rem(-7, 3) \
#calc.rem(-7, -3) \
#calc.rem(1.75, 0.5)
```

```typst
calc.rem(
  dividend: int | float | decimal,
  divisor: int | float | decimal,
) -> int | float | decimal
```

#### `dividend`

[int](int.md) or [float](float.md) or [decimal](decimal.md)

The dividend of the remainder.

#### `divisor`

[int](int.md) or [float](float.md) or [decimal](decimal.md)

The divisor of the remainder.

### `calc.div-euclid`

Performs euclidean division of two numbers.

The result of this computation is that of a division rounded to the integer `n` such that the dividend is greater than or equal to `n` times the divisor.

This can error if the resulting number is larger than the maximum value or smaller than the minimum value for its type.

```typst
#calc.div-euclid(7, 3) \
#calc.div-euclid(7, -3) \
#calc.div-euclid(-7, 3) \
#calc.div-euclid(-7, -3) \
#calc.div-euclid(1.75, 0.5) \
#calc.div-euclid(decimal("1.75"), decimal("0.5"))
```

```typst
calc.div-euclid(
  dividend: int | float | decimal,
  divisor: int | float | decimal,
) -> int | float | decimal
```

#### `dividend`

[int](int.md) or [float](float.md) or [decimal](decimal.md)

The dividend of the division.

#### `divisor`

[int](int.md) or [float](float.md) or [decimal](decimal.md)

The divisor of the division.

### `calc.rem-euclid`

This calculates the least nonnegative remainder of a division.

Warning: Due to a floating point round-off error, the remainder may equal the absolute value of the divisor if the dividend is much smaller in magnitude than the divisor and the dividend is negative. This only applies for floating point inputs.

In addition, this can error if given a [`decimal`](decimal.md) input and the dividend is too small in magnitude compared to the divisor.

```typst
#calc.rem-euclid(7, 3) \
#calc.rem-euclid(7, -3) \
#calc.rem-euclid(-7, 3) \
#calc.rem-euclid(-7, -3) \
#calc.rem-euclid(1.75, 0.5) \
#calc.rem-euclid(decimal("1.75"), decimal("0.5"))
```

```typst
calc.rem-euclid(
  dividend: int | float | decimal,
  divisor: int | float | decimal,
) -> int | float | decimal
```

#### `dividend`

[int](int.md) or [float](float.md) or [decimal](decimal.md)

The dividend of the remainder.

#### `divisor`

[int](int.md) or [float](float.md) or [decimal](decimal.md)

The divisor of the remainder.

### `calc.quo`

Calculates the quotient (floored division) of two numbers.

Note that this function will always return an [integer](int.md), and will error if the resulting number is larger than the maximum 64-bit signed integer or smaller than the minimum for that type.

```typst
$ "quo"(a, b) &= floor(a/b) \
  "quo"(14, 5) &= #calc.quo(14, 5) \
  "quo"(3.46, 0.5) &= #calc.quo(3.46, 0.5) $
```

```typst
calc.quo(
  dividend: int | float | decimal,
  divisor: int | float | decimal,
) -> int
```

#### `dividend`

[int](int.md) or [float](float.md) or [decimal](decimal.md)

The dividend of the quotient.

#### `divisor`

[int](int.md) or [float](float.md) or [decimal](decimal.md)

The divisor of the quotient.

### `calc.norm`

Calculates the 𝑝\-norm of a sequence of values.

The 𝑝\-norm of 𝑥1,…,𝑥𝑛 is defined as follows:

{(∑𝑖\=1𝑛|𝑥𝑖|𝑝)1/𝑝if0<𝑝<+∞max𝑖\=1𝑛|𝑥𝑖|if𝑝\=+∞

```typst
#calc.norm(1, 2, -3, 0.5) \
#calc.norm(p: 3, 1, 2)
```

```typst
calc.norm(
  p: float,
  values: float,
) -> float
```

#### `p`

[float](float.md)

Default: 2.0

The value of 𝑝. Must be greater than zero.

The default value of `2.0` corresponds to the Euclidean norm:

∑𝑖\=1𝑛𝑥𝑖2

#### `values`

[float](float.md)

The sequence of values to calculate the 𝑝\-norm of. Returns `0.0` if empty.
