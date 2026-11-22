# OpenAPI 3.1 kind candidate

[openbindings.openapi-3.1.md](openbindings.openapi-3.1.md) is the unreleased
candidate for `openbindings.openapi-3.1@1`. This page is informative and adds no
requirements.

## Publication completeness

| [PB-02](../PROJECT-POLICY.md#pb-02-publication-completeness) item | Where the candidate answers it |
| --- | --- |
| 1. Artifact, representations and editions | §1, §3, §5.2 |
| 2. Address interpretation and acquisition | §5.3 |
| 3. Source data and its presence or absence | §5.1 |
| 4. Composition and bases | §5.1, §5.4 |
| 5. Target and binding data | §6 |
| 6. Interaction, cardinality and lifecycle | §7, §9.8 |
| 7. Value correspondence, success, failure and runtime choices | §8, §9, §10, §11 |

Value adaptation, the JSONata evaluation boundary among it, is §8. Exclusions and limits
are §12 and security considerations §13. §14 describes, informatively, how the kind is
realized through the project's binding invoker and kind descriptor, and which targets a
source offers. §15 lists every rule with its label. The informative
[conformance corpus](conformance/README.md) sits beside the document.
