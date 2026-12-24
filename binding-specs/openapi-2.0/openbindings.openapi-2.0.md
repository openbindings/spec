# `openbindings.openapi-2.0` kind

**Status: unpublished candidate.** This document defines the candidate kind
`openbindings.openapi-2.0@1`. The project has not published it under the
[binding-specification lifecycle](../README.md#publication-lifecycle), so it changes in
place ([PB-03](../PROJECT-POLICY.md#pb-03-published-meaning-and-revisions)), and the
identifier names nothing an implementation may claim. Until publication, implementations
use private kind strings of their own, so a stored document cannot change meaning when
this text does. The [candidate page](README.md) lists the choices still open.

## 1. Status and identifier

**OA20-001 [convention]** A source of this kind carries or addresses an OpenAPI 2.0
description, also called Swagger 2.0, and a binding naming it identifies one operation in
it. This document gives their data meaning (OpenBindings §6).

**OA20-002 [convention]** The candidate identifier is `openbindings.openapi-2.0@1`, spelled
as [PB-01](../PROJECT-POLICY.md#pb-01-exact-project-identifiers) prescribes. The kind covers
OpenAPI 2.0 alone. Descriptions of the 3.x lines are outside it (OA20-046), and each line
has its own kind.

## 2. Incorporation and authorities

**OA20-003 [convention]** This document incorporates the
[OpenAPI 3.1 kind document](../openapi-3.1/openbindings.openapi-3.1.md), called the 3.1
document here, as it stands at commit `622afc971d72` of this repository, the revision
whose bytes have SHA-256
`d76922487b0a368d3929ab58c1effe41e0d57f56584eca860a1a4de25509cb04`. Its rules OA31-003
to OA31-143, with the definitions, tables and schemas they contain, are rules of this
kind, except where a rule of this document states a difference. That rule governs where
the two meet. OA20-001 and OA20-002 replace OA31-001 and OA31-002. In incorporated text,
"this kind" and "this document" mean this kind and this document, the identifier
`openbindings.openapi-3.1@1` reads `openbindings.openapi-2.0@1`, and a bare section number
such as "§9.4" names a section of the 3.1 document. The 3.1 document's overview (§4), its
security considerations (§13) and its realization through the project's interfaces (§14)
hold no rules. Its §13 reads for this kind as well. Its §14 describes one project
realization and is no part of this kind.

**OA20-004 [convention]** Every normative paragraph of this document carries a rule
identifier `OA20-NNN` and one of the provenance labels of OA31-004, and §5 lists them with
the OAS 2.0 sections they rest on. The overview (§3), §4.12 and examples add no
requirement. The [delta corpus](conformance/README.md) beside this document is
informative. It holds vectors for each difference and for a few ordinary calls, tagged
with OA20 and OA31 rules, and where it and this text differ, the text governs.

**OA20-005 [convention]** Each authority is incorporated at one edition, as OA31-008 sets
out, and "OAS §x" in this document cites OAS 2.0.
This kind incorporates [OpenBindings Specification 0.2.0](../../openbindings.md).
Under OA31-009, apply OpenBindings first, then OAS 2.0 and the authorities it incorporates.
Where those are silent or ambiguous, apply this document and the incorporated rules,
giving this document's rules precedence. OA31-008's table applies with these changes.

| Authority | Edition | Governs |
| --- | --- | --- |
| OpenAPI Specification | [2.0](https://spec.openapis.org/oas/v2.0.html), in place of 3.1.2 | The description, its paths, parameters, media lists, destination and security |
| JSON and YAML | [RFC 8259](https://www.rfc-editor.org/rfc/rfc8259) and [YAML 1.2.2](https://yaml.org/spec/1.2.2/), as OA31-008 names them, in place of the editions OAS §6.1 cites | Description text and values (OA20-009) |
| JSON Reference | [draft-pbryan-zyp-json-ref-03](https://datatracker.ietf.org/doc/html/draft-pbryan-zyp-json-ref-03), through OAS §6.4.17 | References (OA20-011, OA20-012) |
| JSON Pointer | [RFC 6901](https://www.rfc-editor.org/rfc/rfc6901), through OAS §6.4.17 | Reference fragments (OA20-011) |
| JSON Schema | Draft 2020-12, [Core](https://json-schema.org/draft/2020-12/json-schema-core.html) and [Validation](https://json-schema.org/draft/2020-12/json-schema-validation.html), as OA31-008 names them | Only the data schemas of OA31-010 and OA20-014. Schema Objects are OAS 2.0's own (§6.4.18) |
| JSON Schema Draft 4 | [Core](https://datatracker.ietf.org/doc/html/draft-zyp-json-schema-04) and [Validation](https://datatracker.ietf.org/doc/html/draft-fge-json-schema-validation-00), through OAS §6.3 and §6.4.18 | `type`, `allOf`, `items`, `properties` and `additionalProperties` in a Schema Object (OA20-021, OA20-048) |
| HTML 4.01 forms | [HTML 4.01](https://www.w3.org/TR/html401/) §17.13.4, through OAS §6.4.9 | `formData` content (OA20-029) |
| Form data | [RFC 7578](https://www.rfc-editor.org/rfc/rfc7578), as OA31-008 names it, in place of its OAS citation | `multipart/form-data` content (OA20-029) |

The rows for URI templates, cookies and HTML 2.0 forms govern only rules this document
displaces. Every other row holds as OA31-008 states it.

**OA20-006 [convention]** An incorporated rule's citation of OAS 3.1.2 reads as the OAS 2.0
section this table gives for the same object. Where OAS 2.0 has no counterpart, the rule
of this document that names the incorporated rule states what holds.

| OAS 3.1.2 | OAS 2.0 |
| --- | --- |
| §4.8.1, OpenAPI Object | §6.4.1, Swagger Object |
| §4.8.5, Server Object | The `host`, `basePath` and `schemes` fields of §6.4.1.1 and §6.4.7.1 (OA20-033) |
| §4.8.7, Components Object | The `definitions`, `parameters`, `responses` and `securityDefinitions` fields of §6.4.1.1 |
| §4.8.8, §4.8.9 and §4.8.10, Paths, Path Item and Operation Objects | §6.4.5, §6.4.6 and §6.4.7 |
| §4.8.12, Parameter Object | §6.4.9, with §6.4.10, Items Object |
| §4.8.13 and §4.8.14, Request Body and Media Type Objects | The `body` and `formData` parameters of §6.4.9, with `consumes` (OA20-027) |
| §4.8.16 and §4.8.17, Responses and Response Objects | §6.4.11 and §6.4.12, with `produces` (OA20-041) |
| §4.6 and §4.8.23, references and the Reference Object | §6.4.17 and JSON Reference (OA20-011) |
| §4.8.24, Schema Object | §6.4.18 |
| §4.8.26, XML Object | §6.4.19 |
| §4.8.27 to §4.8.29, Security Scheme and OAuth Flow Objects | §6.4.24, with §6.4.25, Scopes Object |
| §4.8.30, Security Requirement Object | §6.4.26 |

OAS 3.1.2's section on resolving implicit connections (§4.3.3), its Server Variable,
Encoding and Callback Objects, its `webhooks` field and its appendices have no OAS 2.0
counterpart. OA20-013, OA20-022, OA20-029 and OA20-033 restate what the incorporated rules
citing them need.

## 3. Overview (informative)

This kind is the 3.1 kind applied to OpenAPI 2.0 descriptions read under OAS 2.0. A
binding names a Paths key and a method, the input value becomes a native request, and the
request, its credentials and the response follow the incorporated rules. The descriptions
differ where Swagger 2.0 differs from OpenAPI 3.1. Parameters serialize by
`collectionFormat` rather than by style, and form fields are `formData` parameters with a
native request map of their own. Request and response media come from `consumes` and
`produces`, which an Operation Object overrides, an empty list included. The destination
comes from `host`, `basePath` and `schemes`, and OAS 2.0's defaults fill only a missing
field. Security schemes are `basic`, `apiKey` and `oauth2`. Response keys are exact codes
and `default`, with no ranges.

This OBI binds `getTask` to an embedded description.

```json
{
  "openbindings": "0.2.0",
  "operations": {
    "getTask": {
      "input": {
        "type": "object",
        "properties": {
          "id": {"type": "string"},
          "fields": {"type": "array", "items": {"type": "string"}}
        },
        "required": ["id"]
      },
      "output": {"$ref": "#/schemas/Task"}
    }
  },
  "sources": {
    "tasks": {
      "kind": "openbindings.openapi-2.0@1",
      "data": {
        "document": {
          "swagger": "2.0",
          "info": {"title": "Tasks", "version": "1.4.0"},
          "host": "api.example.com",
          "basePath": "/v1",
          "schemes": ["https"],
          "produces": ["application/json"],
          "securityDefinitions": {
            "apiKey": {"type": "apiKey", "in": "header", "name": "X-API-Key"}
          },
          "security": [{"apiKey": []}],
          "paths": {
            "/tasks/{taskId}": {
              "get": {
                "operationId": "getTask",
                "parameters": [
                  {"name": "taskId", "in": "path", "required": true, "type": "string"},
                  {"name": "fields", "in": "query", "type": "array", "items": {"type": "string"}}
                ],
                "responses": {
                  "200": {"description": "The task.", "schema": {"type": "object"}},
                  "404": {"description": "No such task."}
                }
              }
            }
          }
        }
      }
    }
  },
  "bindings": {
    "getTask.tasks": {
      "operation": "getTask",
      "source": "tasks",
      "data": {
        "path": "/tasks/{taskId}",
        "method": "get",
        "input": {"path": {"taskId": "id"}, "query": {"fields": "fields"}}
      }
    }
  },
  "schemas": {
    "Task": {
      "type": "object",
      "properties": {
        "id": {"type": "string"},
        "title": {"type": "string"},
        "done": {"type": "boolean"}
      },
      "required": ["id", "title"]
    }
  }
}
```

The example writes the candidate identifier, and stored documents carry a private kind
string (Status). The caller invokes `getTask.tasks` with the input
`{"id": "t-42", "fields": ["title", "done"]}` and the context
`{"credentials": {"https://api.example.com": {"apiKey": "k-123"}}}`. The member map puts
`id` in the path parameter `taskId` and `fields` in the query parameter `fields`, which
`csv`, the default `collectionFormat`, joins with commas. One scheme and the declared
`host` give the one effective server `https://api.example.com/v1`, so context needs no
`server`. The request is this.

```http
GET /v1/tasks/t-42?fields=title,done HTTP/1.1
Host: api.example.com
Accept: application/json
X-API-Key: k-123
```

A `200` with `Content-Type: application/json` succeeds with its JSON value. A `404`
completes with `openbindings.openapi.status` and no value, as the binding has no
`failure`. Corpus vectors Q20-001, S20-001 and S20-002.

A form upload uses `formData` parameters. Suppose the description also declares this path.

```json
{
  "/projects/{projectId}/attachments": {
    "post": {
      "consumes": ["multipart/form-data"],
      "parameters": [
        {"name": "projectId", "in": "path", "required": true, "type": "string"},
        {"name": "label", "in": "formData", "type": "string"},
        {"name": "tags", "in": "formData", "type": "array", "items": {"type": "string"}, "collectionFormat": "multi"},
        {"name": "file", "in": "formData", "required": true, "type": "file"}
      ],
      "responses": {"201": {"description": "Created.", "schema": {"type": "object"}}}
    }
  }
}
```

The binding data `{"path": "/projects/{projectId}/attachments", "method": "post", "input":
{"path": {"projectId": "project"}, "formData": "*"}}` with the input
`{"project": "p-7", "label": "logo", "tags": ["a", "b"], "file": "AAE="}` sends this.

```http
POST /v1/projects/p-7/attachments HTTP/1.1
Host: api.example.com
Accept: application/json
Content-Type: multipart/form-data; boundary=B
X-API-Key: k-123

--B
Content-Disposition: form-data; name="label"

logo
--B
Content-Disposition: form-data; name="tags"

a
--B
Content-Disposition: form-data; name="tags"

b
--B
Content-Disposition: form-data; name="file"; filename="blob"
Content-Type: application/octet-stream

<the octets 00 01>
--B--
```

The rest slot gathers every input member the path slot does not name. Parts follow the
effective parameter order, `multi` gives `tags` one part per item, and the file part
carries the octets its canonical Base64 string encodes. Corpus vector Q20-002.

For a first binding, `path` is the Paths key exactly as written and `method` its lowercase
field. A request without content needs no `media`. A body needs `media` in these cases
(OA20-028, OA20-048).

- The effective `consumes` lists several types and not exactly one JSON type, or only a
  range other than `*/*` and `application/*`.
- The body is declared as a string or as `format: binary`, and `consumes` also admits plain
  text or octets.
- The method is `patch` and the list does not leave one format.

A form needs `media` when both form types are open and it holds no file (OA20-029).
With `"schemes": ["http", "https"]` the request goes over `https`, unless context `server`
names the other (OA20-049). Context needs `server.baseUrl` when no scheme or host can be
determined.

## 4. Differences

### 4.1 Documents and references

**OA20-007 [convention]** In OA31-010's schema, the object branch of `document` reads
`{"type": "object", "required": ["swagger"], "properties": {"swagger": {"const": "2.0"}}}`
in place of its `openapi` branch. A string `document` passes or fails the edition gate
under OA20-009.

**OA20-008 [pin]** OA31-011 gives an embedded document a base unique to it for Schema Object
identifiers, which OAS 2.0 does not have, so that base does not apply. With `document`
alone the entry document has no retrieval URI and no base. A same-document reference
resolves within it (OA31-020), any other reference cannot be resolved, and OA20-033 finds
no retrieval URI to supply a missing `host` or `schemes`. OA31-011's cases with `location`
hold.

**OA20-009 [pin]** OA31-012's edition gate passes when `swagger` is the string `2.0`, as OAS
§6.4.1.1 requires, or when YAML text writes it as a plain scalar spelled exactly `2.0`,
which the YAML 1.2.2 Core schema reads as a number although the author wrote the edition. A
JSON number does not pass. In place of OA31-013, every document passing the gate is read
under OAS 2.0, the line's only edition. OA31-012's other gates hold as this kind's pins. Its
restriction of YAML tags to the JSON types and its reading of a key written `200` as
`"200"` rest here on OAS 2.0's description of a document as a JSON object that YAML may
also represent (§6.1), since OAS 2.0 has no rule of its own on tags or quoted keys.

**OA20-010 [convention]** OAS 2.0 requires `paths` (§6.4.1.1), an Operation Object's
`responses` (§6.4.7.1) and "at least one response code" in it (§6.4.11). A document without
`paths` still passes the load gates (OA31-012) and has no targets, and so does one whose
Paths Object is empty, as "The Paths may be empty, due to ACL constraints" (§6.4.5).

An Operation Object stays callable when its `responses` is absent, is empty, or has no key
that declares a response (OA20-040), as when `2XX` is its only one. The 3.0 kind decides the
same (OA30-009). This departs from OA31-023, under which a missing required field makes the
target unusable. The missing field describes only replies, and the request needs nothing
from it. A reply is then read as one whose status the description does not mention
(OA31-118, OA31-119). The evidence is swagger-js 3.28.0, which builds an OAS 2.0 request
without reading `responses`, and Swagger Codegen 2.4.43, whose generator passes over an
absent or empty one. A `responses` that is not an object is malformed (OA31-023). The losing reading
refuses a request the description states in full.

**OA20-011 [incorporated]** In place of OA31-019, every reference is a Reference Object, a
Schema Object's `$ref` or a Path Item's `$ref` (OAS §6.4.6.1, §6.4.17, §6.4.18). A JSON
Reference resolves against the base of the document holding it, and its members other
than `$ref` are ignored (draft-pbryan-zyp-json-ref-03 §3, §4). OAS §6.4.17 says the
Reference Object is a JSON Reference "that uses a JSON Pointer [RFC6901] as its value", so
a fragment is read as an RFC 6901 JSON Pointer, as OA31-020 pins, and supports "only
canonical dereferencing". OAS 2.0 Schema Objects have no `$id` or anchors, so nothing else
sets a base or names a fragment.

**OA20-012 [pin]** References follow draft-pbryan-zyp-json-ref-03, which the bibliography of
OAS 2.0 names, rather than the draft-02 link in OAS §6.4.17.

**OA20-013 [pin]** `host`, `basePath`, `schemes`, `consumes`, `produces`, `security` and
`securityDefinitions` are fields of the Swagger Object (OAS §6.4.1.1), and only the entry
document's apply. An operation in a Path Item obtained by reference keeps its own
Operation fields and otherwise inherits from the entry document, never from the root of
the resource holding it. A Security Requirement name resolves in the entry document's
`securityDefinitions`, in place of OA31-022's Components Object. OAS 2.0 does not say which
document a referenced Path Item's operations belong to, and the entry document is the one
the source names.

### 4.2 Targets and binding data

**OA20-014 [convention]** In place of OA31-024's member list and schema, binding data is an
object holding `path` and `method`, optionally `media`, `partMedia`, `responseMedia`,
`responseRecords`, `input`, `output` and `failure`, and meaningless `x-` members.
OA31-024's conditions on JSONata strings, `media`, `partMedia`, `responseMedia` and
`output` member maps hold. Its member `arrayFormat` does not exist here, since OAS 2.0 has
no parameter styles. Absent data, other values and any other member are not valid. It is
valid only when it also satisfies the schema below the table.

| Member | Value | Meaning |
| --- | --- | --- |
| `path` | A string | An exact key of the entry document's Paths Object (OA31-026) |
| `method` | `get`, `put`, `post`, `delete`, `options`, `head` or `patch` | The Path Item field holding the target |
| `media` | A string | The request content's media type (OA20-027 to OA20-029) |
| `partMedia` | An object of strings keyed by exact `formData` parameter name | The media type of each file it names (OA20-029) |
| `responseMedia` | A string | The media type from which to read final 2xx content (OA20-041, OA31-117) |
| `responseRecords` | `true` | Read a final 2xx of records or events as one value for each (OA31-137, OA20-042) |
| `input` | A member map, or a string | How the input value becomes the native request (§8.2, OA20-019) |
| `output` | A member map, or a string | How a final 2xx response becomes the output value (§8.4) |
| `failure` | A string, or an array of exact status codes from 300 to 599 | Which final non-2xx responses become values (OA20-040) |

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "path": {"type": "string", "pattern": "^/"},
    "method": {"enum": ["get", "put", "post", "delete", "options", "head", "patch"]},
    "media": {"type": "string"},
    "partMedia": {"type": "object", "additionalProperties": {"type": "string"}},
    "responseMedia": {"type": "string"},
    "responseRecords": {"const": true},
    "input": {
      "oneOf": [
        {"type": "string"},
        {
          "type": "object",
          "properties": {
            "path": {"$ref": "#/$defs/slots"},
            "query": {"$ref": "#/$defs/slots"},
            "header": {"$ref": "#/$defs/slots"},
            "formData": {"oneOf": [{"const": "*"}, {"$ref": "#/$defs/slots"}]},
            "body": {"$ref": "#/$defs/slot"},
            "filename": {"$ref": "#/$defs/slots"}
          },
          "additionalProperties": false,
          "not": {
            "required": ["body", "formData"],
            "properties": {"body": {"const": "*"}, "formData": {"const": "*"}}
          }
        }
      ]
    },
    "output": {
      "oneOf": [
        {"type": "string"},
        {
          "type": "object",
          "properties": {
            "body": {"type": "string"},
            "header": {"type": "object", "additionalProperties": {"type": "string"}}
          },
          "additionalProperties": false
        }
      ]
    },
    "failure": {
      "oneOf": [
        {"type": "string"},
        {"type": "array", "items": {"type": "string", "pattern": "^[345][0-9]{2}$"}, "uniqueItems": true}
      ]
    }
  },
  "required": ["path", "method"],
  "patternProperties": {"^x-": true},
  "additionalProperties": false,
  "$defs": {
    "slot": {
      "oneOf": [
        {"type": "string"},
        {"type": "object", "required": ["const"], "properties": {"const": true}, "additionalProperties": false}
      ]
    },
    "slots": {"type": "object", "additionalProperties": {"$ref": "#/$defs/slot"}}
  }
}
```

**OA20-015 [pin]** In place of OA31-025, a source's targets are exactly the Operation
Objects of its entry document's Paths Object, under the fields `get`, `put`, `post`,
`delete`, `options`, `head` and `patch` of each Path Item (OAS §6.4.5, §6.4.6.1). An
Operation Object is a target whether or not it has an `operationId`, which plays no part
in identifying it. OAS 2.0 has no webhooks or callbacks, and a field of another name
offers no target. OA31-026 holds with these methods. OA31-027 holds, though OAS 2.0 states
no prohibition of keys with the same template hierarchy for it to tolerate. In OA31-028,
the fields that change a request are the methods and `parameters`, and OAS §6.4.6.1 says
that for conflicts "the behavior is undefined".

**OA20-016 [pin]** OAS §6.4.9 says "Parameter names are case sensitive" and makes no
exception for headers. OA31-030 holds on the ground of RFC 9110 §5.1 instead, since HTTP
field names compare ignoring case. The losing reading treats two header parameters
differing only in case as two parameters and sends one field twice.

**OA20-017 [pin]** OAS 2.0 has no counterpart of the text OA31-032 incorporates, so header
parameters named `Accept`, `Content-Type` and `Authorization` are effective parameters, in
place of OA31-032. OA20-031, OA20-032 and OA20-038 say how each meets the field that the
kind or a credential also writes. The losing reading ignores them as OAS 3.x does, which
drops a value the description asks the caller for.

**OA20-018 [pin]** OAS §6.4.9 allows one `body` parameter and forbids `body` and `formData`
parameters in one operation. Two effective `body` parameters, or a `body` parameter beside
a `formData` one, make the target unusable, since the defect belongs to its effective
parameter list (OA31-023, OA31-029). A Path Item's `body` parameter and an Operation
Object's under another name are two, since "a unique parameter is defined by a combination
of a name and location". The losing reading lets the operation's replace the path's
whatever their names, which removes a parameter that "cannot be removed there" (§6.4.6.1).
Each of these makes the declaration holding it
malformed (OA31-023).

- An `in` other than `query`, `header`, `path`, `formData` or `body`, so a cookie
  parameter is malformed.
- A `type` of `file` outside a `formData` parameter.
- A `collectionFormat` of `multi` outside a query or `formData` parameter, or in an Items
  Object.
- A `type` of `array` without `items`, and a `body` parameter without `schema`.

An effective optional parameter whose only defect is a missing or unknown `type` leaves the
target usable without it, in place of OA31-023's case of a parameter declaring neither
`schema` nor `content`. A value supplied for it cannot be sent.

### 4.3 The native request

**OA20-019 [convention]** In place of OA31-053, the native request is an object whose members
are among `path`, `query`, `header`, `formData`, `body` and `filename`. The first four are
objects keyed by the declared name of a parameter in that location, compared exactly except
that `header` names compare ignoring case (OA20-016). `body` is the value of the `body`
parameter, whose name "has no effect on the parameter itself" (OAS §6.4.9) and is no key.
`filename` names uploaded files (OA20-029). A member map takes the same shape. Each
parameter entry is a slot, except a query parameter a literal pair fixes (OA31-091), and so
is each `filename` entry. The rest slot is `body`, or `formData` written
as `"*"` in place of its map, which gives the `formData` object every input member no
other slot names. A member map has at most one rest slot. Anything else, two equal
`header` members, a member naming no effective parameter in its location, and a string
holding an unpaired surrogate anywhere in it cannot be sent. The native request has no
`cookie` member, as OAS 2.0 has no cookie parameters.

**OA20-020 [convention]** OA31-054 and OA31-055 read "Request Body Object" as the target's
`body` parameter or its `formData` parameters, and OA31-075 reads a declared request body
the same way. So a `body` slot for a target without a `body` parameter, and a `formData`
slot or rest slot for a target without `formData` parameters, make the binding unusable.
So does a `filename` slot that names no effective `type: file` parameter, or whose content
cannot be `multipart/form-data`.
Content is sent exactly when the native request has a `body` member, `null` included, or a
`formData` member, `{}` included. A member map gives the native request a `formData`
member when one of its `formData` slots supplies a value or `formData` is the rest slot.
An absent `body` for a `body` parameter with `required: true`, and an absent required
`formData` parameter, cannot be sent. A request sending no content selects no media type:
an absent optional `body`, or no `formData` member, makes no choice under OA20-027 to
OA20-029 and sends no `Content-Type`, so neither the effective consumes nor `media`
decides whether it can be sent. In place of OA31-023's sentence applying OA31-033's
binding checks before content is supplied, those checks wait for content, since the
entries able to carry it depend on the content sent (OA20-027). A supplied body is never
dropped to avoid a choice.

**OA20-021 [pin]** OAS §6.4.18.1 says a property marked `readOnly` "MUST NOT be sent as part
of the request". A body value that supplies a `readOnly` member, `null` included, cannot
be sent, and the member is never removed to make the rest sendable. To find such members,
walk the value with the schemas that apply at each position, starting with the `body`
parameter's `schema` at the root. A value that is no object or array has no members to find.

- A schema applies together with every schema it reaches through `$ref` and `allOf`. A
  `$ref` stands for its target alone (OA20-011).
- An object member takes, from each applicable schema, the schema `properties` gives its
  name, or else the `additionalProperties` schema. An array item takes `items`. Where
  `items` is a list, which Draft 4 allows, the item at each position takes the schema at
  that position, and an item past the end of the list takes none.
- An applicable schema with a string `discriminator` reads the object's member of that
  name. When its value is a string equal to a key of the entry document's `definitions`,
  and the definition there is that schema or reaches it through `$ref` and `allOf`, that
  definition is selected and applies to the object too. Its own discriminators select in
  turn.

A member is `readOnly` when a `properties` entry applies a schema with `readOnly: true` to
it, directly, through `$ref` and `allOf`, or by selecting a definition. Anywhere else the
field prohibits nothing, as at the body root, on `items` or `additionalProperties`, or at
the root of a definition selected only there. It is "Relevant only for Schema "properties"
definitions".

OAS 2.0 makes the discriminator's value "the name of this schema or any schema that
inherits it" (§6.4.18.1), which decides "which schema definition is used to validate the
structure of the model" (§6.4.18.2.1). It names no document for the lookup. This kind
reads the entry document's `definitions` and no others, as OA20-013 does for security
names. [OAS 3.2.1](https://spec.openapis.org/oas/v3.2.1.html) §4.1.2.3 and Appendix G.3
later recommend the entry document. OAS 2.0 also requires the discriminator's property to
be listed in `required`. A schema that omits it is defective, and a supplied value still
selects, since it names the model the caller sends.

A discriminator member that is absent, is not a string, or names no definition inheriting
the schema selects nothing and is no ground for refusal. When the walk needs a reference
that cannot be resolved, including to decide whether a named definition inherits the
schema, the body's declaration is unusable (OA31-023). That is a defect of the
description, not a `readOnly` violation. Nothing else about the value is checked
(OA31-056). `formData`, other parameters and responses are not inspected.

For example, take OAS §6.4.18.3.6's `Pet`, with the discriminator `petType`, and a `Dog`
whose `allOf` refers to `Pet` and whose `properties` mark `packSize` `readOnly`. A body
whose `schema` refers to `Pet` cannot send
`{"name": "Rex", "petType": "Dog", "packSize": 3}`. With `petType` `"Cat"` and no such
definition, nothing is selected and `packSize` is sent.

The losing readings remove the member, which sends a request the caller did not supply, or
ignore the discriminator, which sends a property the named model marks read-only.

### 4.4 Parameters

**OA20-022 [incorporated]** A non-body parameter is serialized by its `type`, `items` and
`collectionFormat` (OAS §6.4.9, §6.4.10), in place of OA31-058, OA31-059, OA31-061 to
OA31-063, OA31-065, OA31-066, OA31-070 and OA31-072. A primitive is one value. An array
joins its items with its separator, `,` for `csv`, the default, a space for `ssv`, a tab
for `tsv` and `|` for `pipes`, and `multi` in a query or `formData` parameter sends one
parameter instance per item. Parameter styles, `explode`, `allowReserved`, `content` and
cookie parameters do not exist in OAS 2.0.

**OA20-023 [pin]** The value's own JSON type selects its serialization (OA31-056). A string,
number or boolean is one item, whose text OA31-060 writes whatever the declared `type`,
since OAS 2.0 defines no text form for them. An array is joined by the `collectionFormat`
of the declaration at its depth, the parameter for the outer array and its `items` for
each nested one, and that declaration must have `type` `array`. A `type: file` parameter
takes a canonical Base64 string (OA20-029). An object, an array whose declaration at its
depth is not an array, and `null` as a value or an item cannot be sent. The losing reading
for `null` is OA31-061's, which omits it as undefined and so sends an explicit `null` as
though it were absent.

**OA20-024 [pin]** OAS §6.4.9 gives query and `formData` parameters `allowEmptyValue`, whose
"Default value is false". In place of OA31-055's last sentence, such a parameter sends an
empty value only where its effective declaration has the boolean `allowEmptyValue: true`.
Otherwise the request cannot be sent. A value is judged as it is emitted, one query pair
or form field at a time, and is empty when its text is the empty string. It counts
whatever supplies it: the input, a `const` slot, a credential the parameter takes
(OA31-098) or a literal pair in the Paths key (OA31-091), written `q=` or `q`. A permitted
one goes as `name=` or as an empty form field, and a literal pair as the key writes it.

- A joined array counts by its whole text. Under `csv`, `[]` and `[""]` are empty, and
  `["", "x"]` is not.
- Under `multi` each item counts alone, so `["", "x"]` needs the permission. `[]` emits
  nothing that would tell it from absence, so it cannot be sent either way.
- A `type: file` value of zero octets is a file and not an empty value, except in
  URL-encoded content, where its field is empty.
- An absent parameter sends nothing. The permission supplies no value and satisfies no
  required parameter.
- A header or path parameter is not judged. An empty header value is sent, and OA31-068
  refuses an empty path value.
- A pair or credential no declared parameter takes is not judged.

An `allowEmptyValue` that is not a boolean, or stands beside a `$ref` (OA20-011), grants
nothing. The losing readings send an empty value the declaration's default refuses, or
send `name=` for an absent parameter, which invents a value.

**OA20-025 [pin]** OAS 2.0 defines `collectionFormat` by its separator alone and gives no
escape (§6.4.9, §6.4.10), and nothing in binding data could give the server one. In place of
OA31-067, an item whose text contains the separator of its own array or of an array
enclosing it cannot be sent, at every location and whatever percent-encoding follows. The
losing reading relies on percent-encoding to keep a query item's `,` apart from the
separator, which a server that decodes before splitting does not do.

**OA20-026 [pin]** In a path or query, each name and item is percent-encoded as OA31-064
encodes it, and separators are then written as `,`, `%20`, `%09` and `%7C` for `csv`,
`ssv`, `tsv` and `pipes`, encoded only where RFC 3986 does not allow the character. A
header value is the joined text, not percent-encoded, subject to OA31-071. OA31-068 and
OA31-069 apply to path and query values, `multi` instances following their item order.
`formData` fields follow OA20-029.

These examples show a parameter named `q`, or `id` in the path `/items/{id}`.

| Value | Declaration | Wire |
| --- | --- | --- |
| `"a b~"` | query, `type: string` | `q=a%20b~` |
| `1e2`, `true` | query | `q=100`, `q=true` |
| `["x", "y"]` | query, `type: array`, `csv` or no `collectionFormat` | `q=x,y` |
| `["x", "y"]` | query, `ssv` | `q=x%20y` |
| `["x", "y"]` | query, `pipes` | `q=x%7Cy` |
| `["x", "y"]` | query, `multi` | `q=x&q=y` |
| `[["a", "b"], ["c"]]` | query, `csv`, with `items` of `type: array` under `pipes` | `q=a%7Cb,c` |
| `["a,b"]` | query, `csv` | Cannot be sent, as the item holds its separator |
| `["a", "b c"]` | query, `ssv` | Cannot be sent, as an item holds its separator |
| `""`, `[]` or `[""]` | query, `csv`, `allowEmptyValue: true` | `q=` |
| `""`, `[]` or `[""]` | query, `csv`, `allowEmptyValue` absent or `false` | Cannot be sent |
| `""` from a `const` slot, a credential or a literal `q=` | query, `allowEmptyValue` absent or `false` | Cannot be sent |
| `""` | query, `allowEmptyValue: "true"` | Cannot be sent, as only the boolean `true` grants the permission |
| `["", "x"]` | query, `csv`, with or without `allowEmptyValue` | `q=,x` |
| `[""]`, `["", "x"]` | query, `multi`, `allowEmptyValue: true` | `q=`, `q=&q=x` |
| `[""]`, `["", "x"]` | query, `multi`, `allowEmptyValue` absent or `false` | Cannot be sent |
| `" "`, `false`, `0` | query, `allowEmptyValue` absent | `q=%20`, `q=false`, `q=0` |
| Absent | query, `allowEmptyValue: true` | Nothing |
| `[]` | query, `multi`, with or without `allowEmptyValue` | Cannot be sent |
| `""` | header, with or without `allowEmptyValue` | An empty field value |
| `null`, `{"a": 1}` | any non-body parameter | Cannot be sent |
| `["x", "y"]` | header, `csv` | `x,y` |
| `"7"`, `".."` | path | `/items/7`, and cannot be sent (OA31-068) |

### 4.5 Request media and content

**OA20-027 [pin]** The effective consumes is the Operation Object's `consumes` when present,
else the entry document's (OAS §6.4.7.1). Its entries stand as the content keys that
OA31-033 to OA31-036 read, each with the `body` parameter's `schema`, since OAS 2.0
gives an entry no schema of its own. Entries equal under OA31-034 and OA31-035 count
once. An empty Operation `consumes` clears the entry document's list and leaves no entry,
as declaring none does.

A media type is chosen only for a request that sends content (OA20-020), and only among
the entries that OAS §6.4.9 leaves for it. Those are the two form types for `formData`
(OA20-029), and every other type for a `body` (OA20-030). A range counts for the types it
covers. The binding's `media`, when present, is the type. It must match such an entry
under OA31-033 step 1, or be of a type open to that content when the effective consumes
has no entry. Otherwise the binding is unusable when content is sent, as OA31-033 says, and
nothing else is sent in its place.

**OA20-048 [convention]** Without `media`, a `body` for any method but `patch` takes its type
from OA31-033 step 2, read over the entries OA20-027 leaves open to it, and is
`application/json` when the effective consumes has no entry. So a sole concrete entry is the
type, and JSON is sent when it is the one JSON type among several entries, or when the only
entry is `*/*` or `application/*`.

Every choice but the sole concrete entry is a convention of this project, since OAS 2.0 says
nothing about it. Its evidence is Swagger Codegen 2.4.43. For every method, its Java, C# and
Python clients send the JSON entry beside others, and `application/json` when none is
declared. Its Java and Python clients send `application/json` under `*/*`. No such practice
is known for a sole `application/*`, where this kind follows OA31-033. A binding that means
another declared type names it in `media`.

A sole concrete entry is the type whatever the `schema` says. The other choices do not reach
a body that another open entry would carry as it is. OAS 2.0 gives all entries one `schema`,
so `type: string` can describe the text itself as well as a JSON string. For every method,
in place of step 2's exceptions for `post` and `put`, look at the body's `schema` at its
root and through `$ref` and `allOf`. A declared `type` that excludes strings leaves the
choice in place. A `type` may be a list, as Draft 4 allows, and excludes strings when
`string` is not in it. Otherwise the content needs `media` in these cases.

- A declared `type` that is `string` or a list holding it, when an open entry admits a
  `text/*` type other than `text/json`, or there is no entry.
- `format: binary`, when an open entry admits a type that is not JSON, or there is no entry.
- A reference there that cannot be resolved, which leaves the type unknown.

Where this rule gives no type, the content cannot be sent without `media`. That covers two
`+json` types, a patch document type beside another type (OA31-033), and XML beside plain text.
Neither the order of the entries nor what an implementation can encode chooses. The losing
readings refuse an ordinary JSON body whose description omits `consumes` or lists XML too,
or send a text file's content inside JSON quotes.

**OA20-028 [pin]** The media type of a `patch` body names the patch document's format and so
the edit applied. Without `media`, OA31-033 step 3 decides over the entries OA20-027
leaves open to the body. Its comparison of schemas always holds, since the entries share
one. So a sole concrete entry is the type, and `application/json` is chosen beside a
`text/json` alike in parameters. JSON Patch beside JSON Merge Patch or `text/plain`, a
range, and an effective consumes with no entry all need `media`. The losing reading
applies OA20-048, which picks an edit the description never names.

**OA20-029 [pin]** OAS §6.4.9 sends `formData` parameters only as
`application/x-www-form-urlencoded` or `multipart/form-data`, by HTML 4.01 §17.13.4. These
rules replace OA31-076 to OA31-085 except where they apply them.

- **Media type.** Without `media`, the one form type the effective consumes admits is used.
  When it admits both, content holding a `type: file` field goes as `multipart/form-data`,
  which HTML 4.01 says "should be used for submitting forms that contain files", and other
  content needs `media`. When it has entries and admits neither, the content cannot be
  sent. When it has no entry, the type is `multipart/form-data` if the target declares a
  `type: file` parameter, else `application/x-www-form-urlencoded`, HTML 4.01's "default
  content type". This holds for every method, `patch` included.
- **Fields.** Each supplied parameter gives one field, or one per item under `multi`, its
  text formed as OA20-022 to OA20-025 form a query parameter's. Fields follow the
  effective parameter order.
- **URL-encoded content.** Names and values are written by the serializer OA31-081 uses
  for media-branch members, its line-break rule included, and joined with `&`.
- **Multipart content.** Each field is a part as OA31-077 and OA31-082 give a style-branch
  part, the UTF-8 octets of its text with no `Content-Type`. HTML 4.01 says a sender
  "should supply" one with a `charset`. This kind leaves it out, as the 3.x kinds do, since
  RFC 7578 §4.4 gives a part without one the type `text/plain`, and §4.5 reports that
  senders in practice do not give each part a `charset`.
- **Files.** A `type: file` value is a canonical Base64 string, as OA31-073's last row
  admits. Its part carries the octets, a file name and a `Content-Type` (OA31-082).
- **File names.** `filename` in the native request names a file as OA31-136 says, keyed by
  the `type: file` parameter and always one string, since a file is never an array. HTML
  4.01 says the sender "should attempt to supply a file name for each submitted file". A
  file without one goes as `blob`. No other parameter's part takes a name.
- **File types.** OAS 2.0 has no field for the media type of a file, and HTML 4.01 says a
  file "should be identified by the appropriate content type". So `partMedia` names it, as
  written and the same for every call. A file it does not name goes as
  `application/octet-stream`, the label RFC 7578 §4.4 gives a file whose type is not known.
  A `partMedia` entry that names no effective `type: file` parameter, or stands beside
  URL-encoded content, makes the binding unusable when content is sent. The losing reading
  sends every file as `application/octet-stream`, which a server that accepts only images
  can refuse.
- **Files in URL-encoded content.** OAS §6.4.9 also allows a file where `consumes` lists only
  `application/x-www-form-urlencoded`. Neither it nor HTML 4.01 says how the octets are
  written there. The field's text is the canonical Base64 string itself, as OA31-085 sends
  octets in that content. This is a convention of this project, for which no practice under
  OAS 2.0 is known. The losing readings refuse a declaration OAS permits, or percent-encode
  the octets, which a form reader decoding UTF-8 does not recover.
- **No fields.** A `formData` member `{}` sends empty URL-encoded content, and cannot be
  sent as `multipart/form-data` (OA31-082).

**OA20-030 [exclusion]** A `body` parameter's value sent under
`application/x-www-form-urlencoded` or `multipart/form-data` is excluded. OAS 2.0 settles
that form payloads are described by `formData` parameters (§6.4.9) and gives a body schema
no form serialization, so binding data could only state one the description does not
support. OA31-073's other rows apply to a body.

**OA20-031 [pin]** OAS §6.4.9 lets a header parameter be named `Content-Type` (OA20-017).
It never chooses a media type.

- When content is sent, the `Content-Type` this kind writes satisfies the parameter, a
  required one included. It must be a media type that the parameter's `enum`, if it has one,
  lists, and meet its other declared constraints. A value supplied for the parameter must
  name the same media type. Otherwise the request cannot be sent.
- Both comparisons are made under OA31-034 and OA31-035, once these are set aside: a
  multipart `boundary`, the `charset` of a JSON type, and a `charset=utf-8` on a type to
  which OA31-036 can add one. So `text/plain` and `text/plain; charset=utf-8` name the same
  type here, whatever text the content holds.
- When no content is sent, a supplied value is sent as given, and a required parameter with
  no value cannot be sent.

This takes the place of OA31-104 for this field. The losing readings ignore the parameter,
as OAS 3.x directs for its own editions, refuse an operation that requires it, which OAS
2.0 permits, or let a header pick a patch format the binding does not record.

**OA20-032 [pin]** A value supplied for an effective header parameter named `Accept`
(OA20-017) is sent as the `Accept` field in place of the one OA20-041 writes, and a
required one with no value takes that field, or `*/*` where OA20-041 would omit it. Once
OA31-115 withholds header parameters after a redirect to another origin, later requests
carry the `Accept` OA20-041 writes. The response is still read by its own `Content-Type`
(OA31-118), and `responseMedia` is still checked (OA31-117).

### 4.6 Destination

**OA20-033 [pin]** In place of OA31-086, OA31-087 and OA31-090, the effective servers come
from the entry document's `host` and `basePath` and the effective scheme list (OAS
§6.4.1.1, §6.4.7.1). OAS 2.0's defaults fill only a field that is missing.

- The effective scheme list is the Operation Object's `schemes` when present, else the
  entry document's. A present list is used as written, so an empty Operation `schemes`
  declares no scheme and falls back to nothing.
- With neither present, the list holds the scheme of the entry document's retrieval URI,
  "the one used to access the Swagger definition itself".
- The host is `host` when present, else the host and port of the retrieval URI, as "the
  host serving the documentation is to be used (including the port)".
- The base path is `basePath` when present, else empty, as the API is then "served
  directly under the host".

Each distinct scheme of the list, compared ignoring case and taken in order, gives one
effective server whose URL is `<scheme>://<host><basePath>`. A server whose scheme is not
`http` or `https` is unusable, as OA31-093 excludes it. Every server is unusable when
`host` holds anything but a host and an optional port, or when `basePath` does not begin
with `/` (§6.4.1.1). Braces in `basePath` are literal text, which OA31-091 encodes, since
it "does not support path templating". An unusable server still counts as effective
(OA31-023). When the list is empty, or a default needs a retrieval URI the source does not
have, no server is effective. The losing reading takes an empty list as absent and falls
back to the entry document's list or to the retrieval scheme, which sends a request the
operation's own declaration rules out.

**OA20-034 [pin]** In OA31-126 a `server.url` names an effective server by the URL OA20-033
writes for it, compared exactly. OAS 2.0 servers have no variables, so a
`server.variables` member naming one cannot be sent (OA31-089). OA31-088 and OA31-089
otherwise hold, and OA20-049 elects among several effective servers when context names
none. In OA31-130 the case of a relative server URL reads as the case
where OA20-033 gives no effective server, or gives one whose scheme or host comes from a
retrieval URI whose scheme is not `http` or `https`, and a context that proceeds holds
`server.baseUrl`. OA31-092 does not apply, since OAS 2.0 states no rule matching concrete
paths before templated ones, and OA31-133's limit for such paths reaches every key.

**OA20-049 [convention]** When context names no server, the effective server whose scheme is
`https` is elected, and where there is none, the one whose scheme is `http`. This takes the
place of OA31-130's first case when context names no server. A context `server.url` still
names either, and one that names no effective server still requires context. Where
several servers are effective and none is `http` or `https`, as `["ws", "wss"]` gives, the
request is excluded (OA20-046), as with one such server.

OAS 2.0 does not say which declared scheme to use (§6.4.1.1, §6.4.7.1). The servers of one
operation have the same host and base path (OA20-033) and differ only in how the request
travels. `https` is the safer form of the same host, since it encrypts the request and
checks who answers. So the choice has a safe answer, and the kind requires no context for
it. The order of `schemes` plays no part. To use `http` where both are declared, context
names that server in `server.url` (Q20-142). Practice differs. The client runtime
go-openapi/runtime 0.28.0 prefers `https`, while swagger-js 3.28.0 and Swagger Codegen
2.4.43 take the first scheme listed.

The election does not relax the rules on where a request may go. A server that OA20-035
allows only when context names it still needs context, and `http` is never used in its
place. The losing readings require context at every such call, or take the scheme listed
first, which can send a request unencrypted to a host that offers `https`.

**OA20-035 [pin]** A scheme or host OA20-033 takes from the retrieval URI comes from a
retrieval base in OA31-094's sense. With `location` alone, a server so formed is the
destination without context only while its origin is the origin of `location` as written,
and otherwise only `server.baseUrl` names it. A `server.url` naming a server whose scheme
and `host` the entry document writes literally names that server's origin under OA31-094.
The `schemes` of an Operation Object in a resource obtained by reference are live input,
as OA31-095 says of a server declared there, so a server they give is the destination only
at the origin of `location` as written or where context names it.

### 4.7 Security

**OA20-036 [incorporated]** OA31-096 holds with OAS 2.0's text. An Operation Object's
`security` "overrides any declared top-level security", and "To remove a top-level
security declaration, an empty array can be used" (OAS §6.4.7.1), so a present empty list
is the effective security and is never read as absent. Its Security Requirement Objects
are the alternatives, and all schemes of one are required (§6.4.26).

**OA20-037 [pin]** OAS §6.4.24 defines the scheme types `basic`, `apiKey` and `oauth2`, and
places an API key `in` `query` or `header`. In OA31-098 and OA31-101, `basic` reads as the
`http` `basic` scheme and `oauth2`, whatever its `flow` (OA20-039), as the bearer form
OA31-101 gives it, since OAS 2.0 does not say how an `oauth2` token is carried and RFC 6750
§2.1 is the placement OA31-101 pins. A scheme of another `type`, or an API key in another
location, is malformed, so an alternative naming it is unusable (OA31-023, OA31-098), in
place of OA31-098's conditions on `http` and `mutualTLS` schemes. OAS 2.0 has no `http`,
`openIdConnect` or `mutualTLS` scheme, and OA31-101's cookie placement does not arise. For a
scheme other than `oauth2`, a Security Requirement Object's array "MUST be empty" (§6.4.26),
and a nonempty one changes nothing, since scopes do not change the request (OA31-097). An
empty Security Requirement Object is an alternative that needs no credentials, as [OAS
3.0.4](https://spec.openapis.org/oas/v3.0.4.html) later stated.

**OA20-038 [pin]** An effective header parameter named `Authorization` (OA20-017) names the
field `basic` and `oauth2` credentials take. OA31-098's rules for a parameter sharing a
field with an API key apply to it for every group of the effective security that places
`Authorization`, with the parameter's value as the whole field value. A value the native
request gives it supplies those groups and is sent as the parameter, and a credential held
for them is neither compared nor sent. A parameter with no value takes the field value
OA31-101 writes for the credential the elected alternative holds. It takes no credential held
for another alternative, whose use of the same field elects nothing. An alternative covers a
required parameter with no value (OA31-098) when one of its groups places `Authorization`.
For it and for an API key parameter, only an absent one has no value, since `null` is a value
that cannot be sent (OA20-023). The losing reading ignores the parameter, as OAS 3.x directs,
and sends a credential the caller replaced.

**OA20-039 [pin]** OAS §6.4.24 gives each `oauth2` scheme one `flow`, `implicit`,
`password`, `application` or `accessCode`. A credential supplied for a scheme of any flow
is an access token, placed as OA20-037 says and elected, compared and refused only as
OA31-098, OA31-100 and OA31-127 say. The flows differ in nothing a request carries, so a
missing or unknown `flow` disables no alternative. How a host obtains a token, and whether
it offers a sign-in, is no part of what a binding means. The losing reading admits supplied
tokens only for the flows a sign-in could use, which leaves a `password` or `application`
scheme with no credential a caller could supply.

### 4.8 Responses

**OA20-040 [pin]** A Responses Object's keys are `default` and HTTP status codes (OAS
§6.4.11). OAS 2.0 defines no status ranges, so a key such as `2XX` declares no response,
has no range meaning and is ignored like other fields OAS does not define (OA31-023). A
final status selects the Response Object under its exact code, else under `default`, as
`default` documents "responses other than the ones declared for specific HTTP response
codes", and OA31-105 and OA31-117 take no range step. `failure` leaves that lookup
unchanged. An array `failure` is this kind's binding data, and as in OA31-046 it lists
exact codes from 300 to 599, without the ranges OAS 2.0 does not define. It holds no
`default`, which names a Response Object rather than a status. A status matches an entry
equal to it, so an unlisted status completes with `openbindings.openapi.status` whichever
Response Object it selects, and a string `failure` reaches any status. The losing readings
give `2XX` and `4XX` the range meaning of OAS 3.x, which OAS 2.0 never gave them, and let
`default` in `failure` match every undeclared code, which makes the outcome of a status
depend on which other codes the description happens to declare.

**OA20-041 [pin]** The effective produces is the Operation Object's `produces` when present,
an empty list included, else the entry document's (OAS §6.4.7.1). In place of the media
ranges OA31-105 reads from Response Objects, `Accept` lists the effective produces
entries, written and ordered as OA31-105 writes ranges. With `responseMedia`, it lists that
type, and when `failure` is an array, the effective produces entries as well. A
`responseMedia` must match an effective produces entry under OA31-105's comparison, else
the binding is unusable. With no effective produces entry that is a media range, `Accept`
is omitted or is `*/*`. OA31-105's other provisions hold.

**OA20-042 [pin]** OAS §6.4.12 lets a Response Object's `schema` have the root type `file`,
which declares "the response as being a file" (§6.3). When the Response Object a status
selects (OA20-040) declares one, directly or through a reference, content is read as its
octets, in Base64, whatever its `Content-Type`, in place of OA31-118 and OA31-121's table.
The checks before that table hold (OA31-117, OA31-119, OA31-120), `responseMedia`
included. A declared file is also one value under `responseRecords`, whatever type of
OA31-137 it arrives with. It is no event, so `output` has no `$json` for it (OA31-143).

OAS says that the reply is a file and not how a value holds one, so Base64 is this kind's
choice. It keeps every octet, whatever the file is and whatever charset its text uses. It
gives one kind of value for one declaration. It is the value a `type: file` parameter
takes (OA20-029), so a downloaded file can be uploaded unchanged. No 3.x line has this
type, so this differs from OA31-118. The losing reading follows the received
`Content-Type`, which gives a declared file as an object, a string or Base64 depending on
the reply.

A string `output` turns an ASCII file into text with `$base64decode($)`. That function gives
one character for each octet, so it does not decode other text. The UTF-8 file `é,1` gives
`Ã©,1`, and its reader decodes the Base64 instead.

**OA20-043 [pin]** OAS §6.4.12 says that without `schema` "no content is returned as part of
the response". So when the Response Object a status selects (OA20-040) declares none, zero
octets are no content, whatever the `Content-Type`, in place of OA31-119's reading of a
labelled empty reply. An empty `200` labelled `application/json` is then success without a
value. Content that arrives anyway is read under OA31-121, since the received response
still decides how it is read (OA31-118). The losing readings report the empty reply as a
failure, though the server did what the description says, or lose a value the server sent.
An empty reply where a `schema` is declared, or where no Response Object is selected,
follows OA31-119.

### 4.9 Interaction

**OA20-044 [convention]** OA31-037 to OA31-039 hold as the 3.1 document states them, with the
HTTP provisions they rest on, which are the same for every OpenAPI line. The operation's
request is sent once, and may be sent again only where OA31-038 and OA31-039 permit: a
request whose method is idempotent (RFC 9110 §9.2.2) and that received no response, or one
the protocol shows was not processed (RFC 9113 §8.7). Those rules permit a resend and never
require one, so an implementation that never resends conforms. This kind adds no retry of
its own: a final response, an exchange failure and a refusal are never answered by sending
again (OA31-133). A followed redirect is a new
request of the same invocation (OA31-114), not a resend. An invocation that ends in context
required, or completes unsuccessfully, is not resumed. Whether to invoke again is the
caller's choice, and an invocation supplying the context an earlier one required is formed
afresh from its own input value (OA31-125, OA31-131).

### 4.10 Pull

**OA20-045 [convention]** A pull is not required, and which operations it offers and how it
names them are free. For each binding it writes, it makes the claims of OpenBindings §5.3,
which hold only as this document gives the binding's behavior. A schema it writes is its
inference and validates nothing here (OA31-056). It writes no `media` for a choice the
description leaves open or that OA20-048 makes by convention, and on refresh it keeps a
`media` the author recorded. Every Operation Object under Paths stays a target
(OA20-015), and a binding without `media` stays valid and sends requests without content.

### 4.11 Exclusions and limits

**OA20-046 [exclusion]** In place of OA31-132's table, these are outside the accepted
domain, each for the reason given. A request that needs one is refused.

| Excluded | Applied by | Reason |
| --- | --- | --- |
| Documents of other OpenAPI lines | OA20-002, OA20-009 | This kind accepts one edition, and each other line has a kind of its own |
| Servers whose scheme is not `http` or `https`, `ws` and `wss` included | OA20-033, OA31-093 | This kind sends HTTP requests, and no binding data could state another protocol's exchange |
| Signed requests, such as AWS Signature Version 4 | This row | OAS 2.0 cannot declare one, and no binding or context data given before the request could state the signature |
| A `body` value under a form media type | OA20-030 | OAS §6.4.9 describes form content by `formData` parameters, so binding data could only state a mapping the description does not support |

OA31-132 then lists cases that PB-02 allows no reason to leave out, each to be admitted or
given a reason before publication. Three of them reach OAS 2.0: requests with `multipart/*`
content other than `multipart/form-data` (OA31-073), text in a charset other than UTF-8 or
US-ASCII, except in a file response (OA31-074, OA31-121, OA20-042), and part names that
OA31-082 cannot send. One answer serves every OpenAPI line, so the 3.1 document's holds
here.

OA31-132's rows for webhooks and callbacks and for `http` schemes do not arise under OAS
2.0.

**OA20-047 [limit]** OA31-133 applies with these changes.

- A description that models authorization as a header parameter supplies the field
  through it (OA20-038), and its 401 follows OA31-124.
- A header parameter named `Cookie` is an ordinary header, as OAS 2.0 has no cookie
  parameters or cookie API keys.
- OA31-133's item on form property schemas does not arise. A form field carries octets only
  as a `type: file` parameter.
- OA31-133's item on XML holds, Base64 for `application/xml` without a `charset` included. Its
  XML Object is that of OAS §6.4.19. A declared file is Base64 under every XML type (OA20-042).
- Text is one string whatever `type` the response's `schema` declares (OA31-121). A body
  `42` under `text/plain` is `"42"`, and `"output": "$number($)"` gives the number.
- A request whose path another Paths key also matches goes as built (OA20-034).
- `[]` and `[""]` under a separator give the same empty value, which OAS 2.0 gives no way
  to tell apart.
- A query or form field with a name only, which `allowEmptyValue` permits (OAS §6.4.9),
  is never formed from a value. An empty value goes as `name=` or an empty field, and only for a
  parameter declaring `allowEmptyValue: true` (OA20-024).
- Where the media type stays open, content goes only once the binding's `media` names one
  (OA20-027 to OA20-029, OA20-048).

### 4.12 Where the two texts agree (informative)

The incorporated rules apply unchanged in these matters.

- The representation, YAML and key gates (OA31-012), read as this kind's pins (OA20-009).
- Obtaining documents, their bases and the host's role (OA31-014 to OA31-018).
- Exact Paths keys, effective parameters in order, path template expressions and the
  merging of Path Item `$ref` chains (OA31-026 to OA31-031, OA20-015).
- Interaction, repeats and outcomes (OA31-037 to OA31-040), as OA20-044 restates them.
- Value adaptation, member maps and the JSONata evaluation boundary (§8), which no OAS text
  governs. An `input` that yields nothing gives the native request `{}` (OA31-041), and an
  `output` that yields nothing leaves a success without a value (OA31-045).
- Number text, percent-encoding in paths and queries, and query order (OA31-060, OA31-064,
  OA31-068, OA31-069).
- JSON, text and octet bodies and content with every method (OA31-073 to OA31-075), with
  `text/json` as JSON in requests and responses, request fields, redirects and request
  equality (§9.7 to §9.9).
- Responses, the response view, a 401, and records and events (§10), except where OA20-040
  to OA20-043 differ. A cut-off reply, and one whose end only the closed connection shows,
  end as OA31-117 and OA31-141 say.
- Context, credentials bound to canonical origins and the cases requiring context (§11),
  with OA20-034's reading of `server`.
- OA31-109 does not arise, since OAS 2.0 has no `trace` operation.

## 5. Rules

Each rule is the paragraph carrying its identifier. This table gives every rule in order,
the OAS 2.0 sections it rests on, and the incorporated rules it changes. The rules from
OA20-007 on are the differences.

| Rule | Label | OAS 2.0 | Incorporated rules |
| --- | --- | --- | --- |
| OA20-001 | convention | | Replaces OA31-001 |
| OA20-002 | convention | §6.4.1.1 | Replaces OA31-002 |
| OA20-003 | convention | | Incorporates OA31-003 to OA31-143 |
| OA20-004 | convention | | Extends OA31-004 |
| OA20-005 | convention | §6.1, §6.4.17 | Changes OA31-008 and OA31-009 |
| OA20-006 | convention | As its table gives | Renumbers OAS citations |
| OA20-007 | convention | §6.4.1.1 | Changes OA31-010 |
| OA20-008 | pin | | Changes OA31-011 |
| OA20-009 | pin | §6.1, §6.4.1.1 | Changes OA31-012 and replaces OA31-013 |
| OA20-010 | convention | §6.4.1.1, §6.4.5, §6.4.7.1, §6.4.11 | Applies OA31-012 and changes OA31-023 |
| OA20-011 | incorporated | §6.4.6.1, §6.4.17, §6.4.18 | Replaces OA31-019 and grounds OA31-020 |
| OA20-012 | pin | §6.4.17 | Grounds OA20-011 |
| OA20-013 | pin | §6.4.1.1 | Changes OA31-022 |
| OA20-014 | convention | §6.4.6.1 | Replaces OA31-024's members and schema |
| OA20-015 | pin | §6.4.5, §6.4.6.1 | Replaces OA31-025 and grounds OA31-026 to OA31-028 |
| OA20-016 | pin | §6.4.9 | Grounds OA31-030 |
| OA20-017 | pin | §6.4.9 | Replaces OA31-032 |
| OA20-018 | pin | §6.4.6.1, §6.4.7.1, §6.4.9, §6.4.10 | Changes OA31-023 and applies OA31-029 |
| OA20-019 | convention | §6.4.9 | Replaces OA31-053 |
| OA20-020 | convention | §6.4.9 | Changes OA31-023, OA31-054, OA31-055 and OA31-075 |
| OA20-021 | pin | §6.4.17, §6.4.18, §6.4.18.1, §6.4.18.2.1, §6.4.18.3.6 | Changes OA31-056 |
| OA20-022 | incorporated | §6.4.9, §6.4.10 | Replaces OA31-058, OA31-059, OA31-061 to OA31-063, OA31-065, OA31-066, OA31-070 and OA31-072 |
| OA20-023 | pin | §6.4.9 | Applies OA31-056 and OA31-060 |
| OA20-024 | pin | §6.4.9 | Changes OA31-055 and OA31-056, and applies OA31-091 and OA31-098 |
| OA20-025 | pin | §6.4.9, §6.4.10 | Replaces OA31-067 |
| OA20-026 | pin | | Applies OA31-064, OA31-068, OA31-069 and OA31-071 |
| OA20-027 | pin | §6.4.1.1, §6.4.7.1, §6.4.9 | Changes OA31-023, OA31-033, OA31-035 and OA31-036 |
| OA20-048 | convention | §6.4.7.1, §6.4.9 | Changes OA31-033 |
| OA20-028 | pin | | Applies OA31-033 |
| OA20-029 | pin | §6.4.9 | Replaces OA31-076 to OA31-085 except where it applies them, and changes OA31-136 |
| OA20-030 | exclusion | §6.4.9 | Changes OA31-073 |
| OA20-031 | pin | §6.4.9 | Changes OA31-056 and OA31-104 |
| OA20-032 | pin | §6.4.9 | Changes OA31-104 and OA31-105 |
| OA20-033 | pin | §6.4.1.1, §6.4.7.1 | Replaces OA31-086, OA31-087 and OA31-090 |
| OA20-034 | pin | | Changes OA31-088, OA31-089, OA31-126 and OA31-130, and displaces OA31-092 |
| OA20-049 | convention | §6.4.1.1, §6.4.7.1 | Changes OA31-088 and OA31-130 |
| OA20-035 | pin | §6.4.1.1 | Applies OA31-094 and OA31-095 |
| OA20-036 | incorporated | §6.4.7.1, §6.4.26 | Grounds OA31-096 |
| OA20-037 | pin | §6.4.24, §6.4.26 | Changes OA31-098 and OA31-101 |
| OA20-038 | pin | §6.4.9 | Extends OA31-098 |
| OA20-039 | pin | §6.4.24 | Applies OA31-098, OA31-100, OA31-101 and OA31-127 |
| OA20-040 | pin | §6.4.11 | Changes OA31-046, OA31-105 and OA31-117 |
| OA20-041 | pin | §6.4.1.1, §6.4.7.1 | Changes OA31-105 |
| OA20-042 | pin | §6.3, §6.4.12 | Changes OA31-118, OA31-121 and OA31-137 |
| OA20-043 | pin | §6.4.12 | Changes OA31-119 and applies OA31-118 |
| OA20-044 | convention | | Applies OA31-037 to OA31-039 |
| OA20-045 | convention | | None |
| OA20-046 | exclusion | §6.4.9, §6.4.24 | Replaces OA31-132's table |
| OA20-047 | limit | §6.4.9, §6.4.19 | Changes OA31-133 |
