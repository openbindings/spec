# Sequence value examples for the OpenAPI 3.2 kind candidate

These informative examples accompany OA32-021 and OA32-034 to OA32-036 of
[openbindings.openapi-3.2@1](../openbindings.openapi-3.2.md). They are a companion
to the [delta corpus](README.md). Where an example
and the candidate text differ, the text governs (OA32-004). The `SQ32-` prefix
keeps these examples apart from the corpus vector identifiers.

## Fixture

Every example uses this source unless it says otherwise. The operation is
`{"input": true, "output": true}`, the binding is `call.api` on source `api`,
and the context is empty.

```json
{
  "kind": "openbindings.openapi-3.2@1",
  "data": {
    "document": {
      "openapi": "3.2.1",
      "info": {"title": "Items", "version": "1"},
      "servers": [{"url": "https://api.example"}],
      "paths": {
        "/items": {
          "get": {
            "parameters": [
              {"name": "limit", "in": "query", "schema": {"type": "integer"}}
            ],
            "responses": {
              "200": {
                "description": "Items",
                "content": {
                  "application/jsonl": {
                    "schema": {
                      "type": "array",
                      "minItems": 2,
                      "items": {"type": "object", "required": ["n"]}
                    },
                    "itemSchema": {
                      "type": "object",
                      "properties": {"n": {"type": "integer", "minimum": 0}}
                    }
                  },
                  "application/json": {"schema": {"type": "array"}}
                }
              },
              "422": {
                "description": "Rejected",
                "content": {"application/jsonl": {}}
              }
            }
          }
        }
      }
    }
  }
}
```

Binding data is `{"path": "/items", "method": "get"}` plus the members each
example lists. Input closes with no value unless an example supplies one. Each
example sends exactly one request, `GET https://api.example/items`, unless it
says otherwise. Bodies are given as hex, with a readable rendering in which `⏎`
is LF and `␞` is RS (0x1E). "Complete: no" means the exchange fails after the
octets shown.

The declared `minItems: 2` does not affect any example. The kind does not
validate responses (OA31-118), so the empty and single-record examples still give
their values. SQ32-025 shows what that constraint applies to.

## Values per record

| ID | Extra binding data | Final response | Expected values, in order | Outcome |
| --- | --- | --- | --- | --- |
| SQ32-001 | None | 200 `application/jsonl`, `7b226e223a327d0a7b226e223a357d0a` (`{"n":2}⏎{"n":5}⏎`) | `[{"n":2}]`, `[{"n":5}]` | Success |
| SQ32-002 | `"output": "$sum(n)"` | As SQ32-001 | `2`, `5` | Success |
| SQ32-003 | `"output": "$"` | As SQ32-001 | `[{"n":2}]`, `[{"n":5}]`, the same values as unmapped | Success |
| SQ32-004 | `"output": "n > 3 ? n"` | As SQ32-001 | `5`. The first record's undefined result gives no value for that record alone | Success |
| SQ32-029 | `"output": "n = 2 ? null"` | As SQ32-001 | `null`. A defined result, `null` included, is a value, and the second record's undefined result gives none | Success |
| SQ32-005 | `"output": "{\"n\": n, \"s\": $status, \"t\": $headers.\"content-type\"}"` | As SQ32-001 | `{"n":2,"s":200,"t":"application/jsonl"}`, `{"n":5,"s":200,"t":"application/jsonl"}` | Success |
| SQ32-006 | `"output": {"body": "items", "header": {"etag": "etag"}}` | As SQ32-001, with `ETag: "v1"` | `{"items":[{"n":2}],"etag":"\"v1\""}`, `{"items":[{"n":5}],"etag":"\"v1\""}` | Success |
| SQ32-007 | `"output": {"body": "*"}` | As SQ32-001 | None. The first record's singleton array is not an object | Unsuccessful, `openbindings.openapi.response` |
| SQ32-008 | None | 200 `application/json-seq`, `1e310a1e320a` (`␞1⏎␞2⏎`) | `[1]`, `[2]` | Success |

SQ32-002 is the main contrast with the previous candidate text. That text merged
the records into `[{"n":2},{"n":5}]`, so `$sum(n)` gave the single value `7`.
Under OA32-034 each evaluation sees one singleton array, giving `2` and then `5`.
Where the transport makes the first record available before the second, `2` is
emitted once that record ends, without waiting for the second. A transport that
gives only the complete content yields the same two values, each record mapped
on its own.

## Empty, null, no content and complete JSON

| ID | Extra binding data | Final response | Expected values, in order | Outcome |
| --- | --- | --- | --- | --- |
| SQ32-009 | None | 200 `application/jsonl`, no octets | None. Zero records give no view | Success |
| SQ32-010 | `"output": "$status"` | As SQ32-009 | None. `output` is not evaluated for zero records, and the end of the content adds no evaluation | Success |
| SQ32-028 | `"output": {"body": "b"}` | As SQ32-009 | None. With no view, the member map gives no object | Success |
| SQ32-026 | None | 204 with `Content-Type: application/jsonl`, no content | None. The one view has `$` undefined, which gives no value | Success |
| SQ32-027 | `"output": {"body": "b"}` | As SQ32-026 | `{}`. The member map gives one object, with `body` omitted | Success |
| SQ32-011 | `"output": "$status"` | As SQ32-026 | `204`. A response without content is not a sequence, and its one view is mapped | Success |
| SQ32-012 | None | 200 `application/jsonl`, `6e756c6c0a` (`null⏎`) | `[null]` | Success |
| SQ32-013 | None | 200 `application/json`, `6e756c6c` (`null`) | `null` | Success |
| SQ32-014 | None | 200 `application/json`, `5b5d` (`[]`) | `[]` | Success |
| SQ32-015 | None | 200 `application/json`, `5b312c325d` (`[1,2]`) | `[1,2]`, one value | Success |

## Late failure

| ID | Extra binding data | Final response | Expected values, in order | Outcome |
| --- | --- | --- | --- | --- |
| SQ32-016 | `"output": "$sum(n)"` | 200 `application/jsonl`, `7b226e223a327d0a7b226e223a357d0a7b226e223a0a` (`{"n":2}⏎{"n":5}⏎{"n":⏎`) | `2`, `5` | Unsuccessful, `openbindings.openapi.response`. The malformed third record gives no value, and is not skipped |
| SQ32-017 | `"output": "$number(s)"` | 200 `application/jsonl`, `7b2273223a2231227d0a7b2273223a2278227d0a` (`{"s":"1"}⏎{"s":"x"}⏎`) | `1` | Unsuccessful, `openbindings.openapi.response`. The evaluation fails on the second record (OA31-052) |
| SQ32-018 | None | 200 `application/jsonl`, `7b226e223a327d0a7b226e223a` (`{"n":2}⏎{"n":`). Complete: no | `[{"n":2}]` | Exchange failure. The unended record gives no value. One request is sent, with no replay |
| SQ32-019 | None | 200 `application/json-seq`, `1e310a1e32` (`␞1⏎␞2`). Complete: no | `[1]` | Exchange failure. The second record had not ended when the exchange failed |

The expected values assume the transport made each ended record's octets
available before the failure and downstream had capacity for them. The values
emitted then stand. A transport that withheld or rejected the content gives no
record, and the kind then requires no value. The kind identifier and the
exchange failure carry no record, count or position.

## Failure mapping and checks before content

A non-2xx keeps its existing handling. `failure` sees the complete sequence as
one ordered array, and never a value per record.

| ID | Extra binding data | Final response | Expected values, in order | Outcome |
| --- | --- | --- | --- | --- |
| SQ32-020 | `"failure": "{\"code\": $status, \"read\": $exists($), \"count\": $count($)}"` | 422 `application/jsonl`, as SQ32-001's content | `{"code":422,"read":true,"count":2}`. A string `failure` runs once, with `$` the array `[{"n":2},{"n":5}]` | Success |
| SQ32-021 | `"failure": ["422"]` | As SQ32-020 | `[{"n":2},{"n":5}]`, one value | Success |
| SQ32-030 | `"failure": ["422"]` | 422 `application/jsonl`, no octets | `[]`, one value | Success |
| SQ32-031 | `"failure": "{\"read\": $exists($), \"v\": $}"` | As SQ32-030 | `{"read":true,"v":[]}`. Zero records form `[]`, not undefined | Success |
| SQ32-032 | `"failure": "{\"code\": $status, \"read\": $exists($)}"` | 422 `application/jsonl`, `7b226e223a327d0a7b226e223a0a` (`{"n":2}⏎{"n":⏎`) | `{"code":422,"read":false}`. The malformed record leaves the whole content unread, so `$` is undefined (step 5 of OA31-117) | Success |
| SQ32-033 | `"failure": ["422"]` | As SQ32-032 | None | Unsuccessful, `openbindings.openapi.response`, as for any content that cannot be read (step 6 of OA31-117) |
| SQ32-022 | `"responseMedia": "application/json"` | As SQ32-001 | None. The mismatch is decided before any record | Unsuccessful, `openbindings.openapi.response` |

## Input once per logical input value

| ID | Extra binding data | Input | Final response | Expected | Outcome |
| --- | --- | --- | --- | --- | --- |
| SQ32-034 | `"input": "{\"query\": {\"limit\": $exists($.limit) ? $.limit : 10}}"` | `{"limit": 3}`, then close | As SQ32-001 | One request, `GET https://api.example/items?limit=3`. `input` applies once, to that value, and the records do not evaluate it again. Values `[{"n":2}]`, `[{"n":5}]` | Success |
| SQ32-023 | As SQ32-034 | None, then close | As SQ32-001 | One request, `GET https://api.example/items?limit=10`. With no input value, `input` sees `$` undefined (OA31-041). Values `[{"n":2}]`, `[{"n":5}]` | Success |
| SQ32-024 | As SQ32-034 | `{"limit": 1}`, `{"limit": 2}`, then close | None, as no request is sent | No value | Refused (`cannotBeSent`). A second input value is refused before sending (OA31-037) |

## Contracts

| ID | Contract | Constrains | For the values of SQ32-001 |
| --- | --- | --- | --- |
| SQ32-025 | `schema` of the fixture's 200 `application/jsonl` entry | The complete content as one array of all records, here `[{"n":2},{"n":5}]`. `minItems: 2` and `items` apply to that array | No single value. Applied to `[{"n":2}]` alone, `minItems: 2` would reject it |
| SQ32-035 | `itemSchema` of the same entry | Each record, such as `{"n":2}`, including its `minimum: 0` | Not the emitted singleton array `[{"n":2}]` |
| SQ32-036 | The operation's output contract, `true` in the fixture | Each emitted value, `[{"n":2}]` and then `[{"n":5}]` unmapped, or `2` and then `5` under SQ32-002 | This kind derives none from the two OAS schemas |

The kind prescribes no per-value schema built from `schema` and `itemSchema`. A
tool may state one its own way, or none. It never merges the records or holds
values back to meet `minItems: 2`, and does not present that constraint as one
on each value. An authored operation `output` schema written for the old merged
array keeps its meaning, and no tool rewrites it to admit singleton arrays.
