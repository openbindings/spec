# OpenBindings project policy for published kinds

This is the OpenBindings project's authoring and publication policy for kinds
published under `openbindings.*`. It is not part of the [OpenBindings document
model](../openbindings.md), and it imposes no requirement on a third-party or
private kind. A conformant OBI may name a kind with no written definition or
implementation. Some family candidates predate the `kind` and `kinds` fields in OpenBindings;
the [authoring index](README.md) records migration status. A candidate's existence
alone is not evidence that this policy has been met for publication.

## PB-01. Exact project identifiers

A project publication names each kind it defines with one non-empty, exact,
opaque identifier. The project's spelling convention is
`openbindings.<name>@<rev>`. The revision suffix is part of the string, not an
ordering or compatibility rule. Project tooling does not infer support from a
similar spelling, a range, or a prefix, and does not dereference the identifier
to learn its meaning. These are project choices for the identifiers it
publishes, alongside the exact comparison that OpenBindings requires for document kind strings.

## PB-02. Publication completeness

A project kind represents its upstream faithfully: a call through a binding is the
call that a client written from the same description would make.

Before publishing a kind, the project requires its defining document to name
the exact kind and give an actionable answer for every source and binding form
it accepts. It may incorporate an upstream authority, define behavior itself,
or name a configuration choice. Where the upstream authority, or a description
written under it, settles how to carry out a case, the kind follows it. Otherwise
the kind may exclude the case only if no binding data could state the choice, and
it gives that ground. It may also exclude a case to protect the caller against an
undeclared destination, a credential leaving its origin or hostile input exceeding
a bound, and it identifies that protection. The document must state:

1. Whether an artifact is involved, which representations and editions it
   accepts, and how they are distinguished.
2. How an address or reference carried in source `data` is interpreted and
   how acquisition succeeds or fails, if such an address is accepted.
3. Which source `data` values and presence or absence modes it accepts.
4. How co-present embedded and referenced material compose, including any
   reference base, if it accepts both.
5. How binding `data` identifies a target, including what absence or an
   invalid target means.
6. What target and interaction a binding denotes, including cardinality and
   lifecycle behavior that affects the operation boundary.
7. How caller-facing inputs and successful outputs correspond to that
   interaction, which outcomes count as success, how failure and partial
   output behave, and which runtime choices remain open.

This is a project publication gate, not a conformance class in OpenBindings. It
does not require every third-party kind to have a document, and it does not
make an unpublished candidate authoritative over the meaning of any OBI field.

## PB-03. Published meaning and revisions

The project records a defining document and permanent revision URL when it
publishes a kind. A published identifier keeps its accepted domain and
required, permitted, and refused observable behavior. An incompatible change
uses a different identifier. A clarification may retain the identifier only
when those facts remain unchanged. Before first publication, candidates can
change in place. This policy does not govern how another publisher evolves
its kinds.

## PB-04. Transform language

OpenBindings-published binding specifications use JSONata when they provide
document-carried transform expressions. Each specification cites a precise
JSONata edition at its upstream source and defines its own evaluation boundary:
inputs, presence, results and failures. Do not introduce a project-specific
replacement transform language or a project document that restates JSONata. This policy
does not require every kind to provide transforms, place expression semantics in
OpenBindings, or prescribe languages for third-party kinds.
