# `openbindings.grpc` kind

**Status: unpublished candidate.** This document defines the candidate kind
`openbindings.grpc@1`. The project has not published it under the
[binding-specification lifecycle](../README.md#publication-lifecycle), so it changes in
place ([PB-03](../PROJECT-POLICY.md#pb-03-published-meaning-and-revisions)), and the
identifier names nothing an implementation may claim. Until publication, implementations
use private kind strings of their own, so a stored document cannot change meaning when
this text does. Three open questions stand in the text where they matter, marked **Open
question**. Readers new to the kind can start at the overview ([§2.3](#23-overview-informative)).

## 1. Status and identifier

**GRPC-D-06 [convention]** A source of this kind addresses one gRPC server, and carries the
server's Protobuf schema or leaves it to be asked for. A binding naming the source identifies one
RPC method. This document gives their data meaning (OpenBindings §6).

**GRPC-D-07 [convention]** The candidate identifier is `openbindings.grpc@1`, spelled as
[PB-01](../PROJECT-POLICY.md#pb-01-exact-project-identifiers) prescribes. One kind covers
gRPC over HTTP/2 with Protobuf messages, whatever language each `.proto` file is written in:
proto2, proto3, Edition 2023 or Edition 2024. The language is a property of a file, and one method
can use messages from files of all four, so a kind for each language could not describe such a
method. §10 lists what is outside.

## 2. Scope and incorporated authorities

### 2.1. Conventions

**GRPC-P-09 [incorporated]** The key words MUST, MUST NOT, REQUIRED, SHOULD, SHOULD NOT, MAY and
OPTIONAL are interpreted as described in BCP 14
([RFC 2119](https://www.rfc-editor.org/rfc/rfc2119),
[RFC 8174](https://www.rfc-editor.org/rfc/rfc8174)) only when they appear in all
capitals.

**GRPC-P-10 [convention]** Every normative paragraph carries a rule identifier and one of six
provenance labels. `GRPC-D` rules say what source and binding data may hold and mean, `GRPC-P` rules
what acting on a binding means. §13 lists them all:

| Label | Meaning |
| --- | --- |
| `[incorporated]` | The cited source states the rule. |
| `[pin]` | An incorporated authority governs the matter but leaves this point ambiguous or open, and this document decides, naming the losing reading where it is not obvious. |
| `[convention]` | The matter is this document's own construct (source, binding or context data, outcomes, precedence), which no incorporated authority governs, and this document decides. |
| `[configuration point]` | The rule says where the caller can supply a choice and when it applies. |
| `[exclusion]` | Outside the accepted domain, with the reason ([PB-02](../PROJECT-POLICY.md#pb-02-publication-completeness)). |
| `[limit]` | Admitted, with what is not covered. |

The status line, §2.3, §11, §12, open questions, examples, and paragraphs that explain the rule
before them carry no label and add no requirement. The corpus in
[`conformance/`](conformance/README.md) is informative: where it and this text differ, the text
governs.

**GRPC-P-11 [convention]** These terms are used:

- **Caller**: the party requesting this invocation and receiving its outcome. A service making a
  further invocation is the caller for that invocation.
- **Host**: the environment that performs an implementation's external effects and holds its policy
  (bounds, permitted destinations, trust roots). Here it makes the connections and RPCs.
- **Invocation**: one act on a binding, ending in exactly one outcome (§9.4).
- **Context**: binding context (OpenBindings §3) supplied for this invocation, apart from
  operation input, such as a credential. The host may supply it on the caller's behalf. §9.6 lists
  what this kind reads.
- **Input closes**: the caller has completed its input, as by ending a stream of input values or
  passing one argument. A stream that breaks off first has not closed.
- **Bound RPC**: the RPC of the method the binding identifies. Reflection RPCs (§3) are not it.
- **Effective target**: the address the bound RPC goes to, after context is applied (§9.3).
- **Opened**: the bound RPC is opened once any octet of its request headers may have been written to
  a connection.
- **Source's schema**: the Protobuf declarations the source carries or its server gives (§3).
- **Closure** of a method: its request and response message types, every message and enum type their
  fields reach, and the extensions the source's schema declares for those messages.
- **Refused**: the invocation completes unsuccessfully before the bound RPC is opened. That includes a
  connection that is never made, where the implementation knows it. A failure it cannot place is an
  exchange failure.
- **Context required**: the invocation completes unsuccessfully before the bound RPC is opened,
  describing context with which a later invocation can proceed.
- **Not valid**: said of source or binding data outside §3 to §5 or §7. **Unusable**: said of a
  declaration, a source or a binding the kind cannot act on. **Cannot be sent**: said of a condition
  of one invocation's request. An invocation depending on any of them is refused, except as
  GRPC-P-41 says for a bound RPC already open.

**GRPC-P-12 [convention]** An implementation that acts on bindings conforms when every invocation
it does not refuse sends the messages, and ends in the values and outcome, this document states.
Refusing is always allowed, but only before the bound RPC is opened, so an implementation without
some part of this kind, such as a method shape, a schema language or TLS, refuses the bindings that
need it. This document says what acting on a binding means, never what must be supported, and never
through which calls or objects a program does it.

A service, simulator or inspector reads the same rules for which messages a binding's input values
are and which values a response gives.

### 2.2. Authorities

**GRPC-P-13 [convention]** This kind incorporates these authorities at the editions named.
A later edition changes nothing here. Moving to one publishes a new identifier.

| Authority | Edition | Governs |
| --- | --- | --- |
| [OpenBindings](../../openbindings.md) | 0.2.0 working draft; publication names the released text | The document model and values |
| Protobuf descriptors | [`descriptor.proto`](https://github.com/protocolbuffers/protobuf/blob/e59364c38e10de3686a3305ff11fbfc59a10dbd8/src/google/protobuf/descriptor.proto) and the other files under `google/protobuf/` at protobuf `v35.0`, commit `e59364c38e10de3686a3305ff11fbfc59a10dbd8` | What a schema holds, bundled imports, edition defaults |
| Protobuf languages | The [proto2](https://github.com/protocolbuffers/protocolbuffers.github.io/blob/c42a0a804ac01e48631dbce5dc738bb9a4bb8190/content/reference/protobuf/proto2-spec.md), [proto3](https://github.com/protocolbuffers/protocolbuffers.github.io/blob/c42a0a804ac01e48631dbce5dc738bb9a4bb8190/content/reference/protobuf/proto3-spec.md), [Edition 2023](https://github.com/protocolbuffers/protocolbuffers.github.io/blob/c42a0a804ac01e48631dbce5dc738bb9a4bb8190/content/reference/protobuf/edition-2023-spec.md) and [Edition 2024](https://github.com/protocolbuffers/protocolbuffers.github.io/blob/c42a0a804ac01e48631dbce5dc738bb9a4bb8190/content/reference/protobuf/edition-2024-spec.md) specifications, with their guides and the [feature settings](https://github.com/protocolbuffers/protocolbuffers.github.io/blob/c42a0a804ac01e48631dbce5dc738bb9a4bb8190/content/editions/features.md), at documentation commit `c42a0a804ac01e48631dbce5dc738bb9a4bb8190` | Schema text, presence, enums |
| Protobuf encoding | [Encoding](https://github.com/protocolbuffers/protocolbuffers.github.io/blob/c42a0a804ac01e48631dbce5dc738bb9a4bb8190/content/programming-guides/encoding.md), same commit | Message bytes |
| ProtoJSON | [ProtoJSON Format](https://github.com/protocolbuffers/protocolbuffers.github.io/blob/c42a0a804ac01e48631dbce5dc738bb9a4bb8190/content/programming-guides/json.md), same commit, and for the edge cases it leaves there the [Protobuf Conformance Test Suite](https://github.com/protocolbuffers/protobuf/tree/e59364c38e10de3686a3305ff11fbfc59a10dbd8/conformance) at protobuf `v35.0` | Values and messages |
| gRPC | [gRPC over HTTP/2](https://github.com/grpc/grpc/blob/c876f4da50f7da2f331888b88b2a7243514139fe/doc/PROTOCOL-HTTP2.md), [status codes](https://github.com/grpc/grpc/blob/c876f4da50f7da2f331888b88b2a7243514139fe/doc/statuscodes.md) and [HTTP to gRPC status mapping](https://github.com/grpc/grpc/blob/c876f4da50f7da2f331888b88b2a7243514139fe/doc/http-grpc-status-mapping.md) at gRPC `v1.83.0`, commit `c876f4da50f7da2f331888b88b2a7243514139fe` | The RPC, its metadata, deadline and status |
| gRPC reflection | [`grpc.reflection.v1`](https://github.com/grpc/grpc/blob/c876f4da50f7da2f331888b88b2a7243514139fe/src/proto/grpc/reflection/v1/reflection.proto) and [`v1alpha`](https://github.com/grpc/grpc/blob/c876f4da50f7da2f331888b88b2a7243514139fe/src/proto/grpc/reflection/v1alpha/reflection.proto), same commit | Asking a server for its schema |
| HTTP | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110) §4.3.4; [RFC 9113](https://www.rfc-editor.org/rfc/rfc9113) | Certificate verification; HTTP/2 |
| URI | [RFC 3986](https://www.rfc-editor.org/rfc/rfc3986) §3.2.2 | IP literals in `location` |

**GRPC-P-14 [convention]** Apply OpenBindings first, then the authority the table names for
the matter. This document governs where those are silent or ambiguous, and in the choices it names.
Where an authority permits several behaviors, this kind keeps all of them open unless a rule picks
one. In this text, "the guide" is ProtoJSON Format and "the suite" the conformance test suite.

### 2.3. Overview (informative)

A binding names one method of the source's schema. Each input value becomes one request message and
each response message one output value, both by ProtoJSON. The method's own declaration says how many
of each there are. The RPC's final status decides success.

```json
{
  "openbindings": "0.2.0",
  "operations": {
    "findItem": {
      "input": {"type": "object", "properties": {"sku": {"type": "string"}}},
      "output": {"type": "object", "properties": {"sku": {"type": "string"}, "quantity": {"type": "string"}}}
    },
    "watchItem": {"input": true, "output": true}
  },
  "sources": {
    "stock": {
      "kind": "openbindings.grpc@1",
      "data": {
        "location": "grpcs://stock.example.com:443",
        "content": "syntax = \"proto3\";\npackage stock.v1;\nservice Stock {\n  rpc Lookup(Query) returns (Item);\n  rpc Watch(Query) returns (stream Item);\n}\nmessage Query { string sku = 1; }\nmessage Item { string sku = 1; int64 quantity = 2; }\n"
      }
    }
  },
  "bindings": {
    "findItem.stock": {"operation": "findItem", "source": "stock", "data": {"selector": "stock.v1.Stock/Lookup"}},
    "watchItem.stock": {"operation": "watchItem", "source": "stock", "data": {"selector": "stock.v1.Stock/Watch"}}
  }
}
```

Invoking `findItem.stock` with `{"sku": "A"}` opens `/stock.v1.Stock/Lookup` over TLS and sends the
message `0a0141`. The response message `0a01411005` with final status `OK` gives
`{"sku": "A", "quantity": "5"}`: ProtoJSON writes a 64-bit integer as a string. Invoking
`watchItem.stock` gives one value for each message as it arrives (vectors G-001 and G-002).

Leaving `content` out makes the server the schema's source, through reflection. A schema of several
files goes in `content` as an object, the `FileDescriptorSet` a Protobuf compiler writes.

## 3. Accepted source representations

**GRPC-D-04 [convention]** Source data is an object holding `location` (§4) and optionally `content`
(§5). Members whose names begin with `x-` carry no meaning (compare OpenBindings §12). Absent data,
other values, an absent `location` and any other member are not valid.

A source with `content` and no `location` addresses no server, and nothing in it says which one to
call, so its data is not valid.

**GRPC-D-01 [convention]** The schema comes from exactly one of three places, told apart by `content`
alone:

| `content` | The source's schema |
| --- | --- |
| A string | The one `.proto` file whose text it is (GRPC-D-08) |
| An object | The `google.protobuf.FileDescriptorSet` it is in ProtoJSON (GRPC-D-09) |
| Absent | What the server at the effective target gives by server reflection (GRPC-P-17) |

Any other value, `null` included, is not valid. Only absence selects reflection.

**GRPC-P-15 [convention]** These gates, and no others, make a whole source unusable before its
methods are considered. Failing one of the first three makes the source data not valid:

| Gate | Passes when |
| --- | --- |
| Data | Source data has the form of GRPC-D-04, GRPC-D-01 and GRPC-D-02 |
| Text | String `content` is Protobuf source as GRPC-D-08 says |
| Set | Object `content` is a descriptor set as GRPC-D-09 says |
| Reflection | The server offers one of the two reflection services (GRPC-P-01) |

Any other defect belongs to the smallest declaration holding it: a file whose import is missing or
whose edition is not covered, a type nothing declares, a name declared twice. It makes unusable only
the methods whose closure needs that declaration. A schema with no service is accepted, and every
binding naming its source is unusable.

**GRPC-P-16 [incorporated]** Every method whose closure the descriptors define is accepted: messages
and enums from proto2, proto3, Edition 2023 and Edition 2024 files, importing one another in any way
their languages permit; required fields, groups and `DELIMITED` fields, extensions, message sets,
maps, oneofs, open and closed enums, and either `json_format` setting. What each means follows from
the descriptors, with features resolved from the edition defaults of `descriptor.proto`. A group's
encoding differs from a message field's only on the wire, so in values it is an ordinary field named
by its descriptor. `DELIMITED` never applies to a map field or to a message held as a map's value, as
in protobuf's own implementation.

`json_format = LEGACY_BEST_EFFORT`, which every proto2 file has, drops the compiler's checks for JSON
name conflicts. It does not forbid ProtoJSON. GRPC-P-35 and GRPC-P-46 say what an actual conflict
does.

**GRPC-P-01 [pin]** With no `content`, the schema is asked for through
`grpc.reflection.v1.ServerReflection`. If and only if that RPC ends with `UNIMPLEMENTED`, received or
given by gRPC's mapping of an HTTP status with no gRPC status, it is asked for through
`grpc.reflection.v1alpha.ServerReflection`. If neither gives an answer the source is unusable. The
losing reading tries `v1alpha` after any failure, which turns a refused credential or a lost
connection into a second attempt with the same outcome or a misleading one.

**GRPC-P-17 [pin]** Under reflection, the source's schema is what the server declares. The
invocation obtains the files that declare the service the selector names, with every file they
import, before the bound RPC is opened. Which of the protocol's requests it uses, and in which order,
is its own. The server need not list the service, and may leave out a file it already sent on the same
stream. When a message needs a declaration those files lack, the server is asked for that one too:
the type an `Any` value names, an extension a request member names, or an extension a response field
number within a declared extension range belongs to. A server answering that it has none settles the
matter: the thing is not declared.

The losing reading stops at the files the service imports. An `Any` value's type is almost never among
them, so a method returning one would fail although the server can describe it. A message whose lookup
fails some other way cannot be sent or, in a response, cannot be read.

**GRPC-P-18 [convention]** Reflection RPCs of an invocation go to its effective target,
under the same transport security, with the same metadata and within the same deadline as its bound
RPC, and with no other caller's. Whether a host keeps a reflected schema for later invocations is its
policy. Keeping a schema never permits using one invocation's context for another.

## 4. `location`

**GRPC-D-02 [convention]** `location` is a string in one of three forms:

| Form | Transport security the source states |
| --- | --- |
| `host:port` | None. Context has to say (GRPC-P-02) |
| `grpc://host:port` | Plaintext |
| `grpcs://host:port` | TLS |

`host` is a DNS name in ASCII letters, digits, hyphens and dots, an IPv4 address, or an IPv6 address in
brackets (RFC 3986 §3.2.2). `port` is one to five decimal digits from 1 to 65535, and is always
written: gRPC defines no default this kind could rely on. The scheme and host compare ignoring ASCII
case. User information, a path, `/` included, a query and a fragment are not valid, and neither is any
other scheme.

`location` is the address to connect to, not a place to fetch the schema from. In the project's OpenAPI
kinds the member of that name is where the description is.

**GRPC-P-02 [convention]** Transport security follows from the form of the effective target and the
election in context, if any (GRPC-P-49):

| Effective target | No election | Plaintext elected | TLS elected |
| --- | --- | --- | --- |
| `host:port` | Context required (GRPC-P-57) | Plaintext | TLS |
| `grpc://host:port` | Plaintext | Plaintext | TLS |
| `grpcs://host:port` | TLS | Cannot be sent | TLS |

It holds for every RPC of the invocation, reflection included. No port number, 443 included, implies
TLS.

**GRPC-P-19 [incorporated]** Under TLS, the server's certificate is verified for the effective target's
host, or for the server name context supplies, as RFC 9110 §4.3.4 describes, and HTTP/2 is negotiated
(RFC 9113 §3.2). A TLS connection that cannot be established or verified gives no RPC, and plaintext
is never tried instead. RPCs use `:scheme` `https` under TLS and `http` without it.

**GRPC-P-20 [pin]** `:authority` is the effective target's `host:port`, also when context
supplies a server name, which changes only the name asked for in the TLS handshake and the name
verified. The losing reading, which some gRPC libraries follow when a test override is set, sends the
server name as `:authority` too, so one setting would also change which virtual host answers.

**GRPC-P-21 [convention]** A source says whether TLS is used, by its scheme, and nothing more
about it. Context may supply trust roots, a client identity and a server name (GRPC-P-49). The
rest is the host's: its default trust roots, protocol versions and cipher suites, where keys are kept,
and which destinations it permits.

## 5. `content`

**GRPC-D-08 [pin]** String `content` is the text of one `.proto` file, in the language its `edition`
or `syntax` statement names, and proto2 when it has neither, as the compiler assumes. It is valid when
it satisfies that language's specification, taken with its imports. It can import only the files under
`google/protobuf/` that protobuf `v35.0` distributes, read from that release. A schema with files of
its own to import is carried as a descriptor set. The losing reading resolves other imports beside the
source, but `location` is a server's address and names no directory.

**GRPC-D-09 [pin]** Object `content` is a `google.protobuf.FileDescriptorSet` in ProtoJSON
(GRPC-P-03). It is valid when it reads as one under `descriptor.proto` and no two files have the same
name. Three points are decided here:

- A member whose name is in brackets is an extension of an options message, or of `features`. It is
  ignored, whatever its value, since custom options change neither messages nor values. Any other
  member that `descriptor.proto` does not declare is not valid, as in any ProtoJSON input.
- An import of a `google/protobuf/` file the set does not carry is read from protobuf `v35.0`. A file
  the set does carry is used as carried.
- An import for options only (`optionDependency`) that the set does not carry is no defect.

**GRPC-D-10 [incorporated]** Options in a set are part of the schema. `features`, `packed`,
`mapEntry`, `messageSetWireFormat`, `jsonName`, `proto3Optional`, `syntax` and `edition` decide how a
message is encoded, whether an enum is open, whether a field has presence and what a member is called
(`descriptor.proto`). The set means what it says, so removing them makes it another schema.

A set is most easily made with a Protobuf compiler, including its imports. Its bytes have no JSON form
other than ProtoJSON, so a tool that has the binary set converts it.

## 6. Composition

**GRPC-P-22 [convention]** When `content` is present it is the schema, and the server is not asked
for one. The bound RPC still goes to the effective target. A server whose own schema has moved on
answers as it does, and GRPC-P-06 and §9.2 read that answer by the carried schema. A tool may compare
the two outside an invocation. What it finds changes no binding's meaning.

## 7. `selector`

**GRPC-D-05 [convention]** Binding data is an object holding `selector`. Members whose names begin with
`x-` carry no meaning. Absent data, other values and any other member are not valid. In particular
binding data says nothing about streaming, which the method declares, nor about target, transport or
metadata, which are context.

**GRPC-D-03 [convention]** `selector` is a string `<service>/<method>`: the service's full name, which
is its package, a dot and its name, or its name alone in a file without a package; one `/`; and the
method's name. `stock.v1.Stock/Lookup` is one. A leading `/` or `.` is not part of the form.

**GRPC-P-23 [convention]** A binding identifies the method whose service and name are exactly the
selector's, compared by code points with no case folding. With none in the source's schema the binding
is unusable. The method is always found before the bound RPC is opened: a selector is never used as a
path without its declaration. Under reflection only the server can settle this, so a check made
without asking it leaves the question undetermined.

## 8. Target and interaction

**GRPC-P-04 [incorporated]** The method's shape is what its descriptor declares by `client_streaming`
and `server_streaming`:

| Shape | Input values | Output values | The bound RPC |
| --- | --- | --- | --- |
| Unary | None or one | One | Opened once input closes. One request message, then the half-close |
| Server-streaming | None or one | One for each response message | As for unary |
| Client-streaming | Any number | One | One request message for each input value, in order, then the half-close once input closes |
| Bidirectional | Any number | One for each response message | As for client-streaming, with responses independent of requests |

An operation says nothing about shape (OpenBindings §2), so a caller learns from the source, not from
the operation, whether several values can go or come.

**GRPC-P-24 [incorporated]** The bound RPC is one gRPC call over HTTP/2: path `/` followed by the
selector, `content-type` `application/grpc` or `application/grpc+proto`, and each message in Protobuf's
binary encoding under its descriptors.

**GRPC-P-25 [pin]** Request messages are sent uncompressed, because neither schema nor context
says the server accepts anything else. An implementation offers in `grpc-accept-encoding` only codings
it can remove, and removes them from response messages.

**GRPC-P-26 [convention]** For a unary or server-streaming method, a second input value before input
closes cannot be sent. The request is not sent until input closes, since until then a second value may
come. Input that breaks off before closing sends nothing.

**GRPC-P-27 [incorporated]** The two streams of a bidirectional RPC are independent. When the source,
context and method are settled, its responses can be received while input is open and no input value has
been given. A server that speaks first is therefore heard, and the caller's first value then goes on
the same RPC. No request message is made up to start it. Whether an implementation opens the RPC at
once, or when output is first asked for or a value given, is its own choice: only waiting for a first
input value is ruled out.

**GRPC-P-28 [incorporated]** A unary or client-streaming RPC that ends `OK` carries exactly one
response message. With none, or more than one, the invocation completes with
`openbindings.grpc.response` and gives no value.

**GRPC-P-29 [incorporated]** The server may end the RPC at any time, also while input is open. The
status it sends is the final status, and input values not yet sent are not sent. This holds for `OK`
too. A request message having been sent does not mean the server read it.

**GRPC-P-30 [incorporated]** A caller that abandons an invocation cancels its RPCs. Effects may have
happened. Values already given stand.

## 9. Operation-boundary correspondence

§9.1 and §9.2 relate values to messages, by schema alone. §9.3 to §9.6 concern the exchange. Another
kind that carries Protobuf messages some other way can cite the first two without the rest, except
GRPC-P-41 and GRPC-P-47, which are about the RPC.

### 9.1. Input mapping

**GRPC-P-03 [incorporated]** Each input value is one request message: the message ProtoJSON parsing
gives for the method's request type, under the guide's default parser options. A field is named by its
JSON name or its name in the schema. Every type takes the forms the guide's table accepts, so a
`Duration` request is a string and an `int64` can be a number or a string. A member naming no field is
refused, never dropped. A value that gives no message cannot be sent.

**GRPC-P-31 [convention]** ProtoJSON's rules apply to the input value, an OpenBindings value, not to
a text that once spelled it. Values equal under OpenBindings §5 give the same message: `100`, `100.0`
and `1e2` are one number.

**GRPC-P-32 [pin]** A number for an integer field is taken at its exact value. It cannot be sent
when it has a fraction or lies outside the field's range. An implementation that cannot hold it exactly
refuses it rather than send another. A number for a `float` or `double` field becomes the nearest value
of that type, ties to even, and cannot be sent when that is not finite. `NaN`, `Infinity` and
`-Infinity` are strings.

The guide says a parser "should" read a bare number for an `int64` as double precision. That is the
losing reading. It rests on JSON numbers having no agreed precision, while OpenBindings gives them
one, and it would send a number the caller did not give. The suite requires only the integers double
precision holds exactly and leaves larger ones open. A caller who must pass a large integer through
software that loses it writes a string.

**GRPC-P-33 [pin]** For a unary or server-streaming method, no input value sends a message with no
field set. That message must itself be valid. So a request type with a required field cannot be sent
without a value, and nor can `google.protobuf.Value`, of which `struct.proto` says "absence of any
variant is an invalid state". The losing reading sends the empty message for every type and leaves the
server to find it malformed. For a client-streaming or bidirectional method, no input value sends no
message, and the value `{}` sends one empty message.

**GRPC-P-34 [incorporated]** `null` is a value and not the absence of one. As a whole input value it is
accepted only for a `google.protobuf.Value` request, where it is the JSON null. As a member's value it
leaves the field unset, except that a `Value` or `NullValue` field takes it as its null. It is refused
as an element of a list or the value of a map entry, except where those hold `Value` or `NullValue`.

**GRPC-P-35 [pin]** Members that set one thing twice are refused: a field under both its names, two
fields of one oneof, or a map with two keys that denote one key, such as `"1"` and `"1.0"`. A member
that is `null` and leaves its field unset does not count. The guide lets a parser keep the last of two,
and prefers rejection where order is not known. An OpenBindings object has no member order, so there is
no last one.

**GRPC-P-36 [pin]** An enum value is one of its names, aliases included, or an integer. An integer
the enum does not declare is accepted for an open enum, which can hold it, and refused for a closed
one, which cannot. A name it does not declare is refused, and so is a number written as a string, which
the losing reading, one library's leniency, takes as the number.

**GRPC-P-37 [pin]** A required field, proto2's `required` or `LEGACY_REQUIRED` in an
edition, must be set in every message of that type that is sent, at any depth and inside extensions.
An input value that leaves one unset cannot be sent. The message inside an `Any` is not checked for
this, here or in GRPC-P-46. An `Any` holds that message as bytes, and protobuf's own libraries never
look for required fields in them. The losing reading looks there too, and so refuses messages those
libraries send and print.

**GRPC-P-38 [pin]** A member named `[full.name]` sets the extension of that full name, as the
suite writes it, when the source's schema declares it for that message. Otherwise it names no field. A
message set's items are written the same way.

**GRPC-P-39 [pin]** The `@type` of a `google.protobuf.Any` value names, after its last `/`, a type of
the source's schema or of the bundled files. A type not found there cannot be sent. No URL is ever
fetched. An empty object is an `Any` with nothing in it.

**GRPC-P-40 [pin]** A `string` field, map key or name holding an unpaired surrogate has no UTF-8
form and cannot be sent. No replacement character is put in its place.

**GRPC-P-41 [convention]** An input value that cannot be sent refuses the invocation when the bound
RPC is not open. Once it is open, after an earlier value or on a bidirectional RPC whose server spoke
first, the RPC is cancelled and the invocation is an exchange failure. Output values already given
stand. It is never reported as the server's status.

### 9.2. Decode

**GRPC-P-05 [incorporated]** Each response message is one output value: what ProtoJSON serialization
gives for the method's response type under the guide's default options. Members have their JSON names,
enums their names, 64-bit integers and bytes are strings, and a field without presence at its default
value is left out. An extension is a member named `[full.name]`.

**GRPC-P-42 [convention]** Messages and values correspond one to one. No value holds two messages,
none is split, reordered or withheld as a duplicate, and an empty message is a value: `{}` for an
ordinary type.

**GRPC-P-43 [pin]** A field the schema does not declare is left out of the value, at any depth, and
the message is otherwise read. ProtoJSON "does not support unknown fields", and serializing to JSON is
one of the ways the proto3 guide names for losing them. Fields the server added later are how Protobuf
schemas are meant to grow. The losing reading fails the message, so that a caller learns that its
schema is old. An implementation may tell its host that it left something out. That changes no value
and no outcome. No rule here lets an implementation leave out anything the schema declares.

**GRPC-P-44 [pin]** A number an open enum does not declare is given as a number. For a closed enum
it is an unknown field, as the enum guide describes: the field is left unset, a list loses that element,
and a map loses that entry. With several names for one number, the first declared is given.

**GRPC-P-45 [limit]** A `float` or `double` value is given as a number whose nearest value of that
type it is. ProtoJSON does not say which of them, so `0.1` and `0.10000000149011612` are both right for
one `float`. Negative zero is given as zero, since the two are one number in OpenBindings.

**GRPC-P-46 [pin]** These response messages cannot be read, and complete the invocation with
`openbindings.grpc.response`:

- bytes that are not a message of the response type, or a coding that cannot be removed;
- a message, at any depth but not inside an `Any` (GRPC-P-37), with a required field unset, one set to
  a number its closed enum does not declare included;
- a `Value` with no variant set, or holding a number that is not finite;
- an `Any` whose type is not found (GRPC-P-39), or whose content is not a message of that type;
- a well-known type outside the range or form the guide gives it, such as a `Timestamp` past year 9999;
- a `string` that is not UTF-8;
- two set fields of one message with the same JSON name.

The losing reading of the third drops an unset `Value` in silence, as one library does.
`struct.proto` calls it an error, and to drop it would hide a declared field.

**GRPC-P-47 [convention]** For a server-streaming or bidirectional method, a value is given when its
message arrives. It waits neither for the next message, nor for the final status, nor for input. For a
unary or client-streaming method, the value is given only once the RPC has ended `OK`. When the
message is followed by another status, the invocation gives no value. gRPC's own description of a unary
call says the same: "If the response status is OK, then the client gets the response". The losing
reading gives the value and then the failure, which leaves a caller unable to tell whether the
operation had its one result.

### 9.3. Configuration points

**GRPC-P-48 [configuration point]** Context may supply a target, in a form of §4. It replaces
`location` as the effective target for every RPC of the invocation, and changes neither the schema
`content` carries nor the method. A supplied target in no form of §4 cannot be sent.

> **Open question 1.** Does a source's `grpcs://` still require TLS when context replaces the target
> with a `host:port` or `grpc://` address? By GRPC-P-02's table as it stands, the replacement decides
> alone, and a caller's redirection can remove TLS that the source requires. Until this is settled, an
> implementation can refuse such a replacement (GRPC-P-12).

**GRPC-P-49 [configuration point]** Context may elect plaintext or TLS, with the effect GRPC-P-02
states. With TLS it may supply trust roots that replace the host's, a client identity (a certificate
chain and its private key, always together), and a server name. Supplying any of these without an
election elects TLS. With an election of plaintext they cannot be sent. Any other member or value of
the election cannot be sent, so that a mistyped one is never taken for none.

**GRPC-P-50 [convention]** Nothing else is a choice of context. Which method is called, how messages
are encoded and read, and what counts as success follow from the source, the binding and the
authorities.

### 9.4. Classification

**GRPC-P-06 [incorporated]** The RPC's final status decides the outcome. `OK` is success, and every other
status is not. A status is compared as gRPC transmits it, by number, and a number gRPC does not define
is not `OK`. A status that comes after values does not take them back.

**GRPC-P-51 [convention]** An invocation ends in exactly one of these outcomes:

- **Success**, with the output values §8 allows;
- **Refused**, before the bound RPC is opened;
- **Context required**, before the bound RPC is opened (GRPC-P-57);
- **Unsuccessful with a kind identifier**: `openbindings.grpc.status` when the server ended the RPC with
  a status other than `OK`, `openbindings.grpc.response` when what it sent cannot become the values the
  method promises (GRPC-P-28, GRPC-P-46);
- **Exchange failure**: the bound RPC may have been opened, and ended with neither;
- **Cancelled**, when the caller abandoned the invocation.

No outcome carries more than its output values. The status code, its message and details, and metadata
reach no caller through the kind. An implementation can give them to its host, and there they change no
value and no outcome. Keeping protocol facts out of operation values is what lets one operation be bound
over another protocol without its callers changing.

**GRPC-P-52 [pin]** Only a `grpc-status` the implementation received for the bound RPC is the server's
status. gRPC's libraries also make up statuses of their own, with the same codes, and an
implementation tells them apart. These are exchange failures:

- a response without a `grpc-status`, whatever its HTTP status, or with one that is no number;
- a stream reset, a `GOAWAY`, or a connection that is lost;
- the deadline passing at the client before a status arrives;
- a bound of the host's that stops the RPC, on the size of a message included.

The losing reading takes whatever status a gRPC library reports. `UNAVAILABLE` from a server is an
answer, and `UNAVAILABLE` for a lost connection is the lack of one, after which the caller cannot know
what happened. `UNAUTHENTICATED` and `PERMISSION_DENIED` from a server are answers like any other: they
name no credential that would do better, so they do not make context required.

**GRPC-P-53 [convention]** When several conditions that end an invocation before the bound RPC is
opened hold, the earliest in this list decides between refused and context required. The list ranks
conditions and schedules nothing. A refusal GRPC-P-12 permits may come at any point.

1. Source and binding data are valid, and with `content` the binding is usable.
2. With `content`, the input values given so far can be sent.
3. The supplied context can be sent.
4. The transport is settled, or context is required.
5. Without `content`, reflection makes the binding usable, and then the input values given so far can be
   sent.

### 9.5. Credentials

**GRPC-P-07 [convention]** gRPC and Protobuf say nothing in a schema about which credential a method
wants. So this kind derives none, writes none into a document, and never guesses where one goes. A
credential travels as metadata under the name its supplier gives, or as a client identity in TLS. A
credential supplied without a metadata name is not placed. How a host asks for or obtains one is
outside this kind.

**GRPC-P-54 [pin]** Context may supply metadata: names, each with one or more values. They are sent
with every RPC of the invocation, values of one name in order. A name has only the characters `0-9`,
`a-z`, `_`, `-` and `.`. A name ending `-bin` takes octets, sent in Base64, and any other takes
printable ASCII, spaces included, that is not empty and neither begins nor ends with a space. A name
that begins with `grpc-`, or that the protocol sets itself (`content-type`, `te`, `user-agent`, `host`,
`content-length`, `connection`, `keep-alive`, `proxy-connection`, `transfer-encoding`, `upgrade`),
cannot be sent, and neither can anything else outside this. Nothing is changed to fit: the losing
reading folds case and trims spaces, as gRPC permits, and sends a credential other than the one given.

**GRPC-P-55 [convention]** Supplied context is used for the invocation it was supplied for, and its
metadata and client identity go only to that invocation's effective target. Metadata an implementation
received, from a call it is serving or from a response, is not sent on unless it is supplied as context
for this invocation. No source or binding data can send a credential elsewhere.

### 9.6. Binding context and attempts

**GRPC-P-56 [convention]** Context under this kind has four parts, all optional. Others carry no
meaning under it:

| Part | Meaning |
| --- | --- |
| Target | GRPC-P-48 |
| Transport | GRPC-P-49 |
| Metadata | GRPC-P-54 |
| Deadline | GRPC-P-58 |

Context never enters a request message, and metadata of a response never enters a value.

> **Open question 2.** The parts have meanings here but no JSON form, so two hosts cannot yet read one
> stored context alike. The project's OpenAPI kinds define theirs.

**GRPC-P-57 [convention]** Context is required in exactly one case: the effective target is
`host:port` and context elects neither plaintext nor TLS. A context that proceeds elects one, or
supplies a target with a scheme, and keeps what was supplied already.

**GRPC-P-58 [pin]** A supplied deadline is the time the whole invocation may take, reflection
included. Each RPC is sent with a `grpc-timeout` of no more than what remains. This kind supplies none.
gRPC lets a client send a timeout of its own choosing, so a host that bounds the time may send that
bound. Whichever side sees the time run out first decides the outcome: a `DEADLINE_EXCEEDED` received
is the server's status, and anything else is an exchange failure (GRPC-P-52).

**GRPC-P-08 [pin]** One invocation is at most one bound RPC that the server may have acted on. A retry or
hedging policy in a service configuration, which gRPC libraries can apply unasked, is not applied, and
`idempotent` (OpenBindings §5.3) is not read. The losing reading lets a server's published policy
repeat effects for a caller that asked once. Whether to invoke again is the caller's decision.

**GRPC-P-59 [incorporated]** A bound RPC the protocol shows was not processed may be sent again: one
never written to a connection, one reset with `REFUSED_STREAM`, or one on a stream above a `GOAWAY`
frame's last stream identifier (RFC 9113 §8.7).

### 9.7. Values and schemas

**GRPC-P-60 [convention]** This kind defines no value adaptation: a value corresponds to a message
only through §9.1 and §9.2. Acting on a binding needs no evaluation of the operation's `input` or
`output` schema. A value the operation's schema admits and ProtoJSON does not is refused here.

> **Open question 3.** An operation written before its binding seldom has ProtoJSON's member names, and
> with no adaptation it cannot be bound to such a method. The project's OpenAPI kinds let binding data
> carry `input` and `output` for this. Adding them after publication needs a new identifier.

## 10. Exclusions and limits

**GRPC-P-61 [exclusion]** These are outside the accepted domain, each for the reason given:

| Outside | Why |
| --- | --- |
| Files of an edition after 2024, or of one descriptors mark as unstable | Their defaults are not in the pinned release, so their meaning is not known here |
| Connect and gRPC-Web | Other protocols with their own framing and errors. Connect has its own kind |
| Messages in a coding other than Protobuf's binary one | gRPC permits custom codings, and nothing standard describes their messages |
| Target forms of gRPC's name resolution, such as `dns:`, `unix:` or `xds:` | Which exist, and what they reach, differs among gRPC's own libraries. A host may still resolve and connect as it likes for a `host:port` |

**GRPC-P-62 [limit]** These are admitted, with what is not covered:

| Admitted | Not covered |
| --- | --- |
| Response metadata and trailers | They reach no value |
| Status messages and rich error details | They reach no caller through the kind, since no schema declares which can occur |
| `content` as a descriptor set | Its binary form. ProtoJSON is the only JSON form it has |
| Unknown response fields | GRPC-P-43 leaves them out |
| Methods that depend on a service configuration, such as for load balancing | The configuration is not read as part of a binding's meaning |

## 11. Security considerations (informative)

Treat documents, schemas, responses and reflected descriptors as hostile. The rules cited carry the
force.

- **A document chooses the destination.** Its `location` can name any host and port the machine can
  reach, internal ones included. Hosts apply destination policy after name resolution, and refuse
  before connecting (OpenBindings §9).
- **Metadata over plaintext is readable.** This kind cannot tell which metadata is a credential. A host
  that knows can refuse to send it over `grpc://`.
- **Reflection sees the credential too** (GRPC-P-18), before the method is known to exist.
- **Reflected schemas are the server's words.** What a server shows can depend on who asks, so a host
  that keeps a schema obtained with one caller's credential can show it to another.
- **`Any` names choose lookups.** Under reflection a response can make the client ask the same server for
  types (GRPC-P-17). A host bounds how many and how deep.
- **Replaced targets and server names** make a client trust another machine. They are for the party that
  may decide that. See open question 1.
- **Unbounded input.** Descriptor sets, imports, nested messages, compressed messages and endless streams
  can exhaust memory or time. Hosts set bounds.
- **Repeated effects.** After an exchange failure the operation may have happened (GRPC-P-52).
- **Diagnostics repeat the server's text.** Status messages and details can hold personal data or
  credentials, and are never instructions.

## 12. Realization through the project's interfaces (informative)

One realization through the project's interface drafts follows. The meaning above stands for any other
invocation surface.

**Binding invocation.** In the binding invoker's realization, a refusal is `ERR_REFUSED`, context
required is `CONTEXT_REQUIRED` with a description of what §9.6 says will proceed, an exchange failure is
`ERR_EXECUTION_FAILED` and cancellation `ERR_CANCELLED`. The two kind identifiers are the error's code,
with no data.

**Refusal classes.** The corpus tells refusals apart as the project's OpenAPI kinds do. Reporting a class
is optional.

| Class | The refusal comes from |
| --- | --- |
| `notValid` | Source or binding data that is not valid, embedded `content` failing a gate included |
| `unusable` | A method, or a declaration it needs, that is missing or defective, or reflection that gives none |
| `excluded` | Something GRPC-P-61 names |
| `cannotBeSent` | A condition of this invocation: its input values or its context |
| `notSupported` | A refusal GRPC-P-12 permits where no rule requires one |

**Pull.** A pull that reads a source offers its methods as operations, and leaves out the reflection and
health services unless asked. It writes the smallest complete descriptor set for a schema of several
files, options included (GRPC-D-10). It can say that a `host:port` source needs a transport election, that
a request has required fields, and that ProtoJSON names differ from the schema's. How it names
operations and writes their schemas is its own.

**Source check.** In the kind descriptor's realization, `checkSource` applies the first three gates of
GRPC-P-15 and asks no server.

## 13. Rules

Each rule is the paragraph carrying its identifier. This list gives every rule in order with its label.

- §1 Status and identifier: GRPC-D-06 convention, GRPC-D-07 convention.
- §2.1 Conventions: GRPC-P-09 incorporated, GRPC-P-10 convention, GRPC-P-11 convention, GRPC-P-12
  convention.
- §2.2 Authorities: GRPC-P-13 convention, GRPC-P-14 convention.
- §3 Accepted source representations: GRPC-D-04 convention, GRPC-D-01 convention, GRPC-P-15
  convention, GRPC-P-16 incorporated, GRPC-P-01 pin, GRPC-P-17 pin, GRPC-P-18 convention.
- §4 `location`: GRPC-D-02 convention, GRPC-P-02 convention, GRPC-P-19 incorporated, GRPC-P-20
  pin, GRPC-P-21 convention.
- §5 `content`: GRPC-D-08 pin, GRPC-D-09 pin, GRPC-D-10 incorporated.
- §6 Composition: GRPC-P-22 convention.
- §7 `selector`: GRPC-D-05 convention, GRPC-D-03 convention, GRPC-P-23 convention.
- §8 Target and interaction: GRPC-P-04 incorporated, GRPC-P-24 incorporated, GRPC-P-25 pin,
  GRPC-P-26 convention, GRPC-P-27 incorporated, GRPC-P-28 incorporated, GRPC-P-29 incorporated,
  GRPC-P-30 incorporated.
- §9.1 Input mapping: GRPC-P-03 incorporated, GRPC-P-31 convention, GRPC-P-32 pin, GRPC-P-33 pin,
  GRPC-P-34 incorporated, GRPC-P-35 pin, GRPC-P-36 pin, GRPC-P-37 pin, GRPC-P-38 pin, GRPC-P-39
  pin, GRPC-P-40 pin, GRPC-P-41 convention.
- §9.2 Decode: GRPC-P-05 incorporated, GRPC-P-42 convention, GRPC-P-43 pin, GRPC-P-44 pin,
  GRPC-P-45 limit, GRPC-P-46 pin, GRPC-P-47 convention.
- §9.3 Configuration points: GRPC-P-48 configuration point, GRPC-P-49 configuration point,
  GRPC-P-50 convention.
- §9.4 Classification: GRPC-P-06 incorporated, GRPC-P-51 convention, GRPC-P-52 pin, GRPC-P-53
  convention.
- §9.5 Credentials: GRPC-P-07 convention, GRPC-P-54 pin, GRPC-P-55 convention.
- §9.6 Binding context and attempts: GRPC-P-56 convention, GRPC-P-57 convention, GRPC-P-58 pin,
  GRPC-P-08 pin, GRPC-P-59 incorporated.
- §9.7 Values and schemas: GRPC-P-60 convention.
- §10 Exclusions and limits: GRPC-P-61 exclusion, GRPC-P-62 limit.
