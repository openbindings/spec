# OpenAPI 3.2 kind candidate

[openbindings.openapi-3.2.md](openbindings.openapi-3.2.md) is the unreleased
candidate for `openbindings.openapi-3.2@1`. This page is informative and adds no
requirements.

The candidate incorporates the [OpenAPI 3.1 kind document](../openapi-3.1/openbindings.openapi-3.1.md)
at a fixed revision. It states the differences needed to use OAS 3.2.1 descriptions.
The candidate's sections are unqualified in the table below.

## Publication completeness

| [PB-02](../PROJECT-POLICY.md#pb-02-publication-completeness) item | Where the candidate answers it |
| --- | --- |
| 1. Artifact, representations and editions | §1, §2, OA32-007 and OA32-008, and the 3.1 document's §3 and §5.2 |
| 2. Address interpretation and acquisition | OA32-009 and OA32-010, and the 3.1 document's §5.3 |
| 3. Source data and its presence or absence | OA32-007 and the 3.1 document's §5.1 |
| 4. Composition and bases | OA32-009 to OA32-011, and the 3.1 document's §5.1 and §5.4 |
| 5. Target and binding data | §4.2 and §4.3, and the 3.1 document's §6 |
| 6. Interaction, cardinality and lifecycle | §4.6, §4.9 and the 3.1 document's §7 and §9.8 |
| 7. Value correspondence, success, failure and runtime choices | §4.3 to §4.6, §4.9 and the 3.1 document's §8 to §11 |

The 3.1 document's §12 applies as changed in §4.6. Its security considerations
and project interface material also apply, subject to the stated differences.
§5 lists the rules and their grounds, and §4.10 separates the OAS, HTML and kind
grounds of the event stream rules. The [delta corpus](conformance/README.md)
exercises the differences and several ordinary exchanges.
