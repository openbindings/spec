<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="icon-dark.svg">
    <img alt="" src="icon.svg" width="80" height="80">
  </picture>
</p>

<h1 align="center">OpenBindings</h1>

<p align="center">
  One interface. Any binding. Describe what a service does separately from how you access it.
</p>

<p align="center">
  <a href="https://openbindings.com">Website</a> &middot;
  <a href="openbindings.md">Read the spec</a>
</p>

---

**Working draft · 0.2.0.** For the released format, read the
[0.1.0 specification](versions/0.1.0/openbindings.md). To update an older
document, use the [migration guide](MIGRATING-0.1-TO-0.2.md).
Use this branch’s examples and schema together. Earlier drafts also say `0.2.0`.

## What is OpenBindings?

An OpenBindings interface document (OBI) lets a caller learn what a service
offers before choosing how to reach it. An **operation** describes a capability.
A **source** names what can carry it out. A **binding** connects the two.
A **dependency** describes an operation the software needs from elsewhere.

## Follow one operation

In the [echo example](examples/minimal.obi.json), `operations.echo` describes
a message and a reply. The binding `echo.restApi` points to the source
`restApi`. The source’s kind explains how to interpret its data and the
binding’s target. The example uses an illustrative address.

A document that only declares operations needs just `openbindings` and
`operations`. The following example adds `sources` and `bindings`. A source's data can embed an artifact such as an API
description, address one or a running service, or be absent where its kind
needs nothing beyond the source's name. An optional `schemas` map holds shared
schemas.

```json
{
  "openbindings": "0.2.0",
  "operations": { "echo": {} },
  "sources": {
    "local": { "kind": "example.echo@1" }
  },
  "bindings": {
    "echo.local": { "operation": "echo", "source": "local" }
  }
}
```

The example kind is illustrative. OpenBindings supplies no built-in invocation
behavior.

### Document concepts

- **Operations** are named capabilities with optional JSON Schema 2020-12
  input and output schemas, each applying to one value at a time. An operation's
  presence does not assert availability.
- **Sources** name what bindings realize operations through. Each requires a
  `kind` and may carry `data`: an embedded artifact, an address, a descriptor,
  or nothing. The kind names how the source's data and its bindings' data are
  read. The data itself establishes no operation schemas.
- **Bindings** declare realizations. Each requires `operation` and `source`,
  with optional `data` read under the source's kind: a target in an artifact,
  a method name, an adaptation of values, or nothing.
- **Dependencies** are named consumption points referencing local operation
  keys, optionally constrained to acceptable kinds.
- **Schemas** are optional named JSON Schema 2020-12 schemas that operation
  schemas share. Every entry is one of the document's schemas, used or not.
- **Aliases** give an operation additional names, including names adopted
  from published sets of operations. A shared name suggests a possible
  match. An adoption convention can give it the force of an author claim.
  Each identifier may name only one operation within an OBI. Repeating it
  for that operation is harmless.

### Authoring for portability

Names are nonempty strings. Choose spellings your intended tools can carry.
For instance, a key `a/b` is written `a~1b` in a JSON Pointer token. Keep the
literal `a/b` in binding and dependency fields.

Start with the environments that need to use the interface.

- For an offline reader, include the required declarations or supply the referenced representations alongside the interface. Moving a file leaves its fragment pointers anchored in the document where they appear.
- For a binding others will use, share the definition of its kind. Matching a kind name alone tells a reader nothing about how to use its data.
- For an input that requires the letters A through Z in either case, the JSON pattern `"^[A-Za-z]+$"` says exactly that. For letters across scripts, `"^\\p{L}+$"` expresses a different requirement. Membership can change as Unicode evolves. Test representative inputs and property names on the evaluators you support. An explicit range is appropriate only when it describes the intended characters.

See [schema evaluation](openbindings.md#55-schemas) and [sharing a kind](openbindings.md#6-kinds).

### Sharing and references

An operation, source, binding, dependency or example can be written in place
or supplied by a [native reference](openbindings.md#76-native-references).
For example, `"send": {"$ref": "https://example.com/catalog.json#/email"}`
in `operations` gives the selected operation the key `send`. A binding uses
`"operation": "send"`. The operation keeps its explicit aliases and resolves
its own references in the catalog. The [walkthrough](openbindings.md#4-overview-informative)
shows both documents.

The [local example](examples/native-references.obi.json) uses only fragment
references. Follow `#/x-library/preview` to the operation. Its `input` uses a
JSON Schema reference to its `output`. Its `short` example uses a native
reference to a sample. OpenBindings does not scan extensions or source and
binding data for references. Only the kind defines how to interpret data.

The [reference chapter](openbindings.md#7-reference-resolution) defines the
document's schemas and resource boundaries. The
[embedded-source example](examples/embedded-source.obi.json) carries one
OpenAPI document as a source's data, shared by two bindings, and a copy of its
`Task` schema for the operations. The
[kind-only example](examples/kind-only.obi.json) uses only the four fields above.

## The specification

OpenBindings defines document meaning and conformance. Kind-specific
interpretation, invocation APIs, binding selection, dependency wiring, and
credential handling are outside it.
[HTTP Discovery](http-discovery.md) is separately scoped and optional.

| Path | Purpose |
| --- | --- |
| [openbindings.md](openbindings.md) | Working 0.2.0 specification |
| [openbindings.schema.json](openbindings.schema.json) | Derived structural schema |
| [SOURCE-MODEL-DRAFT.md](SOURCE-MODEL-DRAFT.md) | This revision's decisions, validation, and migration boundaries |
| [MIGRATING-0.1-TO-0.2.md](MIGRATING-0.1-TO-0.2.md) | Migration from 0.1 and the preceding 0.2 drafts |
| [examples/](examples/) | Illustrative documents using the current draft |
| [conformance/draft-checks/](conformance/draft-checks/README.md) | Focused structural and schema-inventory cases for this revision |
| [binding-specs/](binding-specs/README.md) | Separately scoped kind candidates |
| [versions/](versions/) | Immutable released snapshots |

## Status

The **0.2.0 working draft** is unreleased. The latest release remains 0.1.0.
[Conformance](openbindings.md#10-conformance) is assessed with fixed representations
of native targets. An unavailable target can leave validity undetermined.
A proven violation always makes the assessment invalid.

The [OpenBindings conformance corpus](conformance/README.md) includes checks
for the binding's source reference (OBI-07), source data,
contained schema references and OBI-14. No SDK qualification result is asserted
for this baseline. The OpenAPI 2.0, 3.0, 3.1 and 3.2, Usage 7.7 and operation graph
kind candidates use this model; the other family candidates still require migration. The focused draft checks
remain a design aid. See
[the draft status](SOURCE-MODEL-DRAFT.md) for implementation boundaries.

## Contributing

OpenBindings is developed in the open. Contributions, feedback, and discussion are welcome.

- [Contributing guide](CONTRIBUTING.md)
- [Governance](GOVERNANCE.md)
- [Intellectual-property status](IPR.md)
- [Code of conduct](CODE_OF_CONDUCT.md)
- [Security policy](SECURITY.md)
- [Releasing](RELEASING.md)
- [Editors](EDITORS.md)

## Sponsors

[Endpin](https://endpin.co/) created OpenBindings and continues to develop the
specification and tools. OpenBindings has its own [governance](GOVERNANCE.md)
and welcomes independent implementations.

**Interested in sponsoring?** Reach out at [openbindings.com](https://openbindings.com) or open a [discussion](https://github.com/openbindings/spec/discussions).

<table>
  <tr>
    <td align="center" width="200">
      <a href="https://endpin.co">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="sponsors/endpin-dark.svg">
          <img src="sponsors/endpin.svg" alt="Endpin" height="32">
        </picture><br>
        <strong>Endpin</strong>
      </a>
    </td>
  </tr>
</table>

## License

This specification is released under the [Apache 2.0 License](LICENSE).

## CI ownership

Ordinary CI validates this repository’s schemas, examples, deterministic corpus
and publication integrity with locked validators (`npm ci --prefix .github`).
Network authority corroboration and the 512-trial adversarial replay are manual
in `manual-checks.yml`. They do not define normative expectations.
