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

Apply the source's own inheritance rules and defaults before deciding what
remains open. A parameter shared by a group of endpoints applies to a given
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

Each project kind's document says what absent binding data means and how to
handle a recorded choice the source no longer offers. Suppose the same
service offers JSON Merge Patch and JSON Patch for a PATCH endpoint. Their edit
semantics differ and shape how the binding realizes the operation, so a binding
records merge patch. If the service later withdraws merge patch, the kind's own
document decides what follows. These examples illustrate the principle and
leave edition-specific rules open.

The project's maintenance tools should keep explicit selections and constraints
as written and never silently substitute a different format. When the source
changes, they should report the selected format, the formats now offered and
the source representation showing the change. They may propose an update for
the author to accept. Where binding data omits a field to delegate a decision
to the source, the tools should preserve that omission and never fill it with
an earlier value.

## Established ecosystem practice

When an incorporated authority leaves an interpretation open, we ask what
users familiar with its ecosystem will expect. Independent implementations,
real artifacts and interoperability evidence for the edition at issue can
show an established practice. One tool's quirk shows how that tool behaves.
Agreement among independent implementations is stronger evidence when real
artifacts and interoperation bear it out. A later edition's rule alone cannot
show what practice was established under an earlier edition, and the
[authority precedence](README.md#the-authority-precedence-who-has-already-decided)
still decides whether a correction reaches earlier editions. How tools recover
from invalid descriptions can inform a kind's recovery rules. That evidence
says nothing about what a valid description means. A project kind's document
can explain why it follows or departs from an established practice.

Practice is evidence and carries no authority. We weigh it only for a genuine
gap that OpenBindings and the incorporated authorities leave open, within the
existing [deference order](README.md#the-deference-order) and with no added
steps. A widespread practice alone cannot establish a party's intent or pick
among alternatives that change an interaction's effect. Alternatives an
authority permits stay available to whichever party owns the choice. Practice
never justifies contradicting an applicable source constraint or overriding
intent the source or binding data records.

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
stream may signal that input has ended. An input-close frame is one SDK's way
of carrying that signal, and the kind does not make frames mandatory. Where
only transmission is observable, the text says a message was sent without
claiming the peer consumed it.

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
realization uses it. This principle guides project kinds only and asks nothing
of third-party kinds or hosts.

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

The project's compatibility tools should judge a binding through its actual
mapping, from operation input into the concrete request and from a success
response into operation output. Their conclusions should cover only that
mapping and what the source describes. Each result is proven compatible within
the scope assessed, proven to conflict, or unknown. A conflict needs proof,
such as a directly incompatible constraint or a counterexample. An unknown
result keeps any partial findings. Nothing requires every question to be
decidable statically.

## Substitutability

Where the operation's contract permits, a project kind places differences in
protocol, addressing, authentication, representation and execution environment
in the realization and its supporting facilities, such as binding context. A
compatible realization can then replace another without changing consumer
code. Matching schemas alone cannot prove that two realizations behave
interchangeably.

## Review questions

- Did this fact come from the source, the OBI author or an observation?
- Does anything in the binding contradict the source?
- Where options change the effect, who owns each choice and where is it
  expressed?
- Where an incorporated authority leaves an interpretation open, what will
  users familiar with the ecosystem expect, and what evidence for the edition
  at issue shows it?
- Would the operation change if another protocol realized it?
- Does the kind say what each piece of binding context means and what happens
  when a required one is missing?
- Could someone unfamiliar with the project's SDKs act on the kind's text and
  the authorities it incorporates?
- Does each schema keyword still apply to one logical value?
- When the source changes, who decides what the binding becomes?
- Could a compatible realization replace this one without changing consumer
  code, and what beyond matching schemas shows they are interchangeable?
