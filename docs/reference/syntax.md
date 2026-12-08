# Syntax

Typst is a markup language. This means that you can use simple syntax to accomplish common layout tasks. The lightweight markup syntax is complemented by set and show rules, which let you style your document easily and automatically. All this is backed by a tightly integrated scripting language with built-in and user-defined functions.

## Modes

Typst has three syntactical modes: Markup, math, and code. Markup mode is the default in a Typst document, math mode lets you write mathematical formulas, and code mode lets you use Typst’s scripting features.

You can switch to a specific mode at any point by referring to the following table:

| **New mode** | **Syntax** | **Example** |
| --- | --- | --- |
| Code | Prefix the code with `#` | `Number: #(1 + 2)` |
| Math | Surround equation with `$..$` | `$-x$ is the opposite of $x$` |
| Markup | Surround markup with `[..]` | `let name = [*Typst!*]` |

Once you have entered code mode with `#`, you don’t need to use further hashes unless you switched back to markup or math mode in between.

## Markup

Typst provides built-in markup for the most common document elements. Most of the syntax elements are just shortcuts for a corresponding function. The table below lists all markup that is available and links to the best place to learn more about their syntax and usage.

| **Name** | **Example** | **See** |
| --- | --- | --- |
| Paragraph break | Blank line | [`parbreak`](model/parbreak.md) |
| Strong emphasis | `*strong*` | [`strong`](model/strong.md) |
| Emphasis | `_emphasis_` | [`emph`](model/emph.md) |
| Raw text | `` `print(1)` `` | [`raw`](text/raw.md) |
| Link | `https://typst.app/` | [`link`](model/link.md) |
| Label | `<intro>` | [`label`](foundations/label.md) |
| Reference | `@intro` | [`ref`](model/ref.md) |
| Heading | `= Heading` | [`heading`](model/heading.md) |
| Bullet list | `- item` | [`list`](model/list.md) |
| Numbered list | `+ item` | [`enum`](model/enum.md) |
| Term list | `/ Term: description` | [`terms`](model/terms.md) |
| Math | `$x^2$` | [Math](math/index.md) |
| Line break | `\` | [`linebreak`](text/linebreak.md) |
| Smart quote | `'single' or "double"` | [`smartquote`](text/smartquote.md) |
| Symbol shorthand | `~`, `---` | [Symbols](symbols/index.md#shorthands) |
| Code expression | `#rect(width: 1cm)` | [Scripting](scripting.md#expressions) |
| Character escape | `Tweet at us \#ad` | [Below](#escapes) |
| Comment | `/* block */`, `// line` | [Below](#comments) |

## Math mode

Math mode is a special markup mode that is used to typeset mathematical formulas. It is entered by wrapping an equation in `$` characters. This works both in markup and code. The equation will be typeset into its own block if it starts and ends with at least one space (e.g. `$ x^2 $`). Inline math can be produced by omitting the whitespace (e.g. `$x^2$`). An overview over the syntax specific to math mode follows:

| **Name** | **Example** | **See** |
| --- | --- | --- |
| Inline math | `$x^2$` | [Math](math/index.md) |
| Block-level math | `$ x^2 $` | [Math](math/index.md) |
| Bottom attachment | `$x_1$` | [`attach`](math/attach.md) |
| Top attachment | `$x^2$` | [`attach`](math/attach.md) |
| Fraction | `$1 + (a+b)/5$` | [`frac`](math/frac.md) |
| Line break | `$x \ y$` | [`linebreak`](text/linebreak.md) |
| Alignment point | `$x &= 2 \ &= 3$` | [Math](math/index.md) |
| Variable access | `$#x$, $pi$` | [Math](math/index.md) |
| Field access | `$arrow.r.long$` | [Scripting](scripting.md#fields) |
| Implied multiplication | `$x y$` | [Math](math/index.md) |
| Symbol shorthand | `$->$`, `$!=$` | [Symbols](symbols/index.md#shorthands) |
| Text/string in math | `$a "is natural"$` | [Math](math/index.md) |
| Math function call | `$floor(x)$` | [Math](math/index.md) |
| Code expression | `$#rect(width: 1cm)$` | [Scripting](scripting.md#expressions) |
| Character escape | `$x\^2$` | [Below](#escapes) |
| Comment | `$/* comment */$` | [Below](#comments) |

## Code mode

Within code blocks and expressions, new expressions can start without a leading `#` character. Many syntactic elements are specific to expressions. Below is a table listing all syntax that is available in code mode:

| **Name** | **Example** | **See** |
| --- | --- | --- |
| None | `none` | [`none`](foundations/none.md) |
| Auto | `auto` | [`auto`](foundations/auto.md) |
| Boolean | `false`, `true` | [`bool`](foundations/bool.md) |
| Integer | `10`, `0xff` | [`int`](foundations/int.md) |
| Floating-point number | `3.14`, `1e5` | [`float`](foundations/float.md) |
| Length | `2pt`, `3mm`, `1em`, .. | [`length`](layout/length.md) |
| Angle | `90deg`, `1rad` | [`angle`](layout/angle.md) |
| Fraction | `2fr` | [`fraction`](layout/fraction.md) |
| Ratio | `50%` | [`ratio`](layout/ratio.md) |
| String | `"hello"` | [`str`](foundations/str.md) |
| Label | `<intro>` | [`label`](foundations/label.md) |
| Math | `$x^2$` | [Math](math/index.md) |
| Raw text | `` `print(1)` `` | [`raw`](text/raw.md) |
| Variable access | `x` | [Scripting](scripting.md#blocks) |
| Code block | `{ let x = 1; x + 2 }` | [Scripting](scripting.md#blocks) |
| Content block | `[*Hello*]` | [Scripting](scripting.md#blocks) |
| Parenthesized expression | `(1 + 2)` | [Scripting](scripting.md#blocks) |
| Array | `(1, 2, 3)` | [Array](foundations/array.md) |
| Dictionary | `(a: "hi", b: 2)` | [Dictionary](foundations/dictionary.md) |
| Unary operator | `-x` | [Scripting](scripting.md#operators) |
| Binary operator | `x + y` | [Scripting](scripting.md#operators) |
| Assignment | `x = 1` | [Scripting](scripting.md#operators) |
| Field access | `x.y` | [Scripting](scripting.md#fields) |
| Method call | `x.flatten()` | [Scripting](scripting.md#methods) |
| Function call | `min(x, y)` | [Function](foundations/function.md) |
| Argument spreading | `min(..nums)` | [Arguments](foundations/arguments.md) |
| Unnamed function | `(x, y) => x + y` | [Function](foundations/function.md#unnamed) |
| Let binding | `let x = 1` | [Scripting](scripting.md#bindings) |
| Named function | `let f(x) = 2 * x` | [Function](foundations/function.md) |
| Set rule | `set text(14pt)` | [Styling](styling.md#set-rules) |
| Set-if rule | `set text(..) if ..` | [Styling](styling.md#set-rules) |
| Show-set rule | `show heading: set block(..)` | [Styling](styling.md#show-rules) |
| Show rule with function | `show raw: it => {..}` | [Styling](styling.md#show-rules) |
| Show-everything rule | `show: template` | [Styling](styling.md#show-rules) |
| Context expression | `context text.lang` | [Context](context.md) |
| Conditional | `if x == 1 {..} else {..}` | [Scripting](scripting.md#conditionals) |
| For loop | `for x in (1, 2, 3) {..}` | [Scripting](scripting.md#loops) |
| While loop | `while x < 10 {..}` | [Scripting](scripting.md#loops) |
| Loop control flow | `break, continue` | [Scripting](scripting.md#loops) |
| Return from function | `return x` | [Function](foundations/function.md) |
| Include module | `include "bar.typ"` | [Scripting](scripting.md#modules) |
| Import module | `import "bar.typ"` | [Scripting](scripting.md#modules) |
| Import items from module | `import "bar.typ": a, b, c` | [Scripting](scripting.md#modules) |
| Comment | `/* block */`, `// line` | [Below](#comments) |

## Comments

Comments are ignored by Typst and will not be included in the output. This is useful to exclude old versions or to add annotations. To comment out a single line, start it with `//`:

```typst
// our data barely supports
// this claim

We show with $p < 0.05$
that the difference is
significant.
```

Comments can also be wrapped between `/*` and `*/`. In this case, the comment can span over multiple lines:

```typst
Our study design is as follows:
/* Somebody write this up:
   - 1000 participants.
   - 2x2 data design. */
```

## Escape sequences

Escape sequences are used to insert special characters that are hard to type or otherwise have special meaning in Typst. To escape a character, precede it with a backslash. To insert any Unicode codepoint, you can write a hexadecimal escape sequence: `\u{1f600}`. The same kind of escape sequences also work in [strings](foundations/str.md).

```typst
I got an ice cream for
\$1.50! \u{1f600}
```

## Identifiers

Names of variables, functions, and so on (_identifiers_) can contain letters, numbers, hyphens (`-`), and underscores (`_`). They must start with a letter or an underscore.

More specifically, the identifier syntax in Typst is based on the [Unicode Standard Annex #31](https://www.unicode.org/reports/tr31/), with two extensions: Allowing `_` as a starting character, and allowing both `_` and `-` as continuing characters.

For multi-word identifiers, the recommended case convention is [Kebab case](https://en.wikipedia.org/wiki/Letter_case#Kebab_case). In Kebab case, words are written in lowercase and separated by hyphens (as in `top-edge`). This is especially relevant when developing modules and packages for others to use, as it keeps things predictable.

```typst
#let kebab-case = [Using hyphen]
#let _schön = "😊"
#let 始料不及 = "😱"
#let π = calc.pi

#kebab-case
#if -π < 0 { _schön } else { 始料不及 }
// -π means -1 * π,
// so it's not a valid identifier
```
