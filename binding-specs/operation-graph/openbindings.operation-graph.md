# `openbindings.operation-graph` kind

**Status: unpublished candidate.** Sixth draft, 27 December 2026. This document defines the candidate kind `openbindings.operation-graph@1`. It changes in place until it is published, and until then the identifier names nothing that an implementation may claim. Implementations use private kind strings of their own. It replaces two earlier candidates of the same name, which had steps with expressions.

**Three questions are undecided:** how the values that reach a node are grouped into calls, and so when it is called more than once; what a graph takes and gives when it is the supplier of a node; and what happens to an inner graph when the run around it stops. This text takes a working answer to each, so that graphs can be carried out. A sentence that depends on one of them has the mark *(open 1)*, *(open 2)* or *(open 3)*. The rest is in [§14](#14-open-questions), with the other reading of the third question. The working answer to the third is new in this draft and not approved.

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
- [14. Open questions](#14-open-questions)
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

Rules from OG-051 on were added later. They stand where they belong, not at the end. A number that is no longer a rule stays, with one line that says where its content is. No number is used twice.

**OG-005 [convention]** These words are used in one sense only:

| Word | Meaning |
| --- | --- |
| **Document** | The OpenBindings interface document that holds the graph's binding |
| **Node** | A named place in a graph where one operation is called. Two nodes can name the same operation |
| **Edge** | A connection that carries values from one output to one input |
| **Supplier** | The binding through which a node's operation is called. It has a source, and the source's kind says what the binding means |
| **Call** | One invocation of a node's supplier, or several attempts that count as one (OG-033). It takes input values until its input closes, gives output values, and ends once |
| **Run** | One carrying out of a graph |
| **Caller** | Whoever asked for the run. For an inner graph, that is the run of the outer one |
| **Inner graph** | A graph that is the supplier of a node in another graph, the outer one (OG-019) |
| **Implementation** | Whatever carries out runs under this document. It can also be a program that a compiler made from one graph |
| **Host** | The environment and the policy that an implementation works for: which suppliers, credentials, limits and permissions there are |
| **Value** | One JSON value. An object or an array is one value, also `[]`. `null` is a value |
| **Input closes** | The caller has given its last value and says so. Whoever hands over all values at once says it by that. An input that breaks off has not closed |
| **Cancel** | To ask a supplier to end a call before its time, in the way that its kind has for that. If the kind has none, the call goes on. In both cases it counts as `mayHaveActed`, unless its end is known in time and says otherwise (OG-035, OG-053) |
| **Report** | What a run that did not end in success tells its caller beyond the ending (OG-036, OG-043). Its words and its form are open |
| **Fed by** | A node is fed by the node or the caller from which an edge leads to it |

**OG-006 [convention]** A run can be declined before its first call, for whatever reason. It then ends *refused* or *context required* (OG-034), and nothing was done. If it is not declined, its calls, its values and its ending are those that this document states. What has to be supported is not stated here.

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

**OG-008 [convention]** A source of this kind has no `data`. No artifact is involved. If the source has `data`, whatever is in it, the run is refused.

**OG-009 [convention]** A graph is read together with the `operations`, `bindings`, `sources` and `dependencies` of its document. An entry that is a native reference counts as the entry it leads to (OpenBindings §7.6). A graph needs the operations and dependencies that its nodes name, and the suppliers of its nodes with their sources. If a reference in one of these leads nowhere, or what it leads to cannot be had, the run is refused. An entry that the graph does not need changes nothing, except as OG-017 says for a binding that cannot be read.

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

**OG-056 [convention]** A node needs no edge that leads from it, and a graph needs no edge to `$output`. Then the output values of the node go nowhere, or the graph gives no value. **No call is left out because nothing uses its output.** The call can have an effect. It begins like any other, the run waits for its end, and if it goes wrong, the run stops (OG-033, OG-034).

Note: an edge from `$input` to `$output` is allowed too. It hands the caller's values back.

## 7. Before the first call

**OG-016 [convention]** The run is refused and **no call is made**, also none that would have been harmless, if one of these holds:

- The source or the graph breaks a rule of §5 or §6, or something that the graph needs cannot be had (OG-009).
- A node has no supplier (OG-017).
- A graph is within itself (OG-020), or several values can come to a binding that takes one (OG-023).
- Context that the caller gives for the run does not have the form of OG-042.

If several of them hold, the caller can be told any one.

What is wrong in an inner graph is not wrong in this one. It shows when the inner graph is called, because then its own run is refused. If it is known before the first call, OG-024 says what follows.

### 7.1 Suppliers

**OG-017 [configuration point]** Every node has exactly one supplier, and the host chooses it.

- **For an operation,** it is a binding of that operation in this document.
- **For a dependency,** it is the binding that the host chose for that dependency, in this document or in another one. If the dependency has `kinds`, the kind of the binding's source is one of them. Whether the binding carries out the operation that is meant, under whatever key, is for the host to judge. The operation's own bindings do not stand in for it. All nodes that name one dependency have the same supplier.

A graph cannot name a binding. `preference`, `deprecated` and the order of the bindings do not choose by themselves. A host's policy may follow them, and that is a choice of the host. If only one of an operation's bindings can be used, it counts as chosen, unless the host asks for a choice. A binding *can be used* if the implementation supports the kind of its source. A missing sign-in, a consent that was not given or a service that does not answer does not take it off this count. If a binding of the document cannot be read, and it is not known that it belongs to another operation, nothing counts as chosen by itself. If several can be used and nobody chose, there is no supplier. There is none either if what was chosen is no binding of this operation, or cannot be used. No other binding is taken in its place.

**OG-018 [convention]** A run has one graph, and one supplier for each of its nodes: those that the host has when the run begins. They stay the same to its end. With `each`, they are settled once, when the whole begins, and hold for all its runs. If one of them is replaced in the meantime, the run goes on with the old one, or it stops. No node gets another supplier on the way. Whoever asks for the graph again gets a run with what the host has by then.

**OG-054 [limit]** The program or the service behind a binding can change while the documents stay the same. OG-018 does not cover that. It does not cover the suppliers inside an inner graph either. They are settled when the run of that graph begins, unless the host has fixed them before.

### 7.2 Graphs within graphs

**OG-019 [convention]** A supplier can itself be a binding of this kind. For this graph, its call is a call like any other. The inner run follows this document on its own, and what happens in it is its own affair: this graph does not steer it, check it or answer for it. Whether that also holds after a stop is undecided *(open 3)*.

What a graph takes and gives as the supplier of a node is undecided *(open 2)*. For now, a binding of this kind takes several values in a call, and gives several, whatever its nodes give *(open 2)*. What reaches its `$output` therefore moves on as it comes (OG-031), also if the inner run fails later. What is held back inside it has not reached its `$output` yet. OG-023 looks inside instead *(open 2)*.

An inner run has to know that another graph asked for it, because OG-029 and OG-031 then hold more back *(open 2)*. If it cannot be told, and it is not known that this makes no difference, the outer run is declined before its first call *(open 2)*.

Note: a binding should mean the same whoever calls it. The open question is there to remove this difference.

**OG-020 [convention]** A graph is *within* another if it is the supplier of one of its nodes, or is within such a graph. **A graph that is within itself is refused, and so is one that has such a graph within it.** What counts is what the documents and the host's choices show when the run begins. Two graphs are the same if they are the same binding of the same document. An equal copy that the host holds apart is another document.

Note: this rule follows graphs into graphs on purpose. Without it, a payment in the circle could be made once at each level, until some limit ends the run. That a filter might end the circle by itself makes no difference.

**OG-021** No longer a rule. How many graphs can be inside one another is a limit of the host (OG-045). [The execution pattern](execution-pattern.md#2-before-the-first-call) shows one way to count them.

**OG-022 [limit]** A supplier can lead back to the same graph in a way that neither the documents nor this host's choices show, for example through a program, a service or the choices of another host. Nobody can see such a circle beforehand.

### 7.3 Several values for a binding that takes one

**OG-023 [convention]** The run is refused before its first call if an edge that can carry several values leads to a node whose binding takes at most one value in a call *(open 1)*. For now, that holds for this graph and for every graph within it *(open 2)*. What a binding takes and gives is known as OG-051 says. A binding that uses no input takes any number of values here. An edge *can carry several values* in these cases:

| The edge comes from | It can carry several values if |
| --- | --- |
| `$input` | In the graph that was asked for: never. In a graph within, one that can carry several values leads to its node, and the inner graph does not have `each` *(open 2)* |
| A node whose binding is known to give several values in a call that took at most one | Always |
| A node whose binding gives at most one value for each value it takes | An edge that can carry several leads to that node |
| A node whose supplier is a graph | An edge that can carry several leads to that graph's `$output`. If it has `each`, also if an edge that can carry several leads to the node *(open 2)* |
| Any other node, also one of which it is not known | Never |

Note: the rule finds graphs that cannot work, before anything has acted. It looks at one edge at a time. Two edges that each carry one value can still lead to one node, as they do to `pay` in §4. If two values then meet there, OG-030 applies.

**OG-051 [configuration point]** Three facts about a binding matter here: whether it takes at most one value in a call or several, whether it gives at most one, at most one for each value it takes, or several, and whether it uses its input at all. They come from what the binding's kind says about it, together with its source and its data. If they cannot be read there, the host can supply them for the binding. Otherwise they are not known. They are never guessed from names, from the operation's schemas or from an earlier call. What they are for a graph is undecided *(open 2)*.

A binding is known to give *several* values only if its kind says, with this source and this data, that this binding gives a series, for example the records of a stream. Nobody has to know how many there are, and it can turn out to be one or none. If one answer and a series are both possible, and only the answer decides, then it is **not known** what the binding gives. What the source's description declares decides here. That a supplier could also send something that is not declared does not make it unknown. The same holds for what it takes. Whether a call can still fail after a value need not be known.

**Where it is not known what a binding takes or gives, the run is not refused for that. Values wait** (OG-029, OG-031).

If a call gives a second value although its binding is known to give at most one, the run stops, and neither value moves on.

Note: waiting has a price. A live stream stands still at a binding about which nothing is known, and only a limit of the host ends the run. What waits also needs room. Whoever supplies the facts gets the live flow.

Note: waiting does not replace every fact. If it is not known that a binding takes at most one value, several values are found only when the binding refuses the second, or not at all. OG-046 lists the differences.

### 7.4 What is known to be missing

**OG-024 [convention]** If it is known before the first call that a call of this graph will not be possible, no call is made. That is so for a sign-in or other context that is missing, for a consent that was not given, for a supplier that the host will not call, and for a limit or a lack of room that is certain to be reached. It makes no difference which kind of binding realizes the call, or whether the reason lies in an inner graph.

The run ends in *context required* (OG-034) if context is missing and nothing else is known that stands in the way. Otherwise it is *refused*. What was not known beforehand stops the run when it shows.

Note: without this, a graph could make a payment although it is known that the next node still needs a sign-in. How much is known depends on who looks and how. So one implementation can refuse a run that another begins (OG-046).

Note: this has a price. Before the first call, nobody can know which nodes a run will reach. In §4, a refund of 50 never reaches the approver. If the sign-in for the approver is missing and that is known, the refund is still not paid.

## 8. A run

### 8.1 How often a node is called

**OG-025 [convention]** In one run, a node is called at most once *(open 1)*. All values that reach it go into that one call *(open 1)*. Two nodes that name the same operation are two calls.

**OG-026 [convention]** **No value, no call.** A node that another node feeds is called only if at least one value reaches it. A node that only the caller feeds is called in every run, also when the caller gives no value. Its call then gets no value either, as if the caller had called that operation directly.

Note: a filter that lets nothing through therefore stops everything that only it feeds. That is no failure.

**OG-027 [convention]** With `each`, there is one run for each value that the caller gives, in the order in which they come *(open 1)*. In each run, `$input` carries that one value and then ends. A run begins when its value has come and the run before it has ended in success *(open 1)*. It does not wait for the caller's input to close *(open 1)*. If a run ends in any other way, no further run begins, and the whole stops for the same reason. If the caller's input breaks off, the run that is at work goes on to its end, and then the whole stops for that (OG-038) *(open 1)*. The calls of all runs count together, for the ending (OG-035) and for the report. If the caller gives no value, there is no run, and the whole ends in success without a value.

Note: this is how an author writes a second call. For one payment for each of several refunds, an operation `payEach` is bound to a graph with `each` that calls `pay`, and the outer graph calls `payEach`. A payment can then be made while the feed of refunds is still open, and stays made if the feed fails afterwards. An author who does not want that puts an operation in between that gives its values only after its input has closed.

### 8.2 When a call begins, and what it gets

**OG-028 [convention]** An edge *ends* when no further value can come along it:

| The edge comes from | It ends when |
| --- | --- |
| `$input` | The caller's input has closed |
| A node | The node's call has ended in success and every edge to the node has ended. Or every edge to the node has ended and the node is not called (OG-026) |

An edge from a call that ended in any other way does not end. The run stops (OG-033).

**OG-029 [convention]** How early a call can begin depends on what is known about the binding (OG-051):

| The binding takes | The call begins not before | It gets |
| --- | --- | --- |
| At most one value | Every edge to the node has ended, and OG-026 says that it is called | The one value that came, or none. Then its input closes |
| Nothing: the kind says that the binding uses no input | The same | No value. Its input closes at once |
| Several values | The first value has reached the node. If only the caller feeds it, the run has begun | Each value as it comes. Its input closes when every edge to the node has ended |
| It is not known | Every edge to the node has ended, and OG-026 says that it is called | What has come (OG-025) *(open 1)*. Then its input closes |
| It is not known, and the caller's values come to the node *straight* | The run has begun | Each value as it comes. Its input closes when `$input` has ended |

The caller's values come to a node **straight** if only `$input` leads to it, in the graph that was asked for. In a graph within, they do if only `$input` leads to it there, and they come straight to the node that this graph carries out *(open 2)*.

So within one run, an operation starts on the word of a call that has not ended well only if two things are known: it takes several values, and that call gives several. A run of a graph with `each` can start on such a word too (OG-027) *(open 1)*.

Note: the last row is what the caller would get by calling that operation directly. No other call stands before it. So a conversation with one operation also works through graphs that only pass it on *(open 2)*.

**OG-052 [convention]** A value counts as *not taken* only if it is known that the call did not accept it, although its binding uses input. So these count as taken:

- A value that the call accepted, also if the binding's own data, such as a transform, hands on only a part of it or nothing. That is what the author of the binding wanted.
- Every value that reaches a node whose binding uses no input, however many there are.

What a program or a service does with a value that the call accepted does not count here, and nothing is concluded from it.

**OG-030 [convention]** If a second value reaches a node whose binding is known to take at most one, and does use its input, the run stops. The node is not called *(open 1)*.

**OG-031 [convention]** Values move like this:

- Every edge from a node carries every value that the node's call gives. Every edge from `$input` carries every value that the caller gives.
- If a binding is known to give several values in a call, each value moves on as it comes, and does not wait for the end of the call. That includes a binding that is known to take several and to give one for each.
- In every other case, also if it is not known, a value is **held back**: it moves on when the call that gave it has ended in success. If the call ends in any other way, the value reaches no other node.
- The caller does not wait for a missing fact. If it is not known what a binding gives, its value still moves as it comes along an edge that goes *straight* to the caller. That is an edge to `$output` in the graph that was asked for. In a graph within, it is an edge to `$output` if every edge from the node that this graph carries out goes straight to the caller *(open 2)*. Along every other edge, the value is held back. Otherwise the outer graph could act on it *(open 2)*.
- Values keep their order along an edge, those of a call and those of the caller. Values that come along different edges have no order among each other, even if one was given earlier.
- A value arrives exactly as it was given: the same members, the same text, numbers of the same decimal value. If that is not possible, the run stops.
- What reaches `$output` goes to the caller as it comes. A value that the caller has got stays given, whatever happens later.
- The values for the caller MAY also be handed over together at the end, if it is known before the first call that the run ends by itself, and nobody waits for one of them earlier. Those that had reached `$output` are handed over then too if the run does not end in success.
- If it is known that a value on an edge was lost, the run does not end in success. A value that a node gives, and that no edge takes on, is not lost.

Note: an operation that brings two branches together must be able to tell its values apart by what is in them.

**OG-032 [convention]** How calls, waiting and room are arranged is open. In every arrangement, these hold:

- A value reaches every place to which its edges lead, or the run does not end in success. Lack of time or room never looks like a success with fewer values.
- A value that is not held back (OG-031) can be used while whoever gave it is still at work, a call or the caller. It does not wait for the end of that. If an arrangement cannot do this, the run does not end in success.

Waiting can delay a run, and a limit of the host can end it. Neither changes a value or the order along an edge.

### 8.3 Calls that go wrong

**OG-033 [convention]** The run **stops** when a call of this graph ends otherwise than in success, or when the run cannot go on for another reason that this document gives. From then on:

- No further call of this graph begins, on any branch.
- A call whose input has closed, or that takes no more input, SHOULD be left to end by itself (OG-053). Every other open call is cancelled.
- **Stopping never closes the input of an open call.** For many operations, a closed input means: now act.
- No call is made again, not even if the supplier's author says that a repetition does no harm, and no other supplier is called in its place. Two things are no repetition:
  - going on to wait for a call that is still open, for example after a restart of the host
  - before the stop, a further attempt with another sign-in and the same values, after one that gave no value and ended in *context required*. This MAY be done only if the supplier's kind says that what was refused was not carried out, and permits a further invocation, and only under all conditions of that kind. Each attempt has a sign-in that this call has not used yet. If the supplier's kind names no number, there is one further attempt at most. For the graph, the attempts are one call, which ends as the last of them does.

What a called operation does within its call is its own affair, whatever binding realizes it. If a step must wait for the success of another, an edge has to say so.

**That these points treat an inner graph like any other call is a working answer and not approved** *(open 3)*. The other reading: an inner graph is told to stop too, whether or not its input has closed. It then begins no further call, and these points hold for its own open calls ([question 3](#14-open-questions)).

The run also stops if it becomes known that a value was not taken: a value reaches a node after its call has ended or has said that it takes no more input, or the kind or the supplier says so. If that call ended in success, it still counts as `completed`. OG-052 says what counts as taken.

Note: under the working answer, an inner graph is such an operation too *(open 3)*. `check` runs beside `settleRefund`, a graph that pays and then notifies. `check` fails while the payment is at work. The run stops, and `settleRefund` still notifies, as it would behind an HTTP service. If its input were still open, it would be cancelled as a whole, also in the middle of the payment. Nothing is paid without the check if an edge leads from `check` to `settleRefund`.

**OG-053 [configuration point]** After a stop, the run ends when its open calls have ended. A host can end it earlier. Calls that are still open then are cancelled and count as `mayHaveActed`. A value that has not reached the caller when the run stops, or that a call gives later, MAY still reach them. It begins nothing.

Note: leaving calls to end has a price. A live log never ends, so only the host ends the run. An inner graph with a long list goes on with it *(open 3)*. A person who was asked for an approval is still asked, although the answer changes nothing any more.

## 9. How a run ends

**OG-034 [convention]** A run ends in exactly one of these ways:

| Ending | When | What the caller can rely on |
| --- | --- | --- |
| **Success** | Every edge has ended and every call has ended in success, also calls whose values go nowhere | The caller has all values. There may be none |
| **Refused** | The run was declined or stopped, and nothing was done (OG-035) | Nothing was done |
| **Context required** | As *refused*, and the reason is a call that ended, or would end, in *context required* | Nothing was done. With the context that is described, a new run can go on |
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

**OG-036 [convention]** The caller of a run that ended *refused*, *failed* or *cancelled* can learn, besides the ending:

- what stopped the run, and at which node, if one was concerned. If it was a call: what that call ended with, unchanged
- for each node that was called: whether its calls completed, had no effect or may have acted (OG-035)
- with `each`: how many calls of all the runs count as each of these, and how many runs ended in success *(open 1)*.

**Where it is not known whether something was done, that is said. It is never reported as nothing.** If something is left out, that is said too, and the ending is never left out. The words and the form are open.

For a cancelled run, this holds where somebody can still be told.

What the run itself says holds no input value and no credential. What a call ended with was written by its supplier and can hold one. A host can withhold it.

For example, stock was reserved, and then the answer of a payment was lost. The caller learns that the call of `pay` ended the run and failed, that the call of `reserve` completed, and that the call of `pay` may have acted.

**OG-037** No longer a rule. OG-036 says what the caller learns about the reason. [The execution pattern](execution-pattern.md#8-what-a-report-says) has a list of reasons, with a word for each.

**OG-038 [convention]** If the caller's input breaks off, the run stops. It never counts as closed. With `each`, the run at work first goes on to its end (OG-027) *(open 1)*.

**OG-039 [convention]** The caller can cancel at any time before the run has ended. Then no further call begins, and every open call is cancelled at once. This is not the stop of OG-033: no call is left to end by itself. Cancelling never closes an input either. The run ends when these calls have ended, or earlier if the host ends it (OG-053). Values that the caller has got stay given. If the run had already stopped, or all calls had ended in success, it MAY end as it would have without the cancelling. Whether a caller who goes away without a word has cancelled is for the host to decide.

Note: whoever cancels the call of an inner graph is the caller of its run. So its open calls are cancelled at once too.

**OG-055 [limit]** If whatever carries out the run is itself ended from outside, there is no ending and no report. Then anything may have been done, and the run is not repeated by itself.

**OG-040 [limit]** A run that ended is over. A new run starts from the beginning and makes all its calls again, also those that had completed. So if anything was done, or may have been done, the run is not repeated by itself. Asking for a graph again is always a new run, and never a further attempt of the same call (OG-033). The kind has no way to go on from the middle, and it undoes nothing.

## 10. Context and consent

**OG-041 [convention]** An edge grants nothing, and nothing in a graph is a consent. That a node is connected gives its supplier no credential, no permission and no knowledge of the caller. Each call is an invocation of its own, with the context that the host or the caller gives for it. Context for one node reaches the call of that node and nothing else: no other node, no value, no report. This holds also for two nodes with the same supplier.

**OG-042 [configuration point]** The host supplies the context of each call, as for any call of that binding. It MAY also be taken from the caller. If both have context for one call, the host decides which is used. Context from the caller is an object with one member, `nodes`: an object whose member names are nodes of this graph, and whose values are the context for those calls, each in the form that its supplier's kind gives. For an inner graph, that is this form again. Any other form, also an object without `nodes`, and a name that is no node, is refused. This run is refused only for its own form and names. What is given for an inner graph is judged by that graph's run. OG-024 holds if it is known before.

```json
{"nodes": {"pay": {"token": "t-1"}}}
```

**OG-043 [convention]** A run that ends in *context required* tells its caller two things: the node whose call needs the context, and what that call said about it, unchanged. If the call was an inner graph, what it said names its own node in the same way. If something is left out, that is said (OG-036). OG-042 says in which form a caller can give the context.

**OG-044** No longer a rule. Whether a call needs a consent, who can give it, how they are asked and what a consent covers is for the host to decide (OG-045). Nothing in a graph is a consent (OG-041). [The execution pattern](execution-pattern.md#2-before-the-first-call) shows one way to ask.

## 11. What the host decides

**OG-045 [configuration point]** These are the host's. A document cannot ask for them, and none of them changes the calls, the values or the endings that this document states:

| The host decides | What holds for every choice |
| --- | --- |
| How a call reaches its supplier, and where the run itself is carried out | The supplier's kind sees the same interaction |
| Which calls are open at the same time, and what waits | OG-029 and OG-032 |
| Limits: time, also after a stop, size, room, number of calls, how many graphs can be inside one another | A limit declines a run or stops it. It never shortens or skips something and calls it success |
| Suppliers, credentials, consent, who may call, and whether a lost connection counts as cancelling | §7.1, §10, OG-039 |
| What it stores, shows and logs | OG-041 |
| Whether values are checked against the operations' schemas | A check can stop the run. It never changes a value |

## 12. What may differ between two runs

**OG-046 [convention]** Two runs with the same documents, input, context and suppliers, in which every supplier does the same with the same input, can differ only in these ways. An author who cannot accept one of them needs an edge or an operation that prevents it.

| Situation | What can differ |
| --- | --- |
| Values from different edges reach one node, or `$output` | Their order |
| One branch stops the run while another is at work | Whether calls on the other branch had begun, whether they are left to end, how they count, and whether their values still reach the caller. So also the ending: *refused* or *context required* if nothing else had begun, and otherwise *failed* (OG-035) |
| A call is cancelled, or cut off after a stop | How far the operation behind it had come, whatever binding realizes it. Whether its supplier still says that nothing was done. So also how the call counts, and the ending (OG-035) |
| Several reasons to stop at about the same time | Which one is told |
| A run does not end in success | The words and the form of the report, and what it leaves out (OG-036) |
| A call that is known to give several values gives one, goes on, and then fails | Whether a call that takes several values had already acted on it. The same for a run of a graph with `each`: none, one or several payments *(open 1)*. Whether the caller still gets the value |
| The caller cancels, or a limit of the host is reached | How far the run had come |
| A supplier ends in success without having taken a value, and does not say so | Whether that is noticed (OG-047) |
| For one implementation it is known what a binding takes and gives, and for another it is not (OG-051) | **Whether and when something is done.** If a call is known to give several values, and it gives one and then fails, the next call can have acted on it. If that is not known, the value is held back, and there is no such call. A live stream that flows in the first case stands still in the second, until a limit ends the run. Whether several values for a one-value binding are found before the first call, or the binding refuses the second, or acts on the first and drops the others without a word. Whether a value for an operation that uses no input counts as not taken |
| The caller's input breaks off after a value that came straight to a node (OG-029) | If the binding is known to take at most one value or to use no input, its call has not begun, and nothing is done there, except in a graph with `each`: there the run at work goes on to its end (OG-027) *(open 1)*. In every other case the call can have acted on the value. **If it is not known what the binding takes, more can be done than if it is known** |
| A call gives a value that goes straight to the caller (OG-031), and then does not end in success | If the binding is known to give at most one value, the caller does not get it. If that is not known, the caller gets it. So the ending can differ too: *refused* or *context required*, or *failed* (OG-035) |
| A call ends in *context required*, and the supplier's kind permits a further invocation | Whether there is a further attempt (OG-033), or the run stops there |
| It is known that a run ends, and nobody waits for a value earlier (OG-031) | Whether the caller gets the values as they come, or all at the end |
| Something is missing or wrong behind a node, and one implementation knows it before the first call and another does not (OG-024). For example, a sign-in is missing, or an inner graph is not valid | Whether the run is refused, or runs as far as it comes. It can even succeed, if it never reaches that node |
| Two implementations can use different kinds, or have different room | Whether a node has a supplier, and which. Whether the run is declined, or stops on the way (OG-032) |

## 13. Exclusions and limits

**OG-047 [limit]** That a value was not taken is known only if something tells it. A supplier that takes the first of three values, ends in success and says nothing about the rest leaves a run that looks complete.

**OG-048 [limit]** A completed call counts as something that was done (OG-035), also one that only read or changed a value. So a missing sign-in that shows up later makes the run *fail*, even if nothing but a filter was called before. The report then says what is missing.

**OG-049 [limit]** An edge puts one call's success before another call only where the later call waits for it. In one run, a call begins after every call that leads to it has ended in success (OG-029) *(open 1)*, unless its binding is known to take several values. Such a call begins with the first value that reaches it. Then other calls that lead to it can still be at work, and so can the giver of that value, if its binding is known to give several (OG-031). All of them can still fail. And in no case do edges put effects in order. If a supplier reports success when it has only accepted the work, the effect of a later node can still come first.

Note: a feed gives invoices, and an operation that takes several values sends a message for each. The first message goes out while the feed is still at work. If the feed then fails, the message is sent all the same.

**OG-050 [exclusion]** These have no form here:

| Left out | Ground |
| --- | --- |
| Conditions, mappings, constants and results in the graph | They are operations, with a contract that can be read, tested and replaced |
| A second call without the author's word | Three reports and three pages of one report look the same from outside. Only an author knows that each value stands alone *(open 1)* |
| Paths that lead back to a node | Each call would wait for the other to end |
| Going on after a failure, a second supplier, repeating, undoing | After a failure whose effect is not known, one more call can do the same thing twice |
| Naming a binding of an operation | Which supplier is used is the host's choice. A document that needs two different ones declares two dependencies |
| Labels on edges, several inputs or outputs for one node | An operation has one input and one output |
| Time limits in the graph | One graph would give different results on different machines |

## 14. Open questions

**Question 1. How are the values that reach a node grouped into calls, and so when is it called more than once?** Working answer: only where the author writes `each`, with one value in each run. Otherwise all values of a run go into one call, and several values for a binding that takes one are refused.

These rules depend on it: OG-010, OG-023, OG-025, OG-027, OG-029, OG-030, OG-035, OG-036, OG-038, OG-046, OG-049, OG-050. OG-035 only speaks of graphs with `each`, so no sentence of it has a mark.

The question has two more parts: the runs of `each` begin before the feed has ended, and go strictly one after another. The working answer refuses. Allowing more breaks no graph that works. Once this kind is published, it still needs another identifier ([PB-03](../PROJECT-POLICY.md#pb-03-published-meaning-and-revisions)), because a refusal is part of what was published. Whether PB-03 should allow some additions is itself an open question, and the rule holds until that is decided. Letting the runs of `each` go at the same time would need a word from the author, because a graph can rely on their order.

**Question 2. What does a graph take and give as the supplier of a node?** Working answer: several values, both ways. The rules on several values and on what comes or goes *straight* then look into inner graphs, and at who asked for a graph.

These rules depend on it: OG-019, OG-023, OG-029, OG-031, OG-051. In nothing else does a graph behave differently because another graph called it, and the aim is that it never does.

**Question 3. What happens to an inner graph when the run around it stops?** Working answer: what happens to any other call. If its input has closed, it SHOULD be left to end with all its steps, and otherwise it is cancelled as a whole.

The other reading is the one that this text had up to commit `f95291b8`: an inner graph is told to stop, whether or not its input has closed, begins no further call, and leaves its own open calls to end or cancels them by the points of OG-033. Until this question is decided, that reading is the one in force, and `ob` follows it.

These rules depend on it: OG-019, OG-033, OG-053.

## 15. Security considerations (informative)

- **A graph is instructions from its author.** Whoever can change it can take the approval out. It protects against mistakes, not against its author. A host that must have a check makes it at the point where the effect happens.
- **Silence is not a yes.** Guard an effect with an operation that gives a value only for a clear yes, as `keepApproved` does. An operation that gives a value unless it finds a no lets a missing answer through.
- **An approval is not a consent.** `askApprover` in §4 is an ordinary operation and part of the work. What the host itself allows is another matter (OG-045).
- **A yes to a graph can be a yes to everything behind it.** A graph can lead to programs and services that nobody named when the yes was given. A host that asks a person can name them, or say that it did not look.
- **Look at what else leads to the effect.** One more edge to `pay` goes around the approval. Tools can list every path from `$input` to a node.
- **A failure on one branch is no brake for another.** What is at work behind a node can go on after the run has stopped, also through all steps of an inner graph (OG-033) *(open 3)*. If an effect depends on a check, draw an edge from the check to it.
- **A circle that nobody can see** (OG-022) ends only at a limit of the host. A host that makes such calls possible needs one.
- **`each`, and a payment that takes several values as they come,** can act on a value before the call that gave it has failed (OG-046). Put an operation in between that gives its values only when its input has closed.
- **Two branches into a graph with `each`** can pay twice, with success. If both filters let a refund of exactly 100 through, `pay` stops the run, but `payEach` makes two payments. Tools can point out where branches meet in front of an `each`.
- **A binding that nobody knows about** makes the graph wait (OG-051). No node acts on its values before its call has ended well. But nobody can say beforehand whether it takes all values that it gets, and whether it acts on the first and leaves the rest.
- **Values are disclosed.** A graph sends one supplier's answer to another. An operation in between can take out what the next one should not see.
- **Reports are disclosed.** A report names nodes and hands on what a supplier chose to say about its failure.

## 16. Carrying out a graph (informative)

Nothing in this document needs an invoker, a frame or an error code of the project. How an implementation gives the endings of §9 and the report to its caller is its own matter: as frames, as a returned value, as an exception, or in a log that the caller can read. When the caller gets a value is not its own matter (OG-031).

[The execution pattern](execution-pattern.md) is one voluntary way to carry out a graph and to offer it, through the Operation Invoker and Binding Invoker interfaces. It says which frame stands for which ending, how calls can share little room, what a report can say, and what these interfaces cannot say today: what a binding takes and gives, which values a supplier took, and what was done, if the caller cancelled by ending the exchange.

An inner graph can be called through these interfaces like any other binding. The same program can also carry out both graphs, and then it can look at more before the first call. The meaning is the same in both, if the inner run knows that a graph asked for it, or if that makes no difference (OG-019) *(open 2)*. These interfaces cannot say it.

The cases in [cases/](cases/README.md) are informative. Where a case and this text differ, the text governs.
