# Realizing the `openbindings.openapi-3.2` kind (informative)

This page is advice for tools. It adds to the
[page of the 3.1 kind](../openapi-3.1/realization.md), which serves the 3.2 kind too. It adds no
requirement. What a binding means stands in the [kind's document](openbindings.openapi-3.2.md)
and the rules it incorporates, and where the two differ, that document governs. Rule numbers
are those of the two documents.

## Member maps

Apply OA32-003 to whole-query slots and part-header slots, too.
For example, `"partHeaders": {"/0": "headers"}` reads the input member `headers`
even if the body is constant. With `"partHeaders": {"/0": {"const": {"X-Kind": "a"}}}`
the header object is fixed. Neither its pointer nor its header values select input members.

## Context

When every effective server is unusable for a grammar defect (OA32-025), the challenge
asks for `server.baseUrl`.

When OA32-033 requires a choice, a host can also say which scheme it left out and why, such
as a document it could not retrieve.

A host can supply `{"security":["auth.key"]}` in the context for this binding,
with a credential for the destination origin, as in Q32-163. It can do this
without exposing the service's security scheme to the application. The operation
and its input are the same when the host elects anonymous access in Q32-164.

## Targets offered

Pull keeps a member that no form can carry under OA32-030 in the offered
operation, discloses that a supplied value cannot be sent and writes no
`arrayFormat` entry for it.

For a 2xx declaring a JSON sequence key, any output schema pull writes describes each emitted
value under OA32-036, and pull discloses the constraints of `schema` that bind only the complete
sequence. Whether it writes such a schema, and how, is its own. Where the same response also
declares a non-sequence key, such as `application/json`, pull says that each received response's
media decides whether it gives one value or one per record. It infers no operation cardinality
from either.

For a 2xx declaring `text/event-stream`, the same holds with the event object of OA32-038 as
the item. An `itemSchema` there describes the event object, which is the emitted value when
there is no `output`. Pull discloses that `data` arrives as a string even where the declaration
gives it a `contentMediaType` or `contentSchema`, names `$json(data)` for events whose text is
JSON (OA31-143), and discloses that `id` and `retry` drive no reconnection (OA32-040).

For XML content, and for a response in a form type, pull describes a string and says that the
declared structure is not applied (OA32-027).

For a 2xx declaring `multipart/mixed`, the item is the decoded part. Describe a
projection explicitly. An operation output schema applies to each emitted value.
Preserve part metadata separately from the outer response.

For a multipart request body with unnamed parts, pull describes an array whose items are what
`prefixItems`, `items` and `itemSchema` describe (OA32-042). It offers the headers their entries
declare through `partHeaders` (OA32-043). For a request body in a sequence format, pull describes
an array whose items are what
`itemSchema` and the `items` of `schema` describe (OA32-041).

## Progress and delivery

Where the host's HTTP stack supports it, the request and the response have independent
lifetimes, and an implementation keeps the progress of input and of the response apart. The
response, and with it OA32-034's values, can begin before the request content has been
completely sent, and can continue after it (OA32-035). A completed write, a status or an
emitted value does not by itself show that the server read or consumed every octet of the
request content, though a response may explicitly acknowledge facts of the application.
Emitting a value establishes nothing about whether the caller consumed it.

In the binding invoker's realization, OA32-034's values are output values delivered
in record or part order, and OA32-039's in dispatch order. A later `openbindings.openapi.response` error,
`ERR_EXECUTION_FAILED` or `ERR_CANCELLED` follows them without retracting them, and
carries no record or count. The project interfaces define how values are delivered
and consumed, and this kind asserts nothing about consumption.
