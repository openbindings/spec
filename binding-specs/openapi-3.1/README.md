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
are §12 and security considerations §13. A [page of its own](realization.md) describes,
informatively, how the kind is realized through the project's binding invoker and kind
descriptor, and which targets a source offers. §15 lists every rule with its label. The informative
[conformance corpus](conformance/README.md) sits beside the document.

## Member maps

Review bindings that drop their last member lookup. With `"input": {}` or only
constant slots, a supplied `false`, `null` or array can now trigger a fixed request.
A map that ignores its input cannot check an acknowledgment. An omitted `input`
still uses the caller's value as the native request. The string `"{}"` still runs
as JSONata. See [§8.3](openbindings.openapi-3.1.md#83-the-member-map).

## Wildcard request bodies

Review `POST` and `PUT` bindings with no `media` under a sole `*/*` or
`application/*`. The kind still chooses JSON for ordinary objects. Under
`*/*`, a declared string now needs a choice. For example, select `text/plain`
for the bytes of `hello` or `application/json` for the bytes of `"hello"`.
Raw binary declarations can also require a choice. Check the request schema
and the available encodings under [OA31-033](openbindings.openapi-3.1.md#63-request-media).
Keep deliberate selections when refreshing. Omitting an optional body
requires no choice.

## Migration: `PATCH` request media

OA31-033's step 3 treats a `patch` target's request media type as its patch format.
Targets of other methods are unchanged.

A `patch` binding without `media` now sends content only when the declared keys leave one
format. A sole well-formed concrete key does. So do keys that are all `application/json` or
`text/json` with the same parameters, a `charset=utf-8` aside, and equal `schema` values or
none, which send `application/json` when it is declared. JSON Patch beside JSON Merge Patch
needs `media` as before. Add `media` naming the format the operation's edit means when the
target declares any of these, each formerly sent without it:

- one JSON key beside a key of another format, such as JSON Patch beside `text/plain`
- a JSON key beside a range, such as `{application/json-patch+json, */*}` or ASP.NET
  Core's `{application/json, text/json, application/*+json}`
- a sole `*/*` or `application/*`, formerly sent as `application/json`
- `application/json` and `text/json` with different parameters or unequal `schema` values
- a malformed key beside a well-formed one, formerly ignored

Key order and codec support decide nothing. `media` may name a concrete type under a range
key, such as `application/merge-patch+json` under `*/*`. A request that omits an optional
body needs no `media` and sends no `Content-Type`, also where the sole key is malformed. A
recorded `media` that no declared key matches is refused when content is sent, and no other
key replaces it. Pull keeps it as written on refresh and reports the change
([Targets offered](realization.md#targets-offered)).
