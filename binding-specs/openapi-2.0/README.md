# OpenAPI 2.0 kind candidate

[openbindings.openapi-2.0.md](openbindings.openapi-2.0.md) is the unreleased
candidate for `openbindings.openapi-2.0@1`. This page is informative and adds no
requirements.

## Publication completeness

| [PB-02](../PROJECT-POLICY.md#pb-02-publication-completeness) item | Where the candidate answers it |
| --- | --- |
| 1. Artifact, representations and editions | §1, §2 |
| 2. Address interpretation and acquisition | §2 |
| 3. Source content and absence | §2 |
| 4. Composition and bases | §2, §3 |
| 5. Target and binding content | §3 |
| 6. Interaction and lifecycle | §4, §6 |
| 7. Value correspondence, success, failure and runtime choices | §§4 to 7, §9 |

## Migration: `PATCH` request media

A `patch` body uses the binding's `media` when present (§5). The draft's binding
`content` is what OpenBindings 0.2.0 calls binding data, so `media` sits in the same
object as `target` (§3). Without `media`, a `patch` body is sent only when the effective
`consumes` leaves one format. A sole concrete type does, and so do `application/json`
and `text/json` entries with the same parameters, a `charset=utf-8` aside, which send
`application/json` when it is listed. A `patch` body under `text/json` is JSON.
`requestMedia` no longer applies to a `patch` body, so no context choice selects or
overrides its format.

Add `media` naming the format the operation's edit means when the operation offers JSON
Patch beside JSON Merge Patch, any other mix of formats, a range alone or beside other
types, or no `consumes`, formerly sent as `application/json`. `media` may name a
concrete type under a declared range, such as `application/merge-patch+json` under
`*/*`. A request that omits an optional body needs no `media` and sends no
`Content-Type`. Other methods and form data are unchanged, and `media` has no effect on
them (§3). On refresh, synthesis keeps `media` as written and reports a recorded type a
`patch` body no longer admits, and a changed automatic format when both documents are
available (§8).
