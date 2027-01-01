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
  <a href="https://github.com/openbindings/spec/blob/release/0.2/openbindings.md">0.2 working draft</a> &middot;
  <a href="versions/0.1.0/openbindings.md">0.1.0 release</a> &middot;
  <a href="https://openbindings.com">Website</a>
</p>

---

OpenBindings is an open specification for describing **what software offers
and what it needs from other software**. An OpenBindings interface document
(OBI) records those capabilities and the ways to use them. Once someone
maps an operation to an API, another application can reuse that mapping.

## One service, two roles

A reporting service can create a CSV file. When the file is ready, it needs
somewhere to send it. One customer wants a copy in an archive. Another
wants the file delivered to a dashboard.

The [task export example](https://github.com/openbindings/spec/blob/release/0.2/examples/dependencies.obi.json) captures
what stays the same across those installations.

| Question | How the current draft describes it |
| --- | --- |
| What can the service do? | The **operation** `exports.create` takes a format and returns an export ID. |
| How can a caller start an export? | The **binding** `exports.create.http` points to `POST /exports` in the **source** `exportsApi`. |
| What does the service need? | The **dependency** `completedExportDelivery` calls for an operation named `exports.deliver`. Its input includes the export ID and download URL. |

The same delivery contract can serve both customers. Each installation can
supply its own compatible provider. The specification describes the
requirement and leaves the choice of provider to the software using the
document.

A source can carry an API description or point to one. Its **kind** tells
a reader how to interpret the source and binding data. The example uses an illustrative OpenAPI kind. See the
[walkthrough](https://github.com/openbindings/spec/blob/release/0.2/openbindings.md#4-overview-informative) for how to
reuse definitions across documents.

## Which version should I use?

- **For current work**, start with the [0.2 working draft](https://github.com/openbindings/spec/blob/release/0.2/openbindings.md)
  on [`release/0.2`](https://github.com/openbindings/spec/tree/release/0.2). It is unreleased. Use its
  [schema](https://github.com/openbindings/spec/blob/release/0.2/openbindings.schema.json), [examples](https://github.com/openbindings/spec/tree/release/0.2/examples),
  [kind candidates](https://github.com/openbindings/spec/tree/release/0.2/binding-specs) and [conformance cases](https://github.com/openbindings/spec/tree/release/0.2/conformance)
  together at the same commit.
- **For the latest release**, use the [0.1.0 specification](versions/0.1.0/openbindings.md)
  and its [schema](versions/0.1.0/openbindings.schema.json). The
  [migration guide](https://github.com/openbindings/spec/blob/release/0.2/MIGRATING-0.1-TO-0.2.md) explains what changes in 0.2.

**About this branch.** The [specification file](openbindings.md) and
[examples](examples/) on `main` record an earlier draft. Both drafts say
`0.2.0`, but they describe different document models. The example above
uses the current draft on `release/0.2`.

## Working with an interface

The [CLI](https://github.com/openbindings/ob) lets you inspect a source,
pull operations into an OBI and try a call. The
[SDK](https://github.com/openbindings/sdk) provides Rust and TypeScript
APIs. Check the draft revision each tool supports. The
[shared interface catalog](https://github.com/openbindings/interfaces)
contains operation contracts you can adopt independently.

The original [Go SDK](https://github.com/openbindings/openbindings-go) and
[TypeScript SDK](https://github.com/openbindings/openbindings-ts) are
archived. The [0.1.0 CLI guide](https://github.com/openbindings/ob/blob/v0.1.0/README.md)
covers the released commands.

## Contributing

OpenBindings is developed in the open. Contributions, feedback, and discussion are welcome.

- [Contributing guide](CONTRIBUTING.md)
- [Governance](GOVERNANCE.md)
- [Code of conduct](CODE_OF_CONDUCT.md)
- [Security policy](SECURITY.md)
- [Releasing](RELEASING.md)
- [Editors](EDITORS.md)

## Project stewardship

<a href="https://endpin.co/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="sponsors/endpin-dark.svg">
    <img src="sponsors/endpin.svg" alt="Endpin" width="152">
  </picture>
</a>

[Endpin](https://endpin.co/) created OpenBindings and maintains the
specification, tools and infrastructure. OpenBindings has its own
[governance](GOVERNANCE.md) and welcomes independent implementations.
For sponsorship inquiries, [start a discussion](https://github.com/openbindings/spec/discussions).

## License

This specification is released under the [Apache 2.0 License](LICENSE).

## Component CI

Ordinary CI validates this branch's schemas, examples, deterministic corpus,
publication records and immutable snapshots. `historical-compatibility.yml`
is an explicitly manual replay of the legacy reference runners and the larger
adversarial run. Its implementation jobs retain historical commands and can
require unavailable sibling packages; they are not a passing release claim.
The reference commits are fixed, and do not follow development branches.
