# OpenAPI 2.0 kind candidate

[openbindings.openapi-2.0.md](openbindings.openapi-2.0.md) is the unpublished
candidate for `openbindings.openapi-2.0@1`. This page is informative and adds no
requirements.

The candidate incorporates the [OpenAPI 3.1 kind document](../openapi-3.1/openbindings.openapi-3.1.md)
at a fixed revision and states each place where OAS 2.0 differs from OAS 3.1.2 in a way
that changes a request, a value, an outcome or the context. A source carries `kind` and
`data`, and a binding carries `data`, as in the 3.x candidates.

## Publication completeness

| [PB-02](../PROJECT-POLICY.md#pb-02-publication-completeness) item | Where the candidate answers it |
| --- | --- |
| 1. Artifact, representations and editions | OA20-007, OA20-009, OA20-010, with OA31-012 |
| 2. Address interpretation and acquisition | OA31-014 to OA31-018, with OA20-008 |
| 3. Source data and its presence or absence | OA31-010, with OA20-007 |
| 4. Composition and bases | OA20-008, OA20-011 to OA20-013, with OA31-011 and OA31-020 |
| 5. Target and binding data | OA20-014, OA20-015, with OA31-026 to OA31-031 |
| 6. Interaction, cardinality and lifecycle | OA31-037 to OA31-040, with OA20-044 |
| 7. Value correspondence, success, failure and runtime choices | OA20-016 to OA20-043, OA20-046 and OA20-047, with the 3.1 document's §8 to §12 |

§5 of the candidate lists every rule with its label, the OAS 2.0 sections it rests on and
the incorporated rules it changes. The informative [delta corpus](conformance/README.md)
sits beside the document.

## Writing a binding

- Name the operation by `path`, the Paths key exactly as written, and `method`.
- Map input into `path`, `query`, `header`, `formData` and `body`. A `body` slot or a
  `formData` slot can be `"*"`, which takes the members no other slot names.
- Add `media` when `consumes` leaves a body's type open, such as JSON beside XML,
  `application/*`, or two form types. An object body needs none under `application/json`,
  under `application/json` beside `text/json`, when no `consumes` applies, or for a `post`
  or `put` under `*/*`.
- For `patch`, add `media` unless `consumes` leaves one format.
- Add `partMedia` to name an uploaded file's media type, such as
  `{"photo": "image/png"}`. Without it a file goes as `application/octet-stream`.
- An empty query or form value is sent only where the parameter declares
  `allowEmptyValue: true`. A `null` parameter value cannot be sent.
- A response declared as `type: file` is Base64 text. Decode it with `output` where the
  operation promises something else.
- `failure` lists exact codes such as `"404"`, or is an expression. There are no ranges.
- Context elects a server when `schemes` lists several, and a login when several are
  usable.

## Why it differs from 3.x

| Rule | Reason |
| --- | --- |
| OA20-024, empty values | OAS 2.0 defaults `allowEmptyValue` to false |
| OA20-025, separators in items | `collectionFormat` has no escape |
| OA20-027, JSON beside other types | One `consumes` list often serves a whole document and gives an entry no schema of its own, so it does not say what one body holds |
| OA20-029, forms | OAS 2.0 describes form fields as parameters and sends them by HTML 4.01 |
| OA20-031, OA20-032, OA20-038, header parameters | OAS 2.0 has no sentence ignoring `Content-Type`, `Accept` and `Authorization` parameters |
| OA20-033 to OA20-035, destination | `host`, `basePath` and `schemes`, whose defaults come from the document's own location |
| OA20-040, `failure` | OAS 2.0 has no status ranges |
| OA20-042, file responses | Only OAS 2.0 declares a response to be a file |

## Migration record

The earlier candidate was written for a 0.2.0 draft whose sources and bindings carried
`content`. This table lists what changed for a binding.

| Earlier text | Now |
| --- | --- |
| Source and binding `content` | Source and binding `data` |
| `target`, a JSON Pointer to the Operation Object | `path` and `method` (OA20-014) |
| One `parameters` map, keyed `<location>/<name>` on a collision | One map for each location, and a `formData` map (OA20-019) |
| Context `requestMedia` and `propertyMedia` | Binding `media` and `partMedia` (OA20-014, OA20-029) |
| A file part named after its parameter | A file part named `blob` (OA20-029) |
| `https` preferred among declared schemes | Context elects a server (OA20-034) |
| The first alternative, in order, whose credentials context held | Context elects when several are satisfied (OA31-100) |
| A string or `format: binary` body sent as JSON when no `consumes` applied | It needs `media` (OA20-027) |
| `text/json` read as text outside `PATCH` | JSON in every body and response, and `application/json` is sent when both are listed (OA20-027, OA31-073, OA31-121) |
| Text responses decoded as a number or boolean when the schema said so | Text is a string, which `output` can convert (OA31-121, OA20-047) |
| File responses read by their `Content-Type` | Octets in Base64 (OA20-042) |
| Redirects followed with credentials withheld from other origins | Header parameters are withheld too, and `https` never goes to `http` (OA31-113 to OA31-115) |
| URL-encoded line breaks left unconverted | CR LF, as HTML 4.01 §17.13.4 says (OA20-029) |
| `failure` as one JSONata expression with `$status` | An array of exact codes, or an expression over the response view (OA20-040, OA31-046) |
| Path Item `$ref` conflicts confined to the conflicting operation | OA31-028 |

Unchanged from the earlier text: `application/json` as the type of an ordinary body when
no `consumes` applies, `PATCH` media, `allowEmptyValue`, `readOnly` with discriminators,
and `Content-Type` header parameters.

## Open choices

The candidate gives each of these a definite answer. The project has not settled them.

1. **JSON beside other types.** OA20-027 asks for `media` where OA31-033 sends the one JSON
   type a list or a range offers. Taking OA31-033 whole would also cover a `delete` body
   under `*/*`.
2. **`Content-Type` header parameters.** OA20-031 makes a target with a required one
   unusable. The alternative lets the field the kind writes satisfy the parameter, subject
   to its declared constraints.
3. **File responses.** OA20-042 reads them as octets. The alternative reads them by their
   `Content-Type`, as OA31-118 does.
4. **No `consumes`.** OA20-027 sends `application/json`, and OA20-029 a form type. The
   alternative asks for `media`.
5. **Several usable logins, or `http` beside `https`.** Context elects one (OA31-100,
   OA20-034). The alternatives take the first satisfied login in declaration order, and
   prefer `https`.
6. **An expression that yields nothing.** `input` then gives an empty native request, and
   `output` a success without a value (OA31-041, OA31-045).
7. **A `body` under a form type.** OA20-030 excludes it, as OAS 2.0 gives a body schema no
   form serialization.
8. **YAML `2.0`.** OA20-009 accepts the plain scalar, which needs a reader that keeps a
   scalar's spelling.
