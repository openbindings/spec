# Operation graph kind candidate

[openbindings.operation-graph.md](openbindings.operation-graph.md) is the unreleased
candidate for `openbindings.operation-graph@1`, a kind for operations that are made of other
operations of the same document. This page is informative and adds no requirements.

It replaces the earlier candidate of the same name, whose graphs had nodes with expressions and
schemas. In this one, every node is an ordinary operation and every edge carries values.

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
*(open 1)*. The failure report (OG-035 to OG-037, OG-042 and OG-043) is under review. The
candidate is not ready to publish before both are settled.

## Cases

[cases](cases/README.md) and [cases-2](cases-2/README.md) are plain JSON that any runner can
execute, and informative. The second folder is newer, and
eight of its cases take the place of those with the same name in the first. In both, `open: [1]` says
that an expected result rests on the undecided question. This repository has no runner for them. Its
check `scripts/verify-operation-graph-cases.mjs` only compares their graphs with the schema in the text.
