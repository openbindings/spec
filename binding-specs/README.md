# Binding specifications

Use the [index](#index) to find a kind, then read its document alongside
[the OBI specification](../openbindings.md). For example, the
[OpenAPI 3.1 candidate](openapi-3.1/openbindings.openapi-3.1.md)
defines what the source and binding data mean for that kind. Its
[conformance cases](openapi-3.1/conformance/README.md) illustrate the rules.

The project's [binding kind design principles](DESIGN-PRINCIPLES.md) guide the
design and review of binding kinds that the OpenBindings project develops and
maintains. They place no obligation on third-party kinds or implementations.

**Sources revision in progress.** The current draft restores `sources`: each
source carries `kind` and optional `data`, each binding names its source and
carries optional `data`, and both are read under the source's kind. The OpenAPI
2.0, 3.0, 3.1 and 3.2 candidates, Usage 7.7, JSON Literal, standalone JSONata and the
operation graph are written for that model, and the other candidates predate kinds. Each of those requires an explicit data-contract
migration before claiming the current model.
Their publication records and earlier evidence are unchanged; see
[the draft status](../SOURCE-MODEL-DRAFT.md).

Project transform policy: published binding specifications use JSONata when they
provide transform expressions ([PB-04](PROJECT-POLICY.md#pb-04-transform-language)).
OpenBindings defines no transform language.

**Status: index and authoring guidance for unreleased first-revision candidates.** No OpenBindings binding specification has been published yet. Every indexed family document in this directory is a mutable candidate for its first `@1` identifier. (During 0.2 development the publication lifecycle was exercised against earlier drafts of these candidates; those artifacts were withdrawn on 2026-08-11 and are not regarded as publications — the inventory is preserved in [`publications.json`](publications.json) under `developmentExercises`, and the full account is the publication-lifecycle reset entry in [`../history/0.2-development-log.md`](../history/0.2-development-log.md). Earlier drafts bearing the same `@1` spellings are superseded working texts.) The documents are used by reference implementations and conformance work during development, but they do not mint immutable identifiers until the explicit publication lifecycle below completes. This README itself is informative: it carries the cross-specification doctrine, the index, and the authoring template.

**Migration to the OpenBindings document model.** [OpenAPI 3.1](openapi-3.1/openbindings.openapi-3.1.md)
is written for the current draft: source `kind` and `data`, binding `data`, and value
adaptation defined by the kind. [OpenAPI 3.0](openapi-3.0/openbindings.openapi-3.0.md)
and [OpenAPI 3.2](openapi-3.2/openbindings.openapi-3.2.md) incorporate the pinned 3.1
source, binding and invocation rules and state their differences under OAS 3.0.4 and
3.2.1. [OpenAPI 2.0](openapi-2.0/openbindings.openapi-2.0.md) does the same under OAS 2.0.
[Usage 7.7](usage-7.7/openbindings.usage-7.7.md) is written for the current draft too, and
incorporates the pinned 3.1 candidate's JSONata rules.
The [operation graph](operation-graph/openbindings.operation-graph.md) candidate is written for the
current draft as well, and has no transforms.
Other family candidates still contain pre-kind fields (`bindingSpec`, `location`,
`selector`) and require revision. [PROJECT-POLICY.md](PROJECT-POLICY.md) states the
project's completeness and revision requirements; these are not OpenBindings requirements
for other kinds. Legacy corpora do not demonstrate current OpenBindings or kind support.

The key words MUST, SHOULD, and MAY in this document are to be interpreted as described in [BCP 14](https://www.rfc-editor.org/info/bcp14) ([RFC 2119](https://www.rfc-editor.org/rfc/rfc2119), [RFC 8174](https://www.rfc-editor.org/rfc/rfc8174)) when, and only when, they appear in all capitals. Their force is scoped by this document's status: they carry no conformance weight here, but state the conventions a binding specification's own text adopts when it follows this guidance.

These are the **OpenBindings project's candidate** binding specifications _for_ the named source families. For example, the OpenAPI 3.1 candidate proposes `openbindings.openapi-3.1@1` under this project's namespace and authority. It is not a publication of, nor endorsed by, the family's own authority (the OpenAPI Initiative, the gRPC project, and so on), and it does not speak for them. These project candidates choose to incorporate capable existing artifact and protocol authorities because doing so produces faithful and reusable brownfield bindings. An upstream community, or anyone else, may describe behavior for the same family under its own kind, with a different relationship to those upstream rules. OpenBindings leaves that choice to each publisher.

## Meaning first, action complete

A binding specification is a **semantic specification**, in the same sense as
OpenBindings: it defines what governed source and binding values mean. It is not an
invocation service contract. The project's binding-invoker and
operation-invoker interfaces define software requests, frames, context
negotiation, and lifecycle APIs; SDKs define language-specific configuration
and cancellation surfaces.

Portable meaning that satisfies the project's [PB-02 publication gate](PROJECT-POLICY.md#pb-02-publication-completeness) has to be **action complete**. A
concrete binding denotes a target and interaction, so its portable meaning includes
cardinality, value-to-protocol correspondence, successful outcomes, and any
artifact-authorized choices or explicit exclusions needed to act on it without
guessing. Those facts are more operational than the OpenBindings document model, but
they remain denotational: they answer _what interaction this binding denotes_,
not _which method an invoker exposes_ or _how a runtime orchestrates it_.

Accordingly, family specifications may say that a value is refused before an
interaction begins, that emitted values stand after a late failure, or that
abandoning an interaction maps to a protocol cancellation. Those are
observable boundaries of the binding's meaning. They do not standardize an
error class, retry loop, frame protocol, callback name, context store,
connection pool, or cancellation API. Imperative words such as “dispatch” and
“processor” in a conformance rule describe what an implementation must
preserve when it acts on the binding; they do not move the specification into
the invocation-interface layer.

## Sovereignty, completeness, and implementation-defined behavior

A project's published kind document states the behavior it defines for sources
and bindings using that kind. An external artifact or protocol has no automatic
OpenBindings authority. A publisher may incorporate it on stated terms, accept
only a subset, add extensions, override parts of it, use it only as a
representation syntax, define the artifact and interaction itself, or govern a
live surface with no artifact. These are choices outside the OpenBindings document
model.

Three project concerns must not be collapsed:

1. A conformant OBI may name a kind regardless of whether anyone has written
   down behavior for it.
2. The OpenBindings project publishes an `openbindings.*` kind only after its
   defining document meets [PB-02](PROJECT-POLICY.md#pb-02-publication-completeness).
3. An **implementation** may supply local behavior where a document is silent.
   That can make a binding useful, but it does not by itself establish shared
   meaning under a kind across independent implementations.

Implementations document such completions as their own behavior and do not
attribute them to the binding specification in support or conformance claims.
If implementations diverge materially, that is ordinary ecosystem feedback:
the specification community can publish a more complete revision, preserve an
explicit permitted set, or introduce a named interpretation choice. A released
project revision that narrows or changes observable behavior uses a new
identifier under [PB-03](PROJECT-POLICY.md#pb-03-published-meaning-and-revisions).

## The minimal abstraction-fidelity floor

The project's end-to-end target is the protocol-blind operation boundary in
[`ABSTRACTION-FIDELITY.md`](../ABSTRACTION-FIDELITY.md). A source's real
artifact or live surface remains available so the binding can act correctly;
it does not make the ordinary operation surface a second view of the native
protocol.

A family specification therefore defines the minimum semantics needed to:

1. identify and reach the concrete target;
2. map caller-facing application values to and from the concrete interaction;
3. determine successful values versus unsuccessful completion;
4. preserve interaction behavior that changes the abstract invocation,
   including ordering, partial outputs, closure, cancellation, and completion;
   and
5. expose genuine choices or refuse unsupported cases instead of guessing.

It stops there. A family specification does not define an SDK error class,
cross-protocol failure taxonomy, retry loop, diagnostic envelope, frame
protocol, callback name, or synthesis naming convention. It also does not turn
a native status, header, trailer, frame, or other protocol observation into an
operation value merely so the observation remains visible.

Generation soundness is distinct from generation strategy. A family can
require an emitted correspondence to preserve the meaning it claims without
requiring generation, a particular contract shape, complete source coverage,
or a reporting interface. The distinction appears in the
[page on realization](openapi-3.1/realization.md) beside the OpenAPI 3.1 candidate, which
is advice and no part of the kind. Selection and presentation are free.
Faithful correspondence and applicable OpenBindings duties still govern claims a generator makes.

The distinction is between **using** a native fact and **exposing** its native
representation. A status or metadata field may select decoding, drive context
resolution, distinguish normal from unsuccessful completion, or otherwise
change binding behavior without crossing the operation boundary. Raw native
evidence may remain available in the artifact runtime or protocol-native
tooling below the adapter; the abstract invoker frames do not provide a
diagnostic escape lane, and ordinary callers must not require one to use the
operation correctly.

Three outcomes remain separate:

1. An ordinary application result value crosses `output` normally, even when
   its own shape describes a domain condition.
2. An interaction that produces no successful result, or fails after partial
   outputs, completes unsuccessfully. The already-emitted outputs stand; the
   OpenBindings document does not acquire a universal error object.
3. A local SDK or implementation defect that produced no source interaction is
   an implementation failure, not an invented source result.

Cardinality and lifecycle remain emergent from the selected binding. This
floor adds no cardinality, half-close, cancellation, completion, error, or
protocol-metadata members to an operation or to the OpenBindings document model. OpenBindings
supplies neither a lowest-common-denominator lifecycle nor a protocol
simulation language.

Synthesis derives operation schemas from application-level value declarations,
not transport observations. Where the artifact does not contain enough
information to produce a useful protocol-independent contract, the smallest
affected unit is excluded or refused with evidence. A protocol-shaped output
schema is not a faithful substitute for a missing application contract.

## Identifiers

When published, project binding specifications are identified as `openbindings.<name>@<rev>`, where `<rev>` is an integer revision of the binding specification itself. Every current family candidate proposes revision `1`.

**Project naming convention.** When a versioned upstream family is divided by upstream line, `<name>` is `<family>-<upstream-line>`, with the line spelled exactly as the upstream spells it. The OpenAPI siblings therefore propose `openbindings.openapi-2.0@1`, `openbindings.openapi-3.0@1`, `openbindings.openapi-3.1@1`, and `openbindings.openapi-3.2@1`. The `@<rev>` component remains the revision of this project's binding specification, not an upstream version. A family whose specification spans all upstream versions omits the upstream-line segment. Artifact patch editions and dialect versions do not appear in the identifier: the artifact self-identifies where its format provides for that, and the specification's accepted-representations section enumerates the exact artifact editions it accepts ([PB-02](PROJECT-POLICY.md#pb-02-publication-completeness)). The publication manifest's family key and the permanent URL's `<family>` segment use that same slug; for example, `openapi-3.1` yields `/binding-specs/openapi-3.1/1` and `/raw/binding-specs/openapi-3.1/1.md` for revision `1`.

- Identifiers are exact, opaque strings ([PB-01](PROJECT-POLICY.md#pb-01-exact-project-identifiers)): no ranges, no version algebra, no normalization, never dereferenced. A tool supports the exact identifiers it implements.
- An incompatible change publishes the next revision — a different identifier ([PB-03](PROJECT-POLICY.md#pb-03-published-meaning-and-revisions)). Compatible clarification may retain the identifier only when the accepted domain and every required, permitted, or refused observable behavior remain unchanged.
- **The accepted domain is frozen at publication.** One revision may accept one upstream edition or a finite set of exact editions, but adding or removing an edition, source mode, or previously excluded feature or interaction publishes a new binding-specification identifier. A claim of complete conformance covers that domain. The project interfaces’ per-job `checkKindSupport` is a different promise: true means the implementation knows the kind for its job, with unhandled cases refused or disclosed through that operation’s partial-result route. It is not a claim of complete coverage; false means every call on that kind is refused before work.
- **The OpenBindings project publishes an `openbindings.*` identifier only when its defining document meets [PB-02](PROJECT-POLICY.md#pb-02-publication-completeness).** Draft pages in this directory mint no project-published identifier, and project tooling adopts one only at publication. OpenBindings does not make that publication policy a gate on other kinds.
- **Citations denote revisions, not mutable files.** A citation into a published binding specification by its identifier denotes the immutable defining document recorded for that revision in [`publications.json`](publications.json). Every revision has a permanent human-readable URL, `https://openbindings.com/binding-specs/<family>/<rev>`, and raw Markdown URL, `https://openbindings.com/raw/binding-specs/<family>/<rev>.md`. The shorter family URL is only a latest-revision alias. A superseding revision changes that alias but never either permanent URL. Cross-specification citations SHOULD name stable rule identifiers alongside the exact-revision URL.
- **Cite an exact version when incorporating OpenBindings.** A project binding specification that normatively incorporates the OpenBindings Specification names the exact version in its scope-and-authorities section and repeats that version in its normative references. At publication, the declared version MUST equal both the publication record's `openbindingsRelease` and the version of `openbindings.md` preserved in the immutable bundle. The bundle carries the OpenBindings specification. External authorities are recorded in [`AUTHORITY-PINS.json`](AUTHORITY-PINS.json).

### A revision is not a roadmap

Ratified by Matt, 2026-08-20. The `@<rev>` token is part of an identifier
matched exactly and opaquely (PB-01). It is not a version number with an
ordering, and publishing `@2` does not upgrade `@1`: it mints a second
identifier, so documents bound to the first and tools speaking the second no
longer meet. **A revision therefore advances for exactly one reason — to break
what a published revision got wrong.**

> **This paragraph is not ratified.** It replaces the ratified sentence that
> filling a gap additively needs no new identifier, which contradicted
> [PB-03](PROJECT-POLICY.md#pb-03-published-meaning-and-revisions). As PB-03
> stands, only a clarification that already follows from the published text
> keeps the identifier. An addition needs a new one: whoever relied on a
> required refusal, or on the accepted domain, gets another result once the
> case is admitted. A gap that is to be filled under this identifier is filled
> before publication. Whether PB-03 should allow some additions is an open
> question, and so is how "exactly one reason" above agrees with it. The rule
> holds until that is decided.

It follows that _"a later revision may…"_ is not a disposition a specification
may write down. Before publication every candidate is amendable in place, so a
deferral written into a candidate is simply a hole that ships. Every question
the text raises and does not answer resolves as exactly one of three things,
and the text says which:

1. **Fill it now.** The authorities answer it, or an answer this specification
   already states elsewhere reaches the case. Finish it.
2. **A permanent exclusion, with its revisit trigger.** The specification
   states what it does not bind and why, and names the condition under which
   the question reopens: an **authority** condition — the incorporated
   authority defines what it today leaves undefined, a registration appears, a
   later edition states the missing row — or a demonstrated consumer need. **A
   revisit trigger never names a revision number.** "In `@2`" describes when
   someone might look again; it is neither a condition nor a reason.
3. **A stated abstraction limit.** The operation boundary genuinely cannot
   carry the thing. Say so plainly, and say what would have to change for that
   to stop being true; do not dress a limit as a scheduling decision.

Reaching a trigger does not make the resulting change compatible. Where an
exclusion reopens and binding it changes observable behavior, that is
[PB-03](PROJECT-POLICY.md#pb-03-published-meaning-and-revisions)'s new
identifier — arrived at honestly when the condition actually holds, rather than
promised in advance to whoever reads the gap today.

### Publication lifecycle

The mutable family path is the candidate. After first publication it becomes a
convenience mirror of the latest published revision. Publication is one
explicit operation:

1. finish and review the candidate document and its conformance evidence;
2. run `scripts/publish-binding-specifications.mjs`, naming the exact family
   revisions in the publication cohort and the exact companion OpenBindings release;
3. commit the new entry in [`publications.json`](publications.json) and the new
   self-contained bundle under `binding-specs/releases/<publication>/`; and
4. publish the corresponding permanent website routes.

The bundle preserves the defining documents, the OpenBindings text and authoring
doctrine they cited, and the publication-time binding-specification
conformance evidence. `publication.json` hashes every archived
file, while the top-level manifest hashes that record. CI verifies the digest
chain and rejects edits, removals, or renames beneath `binding-specs/releases/`.
It also requires each mutable family path to remain byte-identical to the
revision named by the manifest's `latest` map. A future revision is authored
as a candidate, published into a new bundle, and only then becomes the latest
mirror; it never edits its predecessor. Before the first publication, the
manifest is intentionally empty and there are no release bundles or errata.
After publication, clarifications use the append-only errata process and
semantic changes use a new identifier.

Several exact upstream patch editions may belong in one revision when they share an upstream line and the artifact identifies its own edition. The accepted editions remain a finite enumeration: a future edition never widens an existing sibling. A family designed to span all upstream versions may omit the upstream-line segment under the naming convention above. No compatibility or range relation between distinct binding-specification identifiers is inferred.

The Operation Graph candidate uses proposed binding identifier `openbindings.operation-graph@1`. A graph carries no format version of its own. Earlier development tokens remain only in version-control history.

## Artifact authority and presence

A binding specification governs a family of sources and bindings; it is not required to begin with an externally defined artifact family. Artifact **authority** and artifact **presence** are separate choices:

1. A specification may incorporate an existing artifact format and protocol. The four `openbindings.openapi-<line>@1` siblings incorporate their named OpenAPI line and HTTP.
2. A specification may define the artifact format and interaction model itself. `openbindings.operation-graph@1` defines the graph that a binding's data holds, its nodes and edges, and how a run goes; there is no external authority for it to incorporate.
3. A specification may accept an artifactless source mode. `openbindings.connect@1`'s descriptorless mode uses a service `location` and binding `selector` without schema `content`; the Connect protocol and the binding specification completely define the narrower interaction. Under the current model, a kind may likewise let a binding with no data target what its source addresses, leaving the source's kind and data as the complete concrete address.

The **source** remains required in every case. In the pre-kind candidates,
an artifactless source is location-only. Under the current OpenBindings specification, an address
would instead be carried in source `data` if the kind's behavior uses one.
The project's [PB-02](PROJECT-POLICY.md#pb-02-publication-completeness) gate
requires the defining document to explain what that data addresses and how
the interaction works; an artifactless mode leaves more of that answer to the
project's own definition.

## Implementation layering

The semantic boundaries above suggest an implementation architecture; they do
not add a conformance requirement or prescribe one internal API. In a processor
that follows the project's invocation pattern, responsibilities should normally
separate into three layers:

1. The general OpenBindings processor or SDK handles the OpenBindings document model and operation lookup; its own binding selection, value adaptation, context negotiation, and invocation surface are implementation concerns.
2. A binding-specification implementation forms the smallest semantic adapter
   needed to translate between that surface and the domain governed by its exact
   kind.
3. Binding-native machinery interprets, resolves, or invokes that domain in its
   own concepts.

That governed domain is not necessarily an upstream artifact. It may be an
externally defined artifact and protocol, an artifact and interaction model
defined by the binding specification itself, or an artifactless live surface.
The layers are boundaries of responsibility, not a requirement that every
implementation contain three separately packaged components.

Where an independently meaningful upstream ecosystem exists, binding-native
machinery should remain as ordinary to that ecosystem as practical. Prefer its
well-tested parsers, resolvers, runtimes, and execution behavior when they
preserve the binding specification's required meaning. Code concerned only with
that domain should avoid OpenBindings types where practical, remain separately
testable, and be reusable outside OpenBindings when that reflects a genuine
independent use. The binding adapter then contains the OpenBindings-specific
translation rather than reimplementing the entire upstream stack.

Where the binding specification defines the domain itself, those responsibilities
may necessarily meet. `openbindings.operation-graph@1`, for example, defines its
own graphs and execution model and intentionally invokes operations from
the containing OBI; independence from OpenBindings would be a false goal. Its
implementation should still keep generic SDK behavior separate from graph-owned
behavior, but the graph executor is not expected to masquerade as a standalone
upstream engine. The same qualification applies when an artifactless live
surface has no independently reusable artifact processor beneath the adapter.

In this guidance, **thin** means narrow in semantic authority, not necessarily
small in code size. A faithful adapter may require substantial parsing,
negotiation, scheduling, or lifecycle machinery. Conversely, delegating to a
large library does not make an adapter faithful merely because little local code
was written. A chosen library and an implementation's package boundaries remain
non-normative: the binding specification and every authority it incorporates
govern observable behavior. An implementation supplements, constrains, or
replaces a library that hides required facts or imposes conflicting policy.

## Index

| Specification   | Document                                                                           | Status                                                                                             | Identifier(s)                    | Target (summary)                                                                                                                                                   |
| --------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| operation-graph | [openbindings.operation-graph.md](operation-graph/openbindings.operation-graph.md) | **unreleased @1 candidate** | `openbindings.operation-graph@1` | the graph itself: nodes that name operations, and edges |
| usage-7.7       | [openbindings.usage-7.7.md](usage-7.7/openbindings.usage-7.7.md)                   | **unreleased @1 candidate** | `openbindings.usage-7.7@1`       | command names separated by spaces, or an array of them (absent = the top-level command) |
| openapi-2.0     | [openbindings.openapi-2.0.md](openapi-2.0/openbindings.openapi-2.0.md)             | **unreleased @1 candidate** | `openbindings.openapi-2.0@1`     | Paths key and fixed HTTP method |
| openapi-3.0     | [openbindings.openapi-3.0.md](openapi-3.0/openbindings.openapi-3.0.md)             | **unreleased @1 candidate** | `openbindings.openapi-3.0@1`     | Paths key and fixed HTTP method |
| openapi-3.1     | [openbindings.openapi-3.1.md](openapi-3.1/openbindings.openapi-3.1.md)             | **unreleased @1 candidate** | `openbindings.openapi-3.1@1`     | Paths key and fixed HTTP method |
| openapi-3.2     | [openbindings.openapi-3.2.md](openapi-3.2/openbindings.openapi-3.2.md)             | **unreleased @1 candidate** | `openbindings.openapi-3.2@1`     | Paths key and fixed or additional HTTP method |
| json-literal | [openbindings.json-literal.md](json-literal/openbindings.json-literal.md) | **unpublished candidate** | unassigned, private `local.json-literal.r1` | one fixed JSON value |
| jsonata | [openbindings.jsonata.md](jsonata/openbindings.jsonata.md) | **unpublished candidate** | unassigned, private `local.jsonata.r1` | one expression evaluated after input ends |
| mcp             | [openbindings.mcp.md](mcp/openbindings.mcp.md)                                     | **unreleased @1 candidate** | `openbindings.mcp@1`             | `tools/<name>` for a unique non-task-required tool declaring `outputSchema` |
| grpc            | [openbindings.grpc.md](grpc/openbindings.grpc.md)                                  | **unreleased @1 candidate** | `openbindings.grpc@1`            | `<fully-qualified-service>/<method>` |
| connect         | [openbindings.connect.md](connect/openbindings.connect.md)                         | **unreleased @1 candidate** | `openbindings.connect@1`         | `<fully-qualified-service>/<method>` |
| asyncapi        | [openbindings.asyncapi.md](asyncapi/openbindings.asyncapi.md)                      | **unreleased @1 candidate** | `openbindings.asyncapi@1`        | edition-dependent operation reference |
| graphql         | [openbindings.graphql.md](graphql/openbindings.graphql.md)                         | **unreleased @1 candidate** | `openbindings.graphql@1`         | the operation name of one named operation definition in the carried document; absent for the lone operation |

A candidate page remains informational until promotion. It uses the full authoring template and proposed rule identifiers so design review can evaluate a complete boundary without mistaking the proposal for a published identifier; its status banner states the remaining publication gates.

## The authority precedence: who has already decided

Two authorities govern a project binding specification's questions, and the
binding specification is not one of them. It is the **gap pillar**: the
text that states a definite answer exactly where those two are silent.
Consult in order, and stop at the first that answers:

1. **The OpenBindings specification.** The document model and the
   caller-facing operation contract.
2. **The incorporated upstream artifact authority** — the artifact
   specification this family defers to, *and everything that authority
   itself incorporates*: the RFCs it cites, the media-type registrations
   it relies on, the schema dialect it adopts. An answer reached through an
   incorporated citation is an incorporated answer, not a local invention.
3. **Where both are silent**, the question is the binding specification's
   to answer, under the deference order below. That answer is authored, not
   discovered, and the text labels it as this specification's convention.

The ordering has a direction that matters while these candidates are in
flight. A project binding specification does not acquire standing over the
authorities it defers to by having been written first. **Where a binding
specification conflicts with OpenBindings or with the incorporated upstream
authority, the binding specification is what gets revised** — its prior
text is a draft position, not a precedent to be preserved. This ordering follows from the project's choice to defer to those authorities.
OpenBindings itself assigns no authority to an upstream artifact or to a defining document for a
kind. A publisher can describe different behavior under its own kind; these
project candidates choose to preserve capable upstream rules because
duplicating or contradicting them reduces brownfield fidelity.

Five corollaries carry most of the practical weight.

**An implied answer is an answer.** A question is not open merely because
no text addresses it by name. If the answer follows from rules already
stated by an authority, adhere to it; re-deciding it privately is how two
paragraphs of one specification come to disagree.

**An authority's erratum is not an edition difference.** Where a later
edition states that it is *correcting* earlier text, the correction
states what the earlier text always meant, so it reaches every accepted
edition the erratum names — including editions of an earlier line that
a specification accepts and the correcting edition is not among. Where a
later edition changes a rule *deliberately*, that is a genuine edition
difference and it does not propagate: siblings pinned to different
editions legitimately differ there, and converging them is
over-homogenization. The test is what the authority says about its own
change, not whether the newer reading is more convenient. OAS 3.1.2's
Appendix D.1 is the worked example on the correcting side — it names
3.0.4 and 3.1.1 and says the section "has been corrected" — and OAS
3.2.0 dropping `REQUIRED` from the Response Object's `description` is
the worked example on the other, where the siblings must stay apart.

**Revision is recorded, never silent.** Discovering that an authority
contradicts, or never required, something a candidate says is a reason to
change the candidate — and the change is written down with what the prior
text got wrong and why the replacement is more faithful. The candidate's
text does not bind the decision; the record of its revision binds the
project's memory of why.

**An implementation's behavior is never an authority.** What an SDK, a
reference tool, or a widely used library happens to do cannot establish
what OpenBindings or the incorporated upstream authority requires. Treating
it as an authority would make conformance mean "matches what we built."
Where implementations and authorities disagree, the implementations are
wrong. When both authorities leave a question to the binding
specification's author, interoperability evidence can inform that author's
labeled answer at level 3, within the existing deference order and without
adding a rung, as the design principles'
[established ecosystem practice](DESIGN-PRINCIPLES.md#established-ecosystem-practice)
section describes.

**Coverage never buys drift.** Where supporting more artifacts and adhering
to the governing authority genuinely conflict, adherence wins. This is not
a trade to be weighed case by case, and a measured coverage cost is not an
argument against it. The project's product is a truth claim about what it
supports; a number inflated by unfaithful implementations is worth
less than a smaller number that holds. Supporting an artifact its own
authority does not support is not support, it is a guess wearing the
authority's name.

The converse does not follow, and mistaking it for a corollary is the
likelier error. This principle governs a conflict between coverage and
fidelity. It says nothing about how coarsely to refuse when there is no
conflict at all. Where a defect is owned by one member, one part, or one
carriage, refusing the whole operation is not the more faithful answer; it
is a different inaccuracy, claiming less than is known rather than more.
The obligation is that the claim be exact in both directions, so the unit
that refuses is the smallest unit that actually owns the defect, and what
it could not carry is named rather than implied. A refusal wider than its
cause buys no fidelity and costs real coverage.

## Sibling uniformity across this project's binding specifications

Ratified by Matt, 2026-08-18. **Where two of this project's binding
specifications face the same structural question, they answer it the same
way, in the same place, in the same words** — so that the `openbindings.openapi-<line>` siblings,
`openbindings.asyncapi`, `openbindings.usage-7.7`, `openbindings.graphql` and the
rest read as siblings rather than as unrelated documents that happen to share
a namespace. A reader who has learned one should be able to predict where a
second states its refusals, its coverage accounting, its configuration points,
and its gaps.

This is publisher policy for **this project's own binding specifications only**.
It carries no independent conformance weight, says nothing about the OpenBindings
specification, and says nothing about the incorporated artifacts.

**It is subordinate to fidelity, and the subordination is not close.** The
families are genuinely different — a CLI descriptor and an event-driven
artifact do not have the same shape, and pretending otherwise would be worse
than inconsistency. Where uniformity would cost faithfulness to an
incorporated authority, or force a family to state something its artifact does
not support, **fidelity wins and the divergence is stated with its reason**.
Uniformity is a strong default for the questions the families genuinely share,
not a mould to press them into.

**Do not confuse this with the independent-interfaces principle.** That
principle governs the SURFACES an artifact describes: a CLI must feel like a
native CLI, an HTTP API like a native HTTP API, never "designed for the OBI."
This policy governs the project's own documents about those surfaces.
A consistent structure across binding specifications leaves the interfaces
they describe independent.

**The operative test when authoring:** before answering a structural question
in one family, ask whether another family has already answered it. If so,
answer it the same way or state why this family cannot. A question that
recurs across families is a candidate for this file rather than for a
per-family section.

### Whole-source refusal, and what it is not

Ratified by Matt, 2026-08-18, after an adversarial assessment of a broader
candidate (the derivation-only form failed against the load gates, against
the then `openbindings.usage@1` candidate's source-scope exclusions, and against three published
refusals; the record is the corpus lab's candidate-doctrine assessment of the
same date). Whole-source refusal is not one thing. Every one of this
project's binding specifications answers it in the same three parts, in this
order.

**1. Load gates are enumerated, and the enumeration is closed.** A condition
that fires before the artifact has a JSON image, or before its governing
edition or revision is determined, is stated as an explicit member of a closed
set: the accepted-representation grammar, scalar resolution and key
uniqueness, the root's shape, and the edition or revision gate. These cannot
be derived from any per-unit rule, because there is no inventory to reason
over until they have passed — asking which units survive a defect that
prevents the document from existing has no answer, and manufacturing one means
inventing a value the artifact does not carry. The edition or revision gate
concludes the load gates after the artifact has a JSON image and its root shape
has been established.

**2. Below the load gates there is exactly one whole-source refusal, and it
is derived, not enumerated.** Once the artifact has a JSON image and a
determined edition, every defect confines to the smallest unit that owns it.
The source refuses when it declared targets but **no addressable target
remains**, because every position that would have carried one is defective
under the governing authority. An artifact that conformantly declared no
target is accepted, as specified below. Specific shapes that destroy all
declared targets are illustrations, never a closed list.

**"Addressable" is the test, and it is deliberately not "representable."** A
target that resolves and is then unusable for another reason — no admissible
media, an unavailable prerequisite, a unit the revision excludes from its
supported subset — is still an addressed target. It refuses at invocation, or
is accounted as excluded, and never here. Whether a target is ultimately
*represented* is a synthesis outcome and may differ between conformant
implementations; whole-source refusal must not.

**What the artifact never declared is not a defect.** An artifact that
conformantly declares no target — an empty Paths Object, an empty Path Item
Object, a server advertising no bindable tool — is accepted and yields an
interface with no operations. The rule reaches the artifact whose targets
were destroyed, never the artifact that had none to begin with. Where a
family's governing authority states this permission, the specification quotes
it.

**3. A revision MAY decline a feature at source scope, and that is a third
thing.** Where a revision does not bind a declared upstream feature and
cannot confine the consequence — because resolving it would determine the
artifact's own inventory, or import an execution or filesystem authority the
revision does not define — it refuses the source and says so as an explicit
coverage limit with its reason. This is an exclusion, not a defect, and it is
not derivable from part 2. The Usage 7.7 candidate's refusal of `include`
([US77-010](usage-7.7/openbindings.usage-7.7.md#52-checks-on-the-whole-file))
is the pattern.
A revision does not reach for this to avoid designing a confinement boundary;
where a defect has a defensible owning unit, it confines.

## The deference order

A binding specification is free to define a different relationship to an existing artifact. The OpenBindings project's brownfield specifications deliberately choose a more reusable policy: where an artifact or protocol they incorporate speaks, they avoid normalizing it into one preferred wire behavior and apply the following deference order. Where a project binding specification defines the artifact or interaction itself, those definitions are first-order rules rather than fallback defaults, and the PB-02 completeness floor is unchanged.

1. **Incorporate** what the artifact or protocol defines. Restate only the OpenBindings consequence; do not replace an upstream rule with a locally convenient equivalent.
2. **Preserve alternatives** when the artifact permits several valid choices. Conformance may be a permitted set rather than one byte-identical request; a binding specification does not invent preference merely to make implementations choose alike.
3. **Expose an interpretation choice** when acting on the binding requires a choice the artifact does not make. A named configuration point defines the admissible choices and their semantic effects; where or how a runtime obtains the effective choice remains implementation surface.
4. **Refuse or exclude** behavior OpenBindings cannot represent faithfully. A loud, pre-dispatch refusal is more conformant than silently identifying distinct artifact values, discarding required information, or approximating an interaction the artifact did not declare.
5. **Define a default only as a last resort**, where the artifact is silent, actionable meaning still needs an answer, and neither an exposed choice nor a narrower supported subset is adequate. The text labels that answer as this binding specification's convention and gives it a named configuration point where consumer choice is meaningful.

### Filling a gap: the routing ladder

**Ratified 2026-08-31.** The deference order says what kind of rule to
write. This says **who decides**, and it exists because filling a gap is
a routing problem rather than a design problem: the question goes to
whichever authority owns it, and reaches the specification's author only
when none does. An author of these specifications is the expert on
OpenBindings; the incorporated authorities are the experts on
themselves.

A gap is a missing link between one of [PB-02](PROJECT-POLICY.md#pb-02-publication-completeness)'s
seven items and a fixed observable. To fill one, ask in order:

1. **Does the OpenBindings specification answer it?** Search the whole specification and record the search terms you used. Do not grep one named
   section and stop: this project spent six readers on a gap because an
   instruction named §5.4, and OpenBindings §10.4 answered half of it in
   matching words — an unavailable external resource makes rule-level
   evidence `inconclusive` and is "not evidence of violation". Naming
   where to look is not the same as saying what to establish.
2. **Does the incorporated upstream authority answer it — in the edition
   this document actually accepts?** Not the newest edition, and not the
   one that happens to be open. **First check the authority is
   incorporated by THIS document at all.** An authority that settles a
   question for three siblings may be one the fourth never names, and
   reaching for it there does not transcribe a rule — it silently widens
   that identifier's authority set, which is a change to what the
   identifier means. Where a sibling's authority is unavailable, the
   question continues down the ladder for that document alone, and the
   documents legitimately reach the same outcome by different routes.
3. **What does the conformance corpus already assert?** The corpus is
   evidence of this specification's intended reading, never an authority
   over OpenBindings or an incorporated upstream source. If it is consistent with
   the two authorities above, use it to detect prose that failed to state
   the intended result. If it conflicts with either authority, revise the
   corpus and prose together; if it contradicts itself, record the
   inconsistency and continue. A single matching scenario cannot decide a
   semantic question by itself.
4. **What do the sibling specifications already do?** Free, objective,
   and it buys uniformity at no cost.
5. **Which option carries the fewest new commitments?** Every commitment
   is something a later revision may have to break, and _A revision is
   not a roadmap_ makes breaking expensive.

Where an authority speaks, transcribe it. Where an authority explicitly
permits alternatives, preserve them as a declared set rather than
inventing a preference — that is step 2 of the deference order, and it
is not a failure to decide.

**When two siblings conflict, that is not a gap and the ladder runs
differently.** A gap is a chain that stops short. A conflict is two
chains that both complete and disagree, and it is resolved in this
order:

1. **Establish whether the authorities actually differ**, per accepted
   edition, quoted on both sides. If they do, the divergence is
   legitimate, both documents are right, and the difference is marked
   with its citations so the next reader does not "fix" it. A prior
   ruling in this project was reversed for skipping exactly this step.
2. **If the authority text is identical, exactly one sibling is wrong.**
   Run the remaining rungs to decide which, and revise the loser. Do not
   split the difference and do not preserve the disagreement as a
   permitted set: nothing licensed it.
3. **Where the corpus pins the losing side, the authority still wins.**
   A binding specification that conflicts with its incorporated
   authority is what gets revised, and coverage never buys drift. But
   the corpus and both engines move with it, so this is a STOP: report
   the cost and let the author decide when to pay it, rather than
   quietly conforming the prose to a scenario the authority contradicts.

**A silence claim counts only when it quotes the text it read.** Every
error this project has made at this step was a mistake about what an
authority says, never about what to choose: an edition-scoping charge
refuted by a patch pin the claimant had not read, a "no corpus scenario"
claim refuted by the scenario, a gap declared closed by an informative
README that does not close it, and a pin asserting that the multipart
media-type RFC groups `boundary` with `charset` when its actual words mark
`charset` as the exception. An unquoted silence is not evidence and does not advance the
ladder.

**Arbitrary closure is not an escape hatch.** Where nothing favors
either option, that is itself evidence the choice carries no portable
meaning, so **declare the freedom rather than closing it**. Wire visibility
alone does not establish that a difference must be closed: identify the
promised interoperability invariant and justify either a single result or an
explicit permitted set that preserves it. This guidance does not reopen any
candidate's existing wire rule; a change still needs its own authority and
compatibility review.

But reaching that point is a finding requiring evidence, not a default
to fall back on when the checking gets tiresome, and it is expected to
be **rare**. Before any text may call a closure arbitrary, all five
rungs must be discharged on the record, each with the text that was
read: the corpus grep, the OpenBindings passage, the upstream passage in every
accepted edition, what each sibling does, and the commitment comparison.
This project's own experience is that questions which looked like open
choices repeatedly turned out to be answered — a schema `default` on a
parameter, a media-type parameter comparison, and a request
`Content-Type` emission all looked like author decisions and were all
settled by text somebody had not yet read. Treat "nothing favors either
option" as a claim that is usually wrong.

Two kinds of question survive this ladder and belong to the
specification's author: **two incorporated authorities that conflict
with no precedence between them**, and **questions about what
OpenBindings itself means**. Whether a redirect's final status is the
one that classifies success is the second kind — it is a question about
what success denotes at the operation boundary, not a question about
OpenAPI.

### Current candidate design decisions

The adversarial review resolved the former lower-confidence questions below. These are recorded so a later implementation does not reopen them privately; changing one requires another specification-level compatibility review against the incorporated artifact.

- **Usage:** the 7.7 candidate replaces the earlier `openbindings.usage@1` candidate, and its own rules answer what that candidate resolved here: names of flags and arguments ([§8.2](usage-7.7/openbindings.usage-7.7.md#82-names-of-flags-and-arguments)), what a value sends ([§8.3](usage-7.7/openbindings.usage-7.7.md#83-what-a-value-sends)) and the separator `--` ([§9.3](usage-7.7/openbindings.usage-7.7.md#93-the-separator)).
- **AsyncAPI:** the first-revision candidate is being realigned around AsyncAPI's own protocol-binding system. The outer OpenBindings specification delegates concrete protocol semantics to the selected AsyncAPI binding and runtime driver rather than maintaining an HTTP/WebSocket allowlist here.
- **Operation Graph:** the current candidate replaces the earlier one of the same name, so what that one resolved here no longer holds. Its rules say when a call begins ([§8.2](operation-graph/openbindings.operation-graph.md#82-when-a-call-begins-and-what-it-gets)). Two questions are still open: when a node is called more than once, and what a graph takes and gives as the supplier of a node ([§14](operation-graph/openbindings.operation-graph.md#14-open-questions)).
- **GraphQL:** The operation is a named operation definition in a carried executable document, validated and typed against a carried or live-introspected schema; the caller's input is the variables map and the successful output is the whole `data` map of one execution result. A GraphQL result under §8's classification that carries `data` and `errors` emits `data` and then completes unsuccessfully with the errors as application-authored failure data. Subscriptions are bound on the graphql-ws and graphql-sse transports against an endpoint carried in the source's data, with a configuration point for the disposition of an errored event; the earlier root-field candidate is retired (program record: `audit/graphql-family-2026-09-06`).

These decisions are intentionally specific. “Let each implementation choose” is not an acceptable substitute; a future review keeps the rule, replaces it with a better incorporated/configured rule, or narrows the supported set explicitly.

The shorthand is **incorporate → preserve → configure → refuse → default**, and it applies only after the authority precedence above has established that neither OpenBindings nor the incorporated upstream authority already answers — that the question genuinely falls to the gap pillar. It is project quality doctrine, not a restriction on what a binding specification is allowed to mean. Its governing correction is **defer before defining; never guess privately**: completeness requires a definite answer, an explicit binding-specification convention is a definite answer, and an explicit exclusion is also a definite answer. An implementation-only approximation may be useful locally but does not close the portable specification.

<a id="the-contextinput-discriminator-amortization"></a>

### The context/input discriminator (subject and role)

A value is classified by what it is about and the role it plays in an
invocation. A value about the operation's subject, which the caller
supplies as part of what it asks for, is **operation input**, whatever
protocol position it rides. A value the realization uses to reach the
service, to act for the caller, or to settle a runtime choice the kind
defines is [binding context](../openbindings.md#3-terminology).
Credentials, server selection, environment, session and an effective choice
at a kind's configuration point are examples. How often a value changes
plays no part in the test. For project guidance, this test supersedes the
reuse heuristic recorded on 2026-08-14.

- **One-use approval.** A one-time approval code authorizes a single
  payment call and never repeats. It lets the realization act for the
  caller, so it is binding context.
- **Default input.** A consumer's standing choice of which sensor to read
  holds across many calls. It names the operation's subject, so it is
  operation input. Consumer configuration may pre-fill an absent input
  parameter with it. Prefill supplies an input and leaves its
  classification unchanged.
- **Token revocation.** An operation that revokes a token takes that token
  as its subject, so the token is operation input there. The credential
  that authorizes the revocation call is binding context, even when it is
  the same token.

Reuse is a separate question. An optional interface may record whether a
resolved value can be reused, through a flag such as `durable: true`. That
example imposes no binding-specification requirement on context storage,
negotiation, or reporting. Under this test, server selection and
credentials are binding context. A parameterized channel address's
per-invocation parameter (which user, which sensor) names the operation's
subject, so it is operation input on both directions. The routed envelope
ruled on 2026-08-14 already placed it there.

### The correspondence ladder (value carriage)

The deference order's specialization for the question every family must
answer completely — how application values cross the JSON boundary — is the
**correspondence ladder** (ruled 2026-08-13):

1. **Incorporate** the payload format's own canonical JSON encoding when its
   upstream authority defines one (Avro's JSON Encoding, proto3's JSON
   Mapping). Preferred because it costs no invented semantics, the upstream
   maintains the mapping's edge cases, and boundary values align with the
   format's whole ecosystem. The gRPC family has carried protobuf values
   this way from its first revision.
2. **Author** a correspondence under the binding specification's own
   authority when the upstream is silent but the data is structured. Fully
   legitimate — the specification is sovereign for its identifier, and a
   mapping where the upstream defined none contradicts nobody — but the
   specification becomes the mapping's owner, and the **falseness test**
   governs what may be authored: total and deterministic (every valid
   datum, exactly one JSON image, round-trippable given the format schema),
   pinned in specification text so two implementations cannot diverge. A
   format that resists such a mapping was not as structured as it looked.
3. **The byte boundary** for genuinely opaque media: the exact octets as
   the canonical Base64 boundary string. For this tier the boundary schema
   is not a degraded stand-in — "the exact octets" is the complete
   application contract, so the schema claim is simply true.

In every case the specification NAMES its correspondences as a closed list
per format identifier. No implementation ever judges whether a faithful
conversion "exists"; it reads the list. A declared structured contract the
named correspondences cannot express rides the byte boundary and accounts
lossy — with the loss stated in the emitted schema, not only in synthesis
coverage.

This order does not require identical requests where an incorporated authority permits alternatives. For a project specification claiming faithful upstream deference, it requires every observable choice to remain inside the incorporated authority's permitted set unless the specification labels a deliberate divergence, every OpenBindings convention to be necessary and visible, and the same declared configuration to have the same semantic effect. During review, words such as _first_, _default_, _precedence_, _discard_, _ignore_, _one value_, and _this specification's pin_ deserve an authority check: who supplied that rule, and could incorporation, configuration, or refusal preserve more of the artifact instead?

## Release-quality review loop

Use one repeatable loop for a new specification and for every release audit of
an existing one. A polished document is not the exit condition; the exit is a
complete, upstream-deferential contract with adversarial evidence.

1. **Grade from evidence.** Score authority/pinning, project PB-02 completeness,
   deference, abstraction preservation, diagnostic separation, determinism,
   implementability, conformance evidence, and teaching quality. Record every
   deduction as a concrete scenario, not a general impression.
2. **Choose the highest-gain change.** Prefer a change that removes ambiguity
   across several operations or implementations: an authority pin, a missing
   boundary rule, an explicit refusal, or a portable scenario. Do not raise a
   grade for editorial cleanup while a semantic deduction remains.
3. **Apply the deference order.** For each proposed answer, try incorporation,
   preservation of alternatives, configuration, and explicit refusal before
   defining an OpenBindings default. Label every surviving convention and why
   the earlier options were inadequate.
4. **Implement specification and evidence together.** Update normative prose,
   stable rule summaries, source fixtures, processor scenarios, schemas, and
   examples in the same pass. A rule with no hostile example is presumed
   under-tested.
5. **Review adversarially from a clean premise.** Attempt at least: two
   independent processors choosing different behavior; a lossy application-
   value round trip; protocol evidence smuggled into an operation value; a
   mutable or conflicting authority; absent versus explicit `null`; duplicate
   and case-colliding names; unsupported media/encoding; early and late stream
   failure; stale embedded content; configuration collision; and an artifact-
   permitted alternative that the text accidentally turns into preference.
6. **Verify mechanically.** Run every relevant schema, example, fixture,
   conformance, link, formatting, and site check. Execute portable processor
   scenarios through independent adapters when those adapters exist; a
   scenario that is only shape-checked is semantic reference, not execution
   proof.
7. **Regrade without credit for effort.** Keep the lower grade if the change
   merely moved ambiguity or if an implementation still needs private policy.
   Repeat from step 2 until the exit gates hold.

The release exit gates for a **published** binding specification are:

- every PB-02 item has one definite, internally consistent answer;
- every incorporated authority is immutable or versioned, with conflict
  precedence stated when several authorities overlap;
- every application-facing choice follows the deference order, with no silent
  loss of operation values or behavior and no unlabeled OpenBindings default;
- native evidence needed only for debugging or conformance remains explicitly
  diagnostic rather than becoming required operation data;
- two conformant implementations can derive the same required behavior or the
  same explicitly unordered permitted set without private policy;
- source rules have positive and negative fixtures, processor rules have
  portable adversarial scenarios, and all mechanical checks pass;
- no release-blocking severity issue or unresolved medium-confidence semantic
  question remains; and
- a fresh hostile pass finds no new blocker and the specification grades at
  least A- in every dimension above.

Candidate pages use the same loop, but publication questions are themselves
failed exit gates. Keeping a candidate unminted is a successful doctrinal
outcome when its upstream contract or artifact boundary cannot yet support an
exemplary identifier; candidate status must never be hidden by averaging its
grade with published specifications.

## Portable actionability

For the project's artifact-backed specifications, the usual governing
relationship is **binding specification + incorporated artifact + effective
choices = complete binding interpretation**.

A binding specification answers three recurring **interaction questions** per operation — from its accepted artifacts, by its own definition, or through a declared configuration point:

1. **Routing** — which transport channel does each input field ride (path/query/header/body; argv/stdin/file)?
2. **Decode** — how do the returned bytes become the output value?
3. **Classify** — which completion outcomes (HTTP statuses, exit codes) are success?

Complete artifacts answer all three natively (OpenAPI: parameter locations, response content types, status codes). Incomplete ones leave gaps — a [jdx usage](https://usage.jdx.dev) CLI descriptor declares flags, args and how an output is framed, but cannot declare which exit codes carry an answer, or a field's stdin routing. **The binding specification exposes the gap as a named configuration point, never by authoring missing coverage into the artifact and never by making the OBI absorb format conventions.** An effective consumer choice completes that point when one is required. The OBI stays abstract; the artifact stays pristine.

Within the completeness floor this maps as follows: a PB-02 item — most often item 7, boundary correspondence — may be satisfied by a fixed rule or by a **named configuration point**: a normatively defined set of admissible choices and the exact semantic effect of each. A point may have a content-independent fallback, or it may be **required** where any fallback would misstate source intent; in the latter case the binding denotes no actionable interaction until an effective choice is supplied. An undefined choice does not prevent the specification from existing or an implementation from completing it locally, but it means the specification has not satisfied PB-02 for that boundary. A required choice or an explicitly unsupported aspect is a portable definition, not a gap.

An effective choice that a configuration point allows at runtime is binding context ([OpenBindings §3](../openbindings.md#3-terminology)). It completes what the artifact and binding data leave open. It cannot contradict an applicable constraint the source establishes or replace a choice the binding data records, and it never enters the operation's input or output schema. A choice already fixed in the source or binding declarations belongs to those declarations. Configuration that pre-fills an absent input supplies operation input and keeps that classification ([the context/input discriminator](#the-contextinput-discriminator-subject-and-role)).

A specification defines only the **effective choice**, not a hierarchy of
configuration scopes. Per-call versus standing configuration, callback decline
chains, flags, policy objects, and precedence among those sources are runtime
and SDK design. Whatever the surface, supplying the same effective choice has
the same semantic effect. An implementation claiming action support for a
required point necessarily provides some way to supply a choice; a fixed point
need not be configurable at all.

The reference Go and TypeScript SDKs expose output-decoder, result-classifier,
and field-router hooks with their own per-call/standing decline chain. That
architecture is documented with the SDKs and on the site's Invocation
Configuration page; it is an informative realization of these points, not
binding-specification doctrine.

### Project specifications' boundary conventions

Where the artifact does not answer and the deference order reaches its final step, a family specification may define a **content-independent** convention — decided by declarations and wire framing, never by sniffing payload bytes (a payload-dependent default makes the same document behave differently per response, and a wrong guess passes silently). Before adopting one, authors consider a named required choice or a narrower explicitly supported subset. The table summarizes conventions the project specifications define; their normative force comes from each linked family specification, not from this informative catalog or from the reference implementations:

| Specification family | Routing                                                                           | Decode                                                                                                                                                                                                                                    | Classify                                                                                                               |
| -------------------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| openapi-2.0 (HTTP) | Parameter locations in the artifact | The received representation determines JSON, text or Base64 under the incorporated OA31-121. A Response Object declaring `type: file` is read as octets under [OA20-042](openapi-2.0/openbindings.openapi-2.0.md#48-responses). | 2xx success. The binding can map exact non-2xx codes, with no ranges. |
| openapi-3.0/-3.1/-3.2 (HTTP) | Parameter locations in the artifact | The received representation determines JSON, text or Base64 under [OA31-118 and OA31-121](openapi-3.1/openbindings.openapi-3.1.md#102-reading-content). For 3.2, [OA32-021](openapi-3.2/openbindings.openapi-3.2.md#44-media-and-forms) admits final response content in JSON Lines, NDJSON and JSON text sequences. For a final 2xx, [OA32-034](openapi-3.2/openbindings.openapi-3.2.md#48-sequence-values-mappings-and-lifetimes) maps each record on its own and gives at most one output value per record. When `failure` reads a non-2xx JSON sequence or event stream, it sees all records or events as one array. For a final 2xx with `text/event-stream` content, [OA32-038 and OA32-039](openapi-3.2/openbindings.openapi-3.2.md#49-event-streams) give at most one output value per dispatched event. [OA32-042](openapi-3.2/openbindings.openapi-3.2.md#44-media-and-forms) writes a multipart request body with unnamed parts from one array, and [OA32-026](openapi-3.2/openbindings.openapi-3.2.md#46-exclusions-and-limits) leaves `multipart/mixed` responses unread. [OA32-041](openapi-3.2/openbindings.openapi-3.2.md#44-media-and-forms) writes a request body in the JSON sequence formats or as an event stream from one array. Reconnection and resumption remain excluded. | The final status selects success or failure after the exchange and context rules. The binding can map eligible non-2xx statuses. |
| asyncapi             | artifact: channel/message (payload wholesale — no field routing)                  | delegated to the artifact's schema, format, binding, driver, and codec authorities (ASYNC-P-05); Schema Objects enter OBI positions only under dialect translation; envelope unwrapping is never built in | driver-decided from the incorporated AsyncAPI and protocol-binding authorities per interaction cell (ASYNC-P-06); message content never reclassifies |
| usage-7.7 (CLI)      | artifact: flags and arguments by name; the binding routes a value to standard input ([US77-066](usage-7.7/openbindings.usage-7.7.md#95-standard-input)) | artifact: the `framing` of the output that is read; the binding's `stdoutFraming` where the command declares none; otherwise text, exactly as written ([US77-025, US77-026 and US77-070](usage-7.7/openbindings.usage-7.7.md#63-the-output-that-is-read)) | exit 0, and the statuses the binding's `failure` admits ([US77-081](usage-7.7/openbindings.usage-7.7.md#103-the-exit-status-decides)) |
| mcp                  | artifact: tool `arguments` object whole                                           | artifact: tool `outputSchema`; successful value is `structuredContent` alone; progress is not solicited                                                                                                                                   | protocol: `isError` / JSON-RPC / transport failure                                                                    |
| grpc / connect       | artifact: protobuf                                                                | artifact: protobuf                                                                                                                                                                                                                        | protocol: status codes / END_STREAM                                                                                    |

`openbindings.connect@1`'s descriptorless mode has no artifact: there, routing and classification are protocol-answered and decode is that specification's fixed verbatim-JSON rule — see its §9.3.

Two of these are the conventions the reference implementations hold fixed across the HTTP lanes where classification is a convention rather than protocol-answered (`openbindings.connect@1`'s lane is 200-exact by its protocol's own rule): (1) _the header decides the decode lane_ — never the payload shape; (2) _success is 2xx and declared responses never change classification_ — a declared 404 response documents a failure's shape, it does not bless the failure; only a binding's own mapping can turn it into an output, as the OpenAPI candidates' `failure` transform does. Once a binding specification here publishes, its answers to these axes are normative for its identifier; this table records the defaults project specifications adopt. A binding specification published under another authority that chooses differently defines its own rules — the point of the identifier is that consumers can tell.

Reference tooling reports which rule answered each axis using
`x-ob-decode`/`x-ob-classify`/`x-ob-route` provenance and may warn when a
convention decoded into a contract that could not catch a wrong lane. That
out-of-band observability is implementation documentation, not an invoker
frame and not part of a binding's portable meaning.

### The bytes boundary

The operation value domain is JSON (OpenBindings [§5](../openbindings.md#5-document-model)), so a value that is neither a JSON value nor a string — arbitrary bytes — needs a **boundary encoding** to cross the seam. This is one instance of the decode/routing answers above, not a separate mechanism, and it is governed by two principles in order:

1. **Follow the representation rule the kind incorporates.** OpenAPI's `contentEncoding` annotations, gRPC/Connect's ProtoJSON `bytes`, and MCP's resource `blob` are examples. Each kind specifies where those rules apply.
2. **Base64 is the project's recommended boundary encoding** for otherwise unmapped octets a kind admits. The 2.0, 3.0, 3.1 and 3.2 candidates apply [OA31-073 for sending](openapi-3.1/openbindings.openapi-3.1.md#94-content) and [OA31-121 for reading](openapi-3.1/openbindings.openapi-3.1.md#102-reading-content), with their stated limits. OpenAPI 2.0 also carries `type: file` octets under [OA20-029](openapi-2.0/openbindings.openapi-2.0.md#45-request-media-and-content) and [OA20-042](openapi-2.0/openbindings.openapi-2.0.md#48-responses). A family specification defines its own carriage rules.

A family candidate declares gaps in its bytes carriage. The current OpenAPI candidates state their respective request media and response decoding limits. The AsyncAPI candidate records its non-string, non-JSON payload boundary, and the Usage candidate reads no output that is not UTF-8 ([US77-093](usage-7.7/openbindings.usage-7.7.md#123-limits)). A later published revision can close a gap.

## Authentication and credentials

In the project's kinds, a credential that authorizes an invocation is binding context ([OpenBindings §3](../openbindings.md#3-terminology)). Such credentials and other runtime prerequisites are **not** part of an OBI document and are not extracted into it from an artifact's security metadata. An operation can also take a credential as its subject, as in the token-revocation example [above](#the-contextinput-discriminator-subject-and-role). That value is operation input, and the credential authorizing the call remains binding context even when both are the same token. The operation's schema may describe such an input. An actual secret value never goes in an OBI document. A binding specification still defines the **meaning and wire placement** of security declarations it incorporates: which declaration governs the selected target, which alternatives are permitted, and where a supplied credential rides. It also states what is observable when a required credential is missing, such as a refusal before dispatch. It does not define credential storage, prompting, refresh, or a negotiation API. The project's [`binding-invoker`](https://openbindings.com/interfaces/binding-invoker) interface defines one informative `CONTEXT_REQUIRED` realization; another runtime may acquire the same effective credential differently.

## Field naming across protocol locations

Many source families present parameters from several protocol locations (path, query, headers, body) as a single object-shaped view. In that flattened representation each field name maps to at most one value, and within a JSON object property names are unique. OpenBindings works best when a source can be represented with unique field names across its effective input/output surface.

The 2.0, 3.0, 3.1 and 3.2 candidates use [separate maps by location](openapi-3.1/openbindings.openapi-3.1.md#91-the-native-request). [OA20-019](openapi-2.0/openbindings.openapi-2.0.md#43-the-native-request) adds a `formData` map for Swagger form parameters. [OA32-014](openapi-3.2/openbindings.openapi-3.2.md#43-parameters) adds a `querystring` map for the entire query component. A binding's input mapping can translate application fields into this native value.

## Authoring a new binding specification

The template below applies [PB-02](PROJECT-POLICY.md#pb-02-publication-completeness)
to the current OpenBindings draft's source `kind` and source and binding `data`. A
pre-kind candidate migrates its older `location`, `selector`, and transform sections
to it before publication.

A complete project kind document aims to give independent implementations the same required behavior and identify permitted alternatives explicitly. [PB-02](PROJECT-POLICY.md#pb-02-publication-completeness) is this project's publication gate; the template below is its authoring guide. Third parties may use the template, describe a less complete private kind, or make different authority choices without project registration. OpenBindings attaches no completeness or publication status to their kind strings.

Apply the [deference order](#the-deference-order) to every answer in the template. In particular, “complete” does not mean “choose one OpenBindings behavior whenever the artifact permits several”: preserve the permitted set, expose a choice when action needs one, or narrow coverage explicitly.

### The template

1. **Status and identifier** — the exact identifier this document defines, its defining authority, and the revision discipline (PB-01, PB-03). The document may carry its own edition label; that label is not the identifier.
2. **Scope and authorities** — the exact OpenBindings version incorporated, when OpenBindings is a normative dependency; every upstream specification incorporated by reference (the OpenAPI specification, the protobuf language, the MCP revision); and the boundary between those authorities and this specification's overlay. A single explicit versioned authority citation can serve as both declaration and reference; a separate repeated reference list is optional. At publication, the incorporated version matches the bundled OpenBindings text and `openbindingsRelease` record. Where no external artifact authority exists, state the artifact and interaction semantics this specification defines itself. A candidate MAY also incorporate a **sibling candidate** by its proposed exact identifier, scoped to named sections and rule identifiers (`openbindings.connect@1`'s schema layer, cited from the `openbindings.grpc@1` candidate, is the pattern). Both candidates must be reviewed together before either is published. After publication, the "citations denote revisions" discipline above governs.
3. **Accepted source representations** (PB-02 item 1) — whether each source mode accepts an artifact; the exact upstream edition envelope and every representation accepted where one exists; deterministic discrimination when it accepts several; and the encoding for any non-JSON artifact. An artifactless mode states that fact explicitly. Every accepted edition receives conformance coverage for its edition-specific branches.
4. **Addresses in source data** (item 2) — the accepted address syntax, what it addresses, and its acquisition meaning. The member name is kind-owned, not a `location` field defined by OpenBindings. **Acquisition-failure semantics follow the address scheme:** where the address is a URI, whether a dereference succeeded is the scheme's own affair (an HTTP status, a `file://` open error, a TLS failure), and a specification need say nothing — the terseness is deference, not an omission. A specification that mints an address form with no incorporating scheme (an executable address, say) owes the success condition itself, because none is inherited (an executable address that requires exit 0, its stdout otherwise not an artifact, is the pattern).
5. **Source `data`** (item 3) — the accepted JSON values and their meaning, including any mode in which source `data` is forbidden.
6. **Composition** (item 4) — the role of co-present embedded and referenced material, including primacy and whether an address supplies a reference base. OpenBindings defines no content-first rule. Service-addressed families additionally define their pin's **staleness** posture (dispatch proceeds against the pin; the live server's own error is a failure outcome) — a drift question artifact-located families do not have.
7. **Target in binding data** (item 5) — syntax, interpretation into an artifact or live surface, and invalid or absent data. OpenBindings defines no `selector` member.
8. **Target and interaction** (item 6) — how the bound target and its interaction pattern are identified.
9. **Operation-boundary correspondence** (item 7) — how caller-facing input values map to the interaction, which outcomes are successes and how their values are produced, any kind-owned value adaptation, and the named configuration points for anything incorporated authorities do not answer (see _Portable actionability_).
10. **Conformance** (recommended) — stable rule identifiers for the specification's own requirements, and fixtures. Diagnostic and provenance-stamp names are implementation surface (reference-tool documentation), not specification content.
11. **References** — every normative authority named in the body, including the exact version of OpenBindings if the kind incorporates it.

Credential acquisition is intentionally absent from the template because it
is runtime policy, not OBI content. Where an incorporated artifact or protocol
declares security, its authority, alternatives, and wire placement still
belong in operation-boundary correspondence; the implementation-specific
negotiation surface does not.

**State boundary facts abstractly; scope interface mentions as realizations.**
A binding specification must remain consumable by any invocation surface, not
only the project's published invoker interfaces. Its rules therefore state
operation-boundary facts in the specification's own terms — "admits
application-authored failure data," "refuses before dispatch," "completes
unsuccessfully" — never in another contract's vocabulary (an error record's
member names, interface-owned code spellings, a frame model). Where naming the
project interfaces genuinely helps a reader, the mention is scoped as one
realization: *"when the project's portable invocation interface is used, the
admitted value rides its optional error `data` member."* A rule whose meaning
depends on such a mention has placed part of the binding specification's
authority in a non-normative, independently versioned contract; a third-party
implementer reading it cannot tell whether conformance requires the project's
tooling. The corpus verifier enforces this mechanically: a paragraph in a
family specification using coupling vocabulary without a scoping marker fails
`verify-binding-specs`.

A specification whose address forms, artifact forms, or **execution model** create exposure beyond the OpenBindings specification's threat surface — an executable address form, an artifact that names local resources, a composition engine with amplification or recursion surface — adds a **security consideration** with a normative floor where the exposure is of the specification's own making; `openbindings.operation-graph@1`, for example, refuses a graph that is within itself (OG-020) and rules that an edge grants no credential and no permission (OG-041).

Where a specification labels the provenance of each normative paragraph, this project's publications use one shared scheme: **`incorporated`** for a rule the cited source states, the citation naming that source; and **`pin`**, **`convention`**, **`configuration point`**, **`exclusion`**, and **`limit`** for the specification's own decisions, each naming what kind of decision it makes. The scheme is house style rather than a conformance requirement, and it is what makes the label audit possible: every `incorporated` rule is enumerable and checkable against its cited text, and a `convention` makes the checkable claim that no authority speaks.

### Promotion

A draft is promoted when every PB-02 item has a definite answer under the template — a rule, a named configuration point, an explicit exclusion, or a scoped incorporation of another published binding specification by exact identifier. Promotion mints the identifier, and reference tooling adopts it — replacing the earlier development token — in the same change. At promotion, the project recommends conformance fixtures for the kind's own rules and updating citations to the current OpenBindings specification.

Promotion is **spec-first**: it designs the ideal specification for the family, not a codification of current reference-implementation behavior. Where shipped code and the promoted specification diverge, the code changes — each divergence is recorded as implementation work at promotion, and a specification is never weakened, nor an item left open, because an implementation has not caught up. An implementation's partial coverage is the implementation's own declaration, exactly as tools declare partial OpenBindings support; it is never the specification's content.

### Designing a JSON-based binding specification

When an accepted artifact is itself a JSON document (rather than a wire-protocol identifier like a gRPC method name or an MCP tool name), the author chooses what to make normative: the document shape, or just the binding unit inside it. **Prefer the latter:**

- **The specification defines the addressable binding unit** (the value a binding's target resolves to), not the enclosing document.
- **The binding unit declares its own format version**, embedded on the unit itself, so one host document can carry units at different versions and the version travels with the unit when moved or copied. Under the identifier discipline this unit version is artifact self-identification — which unit versions a given revision accepts belongs in its _accepted source representations_ section; it is not the specification's `<rev>`.
- **The target is a JSON Pointer ([RFC 6901](https://www.rfc-editor.org/rfc/rfc6901)).** Concretely, targets look like `"#/graphs/foo"` rather than `"foo"`. The empty pointer `"#"` resolves to the document root, so a document whose root _is_ a binding unit can be addressed without a name. This convention exists to prevent addressing sprawl across JSON-based sources: one shared scheme keeps targets self-describing and lets tools share resolution machinery. Authors with a concrete reason to deviate are free to do so: how binding data identifies a target is each kind's own to define (OpenBindings [§5.3](../openbindings.md#53-bindings), PB-02 item 5).
- **The enclosing document's shape is the author's concern.** Units may be embedded in a dedicated file, alongside units of other specifications, or at an `x-`-prefixed location inside an unrelated host document.

[`openbindings.operation-graph`](operation-graph/openbindings.operation-graph.md) needs none of this. Its graph is the binding's data itself, so there is no other document to address.
