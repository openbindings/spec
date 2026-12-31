# Realizing the `openbindings.openapi-3.1` kind (informative)

This page is advice for tools and describes one realization through the project's interface
drafts. It adds no requirement. What a binding means stands in the
[kind's document](openbindings.openapi-3.1.md) alone, for this and any other way to invoke, and
where the two differ, that document governs. Rule numbers and sections (§) here are that
document's. The 3.0, 3.1 and 3.2 kinds share this page, and 3.2 adds
[a page of its own](../openapi-3.2/realization.md).

- [Targets offered](#targets-offered)
- [Binding invocation](#binding-invocation)
- [Refusal diagnostics](#refusal-diagnostics)
- [Response diagnostics](#response-diagnostics)
- [Checking member reads](#checking-member-reads)
- [Refusal classes](#refusal-classes)
- [Source check](#source-check)

## Targets offered

A pull reads a source to list what it offers as operations and
bindings: here, the targets of §6.2. An operation with callbacks is offered, its callbacks
disclosed as not represented. For a target offered without an optional parameter under
OA31-023, pull leaves that parameter out of the input. Its notice gives the parameter's
name and location and cites OA31-023.
A member map that pull writes takes every member the operation it writes declares. An author can
keep a map that takes fewer (OA31-044). A tool may point out a declared member that no slot
takes, since the omission can matter. That is an observation about the binding. It is no failed
call and no condition of conformance.
The rest of pull's projection is the implementation's. A puller writing natural inputs
can gather a write operation's body with `"*"`.

Pull leaves a required `Accept-Encoding` or `Content-Length` out of the input and says the
request supplies it. For a parameter that is also an API key (OA31-098), pull offers an input
member that is not required and says that the credential of the elected alternative supplies it
when the caller does not. Where a required one can be left without a value by the election of
another alternative, pull says that the caller then supplies it. Diagnostics treat its value as
a credential whichever supplied it.

Pull says when it reads a parameter's media range as `text/plain`, that a header parameter
named `Cookie` goes first in the `Cookie` field, and which `Content-Encoding` values can be
sent with content the kind writes.

For equal templates, query or fragment components and encoded literals, pull names
the keys and explains how it reads them. It leaves a query parameter supplied by a
literal pair out of the input.

For a field that needs an `arrayFormat` entry, or an eligible object or array that
declares nothing about its members or items, pull writes `brackets`, or the first
of `indices`, `repeat` and `comma` that can carry the declared shape where
`brackets` cannot. It names the other forms. It writes no entry for a field with no
declared type. It discloses the primitive `deepObject` reading, and with it the exploded
reading when `explode` is absent or false. It also discloses the path, header and cookie
shapes a style cannot write.

Pull names each malformed request or response content key. For a sole malformed request key of a
target other than `patch` it leaves the operation out and says that a binding's `media` must name
the type. If the exact 2xx and `2XX` responses declare content keys and none is a media range,
pull writes no output schema. When a form member needs a media choice, pull writes the first
listed concrete type that can write it, if any, and says so.

For a `post` or `put` where the kind's wildcard convention selects JSON, pull
names the request range and the selected type and leaves `media` absent. Where the kind
selects the one JSON key among several, pull names that key and the others and leaves
`media` absent. A response media choice is a separate observation. Where a wildcard
requires an explicit choice, pull explains which request representation the author needs to
select. It never supplies an implicit JSON choice as a repair.

Pull identifies a `patch` target whose request media OA31-033 leaves open,
even when it withholds a binding pending a choice. It writes no
`media` and selects no key by order or by what it can encode. Its notice names the declared
keys, says that their formats can apply different edits and that `media` must name one
before content can be sent, and cites OA31-033. The projected input takes no body schema
from any one declared key, since the binding realizes none of them until `media` names one.
Pull treats a target of another method the same way when it offers a patch document type
beside another key.
When pull refreshes a kept binding, it keeps `media` as written and leaves an absent
`media` absent. If no declared key now matches `media`, the key that applies to it changes,
or the target's keys now leave the format open, pull reports any recorded type, the
keys now declared and where the change appears. If both descriptions are
available it also reports a change in the implicit request type.
It may propose an update for the author to
accept. An invocation through the kept binding follows OA31-033 as the description now
stands, so content under a `media` no key matches, or under a format left open, is refused,
and no other key replaces the recorded one.

For a form member that carries a file, pull can offer an optional input member for the file's
name (OA31-136). Otherwise it says that the file goes as `blob` or without a name (OA31-082).

When a 2xx response declares one of the types of OA31-137, pull says that the content is one
value without `responseRecords`, and offers the member. It cannot tell whether the declared
schema describes an item or the whole content, so the author settles the operation's `output`.
For an event stream, it also names `$json(data)`, for events whose text is JSON (OA31-143).

For a multipart field sent as encoded text, pull names the part and its
`Content-Transfer-Encoding` header.

## Binding invocation

In the binding invoker's realization, a refusal is `ERR_REFUSED`,
asserting no observable effect of the operation, and context required is `CONTEXT_REQUIRED`
with the context document's challenge, `{message, schema}`, whose schema describes what §11.4
says will proceed; its titles, branches and wording are the implementation's. When context is
required and a usable alternative is not offered because it does not cover the parameters
(OA31-098), the message can name each such parameter and say that a value in the input makes
the other alternatives available. The kind identifiers are the error's code, with no data, and
host diagnostics and refusal classes (below) reach no error frame. A refusal may carry an
implementation's diagnostic, which holds no credential and no retrieved content. An exchange
failure is `ERR_EXECUTION_FAILED`, claiming nothing about effects, and cancellation is
`ERR_CANCELLED`. Whether an output value is checked against the operation's `output` schema is
outside this kind.

## Refusal diagnostics

What an implementation tells an author about a refusal is its own,
and no outcome depends on it. The project's tools aim to say what to change:

| Refused under | What helps the author |
| --- | --- |
| OA31-012, a plain, untagged `<<` key | The key's line and path, and the advice to expand the merge |
| OA31-033, content whose patch format is open | The declared keys, and that `media` must select one |
| OA31-033, a `patch` binding's `media` that selects no key | `media` and the declared keys |
| OA31-044, a map reading members | Which slot reads members and why the supplied value must be an object |
| OA31-059, a value an optional entry would carry | The `arrayFormat` line to add |
| OA31-098, conflicting credentials | The schemes' names, never the values |
| OA31-098, a required parameter that no elected alternative supplies | The parameter, the alternative elected if there is one, and that the input must supply the value |

## Response diagnostics

After a final response that gives no value, an implementation can
give its host the final status, the `Retry-After` field value and the content, up to a bound
of the host's choosing (OA31-112). The project's
[abstraction-fidelity doctrine](../../ABSTRACTION-FIDELITY.md#unsuccessful-completion)
leaves such native evidence to logging, tracing and tooling. A caller that must tell answers
apart maps them with `failure` (§8.4).

## Checking member reads

An empty map or one with only
constants can send the same request for `true` and `false`. Neither value is a grant.
If the operation depends on the difference, make that check explicit. An optional
member selector or a rest slot still needs an object when a value arrives. An omitted
mapping and a JSONata expression keep their own rules (OA31-041). Check the same
conditions on a direct call and when another operation delivers the value.

## Refusal classes

The project's tools and the corpus tell refusals apart by class: the
class of the condition this list places first and, within one step, of the condition the step
names first. The list only decides which class a report names. It orders no work, and whether an
invocation is refused or requires context is OA31-057's. Reporting a class is optional.

1. Source and binding data are valid, the target resolves, and the checks that need no supplied
   value pass (§5, §6, OA31-059, §9.7).
2. The native request is formed (§8) and checked (§9.1).
3. Supplied values are checked, media chosen, and parameters and content serialized (§6.3, §9.3,
   §9.4).
4. A server is elected and the target URL built (§9.5).
5. A security alternative is elected, its credential fields checked and its credentials placed
   (§9.6). A parameter that takes a credential as its value joins the request here, and a required
   one that no value or credential supplies counts here.
6. The fields of §9.7 are set.

| Class | Name | The refusal comes from |
| --- | --- | --- |
| Not valid | `notValid` | Source or binding data that is not valid, embedded source data failing a load gate included (OA31-012) |
| Unusable | `unusable` | A source, the binding, the target or a declaration it depends on that is unusable, a retrieved source that is not obtained or fails a load gate included, or the lack of any usable security alternative (OA31-100) |
| Excluded | `excluded` | A request needing what a row of OA31-132 names, whatever the rule applying the row calls it |
| Cannot be sent | `cannotBeSent` | A condition of this invocation's request: a second input value (OA31-037), the native request, a supplied value, the context, an elected alternative that does not cover the parameters or, when none is elected and some are usable, no usable one that does (OA31-098, OA31-100), or a string `input` whose evaluation fails as this document states |
| Not supported | `notSupported` | A refusal OA31-006 permits where no rule requires one: an unsupported dialect needed for form inspection (OA31-079), the host's policy and bounds (OA31-112), or an evaluation the implementation fails under OA31-052 |

## Source check

In the kind descriptor's realization, `checkSource` returns a valid
entry unchanged and rejects data not valid under the kind (§5.1), deriving no description;
fetching and embedding one is a tool's action, giving `{document, location}`. The schemas
of §5.1 and §6.1 are the descriptor's `sourceData` and `bindingData`, a necessary
condition; `checkSource` also checks the further conditions those sections state.
