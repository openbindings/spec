# An execution pattern for operation graphs (informative)

**Status: proposal.** This page describes one voluntary way to carry out graphs of the [`openbindings.operation-graph` kind](openbindings.operation-graph.md), through the project's [Operation Invoker and Binding Invoker](https://github.com/openbindings/interfaces) interfaces. It adds no requirement. What a graph means stands in the kind's document alone, and where the two differ, that document governs. A compiler, a workflow engine or a host's own program can carry out the same graph without anything on this page.

Use it if you want calls and graphs to be offered and used in the same way across tools.

- [1. Who does what](#1-who-does-what)
- [2. Before the first call](#2-before-the-first-call)
- [3. A call as frames](#3-a-call-as-frames)
- [4. Slow readers](#4-slow-readers)
- [5. Few calls at the same time](#5-few-calls-at-the-same-time)
- [6. Stopping and cancelling](#6-stopping-and-cancelling)
- [7. A graph as frames](#7-a-graph-as-frames)
- [8. What these interfaces cannot say](#8-what-these-interfaces-cannot-say)

## 1. Who does what

| Part | Its work |
| --- | --- |
| The coordinator of a run | Reads the graph, holds the open calls, moves values, decides when a call begins, and gives the ending and the report |
| A binding invoker for each kind | Carries out one call, and says how it ended |
| The host | Chooses suppliers. Gives context and consent. Sets limits. Decides what is stored and shown |

**The coordinator carries out every graph within itself.** It calls only the steps of that graph through the interfaces, never the graph. A graph within is one whose binding the host holds, in the same document or in another one that the host chose for a dependency. If the coordinator cannot do that, for example because another program alone has the sign-ins for the inner steps, it refuses the run before the first call (OG-006). A graph in another document keeps the suppliers, the dependencies and the stored context that the host has for that document, and its steps never get those of the outer graph. If the coordinator cannot keep them apart, it refuses in the same way. The coordinator does this work itself because of the stop: a graph within begins nothing new and lets its work end (OG-033), and [these interfaces cannot say that](#8-what-these-interfaces-cannot-say). Cancelling could cut off a payment. Leaving the graph alone would begin new steps.

A graph that somebody offers as a service, with suppliers of their own, is offered through an ordinary kind, for example one for HTTP. Then it is an ordinary call. Otherwise our host would choose who carries out their steps.

The coordinator can be offered as a binding invoker for the graph kind to whoever asks for a graph from outside. That is no way to call a graph within.

## 2. Before the first call

The kind asks for a result: nothing is called if something is wrong at any level (OG-016). It asks this of what the host has when the run begins, so do it for every run, or make sure that nothing has changed since. One order that gives this result:

1. Read the graph and check its form and its edges.
2. For each node, ask the host for its choice. Without one, take the operation's bindings and ask which kinds can be acted on, for example with `listKinds` of the Kind Descriptor interface. Stop unless exactly one is left (OG-017).
3. If the supplier is a graph, do the same there. Remember the way down. A graph that is on its own way down is a circle (OG-020). Stop at the host's limit of levels (OG-021). The graph that was asked for counts as the first.
4. Note what is known about each binding (OG-051): from its kind, or from the host. Tell the host which nodes have a binding about which something is missing, and what. Then look for edges that can carry several values to a binding that takes one (OG-023).
5. Work out whether the room is enough ([below](#5-few-calls-at-the-same-time)).
6. Ask what is missing, for example with `preflightBinding` for each node, with the context that its call would get. An answer of `null` proves nothing. A missing sign-in is reported last (OG-024).

Keep the documents and the choices that were used, and use only those in the run (OG-018). A copy in memory is enough. Do not keep it for the next run without a look at what the host has then.

A node of a graph within can be named by the names that lead to it, from the outside in, for example `rest/draft`. The context of a run nests in the same way (OG-042). A host can use this for its choices too.

If the host asks a person for a consent on the way, the question is passed on to that person, and the call waits (OG-044).

## 3. A call as frames

| In the kind's words | In this pattern |
| --- | --- |
| A call begins | An `open` frame, with the document, the key of the supplier's binding, and the context for this node only (OG-041) |
| It gets a value | An `input` frame |
| Its input closes | A `close` frame |
| It gives a value | An `output` frame |
| It says that it takes no more input | An `input_closed` frame. A value that comes after it was not taken (OG-033). The frame does not say which of the earlier values were used |
| It ends in success | A `complete` frame |
| It ends otherwise | An `error` frame, or an exchange that breaks off |
| It is cancelled | The exchange is ended. There is no frame for it |

An operation that is known to take one value gets `open`, one `input` and `close` together, when its turn has come (OG-029). One about which that is not known gets `open`, all its values and `close` together, when every edge to it has ended. Only if the caller's values come to it straight, it gets them as they come.

Keep the values of an `output` frame back until `complete`, unless the binding is known to give several (OG-031). An `error` frame, or an exchange that breaks off, drops them. If it is not known, hand on at once what goes straight to the caller.

If an exchange ended with `CONTEXT_REQUIRED`, the host can let the coordinator open a second one with the same binding, the same values and another sign-in, once and under the conditions of the binding's kind (OG-033). An invoker does not do that inside one exchange. For the graph, both exchanges are one call. The report names the second. Nothing is asked again after the run has stopped, and a graph within is never asked again as a whole.

A call that ends with `ERR_REFUSED`, `CONTEXT_REQUIRED`, `ERR_OPERATION_NOT_FOUND`, `ERR_BINDING_NOT_FOUND` or `ERR_BINDING_SELECTION_REQUIRED` counts as `noEffect`. Every other error counts as `mayHaveActed`, and so does an exchange that breaks off (OG-035). All of the five but `CONTEXT_REQUIRED` are refused calls. What the call ended with (OG-036) is the error's data, and its code unless that is `ERR_REFUSED` or `CONTEXT_REQUIRED`.

## 4. Slow readers

Hold a limited number of values for each edge, so that one slow reader does not hold back the others at once. When an edge is full, take no further output from the giver until there is room. Keep the values that wait in front of a node apart from the ones that the node gives. Otherwise a node can wait for itself. How many values and how much memory is the host's choice.

If the caller reads nothing, every edge fills up in the end. Only the limit of time ends such a run.

Values that are held back need room too. If they fill it, waiting for room is no use, because only the end of the same call would free it. The same holds for values in front of a node that waits until that call is over. So stop the run (OG-032).

Measure the time for each thing that waits, and not for the run (OG-032). No frame says that a supplier has begun its answer. An invoker or a host that sees it can tell the coordinator in another way. Without that, a call with no value yet counts as waiting. A binding that is not known to give several values waits until it ends or gives the next value, whatever can be seen. A live log whose values are read then goes on, and a value that is held back beside it is still noticed.

## 5. Few calls at the same time

A host that can have only so many calls open has to know before the first call whether that is enough (OG-032). One way to work it out is to count *places*. A call takes one from its beginning until it has ended, also while it is being cancelled.

- The call of a graph within takes no place. The calls in it do. So write the graphs within out first.
- Keep one place for every call that must not wait: it gets each value as it comes (OG-029), and a value can come to it whose giver is still open. That giver is the caller, unless the whole input is there before the run begins, or a call that is known to give several values. The values of any other call are held back until it is over.
- Keep one place for the run at work of a graph with `each`, if whoever gives its values can still be open.
- Add one if a call that can wait leads to one that has a place kept.
- At least one place is always needed.

If the host has fewer, it refuses the run. If it has more, the others are free for any call.

During the run, a kept place is given to nobody else until it is no longer needed. A call that is known to take several values, but whose givers have all ended or give only at their end, begins with a free place at once only if no other call needs that place first.

| With one place | Result |
| --- | --- |
| A row of operations, none of them known to take several values, with an approval among them | Enough. Each begins when the one before is over |
| Two answers, neither of them known to be several values, brought together by `combine` | Enough. `combine` begins when both calls are over |
| A feed whose values are used while it is still open, also by a graph with `each` | Not enough |
| Two operations that take values from the caller as they come | Enough only if the whole input is there before the run begins |
| `$input` leads both to an approval and past it to the operation behind, which takes several values | The same |
| Two bindings in a row about which nothing is known | Enough. The second waits for the first |

A more careful host can count higher, and then refuses more. That is allowed (OG-006, OG-046). One that counts lower can come to a point where a payment is made and the next call has no place. That is not.

## 6. Stopping and cancelling

When a run stops (OG-033):

1. Begin nothing more.
2. Send no `close` that would not have come anyway.
3. End the exchange of each call whose input has not closed and that has not sent `input_closed`.
4. Leave the others to end, until the host's time after a stop is up. Then end their exchanges too (OG-053).
5. Do the same in each graph within, which the coordinator carries out itself. Collect its report.

When the caller cancels (OG-039), end every open exchange at once, at every level.

Write down which calls have begun before they begin. Then a host can still say something about a run that was cut off (OG-045, OG-055).

## 7. A graph as frames

| Ending | Last frame |
| --- | --- |
| Success | `complete` |
| Refused | `error`, code `ERR_REFUSED`. The report can be its `data` |
| Context required | `error`, code `CONTEXT_REQUIRED`. `data` is a challenge. Its schema describes the context of the whole run (OG-042): an object with `nodes`, in it the node, in it what the node's own challenge described. References inside the inner schema must still lead where they did |
| Failed | `error`, code `openbindings.operation-graph.failed`. The report can be its `data` |
| Cancelled | `error`, code `ERR_CANCELLED`. The report can be its `data`. Nothing if the exchange has ended. Then the host can still show or keep the report |

The coordinator documents the form of its report. A caller that does not know the form can still rely on the code.

## 8. What these interfaces cannot say

| What the kind speaks of | Here |
| --- | --- |
| What a binding takes and gives, and whether it uses its input (OG-051) | No frame and no answer says it. Without a word from the host, the coordinator does not know, and waits (OG-029, OG-031) |
| Which values a supplier took (OG-047) | Only that it takes no more |
| That a graph within is told to stop, and is not cancelled (OG-033) | They know only a cancel. So the coordinator carries out graphs within itself ([above](#1-who-does-what)) |
| That a supplier has begun its answer, before the first value (OG-032) | No frame says it |
| What was done, for a caller who cancelled (OG-036) | Whoever ends the exchange gets nothing more |

This page describes how things are, and proposes no change to the interfaces. A message for the third row could be added later.
