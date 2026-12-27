# An execution pattern for operation graphs (informative)

**Status: proposal.** This page describes one voluntary way to carry out graphs of the [`openbindings.operation-graph` kind](openbindings.operation-graph.md), through the project's [Operation Invoker and Binding Invoker](https://github.com/openbindings/interfaces) interfaces. It adds no requirement. What a graph means stands in the kind's document alone, and where the two differ, that document governs. A compiler, a workflow engine or a host's own program can carry out the same graph without anything on this page.

Use it if you want calls and graphs to be offered and used in the same way across tools. Sentences such as "stop the run" say what this pattern does. They are no rules for anybody else.

- [1. Who does what](#1-who-does-what)
- [2. Before the first call](#2-before-the-first-call)
- [3. A call as frames](#3-a-call-as-frames)
- [4. Slow readers and waiting](#4-slow-readers-and-waiting)
- [5. Few calls at the same time](#5-few-calls-at-the-same-time)
- [6. Stopping and cancelling](#6-stopping-and-cancelling)
- [7. A graph as frames](#7-a-graph-as-frames)
- [8. What a report says](#8-what-a-report-says)
- [9. What these interfaces cannot say](#9-what-these-interfaces-cannot-say)

## 1. Who does what

| Part | Its work |
| --- | --- |
| The coordinator of a run | Reads the graph, holds the open calls, moves values, decides when a call begins, and gives the ending and the report |
| A binding invoker for each kind | Carries out one call, and says how it ended |
| The host | Chooses suppliers. Gives context and consent. Sets limits. Decides what is stored and shown |

**An inner graph is a call like any other.** There are two ways to make it:

| Way | What it gives |
| --- | --- |
| Call it through a binding invoker for the graph kind | The outer coordinator needs to know nothing about graphs within graphs. The inner one can run in another program or on another computer, with sign-ins that only that one has |
| The coordinator carries out the inner graph itself, as a run of its own | It can look at the inner steps before the first call, keep the choices for them, and count the open calls of both graphs together |

The first way works only if the inner coordinator learns that a graph asked for it, or if that makes no difference. The kind holds more values back in an inner graph, for as long as [question 2](openbindings.operation-graph.md#14-open-questions) is open (OG-019). These interfaces cannot say who asked. It makes no difference in two cases:

- The inner coordinator knows the facts (OG-051) about every binding in the inner graph that only the caller feeds, or that leads to `$output`. The same holds for every graph within that one.
- The caller's values come straight to the node of the inner graph, and its values go straight to the caller (OG-029, OG-031).

If neither is known, use the second way, or refuse before the first call. Otherwise a payment in the outer graph can be made on the word of a check in the inner one that then fails.

In the second way, the two runs stay apart. When the outer run stops, the inner one does not hear of it, unless its call is cancelled. That follows the working answer to [question 3](openbindings.operation-graph.md#14-open-questions), which is open. A graph in another document keeps the suppliers, the dependencies and the stored context that the host has for that document, and its steps never get those of the outer graph. If the coordinator cannot keep them apart, it refuses the run before the first call.

Two things are to be done in either way: find a graph that is within itself (OG-020), and find several values for a binding that takes one, for as long as [question 2](openbindings.operation-graph.md#14-open-questions) is open (OG-023). Both need a look at the inner graphs, and nothing more than a look.

## 2. Before the first call

The kind asks for a result: no call is made if something is wrong with this graph, its suppliers or its context (OG-016), or if it is known that one of its calls will not be possible (OG-024). It asks this of what the host has when the run begins, so do it for every run, or make sure that nothing has changed since. One order that gives this result:

1. Read the graph and check its form and its edges.
2. For each node, ask the host for its choice. Without one, take the operation's bindings and ask which kinds can be used, for example with `listKinds` of the Kind Descriptor interface. Stop unless exactly one is left (OG-017). A missing sign-in takes none of them away. Stop too if a binding of the document cannot be read and may belong to this operation.
3. If the supplier is a graph, look at its nodes in the same way. Remember the way down. A graph that is on its own way down is a circle (OG-020). Stop at the host's limit of levels. The graph that was asked for counts as the first, and the node to name is the one that leads too deep.
4. Note what is known about each binding (OG-051): from its kind, or from the host. Then look for edges that can carry several values to a binding that takes one (OG-023).
5. Tell the host which nodes have a binding about which something is not known, and what. Values wait there, and a live stream can stand still and look like a fault. The host need not answer. A compiler can say it when it makes the program.
6. Work out whether the room is enough ([below](#5-few-calls-at-the-same-time)).
7. Ask what is missing, for example with `preflightBinding` for each node, with the context that its call would get. An answer of `null` proves nothing. Name a missing sign-in only if nothing else is in the way (OG-024). Otherwise the caller signs in for nothing.

What this finds in an inner graph is known before the first call, so the run is refused for it too. Without the look, it shows when the inner graph is called.

Keep the documents and the choices that were used, and use only those in the run (OG-018). A copy in memory is enough. A document is unchanged if it is equal as a JSON value. A coordinator that carries out the inner graphs too can keep their choices in the same way. Do not keep any of this for the next run without a look at what the host has then.

A node in an inner graph can be named by the names that lead to it, from the outside in, for example `rest/draft`. A host can use this for its choices: one for an operation, which holds for every node of the same document, and one for a single node, also in an inner graph, which goes before the other. The context of a run nests in the same way (OG-042).

**Consent.** A host can need one before a call, for example before it starts a program or calls a service for the first time. Only the person whom the host asks can give it, or a policy that the host accepts for them. The graph, a node, an earlier call and the coordinator cannot. If the coordinator is asked on the way, it passes the question on, and the call waits. If the answer is no, the call does not begin, and the run stops. Take a yes to a graph as a yes to the calls in it only if they were named when it was asked for.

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

If an exchange ended with `CONTEXT_REQUIRED`, the host can let the coordinator open another one with the same binding, the same values and a sign-in that this call has not used yet, under the conditions of the binding's kind (OG-033). An invoker does not do that inside one exchange. Do it once for a call and no more, also if the kind would permit more, because a service can lock an account after several refused sign-ins. For the graph, both exchanges are one call. An inner graph is not opened again as a whole (OG-040). Otherwise the attempts would multiply with each level.

A call that ends with `ERR_REFUSED`, `CONTEXT_REQUIRED`, `ERR_OPERATION_NOT_FOUND`, `ERR_BINDING_NOT_FOUND` or `ERR_BINDING_SELECTION_REQUIRED` counts as `noEffect`. Every other error counts as `mayHaveActed`, and so does an exchange that breaks off (OG-035). All of the five but `CONTEXT_REQUIRED` are refused calls. What the call ended with (OG-036) is the error's data, and its code unless that is `ERR_REFUSED` or `CONTEXT_REQUIRED`.

## 4. Slow readers and waiting

Hold a limited number of values for each edge, so that one slow reader does not hold back the others at once. When an edge is full, take no further output from the giver until there is room. Keep the values that wait in front of a node apart from the ones that the node gives. Otherwise a node can wait for itself. How many values and how much memory is the host's choice.

If the caller reads nothing, every edge fills up in the end. Only the limit of time ends such a run.

Values that are held back need room too, and so do values in front of a node that waits until a call is over. If they fill the room, waiting for more is no use, because only the end of the same call would free it. So stop the run. For an author this means: a node gives 300 values, and the host has room for ten. If it is not known what this node gives, or what the next one takes, the run fails there, after the nodes before it have acted. If it is known that both have to do with several values, they flow.

**No run waits for ever.** Set a limit for the time that something waits, and not for the run. These things wait:

- a value for a reader or for room, and a call for room
- a value that is held back (OG-031), or that is in front of a node until every edge to it has ended (OG-029)
- a call whose input has closed, until its next value or its end. If its binding is known to give several values, it waits only until the first value has come, or until it can be seen that the supplier has begun its answer. For HTTP, that is when the status and the headers are there.

No frame says that a supplier has begun its answer. An invoker or a host that sees it can tell the coordinator in another way. Without that, a call with no value yet counts as waiting.

A run in which nothing waits like this can go on, however long it lasts. That is so for a live log whose values are read, also if it falls silent after it has begun. Nobody can tell such a log from one that hangs. A value that is held back beside it still waits, and is noticed. A host that limits a run that delivers says so beforehand.

## 5. Few calls at the same time

A host that can have only so many calls open does well to know before the first call whether that is enough. Otherwise a payment can be made, and then the next call has no place. The kind does not ask a host to work this out. If the host knows it, it declines (OG-024). Otherwise it can begin, and then stops (OG-032). This pattern works it out.

One way to work it out is to count *places*. A call takes one from its beginning until it has ended, also while it is being cancelled.

- If the coordinator carries out an inner graph itself, that call takes no place, and the calls in it do. So write such graphs out first. An inner graph that somebody else carries out takes one place, like any call.
- Keep one place for every call that must not wait: it gets each value as it comes (OG-029), and a value can come to it whose giver is still open. That giver is the caller, unless the whole input is there before the run begins, or a call that is known to give several values. The values of any other call are held back until it is over.
- Keep one place for the run at work of a graph with `each`, if whoever gives its values can still be open.
- Add one if a call that can wait leads to one that has a place kept.
- At least one place is always needed.

If the host has fewer, it refuses the run. If it has more, the others are free for any call.

A call that waits until every edge to its node has ended can begin later than it could. Any other call can wait only until a value comes whose giver is still open. A kept place is given to nobody else until it is no longer needed. A call that is known to take several values, but whose givers have all ended or give only at their end, begins with a free place at once only if no other call needs that place first.

| With one place | Result |
| --- | --- |
| A row of operations, none of them known to take several values, with an approval among them | Enough. Each begins when the one before is over |
| Two answers, neither of them known to be several values, brought together by `combine` | Enough. `combine` begins when both calls are over |
| A feed whose values are used while it is still open, also by a graph with `each` | Not enough |
| Two operations that take values from the caller as they come | Enough only if the whole input is there before the run begins |
| `$input` leads both to an approval and past it to the operation behind, which takes several values | The same |
| Two bindings in a row about which nothing is known | Enough. The second waits for the first |

A call that never ends, such as a live log, keeps its place, and so does one whose values nobody takes. What waits for that place waits until the host's time is up.

A more careful host can count higher, and then refuses more. One that counts lower can come to a point where a payment is made and the next call has no place. The run then fails and says so.

## 6. Stopping and cancelling

When a run stops (OG-033). What steps 3 and 4 say about an inner graph follows the working answer to [question 3](openbindings.operation-graph.md#14-open-questions), which is open:

1. Begin nothing more in this graph.
2. Send no `close` that would not have come anyway.
3. End the exchange of each call whose input has not closed and that has not sent `input_closed`. That holds for an inner graph too, with everything in it.
4. Leave the others to end, until the host's time after a stop is up. Then end their exchanges too (OG-053). An inner graph that is left to end goes on with its own steps. A short time is enough for a payment. A long list needs more.
5. Open no exchange again with another sign-in.

When the caller cancels (OG-039), end every open exchange at once. For an inner graph, that is a cancelling by its caller, so its open calls are ended at once too.

Write down which calls have begun before they begin. Then a host can still say something about a run that was cut off (OG-055).

## 7. A graph as frames

| Ending | Last frame |
| --- | --- |
| Success | `complete` |
| Refused | `error`, code `ERR_REFUSED`. The report can be its `data` |
| Context required | `error`, code `CONTEXT_REQUIRED`. `data` is a challenge. Its schema describes the context of the whole run (OG-042): an object with `nodes`, in it the node, in it what the node's own challenge described. References inside the inner schema must still lead where they did |
| Failed | `error`, code `openbindings.operation-graph.failed`. The report can be its `data` |
| Cancelled | `error`, code `ERR_CANCELLED`. The report can be its `data`. Nothing if the exchange has ended. Then the host can still show or keep the report |

The coordinator documents the form of its report. A caller that does not know the form can still rely on the code.

## 8. What a report says

The kind says what a caller must be able to learn (OG-036), and leaves the words and the form open. This pattern has these:

| What | When |
| --- | --- |
| Why the run ended | Always. It is one of the causes below |
| At which node | For `supplier`, `loop`, `several` and `call`. For `notTaken` and `host`, if a node is concerned |
| How the call ended that stopped the run | For `call`: refused, context required, or in another way. With it, unchanged, what the call ended with: an identifier, data, a reason, a description of missing context |
| What became of the calls | If a call began. For each node that was called: how many of its calls count as `completed`, as `noEffect` and as `mayHaveActed`. With `each`, the calls of all runs are counted |
| How many runs ended in success | If the graph has `each` and a run had begun |
| That a supplier was asked a second time | If it was, with the node |
| What an inner graph said of itself when it was cancelled | If it said something |

| Cause | The run ended because |
| --- | --- |
| `graph` | The document, the source or the graph is not valid (OG-008 to OG-015) |
| `supplier` | A node has no supplier (OG-017) |
| `loop` | A graph is within itself (OG-020). The node is the one through which it comes back, or in this graph the one that leads there |
| `several` | Several values can come, or came, to a node whose binding takes at most one (OG-023, OG-030) |
| `call` | A call ended otherwise than in success |
| `notTaken` | A value was not taken (OG-033) |
| `input` | The caller's input broke off |
| `cancelled` | The caller cancelled |
| `host` | A limit, a policy or an inability of the host or the coordinator |

If several arise at about the same time, any one of them can be the first.

If the call that ended the run was an inner graph, its report is what that call ended with. The outer coordinator passes it on and does not have to understand it. So a report leads down to the step that failed, for as long as each graph on the way says something. What was found in an inner graph before the first call can be told as if that graph had been called and had refused.

A report can leave something out, because it would be too long or because the host withholds it. Then it says that it is not complete. In a complete report, a node that is not named as called was not called. A description of missing context that is too long can be shortened, and then says so.

## 9. What these interfaces cannot say

| What the kind speaks of | Here |
| --- | --- |
| What a binding takes and gives, and whether it uses its input (OG-051) | No frame and no answer says it. Without a word from the host, the coordinator does not know, and waits (OG-029, OG-031) |
| That the caller of a run is a graph (OG-019, OG-029, OG-031) | No frame says it. [Section 1](#1-who-does-what) says when that matters |
| Which values a supplier took (OG-047) | Only that it takes no more |
| What was done, for a caller who cancelled (OG-036) | Whoever ends the exchange gets nothing more. So a coordinator that cancels an inner graph through these interfaces does not learn what that graph had done, and counts the call as `mayHaveActed` |

This page describes how things are, and proposes no change to the interfaces.
