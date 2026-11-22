# `openbindings.openapi-3.1` kind

**Status: unpublished candidate.** This document defines the candidate kind
`openbindings.openapi-3.1@1`. The project has not published it under the
[binding-specification lifecycle](../README.md#publication-lifecycle), so it changes in
place ([PB-03](../PROJECT-POLICY.md#pb-03-published-meaning-and-revisions)), and the
identifier names nothing an implementation may claim. Until publication, implementations
use private kind strings of their own, so a stored document cannot change meaning when
this text does.

## 1. Status and identifier

**OA31-001 [incorporated]** A source's kind gives the source's data, and the data of each binding
naming the source, their meaning (Core §6). A source of this kind carries or addresses an
OpenAPI 3.1 description, and a binding naming it identifies one operation in it. This
document says what acting on such a binding means: the HTTP request that results, how the
response becomes the operation's value or outcome, which choices the caller supplies, and
where credentials may go.

**OA31-002 [convention]** The candidate identifier is `openbindings.openapi-3.1@1`, spelled as
[PB-01](../PROJECT-POLICY.md#pb-01-exact-project-identifiers) prescribes. The kind covers
the OpenAPI 3.1 line alone, as OAS §4.1 puts the feature set in `major.minor`; other
lines, 2.0 included, are outside it (§5.2, §12).

## 2. Conventions

**OA31-003 [incorporated]** The key words MUST, MUST NOT, REQUIRED, SHOULD, SHOULD NOT, MAY and
OPTIONAL are interpreted as described in BCP 14
([RFC 2119](https://www.rfc-editor.org/rfc/rfc2119),
[RFC 8174](https://www.rfc-editor.org/rfc/rfc8174)) only when they appear in all
capitals.

**OA31-004 [convention]** Every normative paragraph carries a rule identifier and one of six
provenance labels; §15 lists them in order:

| Label | Meaning |
| --- | --- |
| `[incorporated]` | The cited source states the rule. |
| `[pin]` | The cited authority is ambiguous or silent on something that changes the effect at the target or the caller's values or outcome, and this document decides, naming the losing reading where it is not obvious. |
| `[convention]` | No authority speaks; this document decides. |
| `[configuration point]` | The caller supplies the choice; the rule says where. |
| `[exclusion]` | Outside the accepted domain, with what would reopen it. |
| `[limit]` | Admitted, with what is not covered. |

The status line, the overview (§4), §13, §14, examples, and paragraphs that explain the
rule before them carry no label and add no requirement. The corpus in
[`conformance/`](conformance/README.md) is informative: where it and this text differ,
the text governs and the difference is a defect in one of them.

**OA31-005 [convention]** These terms are defined in words any kind can use:

- **Caller**: who supplies an invocation's input and context and receives its outcome.
- **Host**: the environment that performs an implementation's network requests and holds
  its policy (bounds, permitted destinations, trust anchors).
- **Invocation**: one act on a binding, ending in exactly one outcome (§7).
- **Context**: the values an invocation receives beside its input value that are not
  caller-facing (Core §3); §11 defines the members this kind reads.
- **Native input**: the value the kind's interaction is formed from; here, the native
  request (§9.1). Value adaptation (§8) turns the operation's input value into it.
- **Input closes**: the caller signals that no further input value will arrive.
- **Target**: what a binding identifies; here, one Operation Object (§6.2).
- **Sent**: a request is sent once any octet of it may have been written to a connection.
- **Refused**: the invocation completes unsuccessfully before the operation's first
  request is sent. A failure the implementation knows came before sending is a refusal.
- **Context required**: the invocation completes unsuccessfully, describing context with
  which a later invocation can proceed.
- **Exchange failure**: the invocation completes unsuccessfully after a request may have
  been sent, without a complete final response, including any failure the implementation
  cannot place before sending, so both outcomes stay truthful on hosts that cannot tell.
- **Cancelled**: the caller abandoned the invocation.
- **Not valid**: said of source or binding data outside §5.1 or §6.1. **Unusable**: said
  of a declaration, a source or a binding the kind cannot act on. **Cannot be sent**: said
  of a condition of one invocation's request. Every invocation depending on any of them
  is refused.
- **Pull**: reading a source to list what it offers as operations and bindings (§14).

The words for not proceeding differ in what fails: the data (not valid), a declaration
(unusable), this request (cannot be sent); all end refused.

**OA31-006 [convention]** An implementation conforms when every invocation it does not refuse
sends the request, and ends in the value and outcome, this document states. Refusing is
always allowed, but only before the first request is sent, so an implementation that
cannot evaluate a binding's string `input`, `output` or `failure` refuses before sending.
This document says what acting on a binding means, never what must be supported.

**OA31-007 [convention]** A kind's own outcome identifiers are spelled
`openbindings.<family>.<reason>`. This kind's family is `openapi`, shared with the kinds
of the other OpenAPI lines.

**OA31-008 [convention]** "OAS §x" cites OpenAPI 3.1.2 and "Core §x" OpenBindings 0.2.0; RFCs are
cited by number and section at §3's editions. Type, subtype and parameter names of media
types, `charset` values, header field names and origins' schemes and hosts compare
ignoring ASCII case.

## 3. Authorities

**OA31-009 [convention]** The OpenBindings Core authority is one exact version.
This kind incorporates [OpenBindings Specification 0.2.0](../../openbindings.md).

**OA31-010 [convention]** Each other authority is incorporated at one edition:

| Authority | Edition | Governs |
| --- | --- | --- |
| OpenAPI Specification | [3.1.2](https://spec.openapis.org/oas/v3.1.2.html) | The description: paths, parameters, media, servers, security |
| JSONata | jsonata-js at tag v2.2.2, commit `6c7e95fdbf4405a1e741852a7cd8cd985b4305bb`: the documentation in [`docs`](https://github.com/jsonata-js/jsonata/tree/6c7e95fdbf4405a1e741852a7cd8cd985b4305bb/docs) and the test suite in [`test/test-suite`](https://github.com/jsonata-js/jsonata/tree/6c7e95fdbf4405a1e741852a7cd8cd985b4305bb/test/test-suite) | String `input`, `output` and `failure` (§8.5) |
| YAML | [1.2.2](https://yaml.org/spec/1.2.2/) | Description text (§5.2) |
| JSON | [RFC 8259](https://www.rfc-editor.org/rfc/rfc8259); [RFC 8785](https://www.rfc-editor.org/rfc/rfc8785) §3.2.2.2 and §3.2.3 | Values; member order and escapes where octets depend on them (§9.3) |
| JSON Schema | Draft 2020-12, [Core](https://json-schema.org/draft/2020-12/json-schema-core.html) and [Validation](https://json-schema.org/draft/2020-12/json-schema-validation.html), the dialect OAS §4.8.24 incorporates | Data schemas, Schema Object references, form property schemas |
| URI | [RFC 3986](https://www.rfc-editor.org/rfc/rfc3986) | `location`, references, target URLs |
| URI templates | [RFC 6570](https://www.rfc-editor.org/rfc/rfc6570), through OAS Appendix C | Parameter styles |
| JSON Pointer | [RFC 6901](https://www.rfc-editor.org/rfc/rfc6901), through OAS §4.6 | Reference fragments |
| HTTP semantics | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110) | The exchange |
| HTTP caching | [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111) | Reusing a retrieved description (§5.3) |
| Cookies | [RFC 6265](https://www.rfc-editor.org/rfc/rfc6265) | Cookie parameters and API keys |
| Origins | [RFC 6454](https://www.rfc-editor.org/rfc/rfc6454) | Destination and credential keys (§11.2) |
| URL Standard | [Commit snapshot `55d6699373ba68a16ec182f34222a74ed8bc3dac`](https://url.spec.whatwg.org/commit-snapshots/55d6699373ba68a16ec182f34222a74ed8bc3dac/) (the August 2026 Review Draft) | Target URLs and hosts (§9.5) |
| Bearer tokens | [RFC 6750](https://www.rfc-editor.org/rfc/rfc6750) | `bearer`, `oauth2`, `openIdConnect` credentials |
| Loopback | [RFC 8252](https://www.rfc-editor.org/rfc/rfc8252) §8.3 | Grounds of the loopback pin (§9.6) |
| Basic authentication | [RFC 7617](https://www.rfc-editor.org/rfc/rfc7617) | `basic` credentials |
| Base64 | [RFC 4648](https://www.rfc-editor.org/rfc/rfc4648) §4 and §§3.2 to 3.5 | Octet values |
| Media suffixes | [RFC 6839](https://www.rfc-editor.org/rfc/rfc6839) §3.1 | `+json` types |
| Form data | [RFC 7578](https://www.rfc-editor.org/rfc/rfc7578), through OAS §4.8.15.3 | `multipart/form-data` content |
| MIME media types | [RFC 2046](https://www.rfc-editor.org/rfc/rfc2046) | Grounds of the text charset pins (§9.4, §10.2) |
| ECMAScript | ECMA-262, 11th edition (2020), the edition Core §13.1 cites | JSONata regular expressions and number text (§8.5) |

Informative: the WHATWG Fetch Standard (§9.8), W3C Secure Contexts (§13) and IEEE 754
(§8.5) are named as grounds of rules whose content this document states in full.

**OA31-011 [pin]** The URL Standard is cited by commit snapshot, the form WHATWG designates for
frozen citations; its living text, the losing reading, has no fixed revision.

**OA31-012 [convention]** Core governs first, then OAS 3.1.2 with what it incorporates, then this
document where those are silent or ambiguous. Where two incorporated authorities differ,
the rule meeting the difference names its choice.

## 4. Overview (informative)

A binding names one operation of the source's OpenAPI document by path and method. The
caller's input value becomes a native request, `{path, query, header, cookie, body}`:
directly, through a member map naming the input member that fills each slot, or through a
JSONata expression. The kind serializes it into one HTTP request as OpenAPI describes,
sends it to the server the document and context select with the credentials context
holds for that destination, and turns the final response into at most one output value
or an outcome. This OBI binds `getTask` to an embedded description:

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
      "kind": "openbindings.openapi-3.1@1",
      "data": {
        "location": "https://api.example.com/openapi.json",
        "document": {
          "openapi": "3.1.1",
          "info": {"title": "Tasks", "version": "1.4.0"},
          "servers": [{"url": "https://api.example.com/v1"}],
          "security": [{"apiKey": []}],
          "paths": {
            "/tasks/{taskId}": {
              "get": {
                "operationId": "getTask",
                "parameters": [
                  {"name": "taskId", "in": "path", "required": true, "schema": {"type": "string"}},
                  {"name": "fields", "in": "query", "explode": false, "schema": {"type": "array", "items": {"type": "string"}}}
                ],
                "responses": {
                  "200": {"description": "The task.", "content": {"application/json": {}}},
                  "404": {"description": "No such task.", "content": {"application/problem+json": {}}}
                }
              }
            }
          },
          "components": {
            "securitySchemes": {
              "apiKey": {"type": "apiKey", "in": "header", "name": "X-API-Key"}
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

The example writes the candidate identifier for readability; a document stored today
carries its implementation's private kind string. The caller invokes `getTask.tasks` with
this input and context:

```json
{"id": "t-42", "fields": ["title", "done"]}
```

```json
{"credentials": {"https://api.example.com": {"apiKey": "k-123"}}}
```

The member map puts the input member `id` in the path parameter `taskId` and `fields` in
the query parameter `fields`. The embedded document's one server makes the destination
origin `https://api.example.com`, where context holds a credential for the one security
alternative, `apiKey`. The request is:

```http
GET /v1/tasks/t-42?fields=title,done HTTP/1.1
Host: api.example.com
Accept: application/json, application/problem+json
X-API-Key: k-123
```

An implementation also sends `Accept-Encoding` and its own `User-Agent` (§9.7). A
`200 OK` with `Content-Type: application/json` and `{"id": "t-42", "title": "Ship"}`
succeeds with that JSON value. A `404` completes with `openbindings.openapi.status` and
no value, as the binding has no `failure`; §10.3 shows one that maps it.

A write sends a body. Suppose the same description also declares:

```json
{
  "/projects/{projectId}/tasks": {
    "post": {
      "parameters": [
        {"name": "projectId", "in": "path", "required": true, "schema": {"type": "string"}},
        {"name": "api-version", "in": "query", "required": true, "schema": {"type": "string"}}
      ],
      "requestBody": {
        "required": true,
        "content": {"application/vnd.tasks+json": {}, "application/json": {}}
      },
      "responses": {"201": {"description": "Created.", "content": {"application/json": {}}}}
    }
  }
}
```

and a binding with this data:

```json
{
  "path": "/projects/{projectId}/tasks",
  "method": "post",
  "media": "application/vnd.tasks+json",
  "input": {
    "path": {"projectId": "project"},
    "query": {"api-version": {"const": "2026-01-01"}},
    "body": "*"
  }
}
```

The input `{"project": "p-7", "title": "Ship it", "ticket": 9007199254740993}` sends:

```http
POST /v1/projects/p-7/tasks?api-version=2026-01-01 HTTP/1.1
Host: api.example.com
Accept: application/json
Content-Type: application/vnd.tasks+json
X-API-Key: k-123

{"ticket":9007199254740993,"title":"Ship it"}
```

Two concrete JSON media types are declared, so `media` names one. The constant slot
supplies `api-version`; `"*"` makes the body every input member no other slot names. The
number keeps its digits, and any JSON text of the same value is the same content (§9.9).

## 5. Source data

### 5.1 Forms

**OA31-013 [convention]** Source data is an object holding `document`, `location`, or both.
Members whose names begin with `x-` carry no meaning, by analogy with Core §12, which does
not itself reach data. Absent data, other values and any other member are not valid:

| Member | Value | Meaning |
| --- | --- | --- |
| `document` | An object, or a string | The entry document: an object is its JSON value, a string is its text (§5.2) |
| `location` | A string holding an absolute URI (RFC 3986 §4.3) with no fragment and no userinfo (RFC 3986 §3.2.1) | The entry document's retrieval URI (§5.3) |

**OA31-014 [convention]** Source data is valid only when it satisfies this schema, `location` meets
the URI grammar above, and an embedded `document` passes the load gates of §5.2:

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "document": {
      "oneOf": [
        {
          "type": "object",
          "required": ["openapi"],
          "properties": {"openapi": {"type": "string", "pattern": "^3\\.1\\.(0|[1-9][0-9]*)$"}}
        },
        {"type": "string"}
      ]
    },
    "location": {"type": "string", "pattern": "^[A-Za-z][A-Za-z0-9+.-]*:[^#]*$"}
  },
  "patternProperties": {"^x-": true},
  "additionalProperties": false,
  "anyOf": [{"required": ["document"]}, {"required": ["location"]}]
}
```

**OA31-015 [pin]** With `document` alone, the entry document is embedded and has no base URI. With
`location` alone, it is what dereferencing `location` obtains (§5.3). With both, `document`
is the entry document, `location` its retrieval URI and base (RFC 3986 §5.1.3), never
dereferenced to obtain the entry document.

### 5.2 Load gates

**OA31-016 [pin]** These gates, and no others, make a whole source unusable before its targets are
considered. Failing one makes embedded source data not valid, and a retrieved source
unusable for that use:

| Gate | Passes when |
| --- | --- |
| Obtaining | A `location`-only source's entry document is obtained (§5.3) |
| Representation | The document is a JSON object, or text that is UTF-8 (a leading byte order mark ignored) and either a JSON text (RFC 8259), read as JSON, or one YAML 1.2.2 document, read as YAML |
| Scalars and keys | YAML plain scalars resolve under the Core schema (YAML 1.2.2 §10.3) with tags limited to the JSON types, as OAS §4.2 requires; every resolved value is a JSON value (no non-finite number, no cycle); every mapping key is a scalar read as its text; no object or mapping repeats a key |
| Root | The document is an object |
| Edition | Its `openapi` is a string `3.1.` followed by a patch number |

Under the Core schema an unmatched plain scalar is a string, so ordinary unquoted YAML
(`type: object`, `openapi: 3.1.0`) reads as written; YAML 1.2.2's JSON schema, the losing
reading, makes it an error. A key written `200` is read as `"200"`, a tolerance this
document names, since OAS §4.8.16.2 requires quotes. Reading JSON text as JSON keeps it
exact, which YAML parsers do not always do.

**OA31-017 [pin]** Every document passing the edition gate is read under OAS 3.1.2, since "the
patch version SHOULD NOT be considered by tooling" (OAS §4.1).

### 5.3 Obtaining a document

**OA31-018 [pin]** A URI is dereferenced under its scheme's rules, and whether that succeeded is
the scheme's affair. For `http` and `https`, the representation is the content of a
complete final `200` response, codings removed (§10.2); a `206` holds only part of a
description, and every other response, transport failure or truncation is a failure to
obtain it. A stored response that RFC 9111 §4 allows reusing counts as obtained.

**OA31-019 [pin]** A retrieval request carries no credential, no cookie, no `Accept` field and no
field §9.7 forbids, and sends `Accept-Encoding` as §9.7 does. It follows redirects as §9.8
does, and an `https` retrieval verifies the server's identity (RFC 9110 §4.3.4).

**OA31-020 [pin]** One invocation, or one pull, acts on one reading of each resource it uses, the
entry document and each referenced resource alike; a copy the host holds for that URI
counts as a reading of it. Obtaining is no part of the operation, and is subject to the
host's destination policy.

**OA31-021 [incorporated]** A retrieved resource's base is its retrieval URI after redirects (RFC
3986 §5.1.3). The live-document rule of §9.5 is anchored on `location` as written, not on
this base.

### 5.4 References and defects

**OA31-022 [incorporated]** An OpenAPI reference (a Reference Object or a Path Item `$ref`)
resolves against the base of the document holding it, and a reference inside a Schema
Object follows JSON Schema 2020-12: the nearest enclosing `$id`, then the document's base,
with plain-name fragments naming anchors (OAS §4.6).

**OA31-023 [pin]** A fragment of an OpenAPI reference into a JSON or YAML resource is a JSON
Pointer (RFC 6901); OAS §4.6 says SHOULD. An external reference resolves to what
dereferencing its URI obtains (§5.3). A reference whose URI holds userinfo, or that is
relative in a document with no base, cannot be resolved. The edition gate applies to the
entry document only.

**OA31-024 [limit]** Source data carries one document. A multi-file description is used through
the references it holds, or bundled into one document; this kind defines no member that
carries several documents.

**OA31-025 [pin]** A security scheme name in a Security Requirement Object resolves against the
entry document's Components Object, also in a referenced document, as OAS §4.3.3
recommends where it leaves the choice open.

**OA31-026 [pin]** A defect stays with the declaration that owns it: an unresolvable reference, a
malformed declaration or a missing field makes only that declaration unusable, and only
what depends on it is refused. A target depends on its Paths entry and Path Item chain,
its Operation Object, its effective parameters, its request body when content is sent,
its effective servers, and its Response Objects' media keys (§9.7). A defective security
scheme disables only the alternatives that name it (§9.6). A defect in `info`, `tags`, an
unused component or another operation affects no target.

## 6. Binding data and target

### 6.1 Members

**OA31-027 [convention]** Binding data is an object holding `path` and `method`, optionally
`media`, `input`, `output` and `failure`, and meaningless `x-` members. Absent data, other
values and any other member are not valid:

| Member | Value | Meaning |
| --- | --- | --- |
| `path` | A string | An exact key of the entry document's Paths Object (§6.2) |
| `method` | `get`, `put`, `post`, `delete`, `options`, `head`, `patch` or `trace` | The Path Item field holding the target |
| `media` | A string | The request content's media type, where §6.3 needs one |
| `input` | A member map, or a string | How the input value becomes the native request (§8.2) |
| `output` | A string | A JSONata expression shaping a final 2xx response (§8.4) |
| `failure` | A string, or an array of response keys | Which final non-2xx responses become values (§8.4) |

**OA31-028 [convention]** Binding data is valid only when it satisfies this schema, its strings are
JSONata expressions where §8.5 reads them, and its `media` is a media type (RFC 9110
§8.3.1) with no CR, LF or `boundary` parameter:

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "path": {"type": "string", "pattern": "^/"},
    "method": {"enum": ["get", "put", "post", "delete", "options", "head", "patch", "trace"]},
    "media": {"type": "string"},
    "input": {
      "oneOf": [
        {"type": "string"},
        {
          "type": "object",
          "properties": {
            "path": {"$ref": "#/$defs/slots"},
            "query": {"$ref": "#/$defs/slots"},
            "header": {"$ref": "#/$defs/slots"},
            "cookie": {"$ref": "#/$defs/slots"},
            "body": {"$ref": "#/$defs/slot"}
          },
          "additionalProperties": false
        }
      ]
    },
    "output": {"type": "string"},
    "failure": {
      "oneOf": [
        {"type": "string"},
        {"type": "array", "items": {"type": "string", "pattern": "^[345](XX|[0-9]{2})$"}, "uniqueItems": true}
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

### 6.2 The target

**OA31-029 [pin]** `path` matches a key of the entry document's Paths Object exactly, with no
template matching, case folding or normalization, and `method` is the lowercase Path Item
field, sent as its uppercase HTTP method token. A `path` naming no key, or a `method`
naming no Operation Object in the resolved Path Item, makes the binding unusable. Only the
entry document's Paths Object contributes targets, as only it contributes URLs (OAS
§4.3.3). A Paths key holding `?` or `#` makes its targets unusable.

**OA31-030 [incorporated]** Webhooks and callbacks describe requests the API makes (OAS §4.8.1.1,
§4.8.18) and are never targets. An operation that declares callbacks is a target, and its
callbacks do not affect its request.

**OA31-031 [pin]** A Path Item `$ref` merges the Path Item it names into the referring one through
the whole chain. A field that changes a request (a method, `parameters` or `servers`)
present in two Path Items of the chain, or a chain returning to a Path Item already in it,
makes the Path Item unusable; OAS §4.8.9.1 leaves both undefined. The linking `$ref`
fields, `summary`, `description` and `x-` members are not conflicts.

**OA31-032 [pin]** The effective parameters are the Path Item's `parameters` in array order, each
one the Operation Object overrides replaced in place by the Operation's, followed by the
Operation's remaining parameters in array order. A parameter is identified by `name` and
`in` (OAS §4.8.9.1, §4.8.10.1); a list holding one parameter twice is unusable.

**OA31-033 [pin]** Header parameter names compare ignoring ASCII case, as HTTP field names do (OAS
§4.8.12.1): an Operation header parameter overrides a Path Item one equal ignoring case,
and two effective header parameters equal ignoring case make the target unusable. Other
names compare exactly: "Parameter names are case sensitive" (OAS §4.8.12.2.1).

**OA31-034 [pin]** Each template expression in `path` corresponds to a path parameter, as OAS
§4.8.12.2.1 requires; a template expression without one, or a path parameter in no
template expression, makes the target unusable.

**OA31-035 [incorporated]** A header parameter named `Accept`, `Content-Type` or `Authorization`
"SHALL be ignored" (OAS §4.8.12.2.1): it is not an effective parameter.

### 6.3 Request media

**OA31-036 [pin]** When a request has content, its media type is chosen as follows. OAS §4.8.13.1
says the most specific matching key applies, not who chooses among keys:

1. With `media`, which must be concrete (no `*`), the applicable Media Type Object is the
   most specific declared key matching it (RFC 9110 §12.5.1): a key matches when its type
   and subtype equal `media`'s or are wildcards, and `media` carries each of the key's
   parameters with an equal value. A key with more parameters is more specific, then
   `type/subtype` before `type/*` before `*/*`. If none matches, the binding is unusable.
2. Without `media`, a single concrete declared key is the media type; among several keys,
   exactly one concrete JSON type (`application/json`, or a `+json` subtype per RFC 6839
   §3.1) is; a single key `*/*` or `application/*` resolves to `application/json`.
   Otherwise content cannot be sent.

**OA31-037 [pin]** Parameter values compare ignoring ASCII case for `charset`, exactly otherwise,
and a quoted value equals the same unquoted value. Two declared keys equal under these
comparisons, and a key that is not a media type, carries `boundary` or holds CR or LF,
make the request body unusable.

**OA31-038 [pin]** `Content-Type` is `media` as written; else the chosen concrete key as written;
else, for a range, `application/json`. `multipart/form-data` adds the boundary §9.4
chooses.

So `{application/vnd.acme+json, */*}` sends `application/vnd.acme+json`, `{text/plain,
*/*}` needs `media`, and `"media": "text/plain; format=flowed"` against
`{text/plain; format=fixed, text/*}` applies `text/*`. Media is binding data, not
context, because it decides how the input value becomes octets.

## 7. Interaction

**OA31-039 [convention]** An invocation takes at most one input value. Its request is formed from
that value, or from none, once input closes; a second value refuses the invocation before
anything is sent.

**OA31-040 [convention]** An invocation sends one request of the operation, plus the redirects it
follows (§9.8). The implementation never sends a request again.

**OA31-041 [incorporated]** A transport below the implementation may resend a request whose method
is idempotent (RFC 9110 §9.2.2) when no response to it was received.

**OA31-042 [pin]** That permission applies at the kind's level: a resent idempotent request is
still the invocation's one request, and a request whose method is not idempotent (`POST`,
`PATCH`) is never resent.

**OA31-043 [convention]** An invocation yields at most one output value, read from the complete
final response, and only when it succeeds. A value is never emitted before the outcome is
known, so no partial output precedes an unsuccessful completion.

**OA31-044 [convention]** An invocation ends in exactly one of these outcomes:

| Outcome | When | Value |
| --- | --- | --- |
| Success | A complete final 2xx, or a final non-2xx that `failure` maps (§10.1) | Zero or one |
| Refused | Before sending: data not valid, something unusable, a request that cannot be sent, a failed string `input`, or a host refusal | None |
| Context required | Before sending, in a case of §11.4; or after a first-request 401 (§10.4) | None |
| Unsuccessful, `openbindings.openapi.status` | A final non-2xx that nothing maps, and every 407 | None |
| Unsuccessful, `openbindings.openapi.response` | A complete final response that cannot become a value: unreadable content, or a failed `output` or `failure` | None |
| Exchange failure | After a request may have been sent, with no complete final response: a transport failure, truncation, or a redirect failure of §9.8 | None |
| Cancelled | The caller abandoned the invocation; if a request was sent, its effects may have happened | None |

**OA31-045 [convention]** The two identifiers tell an API that answered no from an answer that
could not be read, and carry no data: no status, header or body reaches the caller except
through value adaptation (§8). Keeping protocol facts out of operation values is what lets
one operation be bound over another protocol without its callers changing.

## 8. Value adaptation

### 8.1 The three slots

**OA31-046 [convention]** Value adaptation sits between the operation's values and the kind's
native ones. `input` turns the operation's input value into the native input; `output`
shapes a successful response into the output value; `failure` says which unsuccessful
responses become output values. Here the native input is the native request (§9.1) and
the response view is §10.3's.

### 8.2 `input`

**OA31-047 [convention]** `input` takes one of three forms:

- **Absent.** The input value is the native request; with no input value, the native
  request is `{}`.
- **A member map.** An object of the native request's shape whose slots name where each
  value comes from (§8.3).
- **A string.** One JSONata expression, evaluated once over the input value alone (§8.5),
  with `$` undefined when there is no input value. An undefined result is `{}`.

**OA31-048 [convention]** In every form the result must be a native request (§9.1); otherwise the
request cannot be sent. Any number taken from the input value keeps its exact value.

### 8.3 The member map

**OA31-049 [convention]** Each slot of a member map is a parameter slot (`path`, `query`, `header`
or `cookie`, then a declared parameter name) or the `body` slot, and holds one of:

| Slot value | Supplies |
| --- | --- |
| A string | The top-level member of the input value with that name; nothing when it is absent; `null` when it is `null` |
| `{"const": <value>}` | That JSON value, as if supplied |
| `"*"`, in the `body` slot only | An object of every input member that no other slot names, `{}` included, when the input value is an object |

**OA31-050 [convention]** One member may supply several slots. Members the map names nowhere, and
not gathered by `"*"`, never reach the request. An input value that is not an object, or
no input value, has no members: member slots supply nothing, constants apply, and a `"*"`
body is omitted.

**OA31-051 [convention]** A member map is static. A slot naming a parameter the target does not
declare in that location, a `body` slot for a target without a Request Body Object, or two
`header` slots equal ignoring ASCII case, makes the binding unusable. Slot names match
declared names as native request members do (§9.1).

**OA31-052 [convention]** A member map is a projection of the input value fixed at member names. It
evaluates nothing: no defaults, nesting or computation, so it is no second transform
language beside JSONata (PB-04). Anything more is the string form.

### 8.4 `output` and `failure`

**OA31-053 [convention]** For a complete final 2xx, without `output` the value §10.2 reads is the
output value, none without content. With `output`, its result is the output value, and an
undefined result is success with no value.

**OA31-054 [convention]** `failure` applies to a complete final non-2xx other than a first-request
401 under §10.4 and a 407. As an array of response keys in OAS Responses syntax (`"404"`,
`"4XX"`), a status matching one is success with the value §10.2 reads, none without
content; any other completes with `openbindings.openapi.status`. As a string, its result
is the output value, `null` and `false` included, and an undefined result completes with
`openbindings.openapi.status`.

**OA31-055 [convention]** A failed `output` or `failure` completes with
`openbindings.openapi.response`.

### 8.5 The JSONata evaluation boundary

**OA31-056 [pin]** JSONata means what the pinned documentation says. Where it is silent, the
pinned test suite decides; where both are silent, the evaluation fails. The losing
reading, the behaviour of jsonata-js itself, would make one implementation an authority.

**OA31-057 [convention]** An expression sees one input value and, for the response expressions, two
bindings, and nothing else: no context, no credential, no part of the description or the
OBI, and no function beyond JSONata's built-in functions at the pinned edition. A member
map likewise reads only the input value:

| Expression | `$` | Other bindings |
| --- | --- | --- |
| A string `input` | The operation's input value, or undefined when there is none | None |
| `output`, a string `failure` | The value §10.2 reads, or undefined without content | `$status`, `$headers` (§10.3) |

**OA31-058 [pin]** An undefined result is no result, whose meaning §8.2 and §8.4 give. A result
holding a function or a number that is not finite is a failed evaluation; a result of
several values is their array.

**OA31-059 [pin]** A number reached by navigation or construction, or returned by a function that
returns one of its arguments unchanged, keeps its exact JSON value. Every other number,
the result of every operator included, is computed: an IEEE 754 binary64 value written
as the shortest significand that reads back as that value, the one closest to it when
several qualify and the even one on a further tie (ECMA-262 Number::toString), then
without an exponent, negative zero as `0`. Operators, comparisons included, act on
binary64 values.

**OA31-060 [pin]** Regular expressions are those the jsonata-js parser builds: an ECMA-262 `RegExp`
at the edition Core §13.1 cites, with JSONata's flags and without the `u` flag.

**OA31-061 [pin]** An evaluation that fails, or exceeds a bound the implementation keeps, refuses
the invocation for a string `input` and completes with `openbindings.openapi.response` for
`output` and `failure`. The bounds are the implementation's; this kind sets none.

**OA31-062 [incorporated]** Functions depending on time or chance, such as `$now`, `$millis` and
`$random`, mean what the JSONata documentation says, and their results may differ between
evaluations.

## 9. The HTTP request

### 9.1 The native request

**OA31-063 [convention]** The native request is an object whose members are among `path`, `query`,
`header`, `cookie` and `body`. The first four are objects keyed by the declared name of a
parameter in that location, as OAS identifies a parameter by `name` and `in`; `body` is
the value of the request content. Members of `path`, `query` and `cookie` match effective
parameter names exactly, members of `header` ignoring ASCII case. Anything else, two
`header` members equal ignoring case, or a member naming no effective parameter in its
location, cannot be sent, and so cannot a string holding an unpaired surrogate anywhere in
it.

**OA31-064 [pin]** An absent member contributes nothing; a member present as `null` or `""` is a
value (§9.3). An absent required parameter (every path parameter, and any with
`required: true`), an absent `body` whose Request Body Object has `required: true`, and a
`body` for a target without one cannot be sent. `allowEmptyValue` changes nothing sent:
nothing is sent for an absent member, and a present empty string is sent as written.

**OA31-065 [pin]** No schema of the description is evaluated on the request side, except the form
property schemas §9.4 reads: an input value is not validated, a `default` supplies
nothing, and nothing is coerced. The value's own JSON type selects its serialization.

### 9.2 How a request is built

**OA31-066 [pin]** A request is built in this order, and the first step that refuses or requires
context decides the outcome, so a defect of the binding or of the closed input is
reported before any context is asked for:

1. The source and binding data are valid and the target resolves (§5, §6).
2. The native request is formed (§8) and checked (§9.1).
3. Parameters and content are serialized (§9.3, §9.4) and media chosen (§6.3).
4. A server is elected and the target URL built (§9.5).
5. A security alternative is elected and its credentials placed (§9.6).
6. The fields of §9.7 are set and the request is sent; redirects follow §9.8.

### 9.3 Parameters

**OA31-067 [incorporated]** A parameter with `schema` is serialized by its `style` and `explode`,
with OAS's defaults (OAS §4.8.12.2.2, §4.8.12.3), as RFC 6570 expansion defines them (OAS
Appendix C), and the styles without an RFC 6570 equivalent as OAS §4.8.12.6 shows them.

**OA31-068 [pin]** A combination OAS marks `n/a`, and an array item or object member value that is
itself an array, an object or null under a style, cannot be sent; OAS leaves both
undefined (§4.8.12.6, Appendix C.1).

**OA31-069 [pin]** A string is its characters, a boolean `true` or `false`, and a number the plain
decimal numeral of its exact value: an optional `-`, digits, and a fraction only when it
is not an integer, with no trailing zeros and no exponent, so `1e2` and `100.0` are both
`100` and negative zero is `0`. OAS Appendix B leaves these conversions
implementation-defined, which would make `?limit=1e2` and `?limit=100` both correct.

**OA31-070 [pin]** A null value, an empty array and an empty object serialize as OAS §4.8.12.6's
"undefined" column: `simple` gives the empty string, `form` `name=`, `matrix` `;name` and
`label` `.`. RFC 6570 §3.2.1, the losing reading, would omit the parameter.

**OA31-071 [pin]** Object members, and the pairs an exploded object contributes, follow ascending
order of their names' UTF-16 code units (RFC 8785 §3.2.3). A JSON object has no member
order (RFC 8259 §4) for implementations to agree on.

**OA31-072 [pin]** A parameter with `content` is its value represented under its one media type as
request content is (§9.4). Text under a JSON type is compact: no insignificant
whitespace, members ordered as above, strings escaped per RFC 8785 §3.2.2.2, numbers as the
decimal numeral above. Its octets are then percent-encoded once in a path or query, and
sent as they are in a header or cookie.

**OA31-073 [pin]** In a path or query, every character outside RFC 3986's unreserved set (§2.3) is
percent-encoded as its UTF-8 octets in uppercase hexadecimal (RFC 3986 §2.1), and in query
names and values `~` too, the "safest approach" of OAS §4.8.12.4 for form-urlencoded
content, which query strings are there. Query names are always encoded so, `=` included.
Style delimiters stay unencoded, except those OAS §4.8.12.6 shows encoded: `%20` for
`spaceDelimited`, `%7C` for `pipeDelimited`, `%5B` and `%5D` in `deepObject` names.

**OA31-074 [pin]** `allowReserved` applies only to query parameters and to form members whose
Encoding Object sets it. Under it, reserved characters and valid percent-encoded triples
in values pass unencoded (RFC 6570 §3.2.3), except `#`, `&`, `+`, `[` and `]`, which stay
encoded, so a value never introduces a query pair or a fragment.

**OA31-075 [pin]** An array item holding the style's own delimiter where it would be written
unencoded, or a `spaceDelimited` item holding a space, or a `pipeDelimited` item holding
`|`, cannot be sent: the recipient could not tell data from delimiter.

**OA31-076 [pin]** A path value producing a `.` or `..` segment, or an empty segment, cannot be
sent: RFC 3986 §5.2.4 would remove a dot segment, and an empty one names another
resource. A templated `path` whose expansion equals another Paths key cannot be sent,
since OAS §4.8.8.2 matches concrete paths first.

**OA31-077 [pin]** Query pairs follow the effective parameter order (§6.2), each parameter's pairs
in their own order, then the chosen alternative's query API keys. Pairs are joined with
`&` after `?`; with none there is no `?`.

**OA31-078 [incorporated]** A header parameter uses `simple` style and is never percent-encoded
(OAS §4.8.12.2.2).

**OA31-079 [pin]** A header parameter is one field line. Its name must be a token (RFC 9110
§5.6.2), and its value only visible US-ASCII characters, space and tab, not beginning or
ending with space or tab (RFC 9110 §5.5); otherwise it cannot be sent.

**OA31-080 [pin]** A cookie parameter expands to exactly one `name=value` pair with its declared
name unchanged, or cannot be sent: with `schema`, `form` style without the leading `?`,
percent-encoded as in a path; with `content`, its representation, not percent-encoded
(OAS Appendix D.1). The name must be a token and the value cookie-octets (RFC 6265
§4.1.1). A request's pairs go in one `Cookie` field, separated by `; ` (§4.2.1), in
effective parameter order, then the chosen alternative's cookie API keys.

**OA31-081 [pin]** A `TRACE` request carrying content, a credential or a cookie cannot be sent (RFC
9110 §9.3.8).

This table shows a parameter named `c`:

| Value | Location and style | Wire |
| --- | --- | --- |
| Absent | Any | Nothing |
| `null`, `""` or `[]` | query, `form` | `c=` |
| `null` or `""` | path, `simple` | Cannot be sent: an empty segment |
| `null` | path, `matrix` | `;c` |
| `"a b~"` | query, `form` | `c=a%20b%7E` |
| `"a b~"` | path, `simple` | `a%20b~` |
| `1e2`, `true` | query, `form` | `c=100`, `c=true` |
| `["x", "y"]` | query, `form`, exploded | `c=x&c=y` |
| `["x", "y"]` | query, `form`, not exploded | `c=x,y` |
| `{"b": 2, "a": 1}` | query, `form`, exploded | `a=1&b=2` |
| `{"b": 2, "a": 1}` | query, `form`, not exploded | `c=a,1,b,2` |
| `["x", "y"]` | query, `spaceDelimited` or `pipeDelimited` | `c=x%20y`, `c=x%7Cy` |
| `{"a": 1}` | query, `deepObject` | `c%5Ba%5D=1` |
| `["x", "y"]` | path, `label`; `matrix` exploded | `.x,y`; `;c=x;c=y` |
| `["x", "y"]` | header, `simple` | `x,y` |
| `[["x"]]` | Any style | Cannot be sent |
| `{"a": [1]}` | query, `content` `application/json` | `c=%7B%22a%22%3A%5B1%5D%7D` |

### 9.4 Content

**OA31-082 [pin]** The body value becomes content under the media type §6.3 chose, by the first
row that matches. A body of a JSON type the row does not admit cannot be sent:

| Media type | Body value | Content |
| --- | --- | --- |
| JSON: `application/json`, or a `+json` subtype | Any JSON value | Its JSON text (RFC 8259) in UTF-8, numbers exact |
| `application/x-www-form-urlencoded` | An object | Form fields (below) |
| `multipart/form-data` | An object | Form parts (below) |
| Text: `text/*`, or any type with a `charset` parameter | A string | Its UTF-8 octets |
| Any other | A string in canonical Base64: RFC 4648 §4's alphabet, padded with canonical pad bits (§§3.2 to 3.5), no whitespace | The octets it encodes |

**OA31-083 [pin]** Text content needs `charset` absent, `utf-8` or `us-ascii`. A non-ASCII string
cannot be sent unless `Content-Type` carries `charset=utf-8`, since RFC 2046 §4.1.2 makes
US-ASCII the default for `text/plain`.

**OA31-084 [pin]** `"body": null` under a JSON type sends the JSON text `null`.

**OA31-085 [convention]** Content goes with `GET`, `HEAD` and `DELETE` too when the target declares
a request body and the native request has a `body`. OAS §4.8.10.1 permits the
declaration; RFC 9110 (§9.3.1, §9.3.2, §9.3.5) cautions that such content has no generally
defined semantics.

**OA31-086 [incorporated]** In a form body each member is a field named by the member name (OAS
§4.8.15; RFC 7578 §4.2). A member whose Encoding Object sets `style`, `explode` or
`allowReserved` is serialized as a `query` parameter with those fields would be, and its
`contentType` is ignored; in `multipart/form-data` it is not percent-encoded (OAS
§4.8.15.1.2, Appendix C).

**OA31-087 [pin]** Each other member has a media type: its Encoding Object's `contentType` when that
names one concrete media type, else OAS's default for the property's type (OAS
§4.8.15.1.1). The property schema is the member's entry in the `properties` of the Media
Type Object's `schema`, following references (§5.4); its type is its `type` when that is
one type name, or one type name and `"null"`. A property schema with no `type` takes OAS's
row for an absent type, `application/octet-stream`; with no property schema, or another
`type` form, the member value's JSON type stands in. The member's content is its value
under that media type by the table above, a number or boolean under text being its text
(§9.3), JSON compact as in §9.3.

**OA31-088 [pin]** An array member is one field or part per item, in order. Each item takes the
member's `contentType`, or its default from the `items` schema by the same rule, and is
serialized separately. A null member or item contributes nothing.

**OA31-089 [pin]** Fields and parts follow ascending order of member names' UTF-16 code units (RFC
8785 §3.2.3). `application/x-www-form-urlencoded` content is `name=value` pairs joined by
`&`, encoded as query values are (§9.3), with no line-break normalization; Encoding
`headers` do not apply to it.

**OA31-090 [pin]** Each `multipart/form-data` part carries `Content-Disposition: form-data;
name="<name>"`, with `filename="blob"` when its media type falls in the table's last row,
as the WHATWG XMLHttpRequest FormData convention names unnamed binary entries (RFC 7578
§4.2: file content SHOULD carry a filename). A media-branch part carries `Content-Type: <media>`; a style-branch part carries
none, which RFC 7578 §4.4 reads as `text/plain`. The boundary is the implementation's
choice and occurs in no part (RFC 7578 §4.1). A name that is not ASCII, or holds `"`,
`\`, or a control character, cannot be sent.

**OA31-091 [limit]** A member whose `contentType` is a list or a range cannot be sent, since nothing
in the binding chooses among them; one that is not a media type, or holds CR or LF, makes
the request body unusable. A multipart Encoding `headers` entry other than
`Content-Type` is not sent, and a required one makes the request body unusable.

**OA31-092 [exclusion]** A `multipart/form-data` string member whose property schema declares
`contentEncoding` cannot be sent: OAS §4.8.15.3 equates it with a
`Content-Transfer-Encoding` part header, which RFC 7578 §4.7 deprecates. A demonstrated
need reopens it.

**OA31-093 [pin]** In `application/x-www-form-urlencoded`, such a member is sent as its own text, as
OAS §4.4.2 embeds encoded binary in text formats.

### 9.5 Servers and the destination

**OA31-094 [incorporated]** The effective servers are the Operation Object's `servers`, else the
Path Item's, else the entry document's, and an absent or empty entry-document list is one
server at `/` (OAS §4.8.1.1, §4.8.9.1, §4.8.10.1, §4.3.3).

**OA31-095 [pin]** An Operation or Path Item `servers` that is absent or empty defers to the next
level; OAS gives the `/` default at the root alone.

**OA31-096 [configuration point]** Context `server` (§11.1) elects an effective server and its
variable values, or replaces the effective servers with the caller's own `baseUrl`.
§11.4 says when it is required.

**OA31-097 [pin]** A variable `{name}` takes the value context supplies, inserted as written, else
its `default`. A supplied value outside a declared `enum`, a variable context names that
the elected server lacks, and a variable without a Server Variable Object make the
request one that cannot be sent; OAS §4.8.6.1 says the default "SHALL be sent if an
alternate value is not supplied". A `server.url` matching several effective servers whose
expansions differ elects none.

**OA31-098 [pin]** A relative server URL resolves against the base of the document holding its
Server Object (OAS §4.8.5.1; RFC 3986 §5.2). A Server Object whose URL, after
substitution, holds a query or fragment is unusable (OAS §4.8.5.1).

**OA31-099 [pin]** The target URL is the URL Standard's serialization (§4.5) of the URL its parser
(§4.4) reads from the elected server URL, after substitution and resolution, or the
caller's `baseUrl`, less one trailing `/`, followed by `path` with its templates expanded
("appended (no relative URL resolution)", OAS §4.8.8.1) and by the query (§9.3). So a
scheme or host in capitals and an explicit default port are normalized, and every host
sends the same target.

**OA31-100 [pin]** A target URL cannot be sent when the parser rejects it, when its scheme is not
`http` or `https`, when it holds userinfo (RFC 3986 §3.2.1), or when its serialization is
not an RFC 3986 URI. The destination origin is the origin (URL Standard §4.7) of the
invocation's first target URL.

**OA31-101 [pin]** For a source with `location` alone, the first request may go only to the origin
of `location` as written in the source data, unless context names the destination:
`server.baseUrl`, or a `server.url` with every variable of its scheme and authority
supplied in `server.variables`. Otherwise `server` is required. A `server.url` the current
reading no longer declares among the effective servers is required again.

**OA31-102 [pin]** A server declared in a resource obtained by reference is live input too, whether
the entry document is embedded or retrieved: it may be the destination only when its
origin is the origin of `location` as written, or context names it as above. Embedded
documents' own servers apply as written. Redirects are §9.8's for every source.

This document declares two servers, the second with a variable:

```json
{
  "servers": [
    {"url": "https://api.example.com/v1"},
    {
      "url": "https://example.com/sandbox/{region}",
      "variables": {"region": {"default": "us", "enum": ["us", "eu"]}}
    }
  ]
}
```

Two servers are effective, so context needs `server`. With this context:

```json
{
  "server": {"url": "https://example.com/sandbox/{region}", "variables": {"region": "eu"}},
  "credentials": {
    "https://api.example.com": {"apiKey": "k-123"},
    "https://example.com": {"apiKey": "k-sandbox"}
  }
}
```

`getTask` goes to `https://example.com/sandbox/eu/tasks/t-42` with
`X-API-Key: k-sandbox`; the production key is never read. With `"region": "ap"` the
request cannot be sent.

### 9.6 Security

**OA31-103 [incorporated]** The effective security is the Operation Object's `security` when
present, an empty list included, else the entry document's (OAS §4.3.3). Each Security Requirement Object is
an alternative: "only one of the entries in the list needs to be satisfied", all schemes
of that entry must be, and `{}` is anonymous access (OAS §4.8.10.1, §4.8.30).

**OA31-104 [pin]** All schemes of the elected alternative apply, and credentials of other
alternatives are never sent. Alternatives with the same set of scheme names are one
alternative, scopes not changing the request. An absent or empty effective security has
one alternative, the anonymous one.

**OA31-105 [pin]** An alternative is unusable when a name in it resolves to no security scheme
(§5.4); when it names an `http` scheme other than `basic` or `bearer` (OAS §4.8.27.1); when
an API key name is not a token, is forbidden by §9.7 or names a field the kind owns; when
two of its credentials would contribute the same header name, query name or cookie name;
when one of its credentials would share a name the request's parameters emit, counting
exploded object members, header names ignoring case and query names after form decoding;
and, when it needs a bearer token, at a destination that is neither `https` nor loopback.

**OA31-106 [configuration point]** The alternative is elected at the destination origin in this
order:

1. Context `security` elects the usable alternative whose scheme set it names, `[]` the
   anonymous one; naming none, it elects nothing and step 4 applies.
2. Otherwise, of the usable alternatives that need credentials and no `mutualTLS`, the
   only one whose every scheme has a credential under the destination origin (§11.2).
3. Otherwise, when none is satisfied, the anonymous alternative if it exists.
4. Otherwise context is required when some answer can proceed (§11.4), and the
   invocation is refused when no usable alternative exists.

**OA31-107 [pin]** A credential takes its scheme's form and placement:

| Scheme | Credential | Placement |
| --- | --- | --- |
| `apiKey` | A string | At the declared `name` in the declared location (OAS §4.8.27.1): in a header or cookie unchanged, if a valid field value or cookie-octets; in the query as a pair encoded as query values are (§9.3) |
| `http` `bearer`, `oauth2`, `openIdConnect` | A string: the access token | `Authorization: Bearer <token>` (RFC 6750 §2.1). A token that is not a `b64token` cannot be sent |
| `http` `basic` | `{"username": <string>, "password": <string>}` | Each normalized to Unicode Normalization Form C, joined as `username:password`, encoded as UTF-8, then Base64: `Authorization: Basic <value>` (RFC 7617 §2). RFC 7617 leaves the encoding undefined; the pin takes the one its `charset="UTF-8"` asks for (§2.1). A username holding `:`, or either holding a control character, cannot be sent |
| `mutualTLS` | None in context | A client certificate the host presents for the destination origin. Only an explicit `security` election satisfies it, and without the certificate the request cannot be sent |

**OA31-108 [incorporated]** RFC 6750 §5.3 requires TLS "or equivalent transport security" for every
request carrying a bearer token.

**OA31-109 [pin]** A bearer token goes only to an `https` origin or a loopback host: `localhost`, an
IPv4 address in `127.0.0.0/8` or `::1`. Counting loopback as equivalent transport security
follows RFC 8252 §8.3, which accepts cleartext loopback for native OAuth clients because
the request never leaves the device.

**OA31-110 [pin]** No credential the host holds outside context is used, for a request or a
retrieval: no stored cookie, no cached authentication, and no client certificate except
for an elected `mutualTLS` alternative at the destination origin. The kind never acquires
or refreshes a token.

This target declares three alternatives:

```json
{
  "security": [{"bearer": []}, {"apiKey": []}, {}],
  "components": {
    "securitySchemes": {
      "bearer": {"type": "http", "scheme": "bearer"},
      "apiKey": {"type": "apiKey", "in": "header", "name": "X-API-Key"}
    }
  }
}
```

With a credential for `apiKey` alone under the destination origin, the request carries
`X-API-Key`. With both, context must elect one, say `["bearer"]`, and only the token is
sent. With neither, the anonymous alternative is elected; a 401 to it then requires
context (§10.4).

### 9.7 Fields

**OA31-111 [pin]** The kind owns `Accept`, `Accept-Encoding`, `Content-Type`, `Content-Encoding` and
`Content-Length`. A header parameter naming `Accept-Encoding`, `Content-Encoding` or
`Content-Length` makes the target unusable, and an API key naming any of the five makes its
alternative unusable. The kind applies no content coding to what it sends.

**OA31-112 [pin]** `Accept` lists the distinct media ranges of the target's Response Objects, all
codes and `default`, references resolved, joined by `, ` without weights, and is omitted
when none is declared. Each range is written with lowercase type and subtype, lowercase
parameter names, a lowercase `charset` value and unquoted values where a token suffices;
ranges equal so written are one; they go in ascending order of that writing. A key that
is not a media range, or that carries `q`, makes the target unusable.

**OA31-113 [pin]** `Accept-Encoding` names only the content codings the implementation removes, or
`identity`. Without it, RFC 9110 §12.5.3 makes "any content coding" acceptable.

**OA31-114 [pin]** Neither the kind nor the host adds a representation-selecting or conditional
field of its own, such as `Accept-Language`, an `If-` field, `Range` or `Prefer`, nor a
`Referer`, nor any field taken from an earlier request or response except as §9.8 repeats
it. The only cookies are cookie parameters and cookie API keys; `Set-Cookie` never affects
a later request.

**OA31-115 [pin]** These header names cannot be sent as a parameter or API key; a required
parameter with one makes the target unusable, and a value supplied for an optional one
cannot be sent:

| Header names | Why |
| --- | --- |
| `Connection`, `Keep-Alive`, `Proxy-Connection` | Connection-specific fields (RFC 9110 §7.6.1) |
| `Host` | The target URL decides it (RFC 9110 §7.2) |
| `Transfer-Encoding`, `TE`, `Trailer`, `Upgrade`, `Expect` | Message framing and protocol negotiation |
| `Cookie` | Cookies come from cookie parameters and API keys (OAS §4.8.12.2.1) |
| Every name beginning `Proxy-` | Proxy fields belong to the host's proxy configuration |

**OA31-116 [incorporated]** An `https` request verifies the server's identity (RFC 9110 §4.3.4).

**OA31-117 [pin]** A declared `User-Agent` header parameter, or an API key named `User-Agent`, is
sent as supplied.

**OA31-118 [convention]** The rest is host policy, no part of a binding's meaning: other
`User-Agent` text, timeouts, size and depth bounds, address-range and resolved-address
checks at every hop, trust anchors, proxies, HTTP version and connection reuse. A host's
policy refusal before the first request refuses the invocation; after it, it is an
exchange failure.

### 9.8 Redirects

**OA31-119 [pin]** The implementation applies these rules itself and never lets a platform follow
a redirect, since a platform would not apply them. A final 3xx is followed or not as this
table says, by the first row that applies; the method rules are the Fetch Standard's,
which RFC 9110 §15.4 describes as where practice converged:

| Response | Outcome |
| --- | --- |
| A 3xx other than 301, 302, 303, 307 and 308; no `Location` field; several `Location` field lines | Not followed: the final response (§10) |
| A `Location` that is not a URI-reference, or resolves to a URL that cannot be sent (§9.5) | Not followed: the final response |
| A redirect from `https` to `http` | Not followed: the final response |
| A 21st redirect, or one past a lower ceiling the implementation keeps | Exchange failure |
| A next request the host's destination policy refuses | Exchange failure |
| 301 or 302 after `POST` | Followed as `GET` |
| 303 after any method but `GET` or `HEAD` | Followed as `GET` |
| Any other 301, 302, 303, 307 or 308 | Followed with the same method |

**OA31-120 [pin]** `Location` resolves against the target URL of the request it answers (RFC 3986
§5.2); without its fragment, the result is the next target URL, to which the kind adds no
query pair. Content is dropped exactly when the method changes, with `Content-Encoding`,
`Content-Language`, `Content-Location`, `Content-Type` and `Content-Length`.

**OA31-121 [pin]** A credential is placed again on a redirect only while every request of the
invocation has gone to the destination origin: header and cookie credentials and the
`Cookie` field are placed again, and a query API key is not re-added. Once any request has
gone to another origin, no later request carries a credential or `Cookie`, even one back
at the destination origin. Other header parameters, `Accept` and content the method keeps
are repeated.

RFC 9110 §15.4 says only to "consider removing" `Authorization` and `Cookie`; this is the
Fetch Standard's rule carried to every credential the kind places, and Go's fix for
CVE-2024-45336 keeps stripped credentials stripped the same way. A followed redirect is a
new request even to the same target URL, and the ceiling bounds loops.

### 9.9 Request equality

**OA31-122 [convention]** This document determines each request up to this equality, so requests
equal under it are the same request:

- their methods are equal;
- their target URLs are equal, percent-encoded triples compared ignoring hexadecimal
  case;
- their header fields are equal as a multiset of name, ignoring case, and value, leaving
  out `Accept-Encoding`, `Host`, `Connection`, `Content-Length`, `Transfer-Encoding`,
  `TE`, and `User-Agent` unless a parameter or credential supplies it; a
  `multipart/form-data` `Content-Type` compares without its `boundary`;
- their contents are equal: JSON content as the same JSON value, member order and
  whitespace free and numbers by exact value; `multipart/form-data` as the same parts in
  order, whatever the boundary; anything else octet for octet.

## 10. Responses

### 10.1 Precedence

**OA31-123 [pin]** A response is decided by the first of these that applies:

1. An exchange that does not complete is an exchange failure.
2. A 401 under §10.4 requires context.
3. A 407 completes with `openbindings.openapi.status`: it comes from a proxy, not the API.
4. A final non-2xx that no `failure` maps by status completes with
   `openbindings.openapi.status`, its content not read: there is no `failure`, or its
   array lists no matching key.
5. Otherwise content is read (§10.2), content that cannot be read completing with
   `openbindings.openapi.response`, and `output` or `failure` applies (§8.4).

**OA31-124 [convention]** The received response decides: declarations never change how it is read,
so implementations reading the same octets agree, whatever the description declares.

### 10.2 Reading content

**OA31-125 [pin]** A response without content yields no value: a 204, a 304, a response to `HEAD`,
or zero octets once codings are removed, whatever its `Content-Type`. Content on a 205
cannot be read; RFC 9110 §15.3.6 forbids it and framing does not prevent it.

**OA31-126 [pin]** Content codings named in `Content-Encoding` are removed in the reverse of the
order listed, since RFC 9110 §8.4 lists them in the order applied; content in a coding the
implementation cannot remove, or that does not decode, cannot be read.

**OA31-127 [pin]** Content becomes one value according to its `Content-Type`:

| `Content-Type` | Value |
| --- | --- |
| JSON: `application/json`, or a `+json` subtype (RFC 6839 §3.1) | Its JSON value. The octets must be well-formed UTF-8 (RFC 8259 §8.1), and a `charset` parameter is not read |
| Text: `text/*`, or any type with a `charset` parameter | A string. No `charset`, or `utf-8`, reads well-formed UTF-8; `us-ascii` reads octets below 0x80; a leading byte order mark is not part of the string. Any other `charset` cannot be read |
| Any other type, or no `Content-Type` | A string holding the octets in Base64 (RFC 4648 §4, padded) |
| Several `Content-Type` fields, or one that cannot be parsed | Cannot be read |

Text with no `charset` reads as UTF-8 because RFC 2046 §4.1.2 makes US-ASCII the
`text/plain` default, which UTF-8 reads identically. Octets that do not decode cannot be
read: nothing is substituted. No `Content-Type` reads as `application/octet-stream`, as
RFC 9110 §8.3 permits; content is never sniffed. A `multipart/mixed` response is a Base64
string; §12's multipart exclusion concerns requests.

**OA31-128 [pin]** In JSON content a repeated member name counts its last occurrence (RFC 8259 §4
names the practice), a leading byte order mark is ignored (RFC 8259 §8.1), and invalid
JSON, or an escape denoting an unpaired surrogate, cannot be read. A number keeps its
exact value; an implementation that cannot hold it completes with
`openbindings.openapi.response`, the one permitted alternative.

### 10.3 The response view

**OA31-129 [pin]** `output` and a string `failure` see:

- `$`: the value §10.2 reads, or undefined without content;
- `$status`: the final status code, an integer;
- `$headers`: an object of the final response's header fields, not trailers and not
  earlier responses of a redirect chain, keyed by lowercase name, repeated field lines
  joined with `, ` in the order received (RFC 9110 §5.3), each octet of a value being the
  character of the same number. `set-cookie`, `connection`, `keep-alive`,
  `transfer-encoding`, `te`, `trailer`, `upgrade`, `content-length`, `content-encoding`
  and every field `Connection` nominates are absent, since hosts differ in exposing them.

**OA31-130 [pin]** A host that cannot present every other field of a final response refuses,
before sending, a binding whose `output` or `failure` is a string.

This binding maps a 404 to a value; the operation's output is `anyOf [Task, Problem]`:

```json
{
  "path": "/tasks/{taskId}",
  "method": "get",
  "input": {"path": {"taskId": "id"}},
  "failure": ["404"]
}
```

A 200 succeeds with the task; a 404 with readable content, or none, succeeds with the
problem it carries; a 404 with malformed JSON completes with
`openbindings.openapi.response`; a 503 completes with `openbindings.openapi.status`, its
content unread; a first-request 401 never reaches `failure` (§10.4). The string form
reshapes as well as selects: `"failure": "$status = 404 ? {'found': false}"` maps a 404 to
`{"found": false}`.

### 10.4 A 401 and a 407

**OA31-131 [pin]** A 401 requires context, and never reaches `failure`, when both hold:

- the target's effective security has an alternative, usable at the destination origin,
  that needs credentials and no `mutualTLS`; and
- the 401 answers the invocation's first request, with no redirect followed.

**OA31-132 [pin]** The context this requires describes only credentials for the destination origin,
and nothing from the response (no content, no `WWW-Authenticate` parameters, no realm) or
derived from a credential the request carried. It keeps the server election and
supersedes the security election, even an explicit `security: []`. RFC 9110 §15.5.2 says
such a request "has not been applied"; with one request and no redirect, that request is
the whole operation, so asking again cannot repeat an effect.

**OA31-133 [pin]** Every other 401, and every 403, is an ordinary non-2xx that `failure` may map, as
a login endpoint's 401 and a domain-level 403 are answers. A 407 is never mapped (§10.1).

## 11. Context

### 11.1 Members

**OA31-134 [convention]** Context under this kind has three members; others carry no meaning under
it:

```json
{
  "server": {"url": "https://example.com/sandbox/{region}", "variables": {"region": "eu"}},
  "security": ["apiKey"],
  "credentials": {
    "https://example.com": {"apiKey": "k-sandbox"}
  }
}
```

| Member | Value | Meaning |
| --- | --- | --- |
| `server` | `{"url"?, "variables"?}`, or `{"baseUrl"}` | `url` names one effective server by its URL exactly as the document writes it; `variables` maps variable names to strings; `baseUrl` is an absolute `http` or `https` URL of the caller's own, with no userinfo, query or fragment, replacing the effective servers (§9.5) |
| `security` | An array of security scheme names, read as a set | The alternative to elect; `[]` is the anonymous one (§9.6) |
| `credentials` | An object keyed by canonical origin (§11.3), each value an object keyed by security scheme name | Each value a credential in its scheme's form (§9.6) |

**OA31-135 [pin]** A `server` holding `baseUrl` beside another member, a variable value that is not
a string, a `credentials` key that is not a canonical origin, or a credential under the
destination origin's entry, for a scheme the effective security names, that is not in its
scheme's form cannot be sent. A mistyped credential is refused rather than ignored, so an
anonymous alternative never runs in its place.

### 11.2 Where credentials go

**OA31-136 [convention]** A credential is bound to a destination: it is read only from the entry
for the destination of the request it goes on, and placed only on requests to that
destination, redirects included (§9.8). No source or binding data can direct it
elsewhere. This is the kind's meaning, not an implementation's policy. This kind's
destination is the canonical origin, computed after server election, variable
substitution and resolution.

### 11.3 Canonical origins

**OA31-137 [pin]** A canonical origin is the ASCII serialization of an origin (RFC 6454 §6.2) with
its host as the URL Standard's host parser produces and serializer writes it (§3.5,
§3.6): lowercase scheme and host, IDNA A-labels, a bracketed IPv6 address, and no port when
it is the scheme's default. `credentials` keys compare with it as exact strings.

### 11.4 When context is required

**OA31-138 [convention]** Context is required in exactly these cases, all before any request except
the last; a context that lets the invocation proceed holds what the second column says:

| Case | A context that proceeds holds |
| --- | --- |
| Several servers are effective and context names none, or its `server.url` elects none (§9.5) | `server.url` naming one effective server, or `server.baseUrl` |
| The effective server is relative and has no base | `server.baseUrl` |
| The live-document rule (§9.5) applies | `server` naming the destination |
| `server.url` names a server the document does not declare among the effective servers | `server` again |
| §9.6 elects no alternative and some usable alternative exists | `security` naming one usable alternative and, unless it is anonymous, a credential for each of its context-held schemes under the destination origin |
| The elected alternative lacks a credential | A credential for each of its context-held schemes under the destination origin |
| A 401 under §10.4 | `security` naming one usable alternative that needs credentials, and those credentials under the destination origin |

**OA31-139 [convention]** A context that proceeds keeps the choices already made, such as
`server`, except as §10.4 supersedes the security election.

## 12. Exclusions and limits

**OA31-140 [exclusion]** These are outside the accepted domain. A request that needs one is
refused, and a response that needs one cannot be read:

| Excluded | Reopened by |
| --- | --- |
| Documents of OpenAPI lines other than 3.1, OpenAPI 2.0 included | Nothing under this identifier: each line is its own kind, and a 2.0 description is converted to 3.0 |
| Webhooks and callbacks as targets | A kind for receiving requests; they are requests the API makes (§6.2) |
| `http` security schemes other than `basic` and `bearer`, signed schemes OAS can name through `http.scheme` included, with their signing procedures | A demonstrated need, with the scheme's mechanics defined by its own authority |
| Signed requests OAS cannot declare, such as AWS Signature Version 4 | An OpenAPI line able to declare them |
| Requests with `multipart/*` content other than `multipart/form-data` | OAS defining how schema properties correlate with unnamed parts (OAS §4.8.15.3) |
| `contentEncoding` members of `multipart/form-data` (§9.4) | A demonstrated need |
| Text in a charset other than UTF-8 or US-ASCII, sent or received | A demonstrated need |
| Parameter values nested beyond one level under a style, and `n/a` style combinations | OAS defining their serialization |
| Servers whose scheme is not `http` or `https` | A kind for another protocol |
| Multipart part names outside printable ASCII | A demonstrated need |
| One value per event of a streamed response | The OpenAPI 3.2 line, whose `itemSchema` declares per-event values; a separate kind reads it |

**OA31-141 [limit]** These are admitted, with what is not covered:

- A description that declares no security scheme, or models authorization as a header
  parameter (which OAS ignores), carries no credentials; its 401 is an ordinary status.
- An unmapped non-2xx completes without its status: a caller cannot tell a 503 from a 400
  unless the binding maps it (§8.4).
- A 2xx always succeeds, so an error an API carries in a 2xx body can only be shaped by
  `output`.
- Media neither JSON nor text and without `charset`, XML included, are Base64 strings.
- Retrieval carries no credential, so a description behind authentication is embedded.
- The kind does not paginate, retry or follow `links`.
- A `mutualTLS` alternative depends on a certificate the host holds.
- At most one value per invocation; a response that never ends never completes.

## 13. Security considerations (informative)

Documents, referenced resources, source and binding data, and responses are treated as
hostile; context and the host belong to the caller. The rules cited carry the force.

- **Origin binding is not authority.** A changed binding or document can still use a
  stored credential at its origin for another path or method (§11.2). Applications key
  kept credentials narrowly, never copy them between origins, and show the origin when a
  challenge names one with no held credential while one is held elsewhere. Two sources
  behind one origin that name a scheme alike share one credential entry.
- **Some values cross origins.** A redirect to another origin withholds credentials and
  `Cookie` but repeats other header parameters and any content its method keeps (§9.8).
  A token declared as a header parameter rather than a security scheme gets no origin
  binding.
- **Platform defaults** break these rules silently: automatic redirect following,
  `Referer`, cookie jars, authentication caches, client certificates and connection
  retries. Implementations turn them off (§9.6, §9.7, §9.8).
- **Bearer tokens need transport security** (§9.6). Counting `localhost` relies on the host
  resolving it only to loopback, as W3C Secure Contexts requires. Basic credentials and API
  keys travel in clear over `http`.
- **Query API keys sit in URLs**, which logs keep; a document can move a key from a header
  to the query silently, and a server repeating a key in a `Location` discloses it itself.
  Diagnostics and logs hold no credential and no URL carrying one.
- **Live documents** are mutable remote input; §9.5 keeps one from sending input values to
  an origin the caller did not name, and a moved destination asks for context again.
- **Retrieval is a read primitive** reaching anything the host can, internal addresses
  included (Core §9). Hosts apply destination policy at every hop after name resolution,
  choose which schemes they dereference (`file:` and `data:` read local resources), and
  keep retrieved content out of refusals, diagnostics and pull output. One document with
  many references can aim many requests at a third party.
- **OAuth and OpenID Connect URLs** in a description are its claims. An application that
  runs a flow, or fetches discovery, from them can be phished or used for forgery.
- **Rejected credentials.** Context required after a request that carried credentials
  means those were rejected; applications acquire new ones rather than resend, which locks
  accounts. After an anonymous request it says nothing about credentials held.
- **Outcomes are only as trustworthy as the binding**: `failure` can report a 500 as
  success. Response values, like the descriptions a pull copies, are the provider's words,
  shown as text and never followed as instructions.
- **Unbounded input.** Descriptions, YAML aliases, reference chains, responses and
  expressions can exhaust memory or time. An evaluator is contained, so a failing
  expression ends its evaluation, not the host.
- **Host-language names** such as `__proto__` arrive as scheme, member and header names,
  and are ordinary names.
- **Server-side parsing** differs: some servers split query pairs on `;`, which
  `allowReserved` passes, or decode `%2F` in paths.
- **Origins compare exactly** (§11.3): look-alike names such as IDNA homographs are
  different origins, best displayed as A-labels.

## 14. Realization through the project's interfaces (informative)

This section is informative: one realization through the project's interface drafts. The
meaning above stands for any other invocation surface.

**Targets offered.** A source offers one target per Operation Object under its entry
document's `paths`. Webhooks and callbacks are never offered; an operation with callbacks
is, its callbacks disclosed as not represented. The rest of pull's projection is the
implementation's. Because a member map names whole input members, a puller writing natural
inputs puts a write operation's body under one member, such as `body`, or gathers the
remaining members with `"*"`.

**Binding invocation.** In the binding invoker's realization, a refusal is `ERR_REFUSED`,
asserting no observable effect of the operation, and context required is
`CONTEXT_REQUIRED` with the context document's challenge, `{message, schema}`, whose schema
describes what §11.4 says will proceed; its titles, branches and wording are the
implementation's. The kind identifiers are the error's code, with no data. An exchange
failure is `ERR_EXECUTION_FAILED`, claiming nothing about effects, and cancellation is
`ERR_CANCELLED`. `preflightBinding` may report the server and security context already
needed; the live challenge stays authoritative.

**Source check.** In the kind descriptor's realization, `checkSource` returns a valid
entry unchanged and rejects data not valid under the kind (§5.1); this kind derives no
description from what it reads, unlike the descriptor's illustrative kind. Fetching a
description and embedding it is a tool's action, giving `{document, location}`. The
schemas of §5.1 and §6.1 are the descriptor's `sourceData` and `bindingData`.

## 15. Rules

Each rule is the paragraph carrying its identifier; this list gives every rule in order
with its label.

- §1 Status and identifier: OA31-001 incorporated; OA31-002 convention.
- §2 Conventions: OA31-003 incorporated; OA31-004 to 008 convention.
- §3 Authorities: OA31-009 to 010 convention; OA31-011 pin; OA31-012 convention.
- §5.1 Forms: OA31-013 to 014 convention; OA31-015 pin.
- §5.2 Load gates: OA31-016 to 017 pin.
- §5.3 Obtaining a document: OA31-018 to 020 pin; OA31-021 incorporated.
- §5.4 References and defects: OA31-022 incorporated; OA31-023 pin; OA31-024 limit; OA31-025 to 026 pin.
- §6.1 Members: OA31-027 to 028 convention.
- §6.2 The target: OA31-029 pin; OA31-030 incorporated; OA31-031 to 034 pin; OA31-035 incorporated.
- §6.3 Request media: OA31-036 to 038 pin.
- §7 Interaction: OA31-039 to 040 convention; OA31-041 incorporated; OA31-042 pin; OA31-043 to 045 convention.
- §8.1 The three slots: OA31-046 convention.
- §8.2 `input`: OA31-047 to 048 convention.
- §8.3 The member map: OA31-049 to 052 convention.
- §8.4 `output` and `failure`: OA31-053 to 055 convention.
- §8.5 The JSONata evaluation boundary: OA31-056 pin; OA31-057 convention; OA31-058 to 061 pin; OA31-062 incorporated.
- §9.1 The native request: OA31-063 convention; OA31-064 to 065 pin.
- §9.2 How a request is built: OA31-066 pin.
- §9.3 Parameters: OA31-067 incorporated; OA31-068 to 077 pin; OA31-078 incorporated; OA31-079 to 081 pin.
- §9.4 Content: OA31-082 to 084 pin; OA31-085 convention; OA31-086 incorporated; OA31-087 to 090 pin; OA31-091 limit; OA31-092 exclusion; OA31-093 pin.
- §9.5 Servers and the destination: OA31-094 incorporated; OA31-095 pin; OA31-096 configuration point; OA31-097 to 102 pin.
- §9.6 Security: OA31-103 incorporated; OA31-104 to 105 pin; OA31-106 configuration point; OA31-107 pin; OA31-108 incorporated; OA31-109 to 110 pin.
- §9.7 Fields: OA31-111 to 115 pin; OA31-116 incorporated; OA31-117 pin; OA31-118 convention.
- §9.8 Redirects: OA31-119 to 121 pin.
- §9.9 Request equality: OA31-122 convention.
- §10.1 Precedence: OA31-123 pin; OA31-124 convention.
- §10.2 Reading content: OA31-125 to 128 pin.
- §10.3 The response view: OA31-129 to 130 pin.
- §10.4 A 401 and a 407: OA31-131 to 133 pin.
- §11.1 Members: OA31-134 convention; OA31-135 pin.
- §11.2 Where credentials go: OA31-136 convention.
- §11.3 Canonical origins: OA31-137 pin.
- §11.4 When context is required: OA31-138 to 139 convention.
- §12 Exclusions and limits: OA31-140 exclusion; OA31-141 limit.
