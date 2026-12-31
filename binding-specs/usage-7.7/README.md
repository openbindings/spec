# Usage 7.7 kind candidate

[openbindings.usage-7.7.md](openbindings.usage-7.7.md) is the unreleased
candidate for `openbindings.usage-7.7@1`, a kind for command-line tools described by a
[Usage](https://usage.jdx.dev) file. This page is informative and adds no requirements.

## Publication completeness

| [PB-02](../PROJECT-POLICY.md#pb-02-publication-completeness) item | Where the candidate answers it |
| --- | --- |
| 1. Artifact, representations and editions | §3, §5.2, §5.3 |
| 2. Address interpretation and acquisition | §5.1. No address is accepted, which is open (§12.1) |
| 3. Source data and its presence or absence | §5.1 |
| 4. Composition and bases | §5.2, §5.4. A file is one document, and an `include` is refused, which is open (§12.1) |
| 5. Target and binding data | §6 |
| 6. Interaction, cardinality and lifecycle | §7, §10.2 |
| 7. Value correspondence, success, failure and runtime choices | §8, §9, §10, §11 |

Value adaptation, the JSONata evaluation boundary among it, is §8. Exclusions and limits are §12 and
security considerations §13. A [page of its own](realization.md) describes, informatively, how the
kind is realized through processes and through the project's binding invoker and kind descriptor.
§15 lists every rule with its label. The informative [conformance corpus](conformance/README.md)
sits beside the document.

## Open before publication

The candidate is not ready to publish. US77-090 lists what it leaves out without a reason that
PB-02 allows ([§12.1](openbindings.usage-7.7.md#121-what-is-left-out)): the Usage pages settle those
features, or binding data could state them, so each has to be admitted or given a reason. Admitting
one later than publication would need another identifier
([PB-03](../PROJECT-POLICY.md#pb-03-published-meaning-and-revisions)). All of them are
refused, so admitting one before publication changes the meaning of no binding that works.

A flag with a long spelling and an optional value accepts explicit text.
Short-only optional values remain under separate review. Giving the flag without a value remains open.

## Relation to the OpenAPI kinds

The rules for JSONata are those of the
[OpenAPI 3.1 kind document](../openapi-3.1/openbindings.openapi-3.1.md) at a fixed revision (§8.5).
Nothing else of that document is part of this one. Where both kinds answer the same question, they
use the same words: `input`, `output` and `failure`, a member map with `{"const": ...}`, `$status`,
and the classes of a refusal.
