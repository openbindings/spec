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

## Request representations under a wildcard

For a `POST` or `PUT` with a body describing a resource object and only
`consumes: ["*/*"]`, the kind chooses JSON. Leave `media` absent to rely on
that convention. Set `media` to record a particular admitted representation.
For a body declared as a string under that range, choose explicitly.
The JSON string `"hello"` and the plain text `hello` have different bytes.
The choice belongs in the binding, outside the operation's input.

Earlier drafts assigned a non-PATCH body range to `requestMedia`. Move an
intentional body selection into `media`. The `requestMedia` configuration
point still applies to form data. Check generated bindings for the request
convention independently of any choice of response representation.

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
`Content-Type`. On refresh, synthesis keeps `media` as written and reports a recorded type a
body no longer admits, and a changed automatic format when both documents are
available (§8).

## Discriminator subtypes in request bodies

A request body's `readOnly` properties include those of the definition its
`discriminator` value selects (§4.1). In this example the source's `location` is
`https://api.example/openapi.yaml`. An operation's `body` parameter refers to
`pets.yaml#/definitions/Pet`, which resolves against that `location` to
`https://api.example/pets.yaml` (§2), and `pets.yaml` declares `Pet` with a `Dog`
subtype.

```yaml
definitions:
  Pet:
    type: object
    discriminator: petType
    required: [petType]
    properties:
      petType: {type: string}
  Dog:
    allOf:
      - $ref: '#/definitions/Pet'
      - properties:
          packSize: {type: integer, readOnly: true}
```

The entry document defines its own `Dog`, which inherits the same `Pet`.

```yaml
definitions:
  Dog:
    allOf:
      - $ref: 'pets.yaml#/definitions/Pet'
      - properties:
          badge: {type: string, readOnly: true}
```

The value `"Dog"` names the entry document's `Dog`. A body
`{"petType": "Dog", "badge": "B1"}` therefore cannot be sent, and
`{"petType": "Dog", "packSize": 3}` is sent. Without the entry `Dog`, `"Dog"` names no
entry definition and both bodies are sent. If the entry `Dog` did not inherit `Pet`,
`"Dog"` would also select nothing, and `pets.yaml`'s `Dog` would not be used in its
place. Both `$ref` values resolve as any reference does.

OAS 2.0 names subtypes by definition name and does not say which document's
`definitions` hold the name, or which applies when several documents define it.
Reading names only in the entry document gives each name one meaning across the
description. OAS 3.2.0 later describes the same lookup for implicit names, which this
kind cites as precedent only. Requiring the named definition to be `Pet` or to inherit
it keeps an unrelated definition from adding restrictions. A definition of the same
name in another document neither adds its restrictions nor makes the body ambiguous,
and no context choice changes which definition applies.

If `Pet` left `petType` out of `required`, the description would break OAS §6.4.18.1.
`"Dog"` would still select the entry `Dog`, so `{"petType": "Dog", "badge": "B1"}`
still could not be sent. Selecting anyway keeps the restriction the subtype declares,
so the defect lets no prohibited property through. A body without `petType` selects
nothing, no `petType` is added, and the body is not otherwise checked against the
schema.

A selected definition's own references, `allOf` members and discriminators are followed
in turn, and selection works the same way for an object a property holds. In a second
description, the entry document declares these definitions.

```yaml
definitions:
  Pet:
    type: object
    discriminator: petType
    required: [petType]
    properties:
      petType: {type: string}
  Sealed:
    allOf:
      - $ref: '#/definitions/Pet'
    readOnly: true
  Tagged:
    allOf:
      - $ref: '#/definitions/Pet'
      - properties:
          badge: {type: string, readOnly: true}
  Held:
    type: object
    properties:
      pet: {$ref: '#/definitions/Pet'}
  Open:
    type: object
    additionalProperties: {$ref: '#/definitions/Pet'}
```

When the body's schema is `Held`, `{"pet": {"petType": "Sealed"}}` cannot be sent.
`Held`'s `pet` entry reaches `Pet`, whose `discriminator` selects `Sealed`, so `pet` is
`readOnly`. When the body's schema is `Open`, the same value is sent, because `Pet`
applies there through `additionalProperties`. When it is `Pet`, `{"petType": "Sealed"}`
is sent too, as no property holds it. `{"pet": {"petType": "Tagged", "badge": "b"}}`
cannot be sent under `Held` or `Open`, because `badge` is `readOnly` however `Tagged`
is selected.

An authoring tool can flag a `discriminator` missing from `required` as a description
defect. Where another document's definition of the selected name also inherits the
base, as `pets.yaml`'s `Dog` does in the first example, a tool can point out that the
entry definition decides, so the author can rename one of them. Neither case changes
whether the operation is a target, so tools can still list and synthesize it.
