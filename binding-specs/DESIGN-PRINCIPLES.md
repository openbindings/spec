# OpenBindings Binding Kind Design Principles

This guide sets design and review standards only for binding kinds that the
OpenBindings project develops and maintains. Independent authors may adopt any
part of it, define different semantics for their own kinds, and decide how
those kinds treat their sources. It places no obligation on third-party kinds
or implementations, adds no OBI conformance condition, and leaves the
[OpenBindings document model](../openbindings.md#5-document-model) unchanged.
Publication requirements for project kinds are in
[PROJECT-POLICY.md](PROJECT-POLICY.md), and the
[binding specifications index](README.md) carries the wider authoring doctrine.
These standards guide review and make no claim about which features currently
meet them.

## Faithful to the source

When we design a project kind, we ask what its binding data can legitimately
say about the source.

> A binding may select among, constrain, or supplement the possibilities described by its source. It must not contradict an applicable constraint established by that source.

The [core specification](../openbindings.md#6-kinds) leaves the interpretation
of source and binding data to each kind. Fidelity to an upstream authority is
our choice for project kinds that incorporate one.

Before treating declarations as contradictory, apply the incorporated edition's
rules for precedence, inheritance, defaults, overrides and conflicts.
A parameter shared by a group of endpoints applies to a given
endpoint only where the source's rules say so. A default settles an omission
only where those rules say so, and an explicit override the rules permit
remains one of the source's possibilities. A project kind that defines its own
interaction, with no upstream description to incorporate, states which
conventions the project authored.

Keep three kinds of fact separate. Attaching a binding is the OBI author's
assertion that it realizes the operation
([§5.3](../openbindings.md#53-bindings)). The upstream description states what
the source guarantees. One observed response shows only how the server behaved
that time, even when it accepted more than its description allows. OBI
conformance does not verify the author's assertion, and keeping these facts
apart adds no obligation for authors.

Take a report endpoint whose source requires a `title` query parameter of at
most 500 characters, accepts an arbitrary date range, and returns either CSV or
JSON.

- **Select.** The binding requests CSV, one of the two offered formats.
- **Constrain.** The binding fixes the date range to the last seven days
  because its operation promises exactly the last seven days.
- **Supplement.** The binding states how operation input fields map onto
  request parameters, a mapping the source leaves open.
- **Contradict.** The binding sends `title` only in a header and omits the
  required query parameter.

A constraint still honors the operation's entire declared contract
([§5.3](../openbindings.md#53-bindings)). The binding accepts every value that
satisfies the operation's input and never silently serves a subset of its
promised inputs. Individual calls may still fail.

That is about whole input values, not about every member of one. A binding
describes how an operation value corresponds to a protocol interaction, and that
need not preserve every constituent part of the value. Given the input
`{"id": "t-42", "note": "later"}`, the member map `{"path": {"taskId": "id"}}` and
the expression `{"path": {"taskId": id}}` both use `id` and leave `note` out. The
author still answers for realizing the whole declared operation. If `note` was
meant to reach the service, leaving it out is a wrong realization. Using every
member does not prove a right one, so this project's kinds do not ask an author
for it. Where an upstream mapping refuses members it does not know, its own rule
still applies.

## Consequential choices

Choices belong to roles, and the same party can hold several roles. The
operation author defines the capability. The binding author specifies how a
binding realizes it. The caller supplies what it requests as operation input.
An authorized host or other context supplier, possibly the caller, provides
binding context the kind permits, such as runtime configuration or a one-use
approval. The role a piece of information plays determines where it belongs.
How consequential a choice is does not determine who makes it. When options
change an interaction's effect and nothing establishes the intended one, the
kind's document says whose choice remains open and how that party expresses
it. A project kind never guesses from the order of alternatives or from codec
support. Alternatives with equivalent meaning stay open. Other questions follow
the [deference order](README.md#the-deference-order).

Suppose a service offers staging and production deployments, and a project
kind lets an authorized context supplier select the deployment through
[binding context](#binding-context). The selection stays within what the
operation contract, the kind, the source and the binding data allow. It never
overrides a choice the binding data records or takes the place of operation
input.

Where several choices would use different identities or grant different
authority, make the selection explicit if the applicable rules leave it open.
Neither declaration order nor the mere availability of a credential
establishes which authority to exercise.

Each project kind's document says what absent binding data means and how to
handle a recorded choice the source no longer offers. Suppose the same
service offers JSON Merge Patch and JSON Patch for a PATCH endpoint. Their edit
semantics differ and shape how the binding realizes the operation, so a binding
records merge patch. If the service later withdraws merge patch, the kind's own
document decides what follows. These examples illustrate the principle and
leave edition-specific rules open.

## Established ecosystem practice

When an incorporated authority leaves an interpretation open, we ask what
users familiar with its ecosystem will expect. Independent implementations,
real artifacts and interoperability evidence for the edition at issue can
show an established practice. One tool's quirk shows how that tool behaves.
Agreement among independent implementations is stronger evidence when real
artifacts and interoperation bear it out. A later edition's rule alone cannot
show what practice was established under an earlier edition, and the
[authority precedence](README.md#the-authority-precedence-who-has-already-decided)
still decides whether a correction reaches earlier editions. For malformed
descriptions, also check how implementations document and apply recovery.
That evidence informs recovery only. A project kind's document
can explain why it follows or departs from an established practice.

Practice is evidence and carries no authority. We weigh it only for a genuine
gap that OpenBindings and the incorporated authorities leave open, within the
existing [deference order](README.md#the-deference-order) and with no added
steps. A widespread practice alone cannot establish a party's intent or pick
among alternatives that change an interaction's effect. Alternatives an
authority permits stay available to whichever party owns the choice. Practice
never justifies contradicting an applicable source constraint or overriding
intent the source or binding data records.

For an unresolved case, identify any justified recovery as a project
convention and explain its evidence and limits. Where applicable constraints
remain irreconcilable, report the conflict and which interactions it prevents.
Preserve discovery and the valid alternatives wherever the defect can be
isolated under the edition's rules.

## Representation choices

Would choosing a different encoding change what the service is asked to do?
When the source leaves the encoding open, a project kind may document a
convention supported by [established practice](#established-ecosystem-practice)
that preserves the operation's meaning. The kind states when the convention
applies and how an author can select another permitted representation.
Authoring tools should identify the convention and preserve the distinction
between relying on it and explicitly selecting a format.

For example, a service may accept the same resource as JSON or YAML. A kind
can choose JSON for that resource when both encodings preserve its values.
A patch format can determine which edits the service applies.
Where the intended effect remains open, follow the
[consequential choice rule](#consequential-choices). A wildcard alone cannot
settle that question.

## Protocol independence

Operations describe capabilities independent of any protocol
([§5.1](../openbindings.md#51-operations)). A project kind settles
protocol-specific details, such as methods, headers, media types and stream
shapes, through its own rules or through source and binding data. The operation
carries none of them.

## Independent of the invocation pattern

The project's binding-invoker and operation-invoker interfaces are one
voluntary way to run bindings. A kind's document, read with the authorities it
incorporates, states the observable effects of acting on a binding. These
include what is sent, what counts as success, what happens on failure or
cancellation, which variations are allowed, and what a late failure means for
outputs already delivered.

The kind states when a complete request is ready in terms any implementation
can observe. A function may receive the complete request as one argument, and a
stream may signal that input has ended. A close frame is how the project's
invoker interfaces carry that signal, and the kind does not make frames
mandatory. Where only transmission is observable, the text says a message was
sent without claiming the peer consumed it.

## Binding context

A project kind's document names the
[binding context](../openbindings.md#3-terminology) its bindings can use and
says what each piece means in observable terms. For a credential, that can
include which security declaration it satisfies and how the realization
applies it. Where a binding requires a piece, the document also says what is
observable when it is missing, such as a refusal before anything is sent. A
value about the operation's subject stays operation input under the
[context/input discriminator](README.md#the-contextinput-discriminator-subject-and-role).

Binding context completes what the source and binding data leave open. It
cannot contradict an applicable constraint the source establishes or replace a
choice the binding data records. Each host obtains, stores and presents binding
context in its own way, and the source and the kind's rules decide how a
realization uses it. A binding that needs more context does not thereby need a
person: context can be given in advance. This principle guides project kinds
only and asks nothing of third-party kinds or hosts.

The caller is relative to each invocation. When Alice calls a hosted payments
service, she is its caller. When the service invokes a bank operation, the
service is the caller and supplies binding context for that attempt. An
account owner may have authorized use of the credential and a broker may
hold it. Alice need never see it, and the bank need only handle its usual
protocol. The distinction applies at every step of delegation. Delegating
work alone never authorizes forwarding a credential to a new recipient.

## Descriptions in several resources

A source description can span several resources, such as an entry document
whose references reach other files. A project kind's document defines how
those references resolve, which base each resource uses, what a reference
target means and how far a defect reaches. Where the kind accepts an address,
its document also says how acquisition succeeds or fails
([PB-02](PROJECT-POLICY.md#pb-02-publication-completeness)). The host controls
access to resources and enforces its own limits. Supplying, retrieving or
caching a resource is subject to the kind's rules. For example, OA31-016 in
the OpenAPI 3.1 candidate lets the caller supply, through the host, a
representation for a URI in place of dereferencing it. That candidate states
its rules in
[§5.1 Forms](openapi-3.1/openbindings.openapi-3.1.md#51-forms) (OA31-011),
[§5.3 Obtaining a document](openapi-3.1/openbindings.openapi-3.1.md#53-obtaining-a-document)
(OA31-014 to OA31-018) and
[§5.4 References and defects](openapi-3.1/openbindings.openapi-3.1.md#54-references-and-defects)
(OA31-019 to OA31-023). The 3.2 candidate adds document identity and lookup in
[OA32-009 and OA32-010](openapi-3.2/openbindings.openapi-3.2.md#41-documents-identifiers-and-references).

## Natural framing and per-value contracts

An operation's schemas apply to each caller-facing value separately
([§5.5](../openbindings.md#55-schemas)). A project kind keeps the framing its
protocol gives logical messages and records, whatever transport chunks carry
them. A binding may declare an explicit adaptation, and applications remain
free to present delivered values as they like.

Preserving the per-value contract does not mandate runtime schema validation.
A project kind may leave per-value validation optional, and it never hides a
mismatch by dropping, regrouping or delaying values.

Consider a gRPC server-streaming method whose mapping declares that each
response message produces one array of sensor readings. The operation's output
schema is `{"type": "array", "minItems": 2}`. Two successive messages each carry
one reading, so each yields a singleton array, and neither satisfies
`minItems: 2`. Silently dropping a message, combining the arrays or holding one
back until the next arrives cannot repair that incompatibility. Neither can
weakening the constraint.

## Representation and value mapping

Caller-facing values are JSON values ([§5](../openbindings.md#5-document-model))
and need not travel as JSON text. Where a value must change representation, the
kind names the codec under the
[correspondence ladder](README.md#the-correspondence-ladder-value-carriage).
The project's implementations also aim to avoid unnecessary serialization, such
as encoding a decoded message as JSON only to parse it again.

Project kinds favor declarative mappings where practical, so people and tools
can inspect how values correspond.

The project's compatibility tools aim to assess a binding through its actual
mapping, from operation input into the concrete request and from a success
response into operation output, where that is feasible. A result covers only
that mapping and what the source describes. It is proven compatible within that
scope, proven to conflict, or unknown. A conflict needs proof, such as a
directly incompatible constraint or a counterexample. Some mappings are
indeterminate, so an unknown result reports that uncertainty with any partial
findings and implies neither compatibility nor a conflict.

## Substitutability

Where the operation's contract permits, a project kind places differences in
protocol, addressing, authentication, representation and execution environment
in the realization and its supporting facilities, such as binding context. A
compatible realization can then replace another without changing consumer
code. Matching schemas alone cannot prove that two realizations behave
interchangeably.

## Authoring and maintaining bindings

A person, an agent, a deterministic tool or any combination of them can author
a binding. The kind's rules read the result the same way whoever wrote it, and
attaching a binding remains the OBI author's assertion. Work can start from the
source or from the contract.

- **Source first.** A tool projects operations and bindings from a source. The
  author reviews them, refines names, schemas and mappings, and maintains them
  as the source changes.
- **Contract first.** An operation already exists, perhaps realized through
  another provider. The author binds it to a new provider's source with binding
  data that maps the existing contract onto that provider's interaction. The
  operation keeps its contract, and nothing regenerates it from the new source.
  The project's compatibility tools aim to assess the binding through its
  [actual mapping](#representation-and-value-mapping) where feasible.

A tool that suggests no binding for a target has not shown that no faithful
binding exists. An author can still write one wherever the kind can express it,
and the kind's rules decide what it denotes.

Authors and tools first ask whose software the OBI describes. An interaction a
provider initiates, such as a webhook, can be a consumption point in the
provider's OBI and a binding in the receiver's
([§5.3](../openbindings.md#53-bindings),
[§5.4](../openbindings.md#54-dependencies)). Importing the provider's
description does not by itself give a client's OBI that consumption point. Each
distinct consumption point stays a separate dependency, and no `kinds`
restriction follows from the delivery protocol alone. This design aim applies
to kinds that can describe such interactions where a faithful projection is
feasible. It asks no kind to project dependencies and claims no current tool
support.

When the source changes, the project's maintenance tools should keep the
author's deliberate choices as written. These include explicit selections and
constraints, mappings, operations left out on purpose and fields omitted to
delegate a decision to the source. They should never silently substitute a
different format or fill an omission with an earlier value. They should report
drift and other consequential differences with evidence, such as the recorded
choice, what the source now offers and the source representation showing the
change. For the [merge patch binding](#consequential-choices), that is the
recorded format and the formats now offered. The tools may propose an update
for the author to accept. A difference between a kept binding and a fresh
projection may reflect a deliberate choice, so it is a finding to review and
does not by itself show a defect.

This guide's statements about the project's tools describe design aims. Each
tool's own documentation states what it supports today.

## Review questions

- Did this fact come from the source, the OBI author or an observation?
- Does anything in the binding contradict the source?
- Where options change the effect, who owns each choice and where is it
  expressed?
- Where an incorporated authority leaves an interpretation open, what will
  users familiar with the ecosystem expect, and what evidence for the edition
  at issue shows it?
- Would the operation change if another protocol realized it?
- Does the encoding preserve the requested effect and every value the
  operation permits? Can an author see and override a convention within the
  source's constraints?
- Does the kind say what each piece of binding context means and what happens
  when a required one is missing?
- For each invocation, who supplies context and what authorizes use of a
  credential with that recipient?
- Could someone unfamiliar with the project's SDKs act on the kind's text and
  the authorities it incorporates?
- Does each schema keyword still apply to one logical value?
- When the source changes, who decides what the binding becomes, and what
  evidence do they see?
- Could a compatible realization replace this one without changing consumer
  code, and what beyond matching schemas shows they are interchangeable?
- Can an author bind an existing operation to this kind's sources without
  regenerating the operation's contract?
