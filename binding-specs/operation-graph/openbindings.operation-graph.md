# `openbindings.operation-graph` kind

**Status: unpublished candidate.** Fifth draft, 24 December 2026, last changed on 26 December. This document defines the candidate kind `openbindings.operation-graph@1`. It changes in place until it is published, and until then the identifier names nothing that an implementation may claim. Implementations use private kind strings of their own. It replaces two earlier candidates of the same name, which had steps with expressions.

**One question is undecided:** when a node is called more than once. This text takes a working answer to it, so that a runner can be built. A sentence that depends on it ends with *(open 1)*. The rest is in [§14](#14-open-question).

A graph carries out one operation by connecting other operations of the same document.

This document says what a graph means: what every author and every caller can rely on, and what may differ. It does not say how a run is organized. One voluntary way to do that, through the project's invocation interfaces, is described in [the execution pattern](execution-pattern.md). A compiler, a workflow engine or a host's own program can do it in another way.

- [1. Status and identifier](#1-status-and-identifier)
- [2. Conventions](#2-conventions)
- [3. Authorities](#3-authorities)
- [4. Overview (informative)](#4-overview-informative)
- [5. Source data](#5-source-data)
- [6. Binding data](#6-binding-data)
- [7. Before the first call](#7-before-the-first-call)
- [8. A run](#8-a-run)
- [9. How a run ends](#9-how-a-run-ends)
- [10. Context and consent](#10-context-and-consent)
- [11. What the host decides](#11-what-the-host-decides)
- [12. What may differ between two runs](#12-what-may-differ-between-two-runs)
- [13. Exclusions and limits](#13-exclusions-and-limits)
- [14. Open question](#14-open-question)
- [15. Security considerations (informative)](#15-security-considerations-informative)
- [16. Carrying out a graph (informative)](#16-carrying-out-a-graph-informative)

## 1. Status and identifier

**OG-001 [convention]** A binding whose source is of this kind holds a graph. The graph is the author's way of carrying out the binding's operation, here called the *enclosing* operation. This document gives the graph its meaning (OpenBindings §6).

**OG-002 [convention]** The candidate identifier is `openbindings.operation-graph@1`, compared as an exact string.

## 2. Conventions

**OG-003 [incorporated]** The key words MUST, MUST NOT, SHOULD, SHOULD NOT and MAY are interpreted as described in BCP 14 ([RFC 2119](https://www.rfc-editor.org/rfc/rfc2119), [RFC 8174](https://www.rfc-editor.org/rfc/rfc8174)) only when they appear in all capitals. A plain statement such as "the run ends" is a rule too.

**OG-004 [convention]** Every normative paragraph carries a rule identifier and one of these labels. The status line, §4, §14 to §16, notes and examples add no requirement.

| Label | Meaning |
| --- | --- |
| `[incorporated]` | The cited source states the rule |
| `[convention]` | This document decides. Every reader can rely on it |
| `[configuration point]` | The host or the caller can supply a choice here |
| `[exclusion]` | Not accepted, with the reason |
| `[limit]` | Accepted, with what is not covered |

Rules from OG-051 on were added later. They stand where they belong, not at the end.

**OG-005 [convention]** These words are used in one sense only:

| Word | Meaning |
| --- | --- |
| **Document** | The OpenBindings interface document that holds the graph's binding |
| **Node** | A named place in a graph where one operation is called. Two nodes can name the same operation |
| **Edge** | A connection that carries values from one output to one input |
| **Supplier** | The binding through which a node's operation is called. It has a source, and the source's kind says what the binding means |
| **Call** | One invocation of a node's supplier, or the two of OG-033 that count as one. It takes input values until its input closes, gives output values, and ends once |
| **Run** | One carrying out of a graph |
| **Caller** | Whoever asked for the run. For a graph inside another graph, that is the outer run |
| **Runner** | The software that carries out runs under this document. It can also be a program that a compiler made from one graph. The same rules hold for it |
| **Host** | The environment and the policy that a runner works for: which suppliers, credentials, limits and permissions there are |
| **Value** | One JSON value. An object or an array is one value, also `[]`. `null` is a value |
| **Input closes** | The caller has given its last value and says so. Whoever hands over all values at once says it by that. An input that breaks off has not closed |
| **Cancel** | To ask a supplier to end a call before its time, in the way that its kind has for that. If the kind has none, the call goes on. In both cases it counts as `mayHaveActed`, unless its end is known in time and says otherwise (OG-035, OG-053) |
| **Report** | What a run that did not end in success tells its caller beyond the ending (OG-036). It has no fixed form |
| **Fed by** | A node is fed by the node or the caller from which an edge leads to it |

**OG-006 [convention]** A runner conforms when every run that it does not refuse makes the calls and has the ending that this document states. A runner MAY refuse any run before its first call (cause `host`, OG-037). This document does not say what must be supported.

## 3. Authorities

**OG-007 [convention]** This kind relies on the [OpenBindings specification 0.2.0](../../openbindings.md) for documents, operations, bindings, dependencies, native references and kinds. No upstream standard describes these graphs, so everything else here is this document's own. A supplier's own kind governs its call: how values reach it, when it acts and how it ends. This document changes none of that.

## 4. Overview (informative)

A refund up to 100 is paid at once. A larger one is paid only if a person approves it.

```json
{
  "openbindings": "0.2.0",
  "name": "Refunds",
  "operations": {
    "refund": {"description": "Pays a refund. One over 100 needs an approval."},
    "keepSmall": {"description": "Gives the refund back if it is at most 100, and otherwise nothing."},
    "keepLarge": {"description": "Gives the refund back if it is over 100, and otherwise nothing."},
    "askApprover": {"description": "Asks a person about a refund. Gives the answer."},
    "combine": {"description": "Takes a refund and an answer, in any order. Gives one object with both."},
    "keepApproved": {"description": "Gives the refund if the answer beside it is a yes, and otherwise nothing."},
    "pay": {"description": "Pays one refund. Gives a receipt."}
  },
  "sources": {
    "graphs": {"kind": "openbindings.operation-graph@1"},
    "tools": {"kind": "example.tools@1"}
  },
  "bindings": {
    "refund": {
      "operation": "refund",
      "source": "graphs",
      "data": {
        "nodes": {
          "small": "keepSmall",
          "large": "keepLarge",
          "ask": "askApprover",
          "both": "combine",
          "approved": "keepApproved",
          "pay": "pay"
        },
        "edges": [
          ["$input", "small"],
          ["$input", "large"],
          ["large", "ask"],
          ["large", "both"],
          ["ask", "both"],
          ["both", "approved"],
          ["approved", "pay"],
          ["small", "pay"],
          ["pay", "$output"]
        ]
      }
    },
    "keepSmall": {"operation": "keepSmall", "source": "tools", "data": "keepSmall"},
    "keepLarge": {"operation": "keepLarge", "source": "tools", "data": "keepLarge"},
    "askApprover": {"operation": "askApprover", "source": "tools", "data": "askApprover"},
    "combine": {"operation": "combine", "source": "tools", "data": "combine"},
    "keepApproved": {"operation": "keepApproved", "source": "tools", "data": "keepApproved"},
    "pay": {"operation": "pay", "source": "tools", "data": "pay"}
  }
}
```

| Input | What happens | The caller gets |
| --- | --- | --- |
| A refund of 50 | `large` gives nothing, so `ask`, `both` and `approved` are never called. `pay` gets the refund from `small` | The receipt |
| A refund of 500, and the person says yes | `ask` gets the refund. `both` gets the refund and the answer, and gives one object. `approved` gives the refund, and `pay` gets it | The receipt |
| A refund of 500, and the person says no | `approved` gives nothing. `pay` is never called | Success, without a value |
| A refund of 500, and the connection breaks while `pay` works | Nobody knows whether the payment was made. Nothing is repeated | A failure that says: `pay` may have acted |

Three things to notice. The graph holds no condition: the rule is in the operations `keepSmall`, `keepLarge` and `keepApproved`. The refund goes around the approver, because the approver only answers. And `combine` is called once, with everything that reaches it.

## 5. Source data

**OG-008 [convention]** A source of this kind has no `data`. No artifact is involved. A binding whose source has `data`, whatever is in it, cannot be run (cause `graph`).

**OG-009 [convention]** A graph is read together with the `operations`, `bindings`, `sources` and `dependencies` of its document. An entry that is a native reference counts as the entry it leads to (OpenBindings §7.6). If the runner needs an entry whose reference leads nowhere, the run is refused (cause `graph`). If the runner cannot get what the reference leads to, it is refused too (cause `host`). If the host chose no binding for an operation, the runner needs every binding of the document. Otherwise nobody knows whether only one of them fits (OG-017).

Note: this has a price. One binding that cannot be read, even of an operation that no graph uses, refuses every graph of the document in which the host has left the choice of a binding open.

## 6. Binding data

**OG-010 [convention]** Binding data is an object with these members and no others:

| Member | Required | Value |
| --- | --- | --- |
| `nodes` | Yes | An object with at least one member. Each member is a node. Its name is the node's name, its value says what the node calls |
| `edges` | Yes | An array of edges, at least one. An edge is an array of two strings, from and to |
| `each` | No | `true` or `false`. `true`: the graph runs once for each input value (OG-027) *(open 1)*. Absent means `false` |

A member whose name begins with `x-` means nothing and is ignored. Any other member that this table does not name makes the graph not valid. A misspelled word must not change what is called without anyone noticing.

**OG-011 [convention]** A node's name is not empty and does not begin with `$`. One that begins with `x-` is a name like any other, and its node is not ignored. Names distinguish nodes and appear in reports. They have no other meaning. Neither has the order in which nodes or edges are written.

**OG-012 [convention]** A node's value is one of these:

| Value | The node calls |
| --- | --- |
| A string | The operation with that key in the document's `operations`, through one of its bindings |
| `{"dependency": "<key>"}` | The operation that the document's dependency of that key names, through the supplier that the host chose for that dependency |

In the object, a member whose name begins with `x-` is ignored, and no other member is allowed. An operation is named by its key. An alias is not accepted here, as in the `operation` field of a binding (OpenBindings §5.1).

**OG-013 [convention]** The first string of an edge is a node's name or `$input`. The second is a node's name or `$output`. `$input` stands for the values that the caller gives, `$output` for the values that the caller gets. An edge has no other parts: it holds no condition, no mapping and no name.

**OG-014 [convention]** The data has this form:

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "required": ["nodes", "edges"],
  "additionalProperties": false,
  "patternProperties": {"^x-": true},
  "properties": {
    "nodes": {
      "type": "object",
      "minProperties": 1,
      "propertyNames": {"pattern": "^[^$]"},
      "additionalProperties": {
        "oneOf": [
          {"type": "string", "minLength": 1},
          {
            "type": "object",
            "required": ["dependency"],
            "additionalProperties": false,
            "patternProperties": {"^x-": true},
            "properties": {"dependency": {"type": "string", "minLength": 1}}
          }
        ]
      }
    },
    "edges": {
      "type": "array",
      "minItems": 1,
      "uniqueItems": true,
      "items": {
        "type": "array",
        "minItems": 2,
        "maxItems": 2,
        "items": {"type": "string", "minLength": 1}
      }
    },
    "each": {"type": "boolean"}
  }
}
```

**OG-015 [convention]** Beyond that form, a graph is valid only if all of these hold:

1. Each string in an edge is allowed in its place (OG-013) and names a node of this graph or the boundary.
2. No edge is written twice.
3. No path of edges leads from a node back to itself.
4. Every node can be reached from `$input` along edges. So no node is ever called that stands apart.
5. Every operation and every dependency that a node names is in the document.

Note: it follows that an input value always has somewhere to go. An operation that needs no value is written behind `$input`, or behind the node it should wait for. If its kind says that the binding uses no input, whatever reaches it counts as taken (OG-052).

**OG-056 [convention]** A node needs no edge that leads from it, and a graph needs no edge to `$output`. Then the output values of the node go nowhere, or the graph gives no value. **A runner never leaves out a call because nothing uses its output.** The call can have an effect. It begins like any other, the run waits for its end, and if it goes wrong, the run stops (OG-033, OG-034).

Note: an edge from `$input` to `$output` is allowed too. It hands the caller's values back.

## 7. Before the first call

**OG-016 [convention]** A run uses the documents and the choices that the host has when the run begins. For the graphs within, the beginning of the outer run counts. If anything in OG-008 to OG-023, or in the form of the context (OG-042), is wrong in the graph or in any graph within it, the run is refused and **no call is made**, also none that would have been harmless. A graph is *within* another if it is the supplier of one of its nodes, or is within such a graph. So before the first call of each run, the runner knows that nothing of this is wrong in them, at any level. If several things are wrong, any one of them can be the one reported.

### 7.1 Suppliers

**OG-017 [configuration point]** Every node has exactly one supplier.

- **For an operation:** the binding that the host chose for this node or for this operation. If the two differ, the choice for the node counts. A choice for an operation holds for every node of the same document, also in graphs within. A choice for a node can also be for one in a graph within. If the host chose none, and the runner can act on the kind of exactly one of the operation's bindings, it is that one. If it can act on none, or on several without a choice, there is no supplier (cause `supplier`). Then `preference`, `deprecated` and the order of the bindings do not choose. A host's own policy may follow them, and that is a choice of the host. If the host chose something that is not a binding of this operation, or that the runner cannot act on, there is no supplier either. No other binding is taken in its place. The graph itself cannot name a binding.
- **For a dependency:** the binding that the host chose for that dependency, in this document or in another one. Whether that binding carries out the operation that is meant, under whatever key, is for the host to judge. If the dependency has `kinds`, the kind of the binding's source is one of them. If the host chose none, or one that the runner cannot act on, there is no supplier, also when the operation has bindings of its own.

All nodes that name one dependency have the same supplier. A node that names an operation is never given the supplier of a dependency.

**OG-018 [convention]** These documents and suppliers are the ones that are called, in the whole run and at every level. If one of them is replaced in the meantime, the run goes on with the old one, or it makes no further call (cause `host`). It calls no other binding. Whoever asks for the graph again gets a run with what the host has by then (OG-016). For this rule a document is unchanged if it is equal as a JSON value.

**OG-054 [limit]** The program or the service behind a binding can change while the documents stay the same. OG-018 does not cover that.

### 7.2 Graphs within graphs

**OG-019 [convention]** A supplier can itself be a binding of this kind. Its run follows every rule of this document on its own. For the outer run it is a call like any other. In a call, a binding of this kind takes several values, and gives several, whatever its nodes give. What reaches its `$output` therefore moves on as it comes (OG-031), also if the inner run fails later. What is held back inside it has not reached its `$output` yet. OG-023 looks inside instead.

**OG-020 [convention]** A graph that is within itself is refused (cause `loop`). Two graphs are the same if they are the same binding of the same document that the host holds. An equal copy is another document. Its host can have chosen other suppliers for it.

**OG-021 [configuration point]** A host MAY limit how many graphs can be inside one another. The number is the host's own. The graph that was asked for counts as the first. If the documents show more levels than the host allows, the run is refused before the first call (cause `host`). The node that is reported is the one that leads too deep, in the graph where it stands.

**OG-022 [limit]** A supplier can lead back to the same graph in a way that no document shows, for example a program or a service that asks for the graph again. No runner can see such a circle beforehand. A host that makes such calls possible needs a limit of its own that ends it.

### 7.3 Several values for a binding that takes one

**OG-023 [convention]** A graph is refused (cause `several`) if an edge that can carry several values leads to a node whose binding takes at most one value in a call *(open 1)*. What a binding takes and gives is known as OG-051 says. A binding that uses no input takes any number of values here. An edge *can carry several values* in these cases:

| The edge comes from | It can carry several values if |
| --- | --- |
| `$input` | In the graph that was asked for: never. In a graph within, one that can carry several values leads to its node, and the inner graph does not have `each` |
| A node whose binding is known to give several values in a call that took at most one | Always |
| A node whose binding gives at most one value for each value it takes | An edge that can carry several leads to that node |
| A node whose supplier is a graph | An edge that can carry several leads to that graph's `$output`. If it has `each`, also if an edge that can carry several leads to the node |
| Any other node, also one of which it is not known | Never |

Note: the rule finds graphs that cannot work, before anything has acted. It looks at one edge at a time. Two edges that each carry one value can still lead to one node, as they do to `pay` in §4. If two values then meet there, OG-030 applies.

**OG-051 [configuration point]** A runner needs three facts about a binding: whether it takes at most one value in a call or several, whether it gives at most one, at most one for each value it takes, or several, and whether it uses its input at all. They come from what the binding's kind says about it, together with its source and its data. If the runner cannot read that, the host can supply them for the binding. Otherwise they are not known. A runner never guesses them from names, from the operation's schemas or from an earlier call.

A binding is known to give *several* values only if its kind says, with this source and this data, that this binding gives a series, for example the records of a stream. Nobody has to know how many there are, and it can turn out to be one or none. If one answer and a series are both possible, and only the answer decides, then it is **not known** what the binding gives. What the source's description declares decides here. That a supplier could also send something that is not declared does not make it unknown. The same holds for what it takes. Whether a call can still fail after a value need not be known.

**Where it is not known what a binding takes or gives, the runner does not refuse the graph for that. It waits** (OG-029, OG-031). Before the first call it names to the host each such node, at every level, and the fact that is missing. It needs no answer to that.

If a call gives a second value although its binding is known to give at most one, the run stops (cause `host`, with that node), and neither value moves on.

Note: waiting has a price. A live stream stands still at a binding about which nothing is known, and can look like a fault. That is why the node is named before the start. Whoever supplies the facts gets the live flow. A compiler can name the node when it makes the program.

Note for authors: what waits needs room. A node gives 300 values, and the host has room for ten. If it is not known what this node gives, or what the next one takes, the run fails there, after the nodes before it have acted. If it is known that both have to do with several values, they flow.

Note: waiting does not replace every fact. If it is not known that a binding takes at most one value, several values are found only when the binding refuses the second, or not at all. OG-046 lists the differences. A host for which that is not good enough supplies the facts, or refuses the run (OG-006).

### 7.4 What the host knows is missing

**OG-024 [convention]** When nothing in OG-016 is wrong, the runner goes on: if it can learn before the first call that a call at any level will not be possible, it does not start the run. This holds for a missing credential (the run ends in *context required*, OG-034), for a consent that was not given, and for a supplier that the host will not call (both cause `host`). The missing credential is reported only if the runner knows of nothing else that stands in the way.

Note: without this, a graph could make a payment and only then find that the next node needs a sign-in. A runner cannot always learn it. Then the run stops at that node, and the report says what was done before.

Note: this has a price. Before the first call, nobody can know which nodes a run will reach. In §4, a refund of 50 never reaches the approver. If the sign-in for the approver is missing and the runner knows it, the refund is still not paid.

## 8. A run

### 8.1 How often a node is called

**OG-025 [convention]** In one run, a node is called at most once *(open 1)*. All values that reach it go into that one call *(open 1)*. Two nodes that name the same operation are two calls.

**OG-026 [convention]** **No value, no call.** A node that another node feeds is called only if at least one value reaches it. A node that only the caller feeds is called in every run, also when the caller gives no value. Its call then gets no value either, as if the caller had called that operation directly.

Note: a filter that lets nothing through therefore stops everything that only it feeds. That is no failure.

**OG-027 [convention]** With `each`, there is one run for each value that the caller gives, in the order in which they come *(open 1)*. In each run, `$input` carries that one value and then ends. A run begins when its value has come and the run before it has ended in success *(open 1)*. It does not wait for the caller's input to close *(open 1)*. If a run ends in any other way, no further run begins, and the whole stops for that cause. If the caller's input breaks off, the run that is at work goes on to its end, and then the whole ends with the cause `input` *(open 1)*. The calls of all runs count together, for the ending (OG-035) and for the report. If the caller gives no value, there is no run, and the whole ends in success without a value.

Note: this is how an author writes a second call. For one payment for each of several refunds, an operation `payEach` is bound to a graph with `each` that calls `pay`, and the outer graph calls `payEach`. A payment can then be made while the feed of refunds is still open, and stays made if the feed fails afterwards. An author who does not want that puts an operation in between that gives its values only after its input has closed.

### 8.2 When a call begins, and what it gets

**OG-028 [convention]** An edge *ends* when no further value can come along it:

| The edge comes from | It ends when |
| --- | --- |
| `$input` | The caller's input has closed |
| A node | The node's call has ended in success and every edge to the node has ended. Or every edge to the node has ended and the node is not called (OG-026) |

An edge from a call that ended in any other way does not end. The run stops (OG-033).

**OG-029 [convention]** When a call begins depends on what is known about the binding (OG-051):

| The binding takes | The call begins | It gets |
| --- | --- | --- |
| At most one value | When every edge to the node has ended, and OG-026 says that it is called | The one value that came, or none. Then its input closes |
| Nothing: the kind says that the binding uses no input | The same | No value. Its input closes at once |
| Several values | When the first value reaches the node. If only the caller feeds it, when the run begins | Each value as it comes. Its input closes when every edge to the node has ended |
| It is not known | When every edge to the node has ended, and OG-026 says that it is called | What has come (OG-025) *(open 1)*. Then its input closes |
| It is not known, and the caller's values come to the node *straight* | When the run begins | Each value as it comes. Its input closes when `$input` has ended |

The caller's values come to a node **straight** if only `$input` leads to it, in the graph that was asked for. In a graph within, they do if only `$input` leads to it there, and they come straight to the node that this graph carries out.

So within one run, an operation starts on the word of a call that has not ended well only if two things are known: it takes several values, and that call gives several. A run of a graph with `each` can start on such a word too (OG-027) *(open 1)*.

Note: the last row is what the caller would get by calling that operation directly. No other call stands before it. So a conversation with one operation also works through graphs that only pass it on.

**OG-052 [convention]** A value counts as *not taken* only if the runner knows that the call did not accept it, although its binding uses input. So these count as taken:

- A value that the call accepted, also if the binding's own data, such as a transform, hands on only a part of it or nothing. That is what the author of the binding wanted.
- Every value that reaches a node whose binding uses no input, however many there are.

What a program or a service does with a value that the call accepted is not the runner's concern. A runner does not look into it and concludes nothing from it.

**OG-030 [convention]** If a second value reaches a node whose binding is known to take at most one, and does use its input, the run stops (cause `several`). The node is not called *(open 1)*.

**OG-031 [convention]** Values move like this:

- Every edge from a node carries every value that the node's call gives. Every edge from `$input` carries every value that the caller gives.
- If a binding is known to give several values in a call, each value moves on as it comes, and does not wait for the end of the call. That includes a binding that is known to take several and to give one for each.
- In every other case, also if it is not known, a value is **held back**: it moves on when the call that gave it has ended in success. If the call ends in any other way, the value reaches no other node.
- The caller does not wait for a missing fact. If it is not known what a binding gives, its value still moves as it comes along an edge that goes *straight* to the caller. That is an edge to `$output` in the graph that was asked for. In a graph within, it is an edge to `$output` if every edge from the node that this graph carries out goes straight to the caller. Along every other edge, the value is held back. Otherwise the outer graph could act on it.
- Values keep their order along an edge, those of a call and those of the caller. Values that come along different edges have no order among each other, even if one was given earlier.
- A value arrives exactly as it was given: the same members, the same text, numbers of the same decimal value. A runner that cannot do that stops the run (cause `host`).
- What reaches `$output` goes to the caller as it comes. A value that the caller has got stays given, whatever happens later.
- A runner, for example a compiled program, MAY hand over the values of the graph that was asked for only at the end, if three things hold. It is known before the first call that the run ends by itself. Nobody needs a value earlier: not the caller to give further input, and nobody else on whom a call in the run waits. And a run that does not end in success still hands over the values that had reached `$output` by then. **A live run never qualifies**, also if a limit would end it.
- If the runner knows that a value on an edge was lost, the run does not end in success. A value that a node gives, and that no edge takes on, is not lost.

Note: an operation that brings two branches together must be able to tell its values apart by what is in them.

**OG-032 [convention]** Readers can be slow, and a host can be unable to have many calls open at the same time. How a runner arranges its calls and its waiting is its own matter. In every arrangement, these hold:

- **Nothing is lost.** No value is dropped because a reader is slow or because a call has to wait. Lack of time or room never looks like a success with fewer values.
- **A slow reader does not hold back the others.** A runner MAY wait for a slow reader, also for a slow caller, as long as the host's limits allow. Waiting on one edge does not hold back another edge, until the runner can hold no more values. Then it lets the giver wait, or stops the run (cause `host`). If the room is full of values that cannot move before that same giver has ended, because they are held back or wait in front of a node (OG-029), waiting does not help, and it stops the run. What waits in front of a node never keeps that node's own values from moving on. Otherwise each would wait for the other.
- **What is still being given can be used.** A call that gets each value as it comes (OG-029) begins at the latest when a value waits for it whose giver is still open. A value that is held back (OG-031) does not wait for it yet. The caller is open until `$input` has ended (OG-028). As long as whoever gives the values to a graph with `each` is still open, the run at work can have at least one call open.
- **Calls can begin later.** A runner MAY begin a call that waits until every edge to its node has ended later than OG-029 says. It MAY begin any other call later too, but only until a value waits for it whose giver is still open. So with little room, an operation that brings together two answers, neither of which is known to be several values, can wait until both calls before it are over. Lack of room is no reason to wait if the host could have this call open too, without taking the room of a call that may not wait.
- **Lack of room is found before the first call.** A host that can have only so many calls open refuses the graph before the first call, unless the edges and the known facts (OG-051) show that this is enough. Once the run has begun, the runner does not bring about a lack of room by the order in which it begins the calls. If the room turns out to be too little all the same, it stops the run (cause `host`).
- **No run waits for ever.** A run in which something waits is stopped at the latest when the host's time for that is up (cause `host`, OG-045). A host that can have only so many calls open sets such a time for every run. These things wait:
  - a value for a reader or for room, and a call for room
  - a value that is held back (OG-031), or that is in front of a node until every edge to it has ended (OG-029)
  - a call whose input has closed, until its next value or its end. If its binding is known to give several values, it waits only until the first value has come, or until the runner can see that the supplier has begun its answer. For HTTP, that is when the status and the headers are there.
- **A run that delivers may go on.** If nothing in it waits like this, no rule asks for an end, however long it lasts. That is so for a live log whose values are read, **also if it falls silent after it has begun**. Nobody can tell such a log from one that hangs. A host MAY limit such a run too, and then says so beforehand.

Any call can also wait for something else, such as a consent (OG-044).

Note: a host that makes one call after another can run a row of operations that each begin when the one before is over, with an approval among them. Nothing has to be known about them for that. It cannot offer a feed whose values are used while it is still open, also not by a graph with `each`. [The execution pattern](execution-pattern.md#5-few-calls-at-the-same-time) shows one way to work out whether the room is enough.

Note: a call that never ends, such as a live log, keeps its room, and so does one whose values nobody takes. What waits for that room waits until the host's time is up.

### 8.3 Calls that go wrong

**OG-033 [convention]** The run **stops** when a call ends otherwise than in success, or for another cause in OG-037. After that:

- No further call begins, on any branch and at any level.
- A graph within is not cancelled. It is told to stop, whether or not its input has closed: it begins nothing more, and these points hold for its own calls. If nothing was left to begin and all its calls end in success, the inner run has ended in success. Otherwise it ends *cancelled*, with its report.
- Any other open call whose input has closed, or that takes no more input, SHOULD be left to end by itself. The rest of the open calls are cancelled.
- The runner **never closes the input of an open call** to end it. For many operations, a closed input means: now act.
- Nothing is repeated, not even if the supplier's author says that a repetition does no harm. No other supplier is tried. Two things are no repetition:
  - going on to wait for a call that is still open, for example after a restart of the host
  - asking the same supplier once more, with another sign-in and the same values, after an invocation that gave no value and ended in *context required*. The host MAY do that only if the supplier's kind says that what was refused was not carried out, and permits a further invocation, and only under all conditions of that kind. It does it at most once for a call, and not after the run has stopped. A node whose supplier is a graph is never asked again as a whole, only a call in that graph. Otherwise the attempts would multiply with each level. The graph counts both invocations as one call, which ends as the second one does. If the run gives a report, it names the second invocation. In every other case nothing is asked twice.

The run also stops if the runner learns that a value was not taken (cause `notTaken`): a value reaches a node after its call has ended or has said that it takes no more input, or the kind or the supplier says so. If that call ended in success, it still counts as `completed`. OG-052 says what counts as taken.

**OG-053 [configuration point]** After a stop, the run ends when its open calls have ended, but no later than after a time that the host sets. Calls that are still open then are cancelled and count as `mayHaveActed`. A value that has not reached the caller when the run stops, or that a call gives later, MAY still reach them. It begins nothing.

Note: leaving calls to end has a price. A live log never ends, so only the host's time ends the run. A person who was asked for an approval is still asked, although the answer changes nothing any more. A short time is enough for a payment.

## 9. How a run ends

**OG-034 [convention]** A run ends in exactly one of these ways:

| Ending | When | What the caller can rely on |
| --- | --- | --- |
| **Success** | Every edge has ended and every call has ended in success, also calls whose values go nowhere | The caller has all values. There may be none |
| **Refused** | The run stopped, and nothing was done (OG-035) | Nothing was done |
| **Context required** | As *refused*, and the cause is a call that ended, or would end, in *context required* | Nothing was done. With the context that is described, a new run can go on |
| **Failed** | The run stopped in any other case | Something was done or may have been done. The report says what is known |
| **Cancelled** | The caller cancelled before the run had ended | Something may have been done. The report says what is known |

A run that ends *failed* has the identifier `openbindings.operation-graph.failed`.

An output value that describes a problem, such as `{"approved": false}`, is a value like any other. It does not make a call or a run fail.

**OG-035 [convention]** For the ending and the report, each call that began counts as one of these:

| Word | When |
| --- | --- |
| `completed` | It ended in success |
| `noEffect` | It ended otherwise, and its kind or supplier says that the operation was not carried out. This document calls such an end *context required* if context is missing, and otherwise *refused*, whatever word the supplier has for it. Whether something was sent does not matter |
| `mayHaveActed` | Everything else: a failure without that statement, a lost answer, a call that was cancelled and says nothing more, a call whose end is not known |

**If anything was done, or may have been done, the run has failed.** That is so if any call that began counts as `completed` or `mayHaveActed`, on any branch and in any run of a graph with `each`, or if the caller got a value. What stopped the run, and which call ended last, makes no difference. Only a run that stopped without any of this is *refused* or *context required*. (A run that the caller cancelled is *cancelled*.)

For an outer run, an inner run that is *refused* or *context required* counts as `noEffect`. One that was cancelled also counts as `noEffect` if the outer run knows that nothing was done in it: none of its calls counts as `completed` or `mayHaveActed`, and it gave no value. Every other one that did not end in success counts as `mayHaveActed`.

**OG-036 [convention]** A run that ends *refused*, *failed* or *cancelled* gives a report. For a cancelled run, that holds where the report can still reach somebody. The report says:

| What | When |
| --- | --- |
| Why the run ended | Always. It is one of the causes in OG-037 |
| At which node | For `supplier`, `loop`, `several` and `call`. For `notTaken` and `host`, if a node is concerned |
| That a supplier was asked a second time (OG-033) | If it was, with the node |
| How the call ended that stopped the run | For `call`: refused, context required, or in another way (OG-035). With it, unchanged, what the call ended with: an identifier, data, a reason, a description of missing context |
| What became of the calls | If a call began. For each node that was called: how many of its calls count as `completed`, as `noEffect` and as `mayHaveActed`. With `each`, the calls of all runs are counted *(open 1)* |
| How many runs ended in success | If the graph has `each` and a run had begun *(open 1)* |
| The same about a graph within, as far as the runner knows it | If that graph did not end in success, or if what is wrong was found in it before the first call |

So a report says which node was concerned, however deep it is. If another runner carried out the graph within, its report is simply what that call ended with. The outer runner does not have to understand it.

**This document fixes what a report says, and not its form.** The words for causes and counts stand for their meanings, and a runner can use others. A runner whose reports are meant for programs SHOULD document their form.

A report can leave something out, because it would be too long or because the host withholds it. Then it says that it is not complete. In a complete report, a node that is not named as called was not called. The ending is never left out.

The runner puts no input value and no credential into a report. What a call ended with was written by its supplier and can hold one. A host can withhold it.

For example, stock was reserved, and then the answer of a payment was lost. The report says that the call of `pay` ended the run and failed, that one call of `reserve` is `completed`, and that one call of `pay` counts as `mayHaveActed`.

**OG-037 [convention]** The causes, each with the word that this document uses for it:

| Cause | The run ended because |
| --- | --- |
| `graph` | The document, the source or the graph is not valid (OG-008 to OG-015) |
| `supplier` | A node has no supplier (OG-017) |
| `loop` | A graph is within itself (OG-020). The node is the one through which it comes back |
| `several` | Several values can come, or came, to a node whose binding takes at most one (OG-023, OG-030) *(open 1)* |
| `call` | A call ended otherwise than in success |
| `notTaken` | A value was not taken (OG-033) |
| `input` | The caller's input broke off |
| `cancelled` | The caller cancelled. For a graph within, also: the outer run stopped |
| `host` | A limit, a policy or an inability of the host or the runner |

If several arise at about the same time, any one of them can be the first. Before the first call, OG-016 applies.

**OG-038 [convention]** If the caller's input breaks off, the run stops (cause `input`). It never counts as closed. With `each`, the run at work first goes on to its end (OG-027) *(open 1)*.

**OG-039 [convention]** The caller can cancel at any time before the run has ended. Then no further call begins, and every open call is cancelled at once, at every level, also in graphs within. This is not the stop of OG-033: no call is left to end by itself. OG-053 says how long the run waits for them. A caller who goes away without a word has cancelled, unless the host keeps the run for them. Values that the caller has got stay given. If the run had already stopped, or all calls had ended in success, it MAY end as it would have without the cancelling.

**OG-055 [limit]** If the runner itself is ended from outside, there is no ending and no report. Then anything may have been done. No host repeats the run by itself.

**OG-040 [limit]** A run that ended is over. A new run starts from the beginning and makes all its calls again, also those that had completed. So if anything was done, or may have been done, no runner and no host repeats it by itself. The kind has no way to go on from the middle, and it undoes nothing.

## 10. Context and consent

**OG-041 [convention]** An edge grants nothing. That a node is connected gives its supplier no credential, no permission and no knowledge of the caller. Each call is an invocation of its own, with the context that the host or the caller gives for it. Context for one node reaches the call of that node and nothing else: no other node, no value, no report. This holds also for two nodes with the same supplier.

**OG-042 [configuration point]** The host supplies the context of each call, as for any call of that binding. A runner MAY also take it from the caller. If both have context for one call, the host decides which is used. Then the context of a run is an object with one member, `nodes`: an object whose member names are nodes, and whose values are the context for those calls. If the node's supplier is a graph, that value has the same form again. Any other form, also an object without `nodes`, and a name that is no node, is refused (cause `host`).

```json
{"nodes": {"pay": {"token": "t-1"}}}
```

**OG-043 [convention]** A run that ends in *context required* tells its caller two things. The first is the node whose call needs the context. If it is in a graph within, the nodes that lead to it are named too, from the outside in. The second is what the call said about the missing context, unchanged. A description that is too long can be shortened, and then says so. OG-042 says in which form a caller can give it.

**OG-044 [convention]** If a host needs a consent before it makes a call, for example before it starts a program or calls a service for the first time, only whom the host asks can give it, or a policy that the host accepts for them. The graph, a node, an earlier call and the runner cannot. A runner that is asked for consent on the way hands the question on, and does not answer it. If the answer is no, the call does not begin, and the run stops (cause `host`, with that node). A consent for a graph covers the calls within it only if they were named when it was asked for.

Note: an *approval* that is part of the work, such as `askApprover` in §4, is an ordinary operation. The rule above is about what the host itself allows.

## 11. What the host decides

**OG-045 [configuration point]** These are the host's. A document cannot ask for them, and none of them changes the calls, the values or the endings that this document states:

| The host decides | Bounds |
| --- | --- |
| How a call reaches its supplier, and where the runner itself works | The supplier's kind sees the same interaction |
| Which calls are open at the same time | OG-029 says the earliest moment. OG-032 says which of them can begin later, and what holds if the host cannot have enough of them open |
| Limits: time, also after a stop (OG-053), size, number of calls, levels | A limit ends a run with the cause `host`. It never shortens or skips something and calls it success. OG-032 says when a host with few calls needs a limit of time, and that one for a run that delivers is said beforehand |
| Suppliers, credentials, consent, who may call | §7.1, §10 |
| What it stores, shows and logs | OG-041. A host SHOULD be able to say for a run that was cut off which calls had begun and how each counts (OG-035) |
| Whether values are checked against the operations' schemas | A check can stop the run (cause `host`). It never changes a value |

## 12. What may differ between two runs

**OG-046 [convention]** Two runs with the same documents, input, context and suppliers, in which every supplier does the same with the same input, can differ only in these ways. An author who cannot accept one of them needs an edge or an operation that prevents it.

| Situation | What can differ |
| --- | --- |
| Values from different edges reach one node, or `$output` | Their order |
| One branch stops the run while another is at work | Whether calls on the other branch had begun, whether they are left to end, how they count, and whether their values still reach the caller. So also the ending: *refused* or *context required* if nothing else had begun, and otherwise *failed* (OG-035) |
| Several causes at about the same time | Which one is reported |
| A run does not end in success | The form of the report, and what it leaves out (OG-036) |
| A call that is known to give several values gives one, goes on, and then fails | Whether a call that takes several values had already acted on it. The same for a run of a graph with `each`: none, one or several payments *(open 1)*. Whether the caller still gets the value |
| The caller cancels, or a host's limit is reached | How far the run had come |
| A supplier ends in success without having taken a value, and does not say so | Whether that is noticed (OG-047) |
| One runner knows what a binding takes and gives, and another cannot tell (OG-051) | **Whether and when something is done.** If a call is known to give several values, and it gives one and then fails, the next call can have acted on it. A runner that does not know holds the value back, and makes no such call. A live stream that flows for the first runner stands still for the second, until a limit ends the run. Whether several values for a one-value binding are found before the first call (cause `several`), or the binding refuses the second (cause `call`), or acts on the first and drops the others without a word. Whether a value for an operation that uses no input counts as not taken. Which nodes are named before the start |
| The caller's input breaks off after a value that came straight to a node (OG-029) | If the binding is known to take at most one value or to use no input, its call has not begun, and nothing is done there, except in a graph with `each`: there the run at work goes on to its end (OG-027) *(open 1)*. In every other case the call can have acted on the value. **If it is not known what the binding takes, more can be done than if it is known** |
| A call gives a value that goes straight to the caller (OG-031), and then does not end in success | If the binding is known to give at most one value, the caller does not get it. If that is not known, the caller gets it. So the ending can differ too: *refused* or *context required*, or *failed* (OG-035) |
| A call ends in *context required*, and the supplier's kind permits a further invocation | Whether the host asks once more (OG-033), or the run stops there |
| It is known that a run ends, and nobody needs a value earlier (OG-031) | Whether the caller gets the values as they come, or all at the end |
| One runner knows before the first call what is missing, and another does not (OG-024) | Whether the run is refused, or runs as far as it comes. It can even succeed, if it never reaches the node that lacks something |
| The runners can act on different kinds, have different numbers of calls open, or judge differently whether these are enough | Whether a node has a supplier, and which. Whether the graph is refused, or stopped on the way (OG-032) |

## 13. Exclusions and limits

**OG-047 [limit]** A runner knows that a value was not taken only if something tells it. A supplier that takes the first of three values, ends in success and says nothing about the rest leaves a run that looks complete.

**OG-048 [limit]** A completed call counts as something that was done (OG-035), also one that only read or changed a value. So a missing sign-in that shows up later makes the run *fail*, even if nothing but a filter was called before. The report then says what is missing.

**OG-049 [limit]** An edge puts one call's success before another call only where the later call waits for it. In one run, a call begins after every call that leads to it has ended in success (OG-029) *(open 1)*, unless its binding is known to take several values. Such a call begins with the first value that reaches it. Then other calls that lead to it can still be at work, and so can the giver of that value, if its binding is known to give several (OG-031). All of them can still fail. And in no case do edges put effects in order. If a supplier reports success when it has only accepted the work, the effect of a later node can still come first.

Note: a feed gives invoices, and an operation that takes several values sends a message for each. The first message goes out while the feed is still at work. If the feed then fails, the message is sent all the same.

**OG-050 [exclusion]** These have no form here:

| Left out | Ground |
| --- | --- |
| Conditions, mappings, constants and results in the graph | They are operations, with a contract that can be read, tested and replaced |
| A second call without the author's word | Three reports and three pages of one report look the same to a runner. Only an author knows that each value stands alone *(open 1)* |
| Paths that lead back to a node | Each call would wait for the other to end |
| Going on after a failure, a second supplier, repeating, undoing | After a failure whose effect is not known, one more call can do the same thing twice |
| Naming a binding of an operation | Which supplier is used is the host's choice. A document that needs two different ones declares two dependencies |
| Labels on edges, several inputs or outputs for one node | An operation has one input and one output |
| Time limits in the graph | One graph would give different results on different machines |

## 14. Open question

**Question 1. When is a node called more than once?** Working answer: only where the author writes `each`. Otherwise several values for a binding that takes one are refused.

These rules depend on it: OG-010, OG-023, OG-025, OG-027, OG-029, OG-030, OG-032, OG-035, OG-036, OG-037, OG-038, OG-046, OG-049, OG-050. OG-032 and OG-035 only speak of graphs with `each`, so no sentence of theirs has a mark.

The question has two more parts: the runs of `each` begin before the feed has ended, and go strictly one after another. The working answer refuses. Allowing more later breaks no graph that works. Letting the runs of `each` go at the same time would need a word from the author, because a graph can rely on their order.

## 15. Security considerations (informative)

- **A graph is instructions from its author.** Whoever can change it can take the approval out. It protects against mistakes, not against its author. A host that must have a check makes it at the point where the effect happens.
- **Silence is not a yes.** Guard an effect with an operation that gives a value only for a clear yes, as `keepApproved` does. An operation that gives a value unless it finds a no lets a missing answer through.
- **Look at what else leads to the effect.** One more edge to `pay` goes around the approval. Tools can list every path from `$input` to a node.
- **`each`, and a payment that takes several values as they come,** can act on a value before the call that gave it has failed (OG-046). Put an operation in between that gives its values only when its input has closed.
- **Two branches into a graph with `each`** can pay twice, with success. If both filters let a refund of exactly 100 through, `pay` stops the run, but `payEach` makes two payments. Tools can point out where branches meet in front of an `each`.
- **A binding that nobody knows about** makes the graph wait (OG-051). No node acts on its values before its call has ended well. But nobody can say beforehand whether it takes all values that it gets, and whether it acts on the first and leaves the rest.
- **Values are disclosed.** A graph sends one supplier's answer to another. An operation in between can take out what the next one should not see.
- **Reports are disclosed.** A report names nodes and hands on what a supplier chose to say about its failure.

## 16. Carrying out a graph (informative)

Nothing in this document needs an invoker, a frame or an error code of the project. How a runner gives the endings of §9 and the report to its caller is its own matter: as frames, as a returned value, as an exception, or in a log that the caller can read. When the caller gets a value is not its own matter (OG-031).

[The execution pattern](execution-pattern.md) is one voluntary way to carry out a graph and to offer it, through the Operation Invoker and Binding Invoker interfaces. It says which frame stands for which ending, and what these interfaces cannot say today: what a binding takes and gives, which values a supplier took, that a graph within is to stop gently, and what was done, if the caller cancelled by ending the exchange. That is why the pattern does not call a graph within through these interfaces. In this pattern, whoever carries out the outer graph carries out the inner one too, or refuses beforehand.

In this pattern, a graph that somebody offers as a service, with suppliers of their own, is offered through an ordinary kind, for example one for HTTP. For a graph that uses it, it is then an ordinary call and no graph within: after a stop it is left to end or cancelled like any other (OG-033).

The cases in [cases/](cases/README.md) are informative. Where a case and this text differ, the text governs.
