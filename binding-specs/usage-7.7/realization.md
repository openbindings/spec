# Realizing the `openbindings.usage-7.7` kind (informative)

This page is advice for tools and describes one realization through processes and through the
project's interface drafts. It adds no requirement. What a binding means stands in the
[kind's document](openbindings.usage-7.7.md) alone, for this and any other way to make a run, and
where the two differ, that document governs. Rule numbers and sections (§) here are that document's.

- [Starting a process](#starting-a-process)
- [Binding invocation](#binding-invocation)
- [Notices](#notices)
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
- finds no exit status after a signal (US77-054). On Windows, a stopped program ends with a status.

## Binding invocation

In the binding invoker's realization, a refusal is `ERR_REFUSED`, asserting
no observable effect of the operation, and context required is `CONTEXT_REQUIRED` with the context
document's challenge, `{message, schema}`, whose schema asks for `program`. The three identifiers of
§7 are the error's code, with no data. Cancellation is `ERR_CANCELLED`. Exit statuses, standard error
and refusal classes reach no error frame. They are for logging, tracing and tooling.

## Notices

An implementation may tell the author of a binding which declared members its map does
not use (US77-038), and may show standard error to its user. Neither changes a result.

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
