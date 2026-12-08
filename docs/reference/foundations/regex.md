# Regex

A regular expression.

Can be used as a [show rule selector](../styling.md#show-rules) and with [string methods](str.md) like `find`, `split`, `replace`, and `match`.

[See here](https://docs.rs/regex/latest/regex/#syntax) for a specification of the supported syntax.

## Example

```typst
// Works with string methods.
#"a,b;c".split(regex("[,;]"))

// Works with show rules.
#show regex("\\d+"): set text(red)

The numbers 1 to 10.
```

## Constructor

Create a regular expression from a string.

```typst
regex(regex: str) -> regex
```

### `regex`

[str](str.md)

The regular expression as a string.

Both Typst strings and regular expressions use backslashes for escaping. To produce a regex escape sequence that is also valid in Typst, you need to escape the backslash itself (e.g., writing `regex("\\\\")` for the regex `\\`). Regex escape sequences that are not valid Typst escape sequences (e.g., `\d` and `\b`) can be entered into strings directly, but it’s good practice to still escape them to avoid ambiguity (i.e., `regex("\\b\\d")`). See the [list of valid string escape sequences](str.md#escapes).

If you need many escape sequences, you can also create a raw element and extract its text to use it for your regular expressions: ``regex(`\d+\.\d+\.\d+`.text)``.
