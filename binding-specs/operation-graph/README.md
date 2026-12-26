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

One question is not decided: when a node is called more than once.
[§14](openbindings.operation-graph.md#14-open-question) has the answer that the text works with
for now, and the rules that depend on it. In the rules, a sentence that rests on it ends with
*(open 1)*. The candidate is not ready to publish before it is decided.

## Cases

[cases](cases/README.md) and [cases-2](cases-2/README.md) are plain JSON that any runner can
execute, and informative. The second folder is newer, and
eight of its cases take the place of those with the same name in the first. In both, `open: [1]` says
that an expected result rests on the undecided question. This repository has no runner for them. Its
check `scripts/verify-operation-graph-cases.mjs` only compares their graphs with the schema in the text.

### What a case tests

A case tests the kind, unless it is named here. Another order of calls, another size of a queue or
another form of a report is no reason to fail one. A runner that refuses a run before its first call,
and says so, has not failed it either (OG-006). It has not shown that it can carry it out.

| Runs | What they test |
| --- | --- |
| In [places.json](cases-2/places.json): `one-place-and-two-branches` with one place, `one-place-and-a-longer-branch`, `one-place-and-two-that-read-the-caller` with the whole input there, `two-places-and-a-graph-that-has-stopped`, `one-place-and-three-levels`, `two-places-and-nothing-known`. In [repaired.json](cases-2/repaired.json) and [stop.json](cases/stop.json): the row of calls in `one-call-after-another`, `one-place-and-two-graphs-in-a-row`, `one-place-and-a-value-around-the-approver` with the whole input there, `one-place-and-nothing-known`. In [waiting.json](cases-2/waiting.json): `a-log-that-delivers`, `a-log-that-is-silent-at-first` | That a host with so few calls does not refuse. This is [the pattern's way of counting](execution-pattern.md#5-few-calls-at-the-same-time). How a run ends once it has begun is the kind's |
| `openAtMost` in any case | That the host keeps to its own number |
| In [waiting.json](cases-2/waiting.json): `a-graph-in-another-document`, the sign-ins in the run with both chosen | That the coordinator [keeps the documents apart](execution-pattern.md#1-who-does-what). Which supplier each graph has is the kind's |

No case tests the frames of the pattern. These cases test the kind, and need a runner that carries
out the graph within itself. The interfaces cannot say what they ask for, which is a gentle stop or
a report after a cancelling: `cancel-reaches-a-graph-within`, `cancel-reaches-a-payment-within`,
`cancel-after-two-payments`, `within-ends-well-after-a-stop`, `within-that-began-nothing`,
`check-fails-while-payEach-pays` and `a-graph-within-is-at-work-when-the-outer-one-stops`. That is why [the
pattern](execution-pattern.md#1-who-does-what) lets the coordinator carry out graphs within itself.
