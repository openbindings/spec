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
| 6. Interaction, cardinality and lifecycle | §4.6, §4.8, §4.9 and the 3.1 document's §7 and §9.8 |
| 7. Value correspondence, success, failure and runtime choices | §4.3 to §4.6, §4.8, §4.9 and the 3.1 document's §8 to §11 |

The 3.1 document's §12 applies as changed in §4.6. Its security considerations
also apply, subject to the stated differences. Advice for tools and one realization through
the project's interfaces stand on [a page of its own](realization.md), which adds to the
[3.1 page](../openapi-3.1/realization.md).
§5 lists the rules and their grounds, and §4.10 separates the OAS, HTML and kind
grounds of the event stream rules. The [delta corpus](conformance/README.md)
exercises the differences and several ordinary exchanges.

## Wildcard request bodies

For a `POST` or `PUT` under a wildcard, review the [3.1 request
guidance](../openapi-3.1/README.md#wildcard-request-bodies). The kind keeps
the JSON convention for ordinary objects. A binding needs an explicit
`media` selection where text or raw bytes leave the representation open.
Apply OA32-021 to determine the eligible keys before applying this convention.

## Migration: `PATCH`, `QUERY` and additional methods

The candidate incorporates the 3.1 document at commit `fb6238c22716` (OA32-003). That
revision carries OA31-033's rule for `patch` request media. OA31-033 treats a `patch` target's request media type as
its patch format, as the [3.1 migration note](../openapi-3.1/README.md#migration-patch-request-media)
describes. A request that omits an optional body needs no `media` and sends no
`Content-Type`.

A `query` target, and one named by `additionalMethod`, choose their request media by the
same rule. A QUERY that offers `application/json` beside another type, or only `*/*`, needs
`media`.

OA32-021 adds two differences for all of these targets. Excluded keys and keys with unusable
values, such as `text/plain; charset=iso-8859-1`, still count, so one usable key beside such a key
needs `media`. The same holds for any method when one key is a patch document type. For the
`application/json` and `text/json` test, Media Type Object
references are followed, and the keys stay automatic only when every reference resolves,
all resolved objects lie in one document and their `itemSchema` values agree as their
`schema` values must.

For any method, the key that `media` matches most specifically applies even when this
kind cannot use its representation. Content is then refused, and no less specific key
takes its place. So `"media": "text/csv; charset=iso-8859-1"` against that key and `*/*` is
refused and is never sent under `*/*`. A sole malformed key works as in the 3.1 document.
`media` supplies its type and selects that entry. Without `media`, a `patch`, `query` or
`additionalMethod` target refuses content, and the binding of any other target is unusable.
