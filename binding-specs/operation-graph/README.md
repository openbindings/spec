# Operation graph kind candidate

[openbindings.operation-graph.md](openbindings.operation-graph.md) is the unreleased
candidate for `openbindings.operation-graph@1`, a kind for operations that are made of other
operations of the same document. This page is informative and adds no requirements.

It replaces the earlier candidate of the same name, whose graphs had nodes with expressions and
schemas. In this one, every node is an ordinary operation and every edge carries values.

Two documents, with two purposes:

| Document | What it is |
| --- | --- |
| [openbindings.operation-graph.md](openbindings.operation-graph.md) | The kind: what a graph means, what may differ, and what nobody can rely on. It can be carried out without any interface of this project |
| [execution-pattern.md](execution-pattern.md) | A proposal, informative: one voluntary way to carry out graphs through the project's invocation interfaces |

How much runs at once, what is held in memory, limits, credentials and consent are the host's.

A graph can be the supplier of a node in another graph. Then its call is a call like any other: the
outer graph does not steer, check or report what happens in it. One rule looks further on purpose: a
graph that is within itself is refused (OG-020). Until the second open question is decided, OG-023
does so too, and an inner graph has to know that a graph asked for it (OG-019). Whether an inner
graph is also told to stop when the outer run stops is the third (OG-033).

## Publication completeness

| [PB-02](../PROJECT-POLICY.md#pb-02-publication-completeness) item | Where the candidate answers it |
| --- | --- |
| 1. Artifact, representations and editions | §5. No artifact is involved |
| 2. Address interpretation and acquisition | §5, §7.1. The operations are named by their keys in the document |
| 3. Source data and its presence or absence | §5. A source has none |
| 4. Composition and bases | §5, §7.2 |
| 5. Target and binding data | §6 |
| 6. Interaction, cardinality and lifecycle | §8 |
| 7. Value correspondence, success, failure and runtime choices | §8, §9, §10, §11 |

A value reaches the next operation unchanged, so the kind has no transform expressions. Exclusions
and limits are §13, security considerations §15.

## Open before publication

Three questions are not decided: how the values that reach a node are grouped into calls, and so
when it is called more than once; what a graph takes and gives when it is the supplier of a node;
and what happens to an inner graph when the run around it stops.
[§14](openbindings.operation-graph.md#14-open-questions) has the answers that the text works with
for now, and the rules that depend on them. In the rules, a sentence that rests on one of them has
the mark *(open 1)*, *(open 2)* or *(open 3)*. The candidate is not ready to publish before they are decided.

## Cases

[cases](cases/README.md) and [cases-2](cases-2/README.md) are plain JSON that any runner can
execute, and informative. The second folder is newer, and
eight of its cases take the place of those with the same name in the first. In both, `open: [1]` says
that an expected result rests on the first open question. Results that rest on the second or the third have no mark. This repository has no runner for them. Its
check `scripts/verify-operation-graph-cases.mjs` only compares their graphs with the schema in the text.

### What a case tests

A case tests the kind, unless the case or the run has `"tests": "pattern"`. Such a run shows
[the execution pattern](execution-pattern.md), or a host that works like it. A runner that works in
another way can give another result there. It is right if that result keeps the rules: a limit or
too little room ends the run or declines it, and never looks like success. In a marked run, a call
that OG-029 or OG-031 forbids, or a success with values missing, is still a mistake.

Another order of calls, another size of a queue or another form of a report is no reason to fail any
case. A runner that refuses a run before its first call, and says so, has not failed it either
(OG-006). It has not shown that it can carry it out.

| What is marked | What it shows |
| --- | --- |
| All of [places.json](cases-2/places.json). In [repaired.json](cases-2/repaired.json) and [stop.json](cases/stop.json), the runs with `callsAtOnce` | How few calls at the same time are enough, and that the host sees it before the first call ([how to count](execution-pattern.md#5-few-calls-at-the-same-time)) |
| In [waiting.json](cases-2/waiting.json): the marked runs with `waitLimit`. All of [readers.json](cases-2/readers.json) | That a host limits what waits, and not a run that delivers ([waiting](execution-pattern.md#4-slow-readers-and-waiting)) |
| `more-than-the-host-holds` in [stop.json](cases/stop.json) | That a host with little room lets the giver wait |
| `too-many-levels` in [nesting.json](cases/nesting.json) | How levels are counted, and which node is named |
| `choice-for-an-inner-node` in [suppliers.json](cases/suppliers.json) | How a host lets somebody choose for a node in an inner graph |

Some members show the pattern in every case: the words of `cause` in a report, `askedAgain`, `named`
and `openAtMost`. A runner without them leaves them out of the comparison.

If only one binding of an operation can be used and `choices` names none, the host counts it as
chosen (OG-017).

No case tests the frames of the pattern. A runner can carry out an inner graph itself or have it
carried out by another program. Three cases need an inner run that
knows that a graph asked for it, which the project's interfaces cannot say (OG-019):
`not-known-in-a-graph-within`, `not-known-within-behind-a-feed-that-fails` and
`within-that-began-nothing`. A runner that cannot tell it refuses them before the first call. Every
other case can be played with both.
