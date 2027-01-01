# OpenBindings Specification (v0.2.0)

## Abstract

OpenBindings is a portable interface description format; its documents are OBIs (OpenBindings interface documents). An OBI declares each operation once, as a protocol-independent capability with optional per-value input and output schemas; names the sources through which operations are realized; relates the two with bindings; and names its consumption points with dependencies.

```json
{
  "openbindings": "0.2.0",
  "operations": {
    "createTask": {
      "input": {
        "type": "object",
        "properties": {
          "title": {"type": "string"}
        },
        "required": ["title"]
      },
      "output": {
        "type": "object",
        "properties": {
          "id": {"type": "string"}
        }
      }
    }
  },
  "sources": {
    "tasksApi": {
      "kind": "example.openapi@1",
      "data": {"location": "https://example.com/openapi.json"}
    }
  },
  "bindings": {
    "createTask.http": {
      "operation": "createTask",
      "source": "tasksApi",
      "data": {"target": "#/paths/~1tasks/post"}
    }
  }
}
```

Each operation, source, binding, dependency or example can be written in place or supplied by reference. Its key belongs to the referring interface. Its references keep their original context.

The kinds in this document's examples (`example.openapi@1`, `example.mcp@1`, `example.grpc@1`, `example.echo@1`, `my-cli.usage@1`) and the shapes of their `data`, such as `{ "location": … }` on a source and `{ "target": … }` on a binding, are illustrative; only a kind gives `data` meaning ([§6](#6-kinds)).

New readers may prefer the [§4. Overview](#4-overview-informative) walkthrough. The notational conventions below, and the text from [§1. Positioning and scope](#1-positioning-and-scope) on, are normative except where marked informative. Conformance is defined by the numbered rules of [§10](#10-conformance).

## Editors

- Matthew Clevenger ([@clevengermatt](https://github.com/clevengermatt))

See `EDITORS.md` for the current editor roster.

## Status of this document

This is **version 0.2.0** of the OpenBindings specification. This text is the unreleased working draft of that version; the latest release is **0.1.0** (immutable released snapshots live under `versions/`). It is pre-1.0, and minor-version revisions may include breaking changes per [§8. Versioning](#8-versioning). Substantive changes are recorded in `CHANGELOG.md` and cite rule identifiers (`OBI-##`) where applicable, each under the version it belongs to. [SOURCE-MODEL-DRAFT.md](SOURCE-MODEL-DRAFT.md) records the decisions of this draft's sources revision and its migration status.

## License and intellectual property

This specification is published under the Apache 2.0 License (see `LICENSE`).
Apache 2.0 defines the copyright and contribution-scoped patent grants
currently in force. The project has no separately executed
standards-essential-claims commitment, and the absence of a disclosure does
not imply one. `IPR.md` records the precise current
posture, received-disclosure status, and the additional decision required
before the final 0.2 release.

## Notational conventions

The key word "MAY" in this document is to be interpreted as described in [BCP 14](https://www.rfc-editor.org/info/bcp14) ([RFC 2119](https://www.rfc-editor.org/rfc/rfc2119), [RFC 8174](https://www.rfc-editor.org/rfc/rfc8174)) when, and only when, it appears in all capitals.

JSON shown inline in this document is illustrative unless the surrounding prose explicitly states a requirement. A paragraph that begins with **Note** is informative: it explains the text before it and adds no requirement. A file or directory named by a relative path, such as `CHANGELOG.md` or `binding-specs/`, is in the specification repository, <https://github.com/openbindings/spec>.

## Table of contents

- [1. Positioning and scope](#1-positioning-and-scope)
  - [1.1. Out of scope](#11-out-of-scope)
- [2. Invariants](#2-invariants)
- [3. Terminology](#3-terminology)
- [4. Overview (informative)](#4-overview-informative)
- [5. Document model](#5-document-model)
  - [5.1. Operations](#51-operations)
  - [5.2. Sources](#52-sources)
  - [5.3. Bindings](#53-bindings)
  - [5.4. Dependencies](#54-dependencies)
  - [5.5. Schemas](#55-schemas)
- [6. Kinds](#6-kinds)
- [7. Reference resolution](#7-reference-resolution)
  - [7.1. Reference forms](#71-reference-forms)
  - [7.2. The document as embedding](#72-the-document-as-embedding)
  - [7.3. Same-document references](#73-same-document-references)
  - [7.4. Other references](#74-other-references)
  - [7.5. Notes and examples (informative)](#75-notes-and-examples-informative)
  - [7.6. Native references](#76-native-references)
- [8. Versioning](#8-versioning)
  - [8.1. `openbindings` field (specification version)](#81-openbindings-field-specification-version)
  - [8.2. `version` field (interface-version label)](#82-version-field-interface-version-label)
- [9. Security considerations](#9-security-considerations)
- [10. Conformance](#10-conformance)
- [11. IANA considerations](#11-iana-considerations)
- [12. Extensions](#12-extensions)
- [13. References](#13-references)
- [14. See also (informative)](#14-see-also-informative)
- [Appendix A. Canonical serialization (informative)](#appendix-a-canonical-serialization-informative)

---

## 1. Positioning and scope

This specification defines an interface document model, not a client-server protocol or runtime API. An OBI may be authored and supplied by anyone, independently of the software it describes.

OpenBindings sits one layer above protocol-specific interface specifications such as OpenAPI, AsyncAPI, gRPC, and MCP. Those describe how to interact with particular protocols and endpoints. An OBI describes the operations software can perform and the realizations bindings declare for them. It also describes which operations that software consumes and the published names by which operations can be recognized. It relates all of these across protocols, complementing the artifacts and services its sources carry, address, or otherwise use.

What this specification defines is the document model, including where an operation states the input and output schemas governing its caller-facing values. A source's kind determines how its data and the data of the bindings naming it are read ([§6](#6-kinds)), without changing any meaning this specification gives the document. Naming a kind does not assert that a definition exists.

**Note.** Authors choose how far a particular interface travels. For example, a reader may need the representations a native reference addresses to assess the document ([§10](#10-conformance)), a shared understanding of a kind to interpret a binding ([§6](#6-kinds)), or the same Unicode character data to reproduce a value check ([§5.5](#55-schemas)). These are separate questions.

### 1.1. Out of scope

This specification does not prescribe invocation patterns or mechanisms. It does not define call management, select bindings, or supply realizations for dependencies. Acquisition, publication, authoring workflows, and registries are outside its scope.

---

## 2. Invariants

The model rests on six invariants, cited elsewhere by number. Most of their terms are defined in [§3](#3-terminology).

1. **Per-value schemas.** Operation `input` and `output` schemas govern each value that crosses the operation's caller-facing boundary, one value at a time. Interaction pattern, cardinality, framing, completion, and lifecycle are interpreted according to the kind of each binding's source.
2. **Declaration, not availability.** A binding declares a realization of its operation through its data and its source's data, read under the source's kind. It does not assert that the realization is available, and the document alone need not suffice to use it. A dependency does not identify a realization to serve it ([§5.4](#54-dependencies)).
3. **Bounded interpretation.** The operation carries the schemas governing its caller-facing input and output values. A kind interprets source and binding data without changing any meaning this specification gives the document.
4. **Location-independent references.** Neither a native reference nor an embedded schema reference resolves against the URI a document was fetched from ([§7](#7-reference-resolution)). This specification assigns no document identity. `name` and `version` are labels. What source or binding `data` refers to, and how, is for its kind to define (invariant 3).
5. **Conformance against fixed resources.** Conformance depends only on the OBI, the particular representations identified by its native references, the governing release's text and derived schema, and the normative materials its rules cite. How the representations were obtained makes no difference. With incomplete evidence an assessment may remain undetermined ([§10](#10-conformance)). Conformance requires neither evaluating caller-facing values nor verifying author claims. For fixed inputs, releases of one line differ only where a later release corrects an earlier one's text ([§8.1](#81-openbindings-field-specification-version)).
6. **Decentralized naming.** Kinds and published names are author-assigned. This specification assigns no authority over them and provides no registry or ownership test. The model requires no registry, and a kind is a name, not an address ([§6](#6-kinds)).

---

## 3. Terminology

The model's core nouns are identified here and defined in the sections cited. The definitions of caller-facing, invocation, binding context, field and absolute URI are given here in full.

- **OBI**: an OpenBindings interface document.
- **Consumer**: the OBI whose declarations are being assessed.
- **Native reference**: a `$ref` object supplying an operation, source, binding, dependency or example ([§7.6](#76-native-references)).
- **Defining document**: the physical JSON document containing a particular occurrence, including one selected by a native reference.
- **Schema environment**: the schema positions and resources considered together for resolution and assessment ([§7](#7-reference-resolution)).
- **Operation**: a named, protocol-independent capability, under a key in `operations` ([§5.1](#51-operations)).
- **Alias**: an additional name under which an operation is recognized ([§5.1](#51-operations)).
- **Correspondence**: a relationship between operations in different documents. A shared identifier suggests it. An adoption convention can establish a claim ([§5.1](#51-operations)).
- **Caller-facing**: said of the values an operation is about. A caller sends them to it and receives them from it on the operation's side of a binding. The operation's input and output schemas govern them where present. Whatever else a realization needs, such as a credential, is not caller-facing.
- **Author claim**: one of the claims [§5](#5-document-model) lists, which a document makes and whose truth is outside conformance.
- **Source**: a named entry in `sources`, carrying a kind and optional data read under that kind ([§5.2](#52-sources)).
- **Binding**: the author's declaration of a realization of an operation, under a key in `bindings`, naming its source and carrying optional data read under the source's kind ([§5.3](#53-bindings)).
- **Realization**: a concrete way of carrying out an operation. A binding declares one and a dependency consumes one ([§5.3](#53-bindings), [§5.4](#54-dependencies)).
- **Invocation**: an attempt to carry out an operation through a realization. An invocation pattern is one way software can carry out invocations, such as a function call or a message exchange. Software can use different patterns for the same binding, and each can preserve the binding's realization and the interaction its source's kind defines (invariant 1). An invocation need not succeed or deliver any value.
- **Binding context**: information a realization uses for an invocation through a binding, apart from the caller-facing values and the source and binding declarations, such as a credential or a chosen server. The kind of the binding's source governs its meaning ([§6](#6-kinds)). A binding need not use any.
- **Kind**: the exact, opaque, non-empty string a source carries in `kind` and a dependency may list in `kinds`; it names how data is read ([§6](#6-kinds)).
- **Dependency**: a named point, under a key in `dependencies`, where the software described by the OBI consumes a realization of an operation ([§5.4](#54-dependencies)).
- **Schema**: a JSON object or boolean at an operation's `input` or `output` or in the `schemas` map, or a subschema of one, read as a JSON Schema 2020-12 schema whether or not it is valid ([§5.5](#55-schemas); [§7](#7-reference-resolution) defines exactly which schemas the document contains).
- **OBI position**: a place where the document model puts a schema ([§7](#7-reference-resolution)).
- **Document resource**: the schema resource that the schemas at OBI positions declaring no `$id` belong to ([§7.2](#72-the-document-as-embedding)).
- **Field**: a member of an OBI-defined object (the document root and operation, dependency, binding, source, example and native reference objects). Keys inside the document's maps and property names inside JSON Schema objects are not fields ([§12](#12-extensions), [OBI-04](#10-conformance)).
- **Absolute URI**: a URI with a scheme (RFC 3986 §3), fragment permitted; not RFC 3986's `absolute-URI` production, which excludes fragments.

Additional terms are defined where they are used.

---

## 4. Overview (informative)

OpenBindings separates operations (capabilities with per-value schemas) from the sources through which bindings realize them, each source read under its kind, the bindings that relate the two, and named consumption points (dependencies). A single OBI can bind an operation through several sources of different kinds, depend on an operation, or do both without redefining the operation.

Every OBI declares a specification version and an operations map. The minimal conformant document is just those two fields:

```json
{
  "openbindings": "0.2.0",
  "operations": {}
}
```

Each source carries a kind and optional data, such as where an API description lives, and each binding names its source and carries optional data of its own, such as which part of that description it realizes. Both are read under the source's kind. Optional `schemas` hold shared schemas. This fuller OBI:

- binds `createTask` through two sources of different kinds;
- shares a schema between operations;
- describes an error shape beside a result;
- adopts a published name by convention through a qualified alias.

```json
{
  "openbindings": "0.2.0",
  "name": "Task Manager",
  "operations": {
    "createTask": {
      "description": "Create a new task.",
      "aliases": ["acme.tasks.createTask"],
      "input": {
        "type": "object",
        "properties": {
          "title": {"type": "string"}
        },
        "required": ["title"]
      },
      "output": {
        "anyOf": [
          {"$ref": "#/schemas/Task"},
          {"$ref": "#/schemas/Problem"}
        ]
      }
    },
    "listTasks": {
      "description": "List all tasks.",
      "input": {"type": "object", "maxProperties": 0},
      "output": {
        "anyOf": [
          {
            "type": "array",
            "items": {"$ref": "#/schemas/Task"}
          },
          {"$ref": "#/schemas/Problem"}
        ]
      }
    }
  },
  "sources": {
    "httpApi": {
      "kind": "example.openapi@1",
      "data": {"location": "https://example.com/openapi.json"}
    },
    "mcp": {
      "kind": "example.mcp@1",
      "data": {"location": "https://example.com/mcp"}
    }
  },
  "bindings": {
    "createTask.http": {
      "operation": "createTask",
      "source": "httpApi",
      "data": {"target": "#/paths/~1tasks/post"}
    },
    "createTask.mcp": {
      "operation": "createTask",
      "source": "mcp",
      "data": {"target": "tools/create_task"}
    },
    "listTasks.http": {
      "operation": "listTasks",
      "source": "httpApi",
      "data": {"target": "#/paths/~1tasks/get"}
    }
  },
  "schemas": {
    "Task": {
      "type": "object",
      "properties": {
        "id": {"type": "string"},
        "title": {"type": "string"},
        "done": {"type": "boolean"}
      },
      "required": ["id", "title"]
    },
    "Problem": {
      "type": "object",
      "properties": {
        "problem": {"type": "string"}
      },
      "required": ["problem"],
      "additionalProperties": false
    }
  }
}
```

Each binding of `createTask` claims that its realization takes an input value such as `{"title": "Write report"}` and returns only values that satisfy `output`. The two bindings declare different realizations of the same operation, and they can use different binding context. The HTTP one might use a bearer token, and the MCP one a session with its server. Either might use none. Neither token nor session appears in the operation's input or output.

Software can also carry out invocations through one binding in different ways. One host might invoke `createTask.http` through a function call, and another through a message exchange with a separate runtime. Both use the same binding, and each can preserve its realization and interaction.

A dependency declares a named consumption point for an operation:

```json
{
  "openbindings": "0.2.0",
  "operations": {
    "events.deliver": {
      "aliases": ["acme.events.deliver"],
      "input": {"type": "object"},
      "output": {"type": "object", "maxProperties": 0}
    }
  },
  "dependencies": {
    "customerDelivery": {
      "operation": "events.deliver",
      "kinds": ["example.openapi@1", "example.grpc@1"]
    }
  }
}
```

In this example the parties agree that using the published alias adopts the corresponding operation ([§5.1](#51-operations)).

To reuse an operation from a catalog, give it a local key and put a [native reference](#76-native-references) under that key.

```json
{
  "openbindings": "0.2.0",
  "operations": {
    "send": {"$ref": "https://example.com/catalog.json#/email"}
  },
  "dependencies": {
    "notify": {"operation": "send"}
  }
}
```

Suppose `https://example.com/catalog.json` holds the following JSON.

```json
{
  "email": {
    "input": {"$ref": "#/email/output"},
    "output": {"type": "string"},
    "examples": {"short": {"$ref": "#/sample"}}
  },
  "sample": {"input": "Hello"}
}
```

Both fragments start at the catalog root. The first is a JSON Schema reference. The second supplies an example, so the author of this OBI claims `"Hello"` satisfies the input schema. The dependency uses `send`. The catalog key `email` supplies no additional name.

---

## 5. Document model

An OBI document is a JSON text ([RFC 8259](https://www.rfc-editor.org/rfc/rfc8259)) whose value is an object. What this section and [§6](#6-kinds) to [§8](#8-versioning) say its members mean holds for a conformant document ([§10](#10-conformance)). Top-level fields:

| Field          | Type   | Required | Purpose                                                                                                                            |
| -------------- | ------ | -------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `openbindings` | string | yes      | Specification version the document declares (SemVer).                                                                              |
| `name`         | string | no       | Human-friendly label. Not an identifier.                                                                                           |
| `version`      | string | no       | Interface-version label, opaque to this specification ([§8.2](#82-version-field-interface-version-label)). Non-empty when present. |
| `description`  | string | no       | Human-friendly description.                                                                                                        |
| `operations`   | object | yes      | Map of operation keys to operation objects ([§5.1](#51-operations)).                                                               |
| `sources`      | object | no       | Map of source keys to source objects ([§5.2](#52-sources)). |
| `bindings`     | object | no       | Map of binding keys to binding objects ([§5.3](#53-bindings)). |
| `dependencies` | object | no       | Map of dependency keys to dependency objects ([§5.4](#54-dependencies)).                                                           |
| `schemas`      | object | no       | Map of schema keys to JSON Schemas ([§5.5](#55-schemas)). |

**Supplying an object.** Each entry in `operations`, `sources`, `bindings`, `dependencies` or an operation's `examples` MAY supply its object by value or by native reference ([§7.6](#76-native-references)). These are the only such positions. The root, maps themselves, individual fields such as `kind`, and JSON Schemas retain their own syntax. The entry determines the required object type throughout a reference chain. The same object requirements and meanings apply in either form.

The consumer supplies the entry key and adopts the object's fields and author claims. All binding and dependency key lookups use the consumer's maps. A reference imports no surrounding entries or original key and performs no renaming or compatibility check. Each use counts separately. For example, using one operation with `aliases: ["deliver"]` under two keys repeats `deliver` and violates OBI-05. One use under the key `deliver` is permitted. Both occurrences identify the same consumer operation.

**Names.** The map keys this specification defines (operation, source, binding, dependency, schema, and example keys) and operation aliases are nonempty strings ([OBI-04](#10-conformance)). Compare the entire decoded string exactly, including case and whitespace, without normalization. No character has structural meaning inside a name. A slash in a key is part of the key even though a JSON Pointer must encode it as `~1`.

**Choosing names (informative).** Authors can choose names suited to their readers and tools. For broad portability, consider starting with an ASCII letter, digit or underscore and using those characters, dots and hyphens thereafter. Check visually similar names, invisible characters and names that need escaping in the intended environment.

**Strings and numbers.** Two strings, member names included, are equal exactly when they denote the same sequence of UTF-16 code units after unescaping ([RFC 8259](https://www.rfc-editor.org/rfc/rfc8259) §8.3). Two numbers are equal exactly when their exact decimal values are.

**Value representation.** Operation inputs and outputs are described in the JSON data model of [RFC 8259](https://www.rfc-editor.org/rfc/rfc8259): a caller-facing value is one JSON value crossing the operation boundary (invariant 1). Which interaction data forms one value, and how it corresponds to JSON, is read under the kind of each binding's source. An array returned in one HTTP response can be one value, and the items of a gRPC stream several. A value need not travel as JSON text.

**Fields and extensions.** Each OBI-defined object carries only the fields its definition lists and extension fields whose names begin with `x-` ([OBI-02](#10-conformance), [§12](#12-extensions)).

**Presence.** For every optional field, presence is distinct from value: a field present with the JSON value `null` is present, and a field is absent only when omitted. Where a reference leaves presence unknown, no meaning or default for omission applies. For example, an unavailable dependency does not establish that it accepts every kind.

**Descriptions.** Every `description` field holds text for people. This specification defines no markup for it: markup an author writes there, such as CommonMark, is part of the text and has no meaning of its own here.

**Author claims.** Some of what a document says is its author's claim, namely:

- an operation's `examples` ([§5.1](#51-operations));
- a binding's claim to realize its operation, and its `idempotent` claim ([§5.3](#53-bindings));
- a dependency's claim to consume its operation according to its input and output schemas ([§5.4](#54-dependencies));
- correspondence where an adoption convention establishes a claim ([§5.1](#51-operations)).

This specification defines what each asserts; whether it is true is outside conformance.

### 5.1. Operations

Each entry in `operations` declares a named capability with optional input and output schemas.

`output` describes every value the operation returns, whatever it means to the caller (several event types, a union of representations, a result or an error). Any JSON Schema construct can express the variation, such as `oneOf`, `anyOf`, or a `type` array. Which results of an interaction a binding returns as output values is read under the kind of its source.

An operation object's fields are all optional:

| Field         | Type                  | Purpose                                                            |
| ------------- | --------------------- | ------------------------------------------------------------------ |
| `description` | string                | Human-readable description of the capability, which bindings claim to carry out ([§5.3](#53-bindings)). |
| `deprecated`  | boolean               | Author recommends migration away from the operation.               |
| `tags`        | array of strings      | Documentation labels for grouping and filtering, in no meaningful order; a repeated tag adds nothing. |
| `aliases`     | array of strings      | Additional names, in no meaningful order. A string equal to one identifies the operation exactly as its key does, though only the key serves as its reference (**Aliases**, below). |
| `input`       | JSON Schema or absent | Schema governing each caller-facing input value. |
| `output`      | JSON Schema or absent | Schema governing each caller-facing output value. |
| `examples`    | object                | Map of example names to example objects; see below.                |

**Schema states.** `input` and `output`, when present, hold a JSON Schema 2020-12 object or boolean schema ([§5.5](#55-schemas)). Omission is the only way to state no schema for that direction, and literal `null` is not valid at either position. The states are distinct (satisfying a schema is defined in [§5.5](#55-schemas)):

| Form               | Meaning                                        |
| ------------------ | ---------------------------------------------- |
| field absent       | No schema is stated for that direction.         |
| `{}` or `true`      | Every JSON value satisfies the schema.          |
| `false`            | No JSON value satisfies the schema.             |
| `{"type": "null"}` | Only the JSON value `null` satisfies the schema. |

Input and output schemas constrain values that occur; they do not determine whether or how many values occur (invariant 1).

**Aliases.** An operation's **identifiers** are its key and its aliases, in one flat namespace within the consumer ([OBI-05](#10-conformance)). A string identifies an operation exactly when it equals the operation's key or one of its aliases ([§5](#5-document-model)). Repeating an alias or including the key as an alias adds no identifier. A different operation cannot use that identifier. References use keys: the `operation` field of a binding or a dependency must equal the operation's key. An alias alone does not suffice ([OBI-06](#10-conformance), [OBI-08](#10-conformance)). The operation's bindings are those whose `operation` holds its key. Beyond that, choosing a key or an alias carries no meaning. Aliases commonly keep a prior name after a rename, carry a vendor-specific name some readers know it by, or adopt an operation name from a published set.

**Correspondence.** Authors may publish sets of operations for adoption, including as interfaces described by OBIs. The keys and aliases published for those operations are **published names**. A shared identifier across documents indicates **potential correspondence**. A match alone makes no claim. When parties agree that using a name adopts a particular operation, carrying that name as a key or alias claims correspondence with that operation within that convention ([§5](#5-document-model)). This does not change identification within either document.

For example, a private system can agree on `send`. In unrelated interfaces, `send` could describe sending email or transferring funds. A qualified name such as `acme.wiretransfer.send` can help readers recognize the intended contract. Its spelling alone establishes no agreement.

**Note.** Even an explicit claim demonstrates no schema compatibility, behavioral equivalence, substitutability, ownership, or trust.

**Publishing names (informative).** Two different operations cannot use the same identifier in one document. Publishers of names intended for adoption avoid this by qualifying them under a namespace they control with enough interface scope (`acme.tasks.createTask` rather than `create`). Qualification helps avoid accidental matches. A published name stays useful for correspondence while it names one continuing semantic operation, so an intentionally incompatible replacement is best given a new name.

**Examples.** `examples` maps names to author-supplied samples. An example object's fields are all optional:

| Field         | Type           | Purpose                              |
| ------------- | -------------- | ------------------------------------ |
| `description` | string         | Human-readable description.          |
| `input`       | any JSON value | One caller-facing input value.       |
| `output`      | any JSON value | One caller-facing output value.      |

Examples are **positive** author claims ([§5](#5-document-model)): each provided input or output value satisfies the corresponding operation schema, where present, as [§5.5](#55-schemas) defines. The fields contain values, not schemas; explicit `null` supplies the JSON value `null` ([§5](#5-document-model), Presence).

### 5.2. Sources

A source object has these fields ([OBI-02](#10-conformance)):

| Field         | Type           | Required | Purpose                                                                   |
| ------------- | -------------- | -------- | ------------------------------------------------------------------------- |
| `kind`        | string         | yes      | Exact, opaque, non-empty name of how this source's data and its bindings' data are read ([§6](#6-kinds)). |
| `data`        | any JSON value | no       | Source data, read under the source's kind.                                |
| `description` | string         | no       | Human-readable description.                                               |

A source is the document's name for something its bindings realize operations through, read under one kind. Its data may embed an artifact such as an API description, address one, address a running service, carry whatever the kind needs to read either, or be absent where the kind needs nothing beyond the source's name: `{"kind": "example.echo@1"}` is a complete source. Which of these a source's data does, and how a binding's data combines with it, is for the kind to define ([§6](#6-kinds)). Since JSON has no binary primitive, how a binary artifact is carried is read under the kind as well.

A source's key follows OBI-04; member names within its data are ordinary data and are not constrained by that rule. A source need not be named by any binding. Nothing relates two sources to each other: one artifact read under two kinds is two sources, each carrying or addressing it.

The source position establishes no schemas in its data ([§7](#7-reference-resolution)). Source data may hold JSON Schemas of any dialect, or whole documents that contain them; what they mean is for the source's kind.

**Note.** The source is the entry; the artifact or service is what its data holds or addresses; and the kind is neither one's format. A source may hold an OpenAPI 3.1 document while its kind is `example.openapi@1`, the name of one way of reading such documents and the bindings that use them.

### 5.3. Bindings

A binding object has these fields ([OBI-02](#10-conformance)):

| Field         | Type           | Required | Purpose                                                                   |
| ------------- | -------------- | -------- | ------------------------------------------------------------------------- |
| `operation`   | string         | yes      | Key into the document's `operations` map.                                 |
| `source`      | string         | yes      | Key into the document's `sources` map ([§5.2](#52-sources)).              |
| `data`        | any JSON value | no       | Binding data, read under the source's kind ([§6](#6-kinds)).              |
| `idempotent`  | boolean        | no       | Author claim about repeating the operation through this binding; see below. |
| `preference`  | integer        | no       | Author preference signal among bindings of the same operation; see below. |
| `description` | string         | no       | Human-readable description.                                               |
| `deprecated`  | boolean        | no       | Author recommends migration away from this binding.                       |

**Source.** Every binding names one source, whose kind governs the binding's data together with the source's own ([§5.2](#52-sources), [§6](#6-kinds)). Several bindings MAY name the same source. What a binding's data holds, if anything, is for that kind to define: a pointer into an API description, a method name, an adaptation of values, or nothing, where the source alone identifies the realization.

**Realizations.** Multiple bindings MAY reference the same operation, each declaring a realization of it. Attaching a binding asserts, as an author claim ([§5](#5-document-model)), that its declared realization carries out the operation as the document describes it:

- **Values.** It takes any value that satisfies `input` as the operation's input (a caller may send it), though it need not succeed on each. It returns only values that satisfy `output`. Each half applies where the operation states the corresponding input or output schema ([§5.1](#51-operations)).
- **Capability.** It carries out the operation its description conveys (the capability, not the wording), including any correspondence claimed under an applicable adoption convention ([§5.1](#51-operations)).

The operation's tags, deprecation, and examples are not part of the claim. Each binding claims to realize the operation on its own.

**Idempotency.** `idempotent: true` is the consuming OBI author's claim ([§5](#5-document-model)) that repeating the operation through this binding produces no additional intended operation-level effects after the first application. The repetitions the claim covers use the same input: the same number of input values, in the same order, with corresponding values equal as JSON (JSON Schema Core §4.2.2: objects compared member by member in any order, arrays item by item in order). One array value and its items supplied as separate values are different inputs. Whatever else the realization is given, such as a credential or a deadline, differs only in ways that do not affect the operation's intended effects. `idempotent: false` claims that some such repetition through it can produce additional intended effects, and absence claims neither. Bindings of one operation may differ: a binding whose realization deduplicates retried requests can claim `true` beside one that does not. The claim does not imply that authorization, billing, or audit effects repeat without consequence. The claim covers only repetitions that all go through this binding.

**Note.** The claim concerns intended operation-level effects, not returned values, timing, or other per-attempt observations. A read of changing state can be idempotent while returning different values, and so can a deletion whose later attempts report absence. The claim does not imply that the operation, through this binding or any other, is safe, read-only, deterministic, cacheable, or harmless.

**Preference signals.** `preference` is an optional integer from -9007199254740991 through 9007199254740991. An integer has no fractional part, so `1.0` and `1` express the same preference. Among bindings of the same operation that declare it, higher values express stronger author preference; equal values express no order, and omission states no preference. `deprecated: true` recommends migration away from the binding and against new use. Deprecation and preference are independent signals.

### 5.4. Dependencies

A dependency's map key identifies its consumption point ([§3](#3-terminology)). The dependency names no realization to serve it, not even one of this document's own bindings.

A dependency declares what the described software consumes. Its presence does not imply that the software exposes a mechanism for supplying, selecting, inspecting or replacing a realization, or that any particular participant has authority to do so. The circumstances in which the software consumes a realization may remain internal to that software.

A dependency object has these fields ([OBI-02](#10-conformance)):

| Field         | Type             | Required | Purpose                                     |
| ------------- | ---------------- | -------- | ------------------------------------------- |
| `operation`   | string           | yes      | Key into the document's `operations` map.   |
| `kinds`       | array of strings | no       | Kinds acceptable at this consumption point. |
| `description` | string           | no       | Human-readable description.                 |

**Consumption.** Declaring a dependency asserts, as an author claim ([§5](#5-document-model)), that the software described by the OBI, as a caller of the operation, sends only values that satisfy `input`. The claim also asserts that the software takes any value that satisfies `output`, error-shaped values included, as the operation's output. Each half applies where the operation states the corresponding input or output schema.

When present, `kinds` holds one or more unique kinds ([§6](#6-kinds), [OBI-02](#10-conformance)), in no meaningful order. The field is an **any-of constraint** on the kind under which a candidate realization is described, wherever that description lives, in this document or another: a binding meets it exactly when the kind of its source is the same kind as one listed ([§6](#6-kinds)). Without `kinds`, the dependency places no constraint on kind: it accepts every kind.

Multiple dependencies MAY reference the same operation, including with different `kinds` constraints. An operation MAY have both bindings and dependencies. Each dependency is a separate consumption point.

### 5.5. Schemas

Operation `input` and `output` hold schemas inline. The top-level `schemas` map holds named JSON Schemas, which schemas reference with `$ref` (for example, `{"$ref": "#/schemas/Task"}`). Every `schemas` entry is a schema the document contains, whether or not anything references it ([§7](#7-reference-resolution)).

[OBI-10](#10-conformance) requires every schema the document contains ([§3](#3-terminology)) to be valid against the [JSON Schema 2020-12](https://json-schema.org/draft/2020-12) meta-schemas; an invalid one, such as `{"type": 42}`, violates it.

**Dialect.** Each schema the document contains is read as JSON Schema 2020-12. A `$schema` other than 2020-12 violates [OBI-09](#10-conformance). Wherever `$schema` appears in a schema the document contains, it names the dialect the schema is already read in and has no other effect: a value's validity is the same as without it. That holds at every schema the document contains, resource root or not, so a `$schema` placed where JSON Schema Core §8.1.1 would not allow one violates no rule here, whatever a tool applying that section reports.

JSON Schema permits `$schema` only at a resource root (JSON Schema Core §8.1.1). In an OBI, the resource roots that are themselves schemas are exactly the schemas that declare `$id` ([§7.2](#72-the-document-as-embedding)). A schema reached through an external URI follows the dialect JSON Schema assigns it (JSON Schema Core §8.1.1). Where JSON Schema leaves its dialect to the implementation, such a schema is read as 2020-12 (**Schema evaluation**, below).

Beyond this section and [§7](#7-reference-resolution), JSON Schema 2020-12 governs the document's schemas: their meaning, reference resolution, and value evaluation. This specification defines no JSON Schema keyword and no evaluation of its own, beyond the five provisions that **Schema evaluation** (below) sets among JSON Schema's options. OBI-09 to OBI-14 concern schemas ([§7.5](#75-notes-and-examples-informative)). OBI-01 applies to the containing JSON text. OBI-02 checks schema structure where the derived schema applies, in the consumer and the supplied objects ([§10](#10-conformance)).

**Note.** A schema that breaks another of JSON Schema's requirements does not by that alone violate a rule.

**Schema evaluation.** For an operation supplied by reference, "the document" in the evaluation rules below means the defining document in the operation's schema environment ([§7](#7-reference-resolution)). A value **satisfies** an operation's `input` or `output` schema when it is valid against that schema. It **fails** the schema when it is invalid. These definitions serve the author claims of [§5](#5-document-model); no rule of [§10](#10-conformance) evaluates a value against a schema. That schema is read as JSON Schema 2020-12, with five provisions that hold wherever its evaluation reaches:

- `format` is an annotation where JSON Schema leaves its assertion optional;
- `pattern` values and `patternProperties` names are ECMA-262 regular expressions with Unicode semantics (the `u` flag, JSON Schema Core §6.4);
- references resolve as [§7](#7-reference-resolution) defines;
- the dialect meta-schema and the seven vocabulary meta-schemas named by [OBI-10](#10-conformance) are available as published, subject to the precedence below;
- a schema document whose root declares no `$schema` is read as 2020-12 (JSON Schema Core §8.1.1 leaves its dialect to the implementation).

**Default schema resources.** For value evaluation, a reference that resolves into a schema resource the document contains ([§7.2](#72-the-document-as-embedding)) uses that resource even when its identifier matches one of these eight defaults. This applies also to references made by a default. Otherwise each default has its published contents, held fixed in the dependence test below. Its availability does not make it a schema the document contains. OBI-10 always checks schemas against the published meta-schemas, regardless of these value evaluation rules.

**Unicode character data.** The ECMA-262 edition cited in [§13.1](#131-normative-references) fixes the regular-expression grammar, including the permitted property names, values and aliases. Where that grammar or matching uses Unicode character data, the version is the evaluator's choice. The same version applies throughout a value evaluation, including in referenced schemas. A newer character database does not admit additional property spellings.

**Note.** The JSON pattern `"^\\p{L}+$"` asks whether every character in a nonempty string is a letter. U+10940 is unassigned in Unicode 16 and a letter in Unicode 17. The same string containing just that character therefore fails under 16 and satisfies the pattern under 17. In `patternProperties` the difference can change which schema applies to a property. Authors who need identical results across evaluators can specify exact ranges where those express the intended set, or agree on character data with their consumers. The choice affects value evaluation and can affect the truth of author claims. It does not affect document conformance ([§10](#10-conformance)).

An operation's input or output schema applies to each value separately, never to several values taken together (invariant 1).

An **undefined result** is any of these:

- one JSON Schema leaves undefined, such as evaluating a cycle that recurses without consuming any of the instance (JSON Schema Core §9.4.1);
- the one [§7.4](#74-other-references) names: a `$ref`, `$dynamicRef`, or `$id` that is not a well-formed URI-reference, within a schema resource that declares `$id`;
- one that depends on a keyword value the five provisions make invalid, such as a pattern that is invalid with Unicode semantics.

A value's validity **depends on** an undefined result exactly when it would differ between two ways the result could come out, such as a keyword valid or invalid, or a property name matching a pattern or not. It depends on a resource the document does not contain exactly when it would differ between two contents the resource could have. In both tests, the annotations JSON Schema collects follow each way.

Where validity depends on an undefined result, whether the value satisfies the schema is undefined. Where it depends on a resource the document does not contain, two questions arise. With that resource, satisfaction is what JSON Schema, read with the five provisions, gives under these same rules, so it can still be undefined. From the document alone, it is undefined only where it would be undefined whatever the resource holds; otherwise the document alone does not settle it. Where every way gives the same validity, that validity stands: a value that satisfies one branch of an `anyOf` satisfies it whatever another branch's undefined result would be.

Where `input` or `output` is absent, no corresponding schema is stated ([§5.1](#51-operations)), and a value neither satisfies nor fails one.

**Copying schemas (informative).** Copying a schema into an OBI gives it a new position. Supplying an operation by native reference preserves its schema environment ([§7](#7-reference-resolution)). These points concern copies.

- **Dialect.** It is read as 2020-12. OpenAPI 3.0's `nullable: true` is an unknown keyword there, so `{"type": "string", "nullable": true}` admits no `null`. Draft-07's array form of `items` violates OBI-10, and its `dependencies` is not evaluated.
- **References.** Its same-document references are read from the OBI root unless it or an enclosing schema declares `$id`. `#/components/schemas/User` identifies nothing in an OBI, and `#/schemas/Owner` identifies this document's `Owner`.
- **Declarations.** Its `$id`s and anchors are declared where it sits, whether or not anything references it. A `schemas` entry whose `$id` names a schema published elsewhere is the document's schema for that URI. The same schema at two positions makes its declarations at both. It violates OBI-13 where an `$id` it declares resolves to the same compared URI at both, as an absolute `$id` does, or where both put one of its anchors in the document resource. A relative `$id` under two different enclosing bases collides only where both resolve it to the same URI.

---

## 6. Kinds

A source's `kind` ([§3](#3-terminology)) names how its `data` and the `data` of each binding naming the source are read.

**Comparison.** A kind is an exact, opaque, non-empty string. Two kinds are the same exactly when their strings are equal ([§5](#5-document-model)); two different strings are unrelated kinds. A dependency's `kinds` constraint compares against the kind of the binding's source.

**Note.** Case, Unicode normalization, punctuation, and apparent version segments carry no compatibility or ordering semantics. A kind is not an address, even when it resembles a URI (invariant 6).

**Interpretation.** A kind gives source data and binding data their meaning, including that of their presence, absence, type, and members, and how a binding's data combines with its source's. Through that meaning each binding naming the source declares its realization. A kind cannot change any meaning this specification gives the document (invariant 3).

**Note.** A kind can state what binding context its bindings use and what that context means ([§3](#3-terminology)). This specification defines no document field for binding context. It prescribes no representation for binding context and no way to supply, acquire or negotiate it.

What data refers to, and any reading of data as schemas, is the kind's to define. Neither establishes schema positions. A native reference that explicitly selects a value there gives it a separate role ([§7.6](#76-native-references)).

**Kinds across lines (informative).** A kind is as durable across lines of this specification as the parts of the document it relies on are covered by the guarantees for kinds in [§8.1](#81-openbindings-field-specification-version). A kind that relies on nothing outside source and binding data is the most durable.

**Sharing a kind (informative).** Portability extends as far as a kind's meaning is shared. Authors can describe that meaning in writing, qualify public names under a namespace they control, and give an incompatible interpretation a new name. This specification requires neither publication nor registration. The project's candidate definitions (§14) have no special standing here.

A private kind can describe a local command directly:

```json
{
  "openbindings": "0.2.0",
  "operations": {
    "status": {}
  },
  "sources": {
    "cli": {
      "kind": "my-cli.usage@1",
      "data": {"location": "file:///home/user/project/usage.kdl"}
    }
  },
  "bindings": {
    "status.local": {
      "operation": "status",
      "source": "cli",
      "data": {"command": "status"}
    }
  }
}
```

---

## 7. Reference resolution

An operation, source, binding, dependency or example entry with `$ref` supplies an object under [§7.6](#76-native-references). A `$ref` in a schema is a JSON Schema keyword. Both use physical locations. In particular, a schema pointer cannot traverse a native reference to reach an operation's input.

**Schema environments.** Apply the schema rules of [§5.5](#55-schemas) and §§7.1–7.5 separately in each of the following environments. Within those rules "the document" means the physical JSON document for that environment. Its root supplies document-relative coordinates, and only the positions established below contribute schemas.

1. The consumer always has an environment comprising every entry of its `schemas` map and every physically present `input` and `output` of its by-value operation entries.
2. For each operation supplied by reference, use the defining document and position of the **terminal** operation. If that document declares the consumer's document model ([§8.1](#81-openbindings-field-specification-version)) and the operation is a direct member of its root `operations` object, use that document's entire environment as defined in item 1. The declaration and position suffice regardless of the document's conformance.
3. Otherwise, establish an environment for that operation alone. Its `input` and `output` are the only starting positions, at their original locations. This includes standalone operations, entries in ordinary JSON, selections elsewhere in an OBI and selections in a document declaring a different model. Even another operation selected from the same ordinary catalog has its own environment. For example, an operation selected at `#/x-op` in the consumer has its own environment. Its input cannot use `#/schemas/T` to reach a consumer schema outside that operation.

For this inventory a map contributes its members if it is an object, and a by-value operation entry is an object without a `$ref` member. No native hop creates a schema position at the referring entry. All starting positions in the environment participate, used or unused, with their subschemas as defined below. A repeated use of the same environment counts each physical position once. The environment in item 1 or 2 is identified by its defining document. In item 3 it is identified by the defining document and the terminal operation's physical location. Environments never pool identifiers, anchors or schema resources. An operation retains its original bases and dynamic scope. Supplying the operation by reference adds no enclosing schema resource.

**Note.** Suppose `/operations/send/input` holds `{"$ref":"#/schemas/Message"}` and `/schemas/Message` holds `true`. Selecting `/operations/send` from a document declaring `0.2.7+build.5` under this 0.2 line preserves that schema. Without a matching declaration the pointer reaches the same boolean, but it has no schema position in the operation's environment. OBI-12 fails even if the consumer defines its own `Message`.

**OBI positions.** An **OBI position** is a starting position in this environment or a subschema reached from one through the keywords the JSON Schema 2020-12 meta-schema validates as schemas, subject to the `$id` boundary below.

Those keywords are `$defs`, `properties`, `patternProperties`, `dependentSchemas`, `additionalProperties`, `propertyNames`, `items`, `prefixItems`, `contains`, `allOf`, `anyOf`, `oneOf`, `not`, `if`, `then`, `else`, `unevaluatedItems`, `unevaluatedProperties`, and `contentSchema`, with the legacy `definitions` and the schema values of the legacy `dependencies` (JSON Schema Validation, Appendix A). For map- and array-valued keywords, their entries are the subschemas; the map or array itself is not.

OBI positions do not extend into a schema that declares `$id` (has an `$id` member). That schema is itself at an OBI position, but nothing inside it is, its own keywords other than `$id` included. They belong to the resource it declares ([§7.2](#72-the-document-as-embedding)).

The **schemas the document contains** are:

- the schemas at OBI positions;
- every subschema reached through the same keywords from a schema at an OBI position that declares `$id`, entering nested schemas that declare `$id` as well.

No other location contributes a schema. In particular, source and binding `data`, example values, extensions, `const`, `enum` and unknown keywords establish no positions by themselves. A schema reference never adds positions. Wherever this specification uses these terms, a schema at an OBI position, or a schema the document contains, is any JSON object or boolean there. It is such a schema whether or not it is valid against the meta-schemas. Any other value there is not a schema.

### 7.1. Reference forms

The **OBI-defined references** are native references and the schema `$ref` and `$dynamicRef` keywords in the [document resource](#72-the-document-as-embedding). [OBI-11](#10-conformance) fixes the form of these schema references and of each schema `$id` at an OBI position. A same-document schema reference is empty or a fragment alone (RFC 3986 §4.4). A string that is not a well-formed URI-reference fits neither form.

### 7.2. The document as embedding

JSON Schema lets the format that embeds a schema determine its initial base URI (JSON Schema Core §9.1.1). It leaves open how such schemas fit its resource model (JSON Schema Core §4.3.5). This specification settles both:

- **Base URI.** The document is its schemas' embedding document, with a base URI unique to this environment and drawn from nowhere else (RFC 3986 §5.1.4). In the document resource, a same-document reference initially resolves to what [§7.3](#73-same-document-references) says it identifies, with dynamic resolution then following JSON Schema ([§7.4](#74-other-references)).
- **Document resource.** The schemas at OBI positions that declare no `$id` are subschemas of one schema resource, the **document resource**. The plain names those schemas declare with `$anchor` or `$dynamicAnchor` belong to the document resource, though [OBI-14](#10-conformance) excludes `$dynamicAnchor` there. An evaluation that begins at one of those schemas begins in it, making the document resource the outermost in the evaluation's dynamic scope.
- **`$id` resources.** A schema that declares `$id` begins a resource of its own, as does a schema nested in it that declares `$id`. A reference to the URI such an `$id` declares resolves to that schema within the document. The references, anchors, and nested `$id`s within a schema that declares `$id`, including its own keywords other than `$id`, take any form JSON Schema allows. They resolve against its base. A plain name declared only inside a schema that declares `$id` belongs to that schema's resource.
- **Sources.** In the environment of item 1, neither `sources` nor binding `data` establishes a schema resource or base URI. A schema pointer into either reaches no schema in that environment ([OBI-12](#10-conformance)), even if a native reference separately selects an operation there under item 3.

**Note.** An implementation that needs a base URI to evaluate the document's schemas may mint any absolute URI it uses for nothing else, for example a fresh `urn:uuid:` URI. Since no reference can name it, the choice affects neither what any reference identifies nor conformance.

The **schema resources the document contains** are the document resource and each resource begun by a schema the document contains that declares `$id`. A reference **resolves into** a resource that an `$id` begins when its value, resolved against its base URI and without its fragment, equals that `$id` as [OBI-13](#10-conformance) compares `$id`s. It does so only through that `$id`, so a resource whose `$id` OBI-13 leaves out of its comparison is never resolved into.

### 7.3. Same-document references

In the document resource, a same-document reference identifies as follows:

1. **Decoding.** Its fragment is percent-decoded once. A fragment that does not decode to valid UTF-8 identifies nothing.
2. **Empty reference or fragment.** An empty reference or an empty fragment, such as `#`, identifies the root of the embedding document.
3. **JSON Pointer.** A decoded fragment that begins with `/`, such as that of `#/schemas/Task`, is a JSON Pointer evaluated per [RFC 6901](https://www.rfc-editor.org/rfc/rfc6901) §4 from the document root. A valid pointer identifies the location it reaches. One that is not valid, or reaches no location, identifies nothing.
4. **Plain name.** Any other decoded fragment is a plain name. One declared exactly once in the document resource identifies the schema that declares it ([§7.2](#72-the-document-as-embedding)). One declared more than once there, each `$anchor` and each `$dynamicAnchor` that declares it counting once, identifies nothing (JSON Schema Core §8.2.2), as does one declared nowhere in it.

An `$anchor` or `$dynamicAnchor` declares a plain name only when its value is a string matching, as a whole, the grammar of JSON Schema Core §8.2.2. One whose value does not match violates [OBI-10](#10-conformance).

In the document resource, what a same-document reference identifies depends only on the embedding document and the positions established in that environment.

A pointer can reach locations that are not schemas the document contains. In an OBI's own environment such locations include an operation object, a map, a string, an extension's value ([§12](#12-extensions)), a binding's `data`, an example value, and anything in `sources`. A pointer can also reach a schema inside a schema that declares `$id`. It then identifies that schema in the resource it belongs to: references within it resolve against that resource's base, and evaluation through the pointer enters that resource, as for any reference whose target lies in an embedded resource (JSON Schema Core §9.2.1, which advises reaching such a schema through the `$id` instead). [§7.5](#75-notes-and-examples-informative) tabulates cases.

### 7.4. Other references

Beyond [§7.2](#72-the-document-as-embedding) and [§7.3](#73-same-document-references), schema references resolve as JSON Schema 2020-12 defines. Those references are:

- dynamic references;
- references within a schema resource that declares `$id` (its plain names included);
- references to external schemas.

[OBI-13](#10-conformance) compares `$id`s only after the resolution and empty-fragment removal it names, and that resolution removes dot segments. So two spellings stay distinct for that rule when those steps leave them different, even where RFC 3986 §6 normalization would equate them. Examples are a host in another case and a percent-encoded unreserved character. [OBI-12](#10-conformance) uses the same comparison to decide whether a reference resolves into a resource the document contains: a reference spelled otherwise is, for that rule, a reference to an external schema. Whether such spellings name one resource is for JSON Schema to say.

[OBI-12](#10-conformance) requires a reference that resolves into a schema resource the document contains to identify a schema the document contains when its fragment is resolved in that resource as JSON Schema defines: a JSON Pointer from that resource's root, reaching into nested resources as JSON Schema Core §9.2.1 permits, or a plain name declared in that resource. Examples of references that identify none are a JSON Pointer that reaches no schema (JSON Schema Core §9.4.2) and a plain name declared twice in that resource (JSON Schema Core §8.2.2), or nowhere in it. Within a schema resource that declares `$id`, a `$ref`, `$dynamicRef`, or `$id` that is not a well-formed URI-reference has an undefined result ([§5.5](#55-schemas)).

**Note.** Such a result does not make the document non-conformant.

Schema reference cycles are permitted: recursive types (trees, linked lists, ASTs) are legitimate and widespread. A cycle that recurses without consuming any of the instance has an undefined result ([§5.5](#55-schemas); JSON Schema Core §9.4.1). An example is a schema whose only keyword is a `$ref` to itself.

### 7.5. Notes and examples (informative)

The following table summarizes each schema rule within a single environment.

| Rule | Covers | At a schema that declares `$id` |
| ---- | ------ | -------------------------------- |
| OBI-09 | `$schema` in every schema the document contains | Applies inside the resource |
| OBI-10 | Each operation `input`/`output` and `schemas` entry, with its subschemas, against the meta-schemas | Applies inside the resource |
| OBI-11 | `$ref` and `$dynamicRef` in the document resource; `$id` at OBI positions | That schema's `$id` only; its other keywords and contents belong to its resource |
| OBI-12 | Same-document references in the document resource; every reference that resolves into a resource the document contains | Its own references too, where they resolve into a resource the document contains; a pointer may reach into it, but a plain name declared inside it does not count in the document resource |
| OBI-13 | Plain names in the document resource; `$id` in every schema the document contains | Plain names inside it belong to its resource |
| OBI-14 | `$dynamicAnchor` in the document resource | Does not apply inside the resource |

**Same-document references (example).** Given this document:

```json
{
  "openbindings": "0.2.0",
  "operations": {},
  "sources": {
    "api": {
      "kind": "example.openapi@1",
      "data": {
        "openapi": "3.1.0",
        "info": {"title": "Tasks", "version": "1"},
        "components": {"schemas": {"Task": {"type": "object"}}}
      }
    }
  },
  "schemas": {
    "Task": {
      "$anchor": "task",
      "type": "object",
      "properties": {"my type": {"type": "string"}}
    },
    "Tree": {
      "$id": "https://example.com/schemas/tree.json",
      "$anchor": "tree",
      "type": "object",
      "properties": {
        "children": {"type": "array", "items": {"$ref": "#"}}
      }
    }
  }
}
```

each reference below, written in the document resource (as the `$ref` of an operation added to it, `{"output": {"$ref": "…"}}`), has the outcome shown:

| Reference | Read as | Outcome |
| --------- | ------- | ------- |
| `#` or the empty reference | The OBI document itself | Violates OBI-12: the document is not a schema |
| `#/schemas/Task` | A pointer to `Task` | Meets OBI-11 and OBI-12 |
| `#/schemas/Task/properties/my%20type` | A pointer, decoded to `/schemas/Task/properties/my type` | Meets OBI-11 and OBI-12 |
| `#/schemas/Task/properties/my type` | Not a well-formed URI-reference | Violates OBI-11 |
| `#/schemas/Task/properties/my%2520type` | Decoded once, to `/schemas/Task/properties/my%20type`, which reaches nothing | Violates OBI-12 |
| `#%2Fschemas%2FTask` | Decoded to `/schemas/Task`, a pointer | Meets OBI-11 and OBI-12 |
| `#/schemas/Task/type` | A pointer to the string `"object"` | Violates OBI-12: not a schema |
| `#/operations` | A pointer to a map | Violates OBI-12: not a schema |
| `#/schemas/Missing` | A pointer that reaches nothing | Violates OBI-12 |
| `#/schemas/~2` | Not a valid JSON Pointer (`~2` is no escape) | Violates OBI-12 |
| `#/sources/api/data/components/schemas/Task` | A pointer into `sources` | Violates OBI-12: nothing in `sources` is a schema the document contains |
| `#/schemas/Tree` | A pointer landing on `Tree`, which declares `$id` | Meets OBI-11 and OBI-12 (JSON Schema Core §9.2.1 advises against this form for an embedded resource; reference `Tree` through its `$id`) |
| `#/schemas/Tree/properties/children` | A pointer into Tree's resource | Meets OBI-11 and OBI-12: identifies `children` in Tree's resource, as `https://example.com/schemas/tree.json#/properties/children` does (JSON Schema Core §9.2.1 advises that form) |
| `#task` | A plain name declared in the document resource | Meets OBI-11 and OBI-12 |
| `#t%61sk` | Decoded to the plain name `task` | Meets OBI-11 and OBI-12 (though a plain name never needs encoding: its grammar admits only characters a fragment allows) |
| `#tree` | A plain name declared only inside Tree's resource | Violates OBI-12 |
| `#%FF` | A fragment that does not decode to UTF-8 | Violates OBI-12 |
| `tree.json#/properties/children` | A relative reference that is not same-document | Violates OBI-11 |
| `https://example.com/schemas/tree.json#/properties/children` | An absolute URI that resolves into Tree's resource | Meets OBI-11 and OBI-12 |
| `https://example.com/schemas/tree.json#/properties/missing` | An absolute URI that resolves into Tree's resource and reaches nothing | Violates OBI-12 |
| `https://EXAMPLE.com/schemas/tree.json` | A spelling OBI-13's comparison keeps distinct | Meets OBI-11; for OBI-12 a reference to an external schema, and resolves as JSON Schema defines |

The `{"$ref": "#"}` inside `Tree` resolves against Tree's `$id` and names `Tree` itself, which meets OBI-12.

A schema written as a standalone file often recurses with `{"$ref": "#"}` or points into its own `$defs` with `#/$defs/Node`. In the OBI environment shown here, both are read from the OBI root: the first identifies the OBI document and the second nothing, so both violate OBI-12. From the document resource, such a schema's parts are named by their place in the document, as in `#/schemas/List/$defs/Node` where the schema's key is `List`. A schema that declares an absolute `$id` resolves its own references against that `$id`, as it did standalone, with pointers per RFC 6901 §6; a pointer inside it that reaches nothing still violates OBI-12 ([§7.4](#74-other-references)). In this document, `Tree` declares one:

```json
{
  "openbindings": "0.2.0",
  "operations": {
    "getTree": {
      "input": {"type": "object", "maxProperties": 0},
      "output": {"$ref": "https://example.com/schemas/tree.json"}
    }
  },
  "schemas": {
    "Tree": {
      "$id": "https://example.com/schemas/tree.json",
      "type": "object",
      "properties": {
        "children": {"type": "array", "items": {"$ref": "#"}}
      }
    }
  }
}
```

Schemas in `schemas` that declare `$id`s resolve one another's references by those `$id`s, as the embedded resources of a JSON Schema bundle do (JSON Schema Core §9.3.1).

Addressing works in one direction. The document's base URI is drawn from nowhere a reference can name ([§7.2](#72-the-document-as-embedding)). So a schema with its own `$id` cannot address by URI the schemas that belong to the document resource. Any shared schema it references must therefore be reachable through an identified resource. Either the shared schema has its own `$id`, or a pointer or anchor within a resource that has one reaches it. The same holds across documents: `$id` is the portable handle for a schema meant to be referenced from elsewhere. A JSON Schema reference into a document that is not a schema lands in a structure JSON Schema does not recognize. Its result there is undefined (JSON Schema Core §9.4.2). Examples are `https://example.com/openapi.json#/components/schemas/Task`, into an OpenAPI document, and `https://example.com/other.obi.json#/schemas/Task`, into another OBI. An author instead copies such a schema in, translating it as [§5.5](#55-schemas) describes, or references a schema published as a schema document of its own.

Dynamic resolution could cross back into the document resource. A `$dynamicRef` inside an `$id` resource whose initially resolved fragment was created by `$dynamicAnchor` resolves, through the dynamic scope, to the outermost resource in that scope declaring the same name with `$dynamicAnchor` (JSON Schema Core §8.2.3.2). Every evaluation that begins at an operation schema declaring no `$id` begins in the document resource. A `$dynamicAnchor` declared anywhere in the document resource would therefore capture such references in every such evaluation that reaches one, including through a `schemas` entry nothing uses. [OBI-14](#10-conformance) excludes it, so a dynamic extension's `$dynamicAnchor`s sit inside schemas that declare `$id`.

### 7.6. Native references

**Form.** At any of the five entry positions in [§5](#5-document-model), an object with a `$ref` member is a native reference. It has exactly one required field, `$ref`, a string. Its only other fields are optional `x-` extensions of that occurrence ([§12](#12-extensions)). It cannot override fields, add aliases or set a `$context`.

The string is a well-formed URI-reference (RFC 3986 §4.1), either a fragment alone beginning with `#` or an absolute URI ([§3](#3-terminology)). An empty string, a relative path and a network-path reference are excluded. Decode the fragment once by percent-decoding to octets and reading them as UTF-8. Decoding must succeed. A nonempty result must be a JSON Pointer (RFC 6901 §3), so a plain name such as `#task` is excluded. These syntax requirements apply even without the addressed representation ([OBI-15](#10-conformance)).

**Selection.** The default schema resources of [§5.5](#55-schemas) supply no native reference targets. A fragment alone addresses the defining document of this occurrence. An absolute URI addresses the external representation identified by the URI up to but excluding the `#` and fragment, if any. For a fixed assessment use one representation per such address, comparing the addresses as strings ([§5](#5-document-model)) without normalization. The address includes any query. Retrieval locations, schema `$id`s and anchors play no part in native lookup.

An absent or empty fragment selects the root. Otherwise evaluate the decoded pointer from the addressed JSON root per RFC 6901 §4, including token unescaping and array indexing. Pointer tokens need not be OBI names. Traverse only the physical JSON. For example, if `/operations/send` holds `{"$ref":"#/x-send"}`, then `#/operations/send/examples/short` fails there even when `/x-send/examples/short` exists. A pointer to a missing member, or to `-`, `01` or an out-of-range index in an array, selects nothing (OBI-16).

**Chains.** A native reference that violates [OBI-15](#10-conformance) ends that chain at the malformed occurrence. Its target contributes no evidence through that occurrence. Other native reference chains remain independent.

Interpret the selected value in the required entry position. If it is an object containing `$ref`, apply this section again, now from that occurrence's defining document. Otherwise it is the terminal value, checked against the required object definition (OBI-02). Each chain must terminate after finitely many selections. Revisiting the same reference location in the same document along one chain is a cycle, even with differently encoded pointers. Compare locations by the document (the consumer or the exact external address without the fragment) and the sequence of decoded, unescaped pointer tokens. The empty fragment and an omitted fragment name the same root. A fragment-only step keeps the current document. Independent uses of a target are sharing. JSON Schema recursion is governed by [§7.4](#74-other-references).

**Nested positions.** Apply the same rules to the entries of a supplied operation's `examples` map, starting a fresh chain for each. Every reference resolves where it is written. For instance, in the [catalog example](#4-overview-informative) the example reference starts in the catalog.

An explicit selection may reach any JSON value, including one in `data`, an extension, a schema or an example value. Only its use at the referring position acquires this interpretation. There is no implicit search or substitution in the original value. Thus `{"$ref":"#/x-next"}` as an example's `input` is literal JSON. If a source entry points directly at that input, its source chain continues at `#/x-next` in the document containing the input. A `$ref` inside the resulting source's `data` remains subject to its kind.

**Local names (informative).** A binding entry `{"$ref":"https://example.com/binding.json"}` can select the standalone object `{"operation":"send","source":"api"}`. The consumer needs a `send` key in `operations` and an `api` key in `sources`. An alias `send` or a source in the publisher's interface cannot fill either requirement.

---

## 8. Versioning

OBI documents carry two independent version concepts: the specification version the document is written against, and an author-controlled label for the interface itself.

### 8.1. `openbindings` field (specification version)

The `openbindings` field identifies the version of this specification the document declares: a [Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html) string ([OBI-03](#10-conformance)).

**Lines.** A document's members mean what the governing release of its line, the line its declared version names by `major.minor`, says they mean. Where a document declares a prerelease, its members mean instead what that prerelease's text says (below). Until a line's first release, its working draft stands in for that release wherever this text speaks of a release of the line. Only releases and prereleases count as published texts under [§10](#10-conformance). Each line or prerelease is its own document model.

A patch release corrects errors in its line's text and adds no field. It changes no meaning for a document that conforms under both the earlier and the later release; a correction that would is a minor release. A correction can still change which documents conform (invariant 5). A patch release's corrections apply to the whole line, so the patch number a document declares carries no meaning, and the latest release of a line governs every document declaring that line. For instance, `0.2.0` and `0.2.1` are read alike, under any release of the 0.2 line.

From 1.0.0 onward, a document that conforms to one minor would conform to the next if it declared it, and keep its meaning. Pre-1.0 minors may break (release policy, below).

- A prerelease (`0.2.0-rc.1`) is a distinct, potentially incompatible draft outside its line, identified by its full version apart from build metadata.
- A document declaring a prerelease means what that draft's text says.
- Build metadata is permitted and has no OpenBindings semantics: `0.2.0+build.1` denotes the same line as `0.2.0`, and `0.2.0-rc.1+build.1` the same prerelease as `0.2.0-rc.1`.

**Version declaration.** A text **declares a version** exactly when all of these hold:

- it is UTF-8 ([RFC 3629](https://www.rfc-editor.org/rfc/rfc3629)) with no leading byte-order mark;
- it parses under the JSON grammar (RFC 8259 §2) as an object having exactly one member named `openbindings` ([§5](#5-document-model));
- that member's value is a string that is a SemVer version.

That value is the version it declares. A repeated member name elsewhere does not stop a declaration; the declared line's rules govern a text that has one. Any other text declares no version, and violates OBI-01 or OBI-03 ([§10](#10-conformance)).

**Native references.** The consumer's declaration determines which rules govern its entries, however supplied. A target needs no version declaration. For [§7](#7-reference-resolution), two declarations name the same model exactly when both name the same line without a prerelease, or both name the same prerelease as defined above. The **carrier** of a value selected from another document is that value's defining document ([§3](#3-terminology)). Its declaration serves only the test in item 2 of [§7](#7-reference-resolution). Selecting a value neither assesses the carrier as an OBI nor adopts its version.

**Note.** Changing just the carrier's declared line or prerelease can remove the shared schema environment on which a consuming operation relies. A patch number or build metadata change within the same stable line cannot do so. The version requirements for a text with no declaration apply when assessing that text as an OBI.

**Version declaration examples (informative).** What each text below declares, and what follows under the 0.2 line's rules:

| Text | Declared version | Under 0.2's rules |
| ---- | ---------------- | ----------------- |
| `{"openbindings":"0.2.0","operations":{}}` | 0.2.0 | Conforms. |
| `{"openbindings":"0.2.7+build.5","operations":{}}` | 0.2.7+build.5 | Conforms; patch number and build metadata carry no meaning. |
| `{"openbindings":"0.3.0","operations":{}}` | 0.3.0 | Not governed by them: governed by 0.3's text once one is published, otherwise not assessed. |
| `{"openbindings":"0.2.0-rc.1","operations":{}}` | 0.2.0-rc.1 | Not governed by them: governed by that prerelease's text once one is published, otherwise not assessed. |
| `{"openbindings":"0.2.0","description":"\ud800","operations":{}}` | 0.2.0 | Violates OBI-01: the escape denotes an unpaired surrogate. |
| `{"openbindings":"0.2.0","openbindings":"0.3.0","operations":{}}` | None: the member is repeated | Violates OBI-01. |
| `{"operations":{}}` | None | Violates OBI-02 and OBI-03. |

**Release policy.** While pre-1.0, minor versions may include breaking changes, per pre-1.0 SemVer convention. This withdraws 0.1.0's promise that, within the same major version, existing fields neither change meaning nor are removed: under SemVer's rule for major version zero, anything may change at any time ([SemVer 2.0.0](https://semver.org/spec/v2.0.0.html) §4), so 0.2 removes and changes 0.1 fields, and software reads each document by the line it declares (above). Changes to the guarantees for kinds are breaking: kind comparison ([§6](#6-kinds)); data values and presence ([§5](#5-document-model), [§5.3](#53-bindings), [§5.2](#52-sources)); the binding's `source` reference ([§5.3](#53-bindings)); the boundary between kind interpretation and the document's schemas ([§6](#6-kinds), [§7](#7-reference-resolution)); operation value representation ([§5](#5-document-model), invariant 1); and binding realization claims ([§5.3](#53-bindings)). Such changes are recorded as breaking in the changelog, whether or not a particular kind's definition is affected.

A change to how the schema environment of an adopted operation is determined is also breaking if it changes the meaning of an existing declaration. When applying the compatibility guarantee from 1.0 onward, keep the referenced representations fixed, including their version declarations. For comparisons of value evaluation under this section, also hold the Unicode character data fixed ([§5.5](#55-schemas)).

### 8.2. `version` field (interface-version label)

The optional `version` field is the author's label for the described interface. It is an opaque non-empty string, the same label as another exactly when their strings are equal ([§5](#5-document-model)). This specification gives it no other meaning. Authors MAY follow SemVer, dates, or any other convention. Any stronger reading comes from an external catalog, registry, or organizational policy.

**Note.** This specification gives the `version` field no order, compatibility, or identity. The field has no effect on how a reference resolves or on the line or prerelease a document declares.

---

## 9. Security considerations

Processing OBI documents involves parsing potentially untrusted JSON and may involve resolving native references or evaluating schemas. Interpreting source and binding data according to the source's kind can introduce additional risks. Relevant exposures include:

- **URIs as attack vectors.** Native and schema references may identify arbitrary endpoints, network or local. A reference grants no permission to access them. These endpoints include internal or link-local addresses such as `http://169.254.169.254/...` and local files such as `file:///etc/passwd`. Unrestricted dereferencing creates SSRF and exfiltration exposure.
- **Changing declarations.** A change to referenced bytes can change the interface, its claims or its validity without changing the consumer. A signature over the consumer alone covers no external representation. Explicit pointers can expose values that would otherwise be opaque.
- **Unbounded size.** The specification caps neither representation sizes nor the number of hops. Repeated use of one target can amplify work even in the absence of cycles. Untrusted input creates memory and processing-time exhaustion exposure.
- **Regular-expression cost.** Schema `pattern` and `patternProperties` values run on the evaluating tool's regular-expression engine. A backtracking engine can take exponential time on crafted input.
- **Schema `$ref` cycles.** Permitted by [§7](#7-reference-resolution); naive resolvers can exhaust the stack or loop indefinitely.
- **Identifier shadowing.** An `$id` can claim any URI, including a meta-schema's or one another document declares. A tool might register the schema resources of every document it reads in one shared registry. One document can then change how another's references, or its meta-schema lookups, resolve (JSON Schema Core §13).
- **Kind-specific processing.** A kind may interpret data as references or executable material. Risks from that interpretation and appropriate safeguards depend on the kind and execution environment.
- **Data travels with the document.** Source and binding data travel with the representations that carry them, so a credential, private address or internal artifact placed there reaches every reader of that representation.
- **Dependencies are not trust claims.** A matching operation name or kind establishes neither the authenticity nor the authorization of whatever supplies a realization. A realization found that way, and the values it supplies, stay untrusted until other means establish trust in them.
- **Integrity is out of scope.** Authenticity and integrity are established by external means (transport security, content signing, out-of-band attestation) or not at all. [Appendix A](#appendix-a-canonical-serialization-informative) names a deterministic serialization, partial as it notes, that such systems can build on.

Common measures for untrusted documents include the following.

- Check permitted schemes and network ranges after DNS resolution and at each redirect.
- Bound total bytes, traversal and repeated expansion. Distinguish a limit from evidence of a cycle ([§10](#10-conformance)).
- Bound regular-expression costs and recursion through schemas.
- Keep schema environments separate from one another. Isolate the published meta-schemas used for OBI-10 from identifiers declared in documents. Apply the precedence in [§5.5](#55-schemas) only when evaluating values.
- Keep credentials and other secrets out of source and binding data.

---

## 10. Conformance

The rules below govern these texts:

- a text that declares a version of the 0.2 line, or, where this text is a prerelease, one that declares that prerelease;
- a text that declares no version ([§8.1](#81-openbindings-field-specification-version)).

A text declaring another line or prerelease is governed by the text of that line or prerelease where one is published, and is otherwise not assessed by this specification. This applicability test precedes assessment. Being outside the governing model is distinct from an undetermined assessment.

**Validity and evidence.** For fixed representations of the resources its native references address, a governed OBI either meets every rule below (conforms) or violates at least one (does not conform). The same OBI can change validity with different representations. An OBI without external native references can be assessed from its text and the fixed normative materials alone. No acquisition, storage, pinning or bundling method is specified.

An assessment against those inputs has one of three outcomes.

| Outcome | Evidence |
| --- | --- |
| **Valid** | Every applicable requirement is established to hold. |
| **Invalid** | The evidence establishes that at least one requirement fails, even if it does not identify which one. |
| **Undetermined** | No violation is established and evidence is insufficient to establish every requirement. |

Completeness is separate. A partial assessment is invalid whenever the available evidence rules out conformance. For instance, two known conflicting aliases suffice even if a third operation is unavailable. With no operation keys or no source keys, a binding entry cannot meet both OBI-02 and the local lookups of OBI-06 and OBI-07. A dependency entry with no operation keys likewise cannot meet both OBI-02 and OBI-08. The assessment in each case is invalid even if the particular failing rule depends on an unavailable target.

Uses of the same unavailable location must also agree on a possible terminal object. Apply the requirements of the referring positions together. For example, if an operation and a source both point to the same unavailable root, the assessment is invalid. Any terminating chain would supply both uses with the same value. A source requires `kind` and an operation excludes it. An operation and an example, by contrast, could both receive `{}`. Different locations in one representation need not supply the same value.

Assess known declarations, required local maps and shared target positions as above. An assessment need not search hypothetical representations to discover further contradictions. If a further contradiction is proved, it establishes invalidity. A partial assessment that establishes neither validity nor a contradiction remains undetermined.

Established nonexistence of the addressed resource or absence of the selected location in a supplied representation proves a violation. Inability to obtain a representation, a refusal to access it or reaching a processing limit alone proves none. Neither the existence of an entry key nor structural validation of its reference establishes the supplied object's validity. A schema resource needed only for instance evaluation, a kind definition, a provider's availability and the truth of author claims are outside this assessment.

**Scope of the rules.**

- OBI-01 applies separately to the consumer text and each entire external representation addressed along a required native chain. Apply the remaining rules to JSON values only where their texts meet OBI-01. A malformed representation is itself a failure, even for a pointer into an otherwise readable part.
- OBI-02 checks the physical OBI and the objects supplied at its entries. For operations, sources, bindings, dependencies and examples the corresponding by-value definitions in `$defs` are `Operation`, `SourceEntry`, `BindingEntry`, `DependencyEntry` and `OperationExample`, respectively.
- OBI-03 concerns the consumer. OBI-04 through OBI-08 apply to its keys and supplied declarations, including adopted aliases and example keys. OBI-06 through OBI-08 check present values against the consumer's maps. A missing required field in a supplied object violates OBI-02 alone as to that omission.
- OBI-09 through OBI-14 apply independently to each entire schema environment in [§7](#7-reference-resolution). In OBI-10 check the value at every starting position of that environment. A value there that is neither an object nor a boolean violates OBI-10, including in an unselected carrier operation. An invalid unused schema there can invalidate the consumer. Other defects of unselected declarations, such as a carrier's broken binding lookup, do not.
- OBI-15 and OBI-16 cover every native reference encountered in supplying the consumer's entries, including intermediate references and nested examples. No other references in a carrier are followed as native references.

For every text they govern, the rules use the terms the other sections define. Such terms include the version a text declares, a schema at an OBI position, what a same-document reference identifies, and a declared plain name. The meaning those sections give a document's members holds only for a conformant document. Text marked *Note* in a rule, which runs to the rule's end, explains it and adds no requirement.

The prose defines the document model. The schema `openbindings.schema.json` expresses the model's structural part in JSON Schema, and the structural requirements of [§5](#5-document-model) take effect through OBI-02. The schema's `$id` names the release that published it (OBI-02).

The schema checks the closed object form and the fragment or scheme prefix of a native reference. Full URI and pointer syntax (OBI-15), selection and termination (OBI-16) require separate checks. Validating the consumer against the schema alone does not validate referenced targets. The schema also expresses OBI-03 and OBI-04, and the name syntax of the references that OBI-06, OBI-07, and OBI-08 concern. OBI-05 requires a separate check across operations. For OBI-09 it constrains only a `$schema` at the top of an operation `input`, `output` or `schemas` entry checked structurally by OBI-02. It does not interpret source or binding `data`, and the remaining schema checks are separate. A document violating those parts of the rules violates OBI-02 as well. The other rules apply beyond what the schema expresses.

A pattern a rule reads as an ECMA-262 regular expression is read with Unicode semantics (the `u` flag, JSON Schema Core §6.4), as [§5.5](#55-schemas) reads the document's own.

**Note.** The patterns used by the conformance rules do not depend on version-specific Unicode classifications. Checking a schema under OBI-10 does not match its author's patterns against operation values.

Each rule carries an identifier for test suites and errata to cite. A rule is cited under a line ([§8.1](#81-openbindings-field-specification-version)). An identifier means what that line's text says, and another line may number its rules differently. A patch release adds and renumbers no rule.

A conformant OBI document:

- **OBI-01**: Is valid UTF-8 ([RFC 3629](https://www.rfc-editor.org/rfc/rfc3629)) encoded JSON per [RFC 8259](https://www.rfc-editor.org/rfc/rfc8259), with no leading byte-order mark, no member name or string value holding an escape that denotes an unpaired surrogate (RFC 8259 §8.2), and no object holding two members whose names are equal ([§5](#5-document-model)). *Note:* parsers differ on all three, so the same bytes could yield different values, or none. In `"\ud800"` the escape denotes a code point UTF-8 cannot encode (RFC 3629 §3), so excluding it applies the UTF-8 requirement to escaped text too. A surrogate pair such as `"\ud83d\ude00"` denotes one character, and noncharacters such as U+FFFF are read alike by parsers; both are permitted. The exclusions follow RFC 8259 §8.1, which forbids adding a byte-order mark, and interoperable-JSON practice ([RFC 7493](https://www.rfc-editor.org/rfc/rfc7493) §2.1, §2.3).
- **OBI-02**: Is valid against the derived JSON Schema published with this text (`openbindings.schema.json`, `$id` `https://openbindings.com/schema/openbindings-0.2.0.json`), its `pattern` values read as ECMA-262 regular expressions. Each native reference also satisfies its `NativeReference` definition, and each terminal value satisfies the by-value definition for the referring entry. Where the schema and the prose disagree, the schema governs this rule until a patch release corrects the erratum. Each release publishes its schema under an `$id` naming that release, and `https://openbindings.com/schema/openbindings-0.2.json` serves the latest release of the line's.
- **OBI-03**: Has an `openbindings` field whose value is a valid [Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html) string.
- **OBI-04**: Has every map key this specification defines (operation, source, binding, dependency, schema, and example keys) and every entry of an operation's `aliases` array a nonempty string. Property names inside JSON Schema objects are schema content, not map keys, and are unconstrained by this rule.
- **OBI-05**: Has no operation identifier (key or alias) that identifies more than one operation in the consumer.
- **OBI-06**: Has every `bindings[*].operation` value present as a key in the document's `operations` map.
- **OBI-07**: Has every `bindings[*].source` value present as a key in the document's `sources` map; an absent `sources` holds no key.
- **OBI-08**: Has every `dependencies[*].operation` value present as a key in the document's `operations` map.
- **OBI-09**: Has every `$schema` keyword in a schema the document contains ([§7](#7-reference-resolution)) equal to `https://json-schema.org/draft/2020-12/schema` or `https://json-schema.org/draft/2020-12/schema#`.
- **OBI-10**: Has every operation `input` and `output` and every entry in `schemas` valid against the JSON Schema 2020-12 meta-schemas, which validate its subschemas in turn ([§5.5](#55-schemas)). The meta-schemas are the dialect meta-schema `https://json-schema.org/draft/2020-12/schema` and the vocabulary meta-schemas it references, as published with [JSON Schema Core](#131-normative-references). They apply with `format` as an annotation, JSON Schema's default (JSON Schema Validation §7.2.1). They also apply with their `pattern` values read as ECMA-262 regular expressions, the regular-expression dialect JSON Schema names (JSON Schema Core §6.4).
- **OBI-11**: Has every schema `$ref` and `$dynamicRef` in the document resource ([§7.2](#72-the-document-as-embedding)) an absolute URI ([§3](#3-terminology)) or a same-document reference, and every schema `$id` at an OBI position an absolute URI (the meta-schemas OBI-10 applies further exclude a non-empty fragment from `$id`). All of them are also well-formed URI-references per [RFC 3986](https://www.rfc-editor.org/rfc/rfc3986) §4.1 ([§7.1](#71-reference-forms)).
- **OBI-12**: Has every same-document schema `$ref` and `$dynamicRef` in the document resource identifying a schema the document contains ([§7.3](#73-same-document-references)). Has every `$ref` and `$dynamicRef`, in any schema the document contains, that resolves into a schema resource the document contains ([§7.2](#72-the-document-as-embedding)) identify a schema the document contains when its fragment is resolved in that resource as JSON Schema defines ([§7.4](#74-other-references)). For `$dynamicRef` the resolution is its initial one, before any dynamic-scope replacement. A reference within a schema resource whose `$id` OBI-13 leaves out of its comparison has no compared base, and this rule's second sentence does not assess it.
- **OBI-13**: Has no plain name ([§7.3](#73-same-document-references)) declared more than once in the document resource, and no `$id` declared by two schemas the document contains. In counting a plain name's declarations, each `$anchor` and each `$dynamicAnchor` that declares it counts once (JSON Schema Core §8.2.2). An `$id` is compared only when it is a well-formed URI-reference and at least one of these holds:
  - it is an absolute URI;
  - it is a relative reference, and the resolved `$id` of the nearest enclosing schema that declares one is itself compared.

  Every other `$id` is left out of the comparison ([§7.4](#74-other-references)). For that comparison, each compared `$id` is:

  1. resolved to an absolute URI per RFC 3986 §5.2 (which removes dot segments);
  2. stripped of any empty fragment;
  3. compared as a string ([§5](#5-document-model)).

  *Note:* the plain-name clause reaches only the document resource. Inside a schema that declares `$id`, anchors follow JSON Schema ([§7.2](#72-the-document-as-embedding)); a plain name declared twice there identifies nothing in that resource, which [OBI-12](#10-conformance) catches when a reference uses it.
- **OBI-14**: Has no schema that belongs to the document resource with a `$dynamicAnchor` member ([§7.2](#72-the-document-as-embedding)). *Note:* the document resource is outermost in the dynamic scope of every evaluation that begins at an operation schema declaring no `$id`, so such an anchor would capture `$dynamicRef`s throughout the document, whether or not anything uses the schema that declares it ([§7.5](#75-notes-and-examples-informative)). A `$dynamicAnchor` belongs inside a schema that declares `$id`.
- **OBI-15**: Has every native reference in the closed object form of [§7.6](#76-native-references), with a string `$ref` that is a fragment alone or an absolute URI and whose fragment, if present, decodes to an empty string or a JSON Pointer as specified there.
- **OBI-16**: Has every well-formed native reference select an existing JSON value and every native reference chain terminate after finitely many selections ([§7.6](#76-native-references)).

**Note.** No rule depends on evaluating a value against the document's schemas.

---

## 11. IANA considerations

This specification defines the registration details for the OpenBindings JSON media type. The IANA registries are authoritative for current registration status.

Per [RFC 6838](https://www.rfc-editor.org/rfc/rfc6838), under the vendor tree:

- **Type name:** application
- **Subtype name:** vnd.openbindings+json
- **Required parameters:** none
- **Optional parameters:** none
- **Encoding considerations:** binary, as for `application/json` ([RFC 8259](https://www.rfc-editor.org/rfc/rfc8259)); OBI documents are UTF-8 encoded JSON ([OBI-01](#10-conformance))
- **Security considerations:** see [§9. Security considerations](#9-security-considerations)
- **Interoperability considerations:** see [§10. Conformance](#10-conformance)
- **Published specification:** this specification
- **Applications that use this media type:** tools that produce or consume OpenBindings documents
- **Fragment identifier considerations:** JSON Pointer per [RFC 6901](https://www.rfc-editor.org/rfc/rfc6901), or a plain name declared by `$anchor` in the document resource ([§7.3](#73-same-document-references); JSON Schema Core §8.2.2). Such a fragment identifies a location in the representation. Native references use only the root or JSON Pointer form ([§7.6](#76-native-references)). The document resource itself has no portable, externally nameable base, so its schemas cannot be addressed from outside the document as schema resources ([§7.2](#72-the-document-as-embedding)). `+json` defines no fragment syntax, so under [RFC 6839](https://www.rfc-editor.org/rfc/rfc6839) §3.1 this type's own definition applies, as `application/schema+json`'s does for the same reason (JSON Schema Core §5): the document embeds JSON Schema, whose same-document references use these fragments
- **Additional information:** deprecated alias names, magic numbers, file extensions, and Macintosh file type codes: none
- **Person and email address to contact for further information:** the OpenBindings maintainers, hello@openbindings.com; see also [github.com/openbindings](https://github.com/openbindings)
- **Intended usage:** COMMON
- **Restrictions on usage:** none
- **Author:** the OpenBindings maintainers
- **Change controller:** openbindings project

---

## 12. Extensions

A field ([§3](#3-terminology)) whose name begins with `x-` is an **extension**. OBI documents MAY include extensions in any OBI-defined object. An extension grants no power to change the meaning of a declaration. Its own meaning, if any, is defined outside this specification. Extensions on a native reference belong only to that occurrence and never merge with the supplied object. A native pointer may explicitly select a value in an extension ([§7.6](#76-native-references)). Removing or changing that value can break the reference or change the supplied declaration. Unprefixed field names are reserved ([§5](#5-document-model), [OBI-02](#10-conformance)) so this specification can add fields without colliding with a document's own data.

Keys inside the document's maps (`operations`, `sources`, `bindings`, `dependencies`, `schemas`, and an operation's `examples`) are entry names, not fields. An `x-`-prefixed key there names an ordinary entry, subject to OBI-04 like any other key. In `operations` such a key enters the identifier namespace (OBI-05).

---

## 13. References

### 13.1. Normative references

- **[BCP 14]** Best Current Practice 14: S. Bradner, "Key words for use in RFCs to Indicate Requirement Levels," RFC 2119, March 1997; and B. Leiba, "Ambiguity of Uppercase vs Lowercase in RFC 2119 Key Words," RFC 8174, May 2017. <https://www.rfc-editor.org/info/bcp14>
- **[RFC 8259]** T. Bray, Ed., "The JavaScript Object Notation (JSON) Data Interchange Format," RFC 8259, December 2017. <https://www.rfc-editor.org/rfc/rfc8259>
- **[RFC 3629]** F. Yergeau, "UTF-8, a transformation format of ISO 10646," STD 63, RFC 3629, November 2003. <https://www.rfc-editor.org/rfc/rfc3629>
- **[RFC 3986]** T. Berners-Lee, R. Fielding, L. Masinter, "Uniform Resource Identifier (URI): Generic Syntax," RFC 3986, January 2005. <https://www.rfc-editor.org/rfc/rfc3986>
- **[RFC 6838]** N. Freed, J. Klensin, T. Hansen, "Media Type Specifications and Registration Procedures," RFC 6838, January 2013. <https://www.rfc-editor.org/rfc/rfc6838>
- **[RFC 6901]** P. Bryan, Ed., K. Zyp, M. Nottingham, Ed., "JavaScript Object Notation (JSON) Pointer," RFC 6901, April 2013. <https://www.rfc-editor.org/rfc/rfc6901>
- **[SemVer 2.0.0]** Tom Preston-Werner, "Semantic Versioning 2.0.0." <https://semver.org/spec/v2.0.0.html>
- **[JSON Schema Core]** A. Wright, H. Andrews, B. Hutton, G. Dennis, "JSON Schema: A Media Type for Describing JSON Documents," draft-bhutton-json-schema-01 (Draft 2020-12), June 2022, including its meta-schemas. <https://json-schema.org/draft/2020-12/json-schema-core>
- **[JSON Schema Validation]** A. Wright, H. Andrews, B. Hutton, "JSON Schema Validation: A Vocabulary for Structural Validation of JSON," draft-bhutton-json-schema-validation-01 (Draft 2020-12), June 2022. <https://json-schema.org/draft/2020-12/json-schema-validation>
- **[ECMA-262]** Ecma International, "ECMAScript 2020 Language Specification," ECMA-262, 11th edition, June 2020, for its regular-expression grammar and semantics, the edition JSON Schema 2020-12 cites. <https://262.ecma-international.org/11.0/>

### 13.2. Informative references

- **[RFC 7493]** T. Bray, Ed., "The I-JSON Message Format," RFC 7493, March 2015. <https://www.rfc-editor.org/rfc/rfc7493>. Cited by [OBI-01](#10-conformance) and [Appendix A](#appendix-a-canonical-serialization-informative).
- **[RFC 8785]** A. Rundgren, B. Jordan, S. Erdtman, "JSON Canonicalization Scheme (JCS)," RFC 8785, June 2020. <https://www.rfc-editor.org/rfc/rfc8785>. Cited by [Appendix A](#appendix-a-canonical-serialization-informative).
- **[RFC 6839]** T. Hansen, A. Melnikov, "Additional Media Type Structured Syntax Suffixes," RFC 6839, January 2013. <https://www.rfc-editor.org/rfc/rfc6839>. Cited by [§11](#11-iana-considerations).

---

## 14. See also (informative)

- `openbindings.schema.json`: derived JSON Schema for structural document validity.
- The openbindings project's published interfaces containing sets of operations for adoption, available at [openbindings.com/interfaces](https://openbindings.com/interfaces).
- `binding-specs/`: candidate kind definitions this project is drafting, with authoring guidance ([§6](#6-kinds)).
- `conformance/`: test corpus keyed to rule identifiers and sections.
- `examples/`: example OBI documents; like this text's examples, their kinds (`example.*`) and the shapes of their `data` are illustrative.
- `CHANGELOG.md`: version history and diffs between specification versions.
- `EDITORS.md`: current editor roster.
- `GOVERNANCE.md`: project governance and decision-making.
- `SECURITY.md`: vulnerability reporting and security contact.

---

## Appendix A. Canonical serialization (informative)

Some applications need a stable byte representation of an OBI document: content addressing, integrity attestation, digital signing, cache keys, prompt-cache stability.

Take an OBI whose parsed JSON value satisfies the input requirements of [RFC 8785 (JSON Canonicalization Scheme)](https://www.rfc-editor.org/rfc/rfc8785). Its JCS serialization provides deterministic bytes for the carried JSON value. The serialization carries that value exactly when every number's exact decimal value survives JCS's binary64 rendering (below). The facility is **partial**. RFC 8785 constrains its input to the I-JSON subset ([RFC 7493](https://www.rfc-editor.org/rfc/rfc7493): numbers representable in IEEE 754 binary64, strings free of surrogates and noncharacters). OBI-01 excludes unpaired surrogates, but this specification bounds neither numbers nor noncharacters, so a conformant OBI may have no JCS serialization.

The facility is JCS over the value exactly as carried. Rounding, coercing, repairing, or otherwise changing a value to manufacture compatible input yields the serialization of some other value. RFC 8785 rejects incompatible input. JCS also serializes each number from its binary64 value. So a number whose exact decimal value differs from the shortest rendering of that value is not carried exactly. For example, `1000000000000000128` is serialized as `1000000000000000100`. Under this specification's reading of numbers ([§5](#5-document-model)), such an OBI has no JCS serialization that carries its value exactly. Yet RFC 8785 itself does not reject it.

Canonical serialization is syntactic: JCS sorts object member names and preserves array order, and performs no semantic normalization. Two OBIs that mean the same thing can have different canonical bytes, and equal bytes establish equal carried JSON data. Naming a serialization defines no integrity system ([§9](#9-security-considerations)). Digest algorithms, signed-document formats, carrier fields, and trust policy belong to downstream specifications. JCS covers only the JSON value carried in the OBI itself, never fetched external resources.
