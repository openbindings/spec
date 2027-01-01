# Realizing the `openbindings.usage-7.7` kind (informative)

This page is advice for tools and describes one realization through processes and through the
project's interface drafts. It adds no requirement. What a binding means stands in the
[kind's document](openbindings.usage-7.7.md) alone, for this and any other way to make a run, and
where the two differ, that document governs. Rule numbers and sections (§) here are that document's.

- [Starting a process](#starting-a-process)
- [Binding invocation](#binding-invocation)
- [Updating existing maps](#updating-existing-maps)
- [Notices](#notices)
- [Before you start the tool](#before-you-start-the-tool)
- [Refusal classes](#refusal-classes)
- [Source check](#source-check)

## Starting a process

An implementation that makes a run by starting a process:

- passes the words as a list, with no shell between;
- gives the program its own name as `bin` or as the path in `program`, never as the target of a
  symbolic link, because some tools read that name. With `multicall`, the name is always `bin`;
- uses the null device for "no input" (US77-067), and an input that has already ended for an empty
  one;
- takes the output as complete when every process that holds it has closed it;
- reads JSON Lines no faster than the caller takes the values, so that the tool waits and no output
  piles up;
- ends the program before it closes an input that is not fully written, unless the program has
  closed that input itself (US77-068). Otherwise the program can take the part it has read for the
  whole;
- finds no exit status after a signal (US77-054). On Windows, a stopped program ends with a status.

## Binding invocation

In the binding invoker's realization, a refusal is `ERR_REFUSED`, asserting
no observable effect of the operation, and context required is `CONTEXT_REQUIRED` with the context
document's challenge, `{message, schema}`, whose schema asks for `program`. The three identifiers of
§7 are the error's code, with no data. Cancellation is `ERR_CANCELLED`. Exit statuses, standard error
and refusal classes reach no error frame. They are for logging, tracing and tooling.

## Updating existing maps

Earlier drafts required an object for every map. Review commands with `"input": {}` or only
constants, especially when removing the last member name. A call with `false`, `null` or an array
can now start the tool. For example, `{"stdin":{"const":"now"}}` writes the same three bytes for
`true`, for `false` and for no value. Even the earlier check admitted `{"approved":false}`. If
starting the tool requires approval, declare the required input and check that condition explicitly.

Check the places declared by the map before looking at the supplied value. A string in any place
requires an object if a value comes, even for an optional flag. A string inside `{"const":"now"}`
is fixed text. Keep input checks such as rejection of repeated member names, including inside
an otherwise ignored value. Suppose the command declares a variadic argument
`file` and a member map reads `file` into that argument. Giving
`{"file":["a","a"]}` and then `{"file":"b c"}` supplies three argument
words to one command. If the command cannot take three words, no program
starts (US77-027 and US77-028). Omitting `input` passes the native input through, and
`"input": "{}"` evaluates an expression (US77-036).

## Notices

An implementation may tell the author of a binding which declared members its map does
not use (US77-038), and may show standard error to its user. Neither changes a result.

## Before you start the tool

A small implementation can miss a refusal without noticing it, because the tool starts all the
same. These are the ones that are easy to miss. The list is not complete, and the rules named
decide.

- **Every value has the accepted type.** A flag with a value and an argument take text, or a list of
  texts where the file allows several. A flag without a value takes `true` or `false`, and one with
  `count` a whole number from 0 up. Anything else is refused, `null` included, and never turned into
  text (US77-045).
- **Every name is known.** A name in `flags` or `args` that the command does not have is refused,
  not dropped (US77-035). An input member that a map does not name is different: it is left out,
  and that is no reason to refuse (US77-038).
- **Nothing required is missing,** except where US77-049 allows it, as when the file gives another
  way to set it or an overriding flag is given.
- **`false` really turns the flag off.** If leaving the flag out might not, and the file gives no
  way to say it, the call is refused (US77-047).
- **The binding alone chooses the output.** A value for a flag that selects one is refused
  (US77-024).
- **A value is not read as an option or a command.** A text that starts with `-` and is longer than
  one character is attached to its flag, unless the flag takes it as a word of its own (US77-059).
  An argument with `double_dash="required"` gets its `--` just before it (US77-060). When another
  argument would be misread, `--` goes before the first argument, and where that cannot be, the call
  is refused (US77-061, US77-062, US77-064, US77-065).
- **Every value lands where it was given.** Refused are, among others, an argument given while an
  earlier one is not, unless `--` leads to it; a text that holds the `delimiter` of its place, unless
  the file keeps it whole; and more texts than an argument's `var_max` (US77-064).
- **Flags that override each other are not sent together** (US77-050).
- **No word holds a zero byte** (US77-051).
- **What this kind leaves out is refused** when the call needs it (US77-091).
- **The program is asked for last.** Context is required only when nothing else is known that would
  refuse the call (US77-034).

## Refusal classes

The project's tools and the corpus tell refusals apart by class: the class of
the condition that comes first in this order: the file, the binding, the input, the context, the
implementation. Within context, a member in the wrong form comes before one that is missing. The
order only decides which class a report names. Whether an invocation is refused or requires context
is US77-034's. Reporting a class is optional.

| Class | Name | The refusal comes from |
| --- | --- | --- |
| Not valid | `notValid` | Source or binding data that is not valid, or a file that fails *Form*, *Edition* or *Program* (US77-010) |
| Unusable | `unusable` | A binding that does not fit the file, or a word of the file that Usage does not have (US77-011) |
| Excluded | `excluded` | Something that the table of US77-089 or the first table of US77-090 leaves out, whatever rule meets it, except a later edition |
| Cannot be sent | `cannotBeSent` | The input value, or what `input` made of it, a flag above that has a word Usage does not have included (US77-011). A member of context in the wrong form (US77-085) |
| Not supported | `notSupported` | The implementation's own decision or limit (US77-005), or a tool that could not be started |

## Source check

In the kind descriptor's realization, `checkSource` returns a valid entry unchanged
and rejects data that is not valid (§5.1) or whose file fails US77-010, deriving no description. The
schemas of §5.1 and §6.1 are the descriptor's `sourceData` and `bindingData`, a necessary condition;
the rules beside them state the further ones.
