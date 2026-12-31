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
| 7. Value correspondence, success, failure and runtime choices | OA20-016 to OA20-043 and OA20-046 to OA20-049, with the 3.1 document's §8 to §12 |

§5 of the candidate lists every rule with its label, the OAS 2.0 sections it rests on and
the incorporated rules it changes. The informative [delta corpus](conformance/README.md)
sits beside the document.

## Writing a binding

- Name the operation by `path`, the Paths key exactly as written, and `method`.
- Map input into `path`, `query`, `header`, `formData`, `body` and `filename`.
  A map reading a member needs an object when a value arrives. An empty map
  or one with only constants ignores any otherwise admissible value (OA20-003).
  Use `"body": "*"` or `"formData": "*"` to gather members no other slot names.
  Both read members. In `"formData": {"label": "*"}`, the label slot reads only
  the member named `*`. With `"formData": "*"` every remaining member must name
  a form field. Name the slots individually to leave other members out.
- In an `input` expression, write `$$` to place the whole input inside another object, as in
  `{"body": {"items": $$}}`. There `$` turns a list of one into its item (OA31-048).
- Leave `media` out for an ordinary JSON body, also when `consumes` lists XML too, says
  `*/*` or is missing. Add it for a string or binary body that could go as plain text or
  octets, for two JSON types, and for two form types.
- For `patch`, add `media` unless `consumes` leaves one format.
- Add `partMedia` to name an uploaded file's media type, such as
  `{"photo": "image/png"}`. Without it a file goes as `application/octet-stream`. An
  `input.filename` entry gives the file a name, and without one it is `blob`.
- An empty query or form value is sent only where the parameter declares
  `allowEmptyValue: true`. A `null` parameter value cannot be sent.
- A response declared as `type: file` is Base64 text. An `output` of `$base64decode($)`
  turns an ASCII file into text, but not one with other characters (OA20-042).
- XML goes and comes as one string: text under `text/xml` or with a `charset` of
  `utf-8` or `us-ascii`, and Base64 under a bare `application/xml`. Nothing turns a JSON
  value into XML elements (OA20-047).
- `failure` lists exact codes such as `"404"`, or is an expression. There are no ranges.
- `responseRecords: true` reads a reply of JSON lines or events one value at a time. An
  event's `data` is text, which `$json(data)` in `output` reads as JSON. Text that is not
  JSON then ends the call, so name an end marker first, as in
  `data = '[DONE]' ? () : $json(data)` (OA31-143).
- `https` is used when `schemes` lists it. Context can name the `http` server instead.
- A credential does not choose between several usable logins, also when only one of them has
  one. Context `security` does, and it can be given in advance. The only login beside anonymous
  access is used when all its credentials are there. With only some of them, context is
  required.

A pull writes no `media` for a choice the description leaves open or that OA20-048 makes by
convention. On refresh it keeps a `media` the author recorded.

## Why it differs from 3.x

| Rule | Reason |
| --- | --- |
| OA20-024, empty values | OAS 2.0 defaults `allowEmptyValue` to false |
| OA20-025, separators in items | `collectionFormat` has no escape |
| OA20-048, string and binary bodies | One `schema` serves every `consumes` entry, so a string can be the text itself or a JSON string |
| OA20-029, forms | OAS 2.0 describes form fields as parameters and sends them by HTML 4.01 |
| OA20-031, OA20-032, OA20-038, header parameters | OAS 2.0 has no sentence ignoring `Content-Type`, `Accept` and `Authorization` parameters |
| OA20-033 to OA20-035, destination | `host`, `basePath` and `schemes`, whose defaults come from the document's own location |
| OA20-049, `https` first | One operation's servers share a host and differ only in scheme, where 3.x servers can be different services |
| OA20-040, `failure` | OAS 2.0 has no status ranges |
| OA20-042, file responses | Only OAS 2.0 declares a response to be a file |
| OA20-043, empty replies | OAS 2.0 says that a response without `schema` returns no content |

## Migration record

The earlier candidate was written for a 0.2.0 draft whose sources and bindings carried
`content`. This table lists what changed for a binding.

| Earlier text | Now |
| --- | --- |
| Source and binding `content` | Source and binding `data` |
| `target`, a JSON Pointer to the Operation Object | `path` and `method` (OA20-014) |
| One `parameters` map, keyed `<location>/<name>` on a collision | One map for each location, and a `formData` map (OA20-019) |
| Context `requestMedia` and `propertyMedia`, chosen by the caller for each call | Binding `media` and `partMedia`, the same for every call (OA20-014, OA20-029) |
| JSON beside other types, `application/*`, or `*/*` outside `post` and `put` needed `media` | JSON is sent, unless the body is a string or binary (OA20-048) |
| A string or `format: binary` body sent as JSON when no `consumes` applied | It needs `media` (OA20-048) |
| A number or boolean body written as text under a text type | It cannot be sent, and `input` can make it a string (OA31-073) |
| A file part named after its parameter | A file part named by `filename`, or `blob` (OA20-029) |
| A file could not be sent as URL-encoded content | It goes as its Base64 text (OA20-029) |
| URL-encoded line breaks left unconverted | CR LF, as HTML 4.01 §17.13.4 says (OA20-029) |
| Form part names in UTF-8 | A name outside printable ASCII cannot be sent (OA31-082) |
| Header values in UTF-8 | Only visible ASCII, space and tab (OA31-071) |
| Any content coding a `Content-Encoding` header parameter named | `gzip` and `identity` (OA31-104) |
| An operation requiring a `Content-Type` header parameter refused | The field the kind writes satisfies it (OA20-031) |
| The first alternative, in order, whose credentials context held | Context elects when several usable ones need credentials (OA31-100) |
| Redirects followed with credentials withheld from other origins | Header parameters are withheld too, and `https` never goes to `http` (OA31-113 to OA31-115) |
| A response read only as `produces` and a schema declared it, unless JSON | Read by its own `Content-Type`, whatever is declared (OA31-118) |
| `text/json` read as text outside `PATCH` | JSON in every body and response, and `application/json` is sent when both are listed (OA20-048, OA31-073, OA31-121) |
| Text in any charset the reader knew | UTF-8 and US-ASCII, and any other charset cannot be read (OA31-121) |
| Text responses decoded as a number or boolean when the schema said so | Text is a string, which `output` can convert (OA31-121, OA20-047) |
| An empty reply gave no value | The same where no `schema` is declared. With one, empty JSON cannot be read and empty text is `""` (OA20-043, OA31-119) |
| One response never read as several values | `responseRecords` reads records and events one by one (OA31-137) |
| An `input` or `output` expression that finds nothing failed | `input` sends an empty native request, and `output` succeeds without a value (OA31-041, OA31-045) |
| `failure` as one JSONata expression with `$status` | An array of exact codes, or an expression over the response view (OA20-040, OA31-046) |
| Expressions saw no headers | `output` and `failure` can read the response's headers (OA31-045, §10.3 of the 3.1 document) |
| JSONata defined by its documentation | JSONata as the jsonata-js program behaves at a pinned release (OA31-047) |
| Path Item `$ref` conflicts confined to the conflicting operation | OA31-028 |

Unchanged from the earlier text: `application/json` as the type of an ordinary body when
no `consumes` applies, `https` where `schemes` declares it, `PATCH` media, `allowEmptyValue`, `readOnly` with discriminators, and
`type: file` replies as Base64 whatever their `Content-Type`.

## Open choices

**Cases without a reason for leaving them out.** OA20-046 names three that wait for the 3.1
document.
