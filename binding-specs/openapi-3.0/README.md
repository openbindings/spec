# OpenAPI 3.0 kind candidate

[openbindings.openapi-3.0.md](openbindings.openapi-3.0.md) is the unreleased
candidate for `openbindings.openapi-3.0@1`. This page is informative and adds no
requirements.

The candidate incorporates the [OpenAPI 3.1 kind document](../openapi-3.1/openbindings.openapi-3.1.md)
at a fixed revision and states each place where OAS 3.0.4 differs from OAS 3.1.2 in a way
that changes a request, a value, an outcome or the context. Section numbers in the table
below without a document name are the 3.0 candidate's; the others are the 3.1 document's.

## Publication completeness

| [PB-02](../PROJECT-POLICY.md#pb-02-publication-completeness) item | Where the candidate answers it |
| --- | --- |
| 1. Artifact, representations and editions | §1, §2, OA30-007, OA30-008; the 3.1 document's §3 and §5.2 |
| 2. Address interpretation and acquisition | The 3.1 document's §5.3 |
| 3. Source data and its presence or absence | OA30-007; the 3.1 document's §5.1 |
| 4. Composition and bases | OA30-009, OA30-010; the 3.1 document's §5.1 and §5.4 |
| 5. Target and binding data | OA30-009, OA30-013; the 3.1 document's §6 |
| 6. Interaction, cardinality and lifecycle | The 3.1 document's §7 and §9.8 |
| 7. Value correspondence, success, failure and runtime choices | §4.2 to §4.5; the 3.1 document's §8 to §11 |

Exclusions and limits are the 3.1 document's §12 as §4.6 changes them, and its security
considerations (§13) apply as written. Advice for tools and one realization through the
project's interfaces stand on [a page beside the 3.1
document](../openapi-3.1/realization.md). §5 lists every rule of the candidate with its
label, the OAS 3.0.4 sections it rests on and the incorporated rules it changes. The
informative [delta corpus](conformance/README.md) sits beside the document.

## Wildcard request bodies

For a `POST` or `PUT` under a wildcard, review the [3.1 request
guidance](../openapi-3.1/README.md#wildcard-request-bodies). The kind keeps
the JSON convention for ordinary objects. A binding needs an explicit
`media` selection where text or raw bytes leave the representation open.
Use 3.0 schema declarations. A type list is not a 3.0 type declaration.

## Migration: `PATCH` request media

The candidate incorporates the 3.1 document at commit `4224b8377609` (OA30-003). That
revision carries OA31-033's rule for `patch` request media. OA31-033 treats a `patch` target's request media type as
its patch format, and OAS 3.0.4 changes nothing here. Migrate `patch` bindings as the
[3.1 migration note](../openapi-3.1/README.md#migration-patch-request-media) describes. A
target of another method also needs `media` when it offers a patch document type, such as
`application/json-patch+json`, beside another key.
A request that omits an optional body needs no `media` and sends no `Content-Type`. Pull
keeps a recorded `media` as written on refresh and reports a change
([Targets offered](../openapi-3.1/realization.md#targets-offered)).
