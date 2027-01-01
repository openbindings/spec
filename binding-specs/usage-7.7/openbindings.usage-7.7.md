# `openbindings.usage-7.7` kind

**Status: unpublished candidate.** This document defines the candidate kind
`openbindings.usage-7.7@1`. The project has not published it under the
[binding-specification lifecycle](../README.md#publication-lifecycle), so it changes in
place ([PB-03](../PROJECT-POLICY.md#pb-03-published-meaning-and-revisions)), and the
identifier names nothing an implementation may claim. Until publication, implementations
use private kind strings of their own, so a stored document cannot change meaning when
this text does. Readers new to the kind can start at the overview (§4).

Usage is a specification by its own authors at [usage.jdx.dev](https://usage.jdx.dev). This
document is the OpenBindings project's, and the authors of Usage have no part in it. Where a
rule rests on what Usage says, it cites the page.

## 1. Status and identifier

**US77-001 [convention]** A source of this kind carries a Usage file, which describes the
commands, options and arguments of one command-line tool. A binding naming it identifies one of
those commands. This document gives their data meaning (OpenBindings §6).

**US77-002 [convention]** The candidate identifier is `openbindings.usage-7.7@1`, spelled as
[PB-01](../PROJECT-POLICY.md#pb-01-exact-project-identifiers) prescribes. The kind covers the
Usage 7.7 line alone, read at the edition in §3. A file that asks for a later edition is outside
it (US77-010).

## 2. Conventions

**US77-003 [convention]** Every requirement stands in a rule: the text from a rule identifier to
the next identifier or heading. Each rule carries one of six provenance labels; §15 lists them in
order:

| Label | Meaning |
| --- | --- |
| `[incorporated]` | The cited source states the rule. |
| `[pin]` | An incorporated authority governs the matter but leaves this point ambiguous or open, and this document decides, naming the losing reading where it is not obvious. |
| `[convention]` | The matter is this document's own construct (source, binding or context data, outcomes, precedence), which no incorporated authority governs, and this document decides. |
| `[configuration point]` | The rule says where the caller can supply a choice and when it applies. |
| `[exclusion]` | Outside the accepted domain, with the reason ([PB-02](../PROJECT-POLICY.md#pb-02-publication-completeness)). |
| `[limit]` | Admitted, with what is not covered. |

The status line, the overview (§4), §13 and §14 add no requirement, and neither do the reasons,
evidence and examples a rule gives. The corpus in
[`conformance/`](conformance/README.md) is informative: where it and this text differ, the text
governs.

**US77-004 [convention]** These terms are used throughout:

- **The file**: the Usage file a source carries. **The command**: the one a binding names.
- **Flag**, **argument**: Usage's own words for an option such as `--format` and for a
  positional value.
- **The tool**: the program the file describes.
- **Words**: what the tool receives after its own name, each a separate text.
- **Run**: the tool takes its words, its standard input and its surroundings, acts, and ends.
  Starting a process is one way to make a run. A tool that hands all of this to its own entry
  point makes one too. These rules say what the tool receives and what it gives back, and every
  way that keeps to them is allowed.
- **Started**: a run has started once the tool may have seen any part of what it is given.
- **Caller**: the party requesting this invocation and receiving its outcome.
- **Host**: the environment that performs an implementation's external effects and holds its policy,
  such as limits, which programs may run and where they are found. Here, it makes the runs.
- **Invocation**: one act on a binding, ending in exactly one outcome (§7).
- **Context**: binding context (OpenBindings §3), supplied for this invocation apart from
  operation input. §11 defines the members this kind reads.
- **Native input**: the value the words and the standard input are formed from (§8.1).
- **Refused**: the invocation completes unsuccessfully and the run did not start.
- **Context required**: the run did not start, and the outcome describes context with which a
  later invocation can proceed.
- **Cancelled**: the caller stopped the invocation before its outcome was known.
- **An answer**: a run whose exit status the binding counts as one (§10.3).
- **Not valid**: said of source or binding data, or of a file, that §5 or §6.1 does not allow.
  **Unusable**: said of a binding that does not fit the file, or that depends on a word the
  edition does not have. **Excluded**: said of what §12 leaves out. **Cannot be sent**: said of
  a condition of one invocation's input or context. Every invocation depending on any of them is
  refused.

**US77-005 [convention]** An implementation that acts on bindings conforms when every invocation
it does not refuse gives the tool the words, the standard input and the surroundings, and ends in
the values and outcome, that this document states. Refusing is always allowed, for any reason of
the implementation's own, but only before the run has started. This document says what acting on a
binding means, never what must be supported.

A tool that is its own implementation, a simulator or an inspector reads the same rules, for which
words a binding and an input value describe, and which values and outcome a run gives.

## 3. Authorities

**US77-006 [convention]** This kind incorporates these authorities, each at the edition named
here. A page name such as `argv.md` or `reference/arg.md` names a page of the Usage
specification, and a heading after it names that heading of the page.

| Authority | Edition | Governs |
| --- | --- | --- |
| OpenBindings | [0.2.0](../../openbindings.md) | The document model |
| Usage | 7.7.0: the pages under [`docs/spec`](https://github.com/jdx/usage/tree/2e743664aec23f6a2032d266a1d4fcc861e9b818/docs/spec) and the test corpus in [`corpus`](https://github.com/jdx/usage/tree/2e743664aec23f6a2032d266a1d4fcc861e9b818/corpus) of `github.com/jdx/usage` at tag v7.7.0, commit `2e743664aec23f6a2032d266a1d4fcc861e9b818` | The file, and how a command line is read against it |
| KDL | [2.0.0](https://github.com/kdl-org/kdl/blob/2.0.0/SPEC.md) | The syntax of the file (US77-010) |
| JSON | [RFC 8259](https://www.rfc-editor.org/rfc/rfc8259) | JSON on standard input and output |
| JSON Schema | Draft 2020-12, [Core](https://json-schema.org/draft/2020-12/json-schema-core.html) and [Validation](https://json-schema.org/draft/2020-12/json-schema-validation.html) | The schemas of §5.1 and §6.1 |
| Expression rules | The [OpenAPI 3.1 kind document](../openapi-3.1/openbindings.openapi-3.1.md) at commit `622afc971d72` of this repository, whose bytes have SHA-256 `d76922487b0a368d3929ab58c1effe41e0d57f56584eca860a1a4de25509cb04` | Only the rules US77-055 names |
| JSONata | As that document pins it: jsonata-js at tag v2.2.2, commit `6c7e95fdbf4405a1e741852a7cd8cd985b4305bb` | String `input`, `output` and `failure` |

**US77-007 [pin]** Where the Usage pages and Usage's own library or code generators differ, the
pages decide. `argv.md` calls its grammar normative and the test corpus "the executable form of
this page". The library and the generators are evidence of practice.

**US77-008 [convention]** Apply OpenBindings first, then the Usage pages. This document governs
where those are silent or ambiguous. Where two of the pages differ, the rule meeting the
difference names its choice.

## 4. Overview (informative)

A binding names one command of the source's Usage file. The input value becomes a native input,
`{flags, args, stdin}`, from which the kind forms the words and the standard input of one run of
the tool. What the tool prints becomes output values, and its exit status decides the outcome.
This OBI binds `checkDocument` to a command of an embedded file:

```json
{
  "openbindings": "0.2.0",
  "operations": {
    "checkDocument": {
      "input": {
        "type": "object",
        "properties": {"document": {"type": "string"}},
        "required": ["document"]
      },
      "output": {"type": "object"}
    }
  },
  "sources": {
    "papers": {
      "kind": "openbindings.usage-7.7@1",
      "data": {
        "document": "name \"Papers\"\nbin \"papers\"\ncmd \"check\" {\n  arg \"<file>...\"\n  flag \"-F --format <format>\"\n  output \"text\" default=#true\n  output \"json\" framing=\"json\"\n  select \"--format\"\n  exit_code 1 \"a document has a mistake\"\n  exit_code 2 \"a failure\"\n}\n"
      }
    }
  },
  "bindings": {
    "checkDocument.papers": {
      "operation": "checkDocument",
      "source": "papers",
      "data": {
        "command": "check",
        "format": "json",
        "input": {"args": {"file": {"const": ["-"]}}, "stdin": "document"},
        "failure": [1]
      }
    }
  }
}
```

The file, written out:

```kdl
name "Papers"
bin "papers"
cmd "check" {
  arg "<file>..."
  flag "-F --format <format>"
  output "text" default=#true
  output "json" framing="json"
  select "--format"
  exit_code 1 "a document has a mistake"
  exit_code 2 "a failure"
}
```

The example writes the candidate identifier; stored documents carry a private kind string
(Status). An invocation with the input `{"document": "Dear reader"}` gives the tool `papers` the
words `check`, `--format`, `json`, `-` and the text `Dear reader` on standard input. Exit status
0 is always an answer. Status 1 is one because the binding lists it. For both, the output value
is the JSON document the tool printed. Status 2 completes with `openbindings.usage.status`, even
if the tool printed JSON.

A command can also give several values while it runs. This binding data reads one JSON text per
line:

```json
{"command": "watch", "stdoutFraming": "jsonl"}
```

If the tool prints `{"n":1}`, a second later `{"n":2}`, and ends with status 1, the caller gets
the first value, a second later the other, and then `openbindings.usage.status`. Values already
given stand (US77-033).

For a first binding: `command` is the path of command names with single spaces. Give `input` as a
map unless the input value already is the native input. A number needs an expression, since every
word is text: `$string(limit)`. Give `format` only to choose an output that the file declares, and
`stdoutFraming` only when the file declares none. Add `failure` when a status other than 0 is an
answer, as for a search that finds nothing.

## 5. Source data

### 5.1 Form

**US77-009 [convention]** Source data is an object holding `document`, a string with the text of
the file. Members whose names begin with `x-` carry no meaning (compare OpenBindings §12). Absent
data, other values and any other member are not valid. An address in `location` is excluded
(US77-090).

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {"document": {"type": "string"}},
  "required": ["document"],
  "patternProperties": {"^x-": true},
  "additionalProperties": false
}
```

### 5.2 Checks on the whole file

**US77-010 [pin]** These checks, and the rows of US77-011 that reach the whole file, refuse every
invocation of a source. Nothing else does. A file that fails *Form*, *Edition* or *Program* is not
valid. One that fails *One file* is excluded:

| Check | Passes when | Why it reaches every command |
| --- | --- | --- |
| Form | `document` is one KDL 2 document, the syntax the Usage pages are written in | Without it there is nothing to read |
| Edition | `min_usage_version` is absent, or is a version no higher than 7.7.0. A version is whole numbers with dots between them, compared part by part with missing parts as 0 | It is the author's statement about the whole file |
| One file | There is no `include` | The other file "will be merged and override existing values" (`reference/index.md`), so it can change any command |
| Program | `bin` is present, is not empty, and holds no `/` or `\` | It names what every invocation runs |

`reference/index.md` calls `min_usage_version` "the minimum version of usage this CLI supports".
It names no part of the file, so nothing narrower can be refused. A file for an older edition is
read by the 7.7.0 rules. A script that holds its Usage text in comments is not a KDL document, so
it fails *Form*; the text inside the comments, taken out, can pass.

### 5.3 Words the edition does not have

**US77-011 [pin]** A node or property that Usage 7.7.0 does not have, or does not allow where it
stands, can change what a command line means. So can one with a value that the pages do not allow for
it, such as `framing="ndjson"`, `double_dash="last"` or the text `"yes"` for `count`. It has an
owner, and refuses only what it can affect. What US77-010 checks stays with that rule. For the rest,
the innermost row that fits decides:

| Where it is | What is refused |
| --- | --- |
| In a `flag`, the `arg` inside it included | A binding to the command that declares the flag and, if the flag is `global`, to every command below, is unusable. Otherwise a call of a command below that gives the flag cannot be sent |
| In an `arg` of a command | A binding to that command is unusable |
| In an `output` | A binding that reads that output is unusable |
| Anywhere else in a `cmd` | A binding to that command, or to a command below it, is unusable |
| In `config` | Nothing by itself. It counts as a setting for every flag in US77-024, US77-047 and US77-049, because it may be one |
| Anywhere else at the top level | Every binding to the source is unusable, since nothing says what the word reaches |
| In a node that US77-092 lists, such as `choices`, `complete`, `example` or `view`, in the value of a property that it lists, such as `effect`, or in an `exit_code` | Nothing |

A word in a `flagset` counts as if it stood in each command that uses the set.

The losing reading ignores every word and value it does not know. In Usage such a word can change
how the *other* words of a command line are read, and a file need not say which edition it was
written for.

**US77-012 [pin]** A node that states one fact, such as `bin`, `multicall`, `select`, `overrides`
or `default`, can stand twice in one place, or beside a property of the same name, and so can two
outputs of one name. The Usage pages do not say what they mean together. They refuse what an
unknown word in that place would refuse (US77-011). For a repeated output, that is its whole
command, or the whole file at the top level. Of two equal properties of one node the last counts,
by KDL's own rule, except where Usage refuses them.

### 5.4 Nothing in the file is run or opened

**US77-013 [convention]** Commands written in the file (`mount run`, `choices run`, `complete run`
and the like) are no part of what a binding means. Neither reading a source under this kind nor an
invocation runs one. Nothing an invocation does depends on another file: not on one that `include`
names (US77-010), and not on one that `schema file=` names, whose content this kind does not use.

## 6. Binding data and the command

### 6.1 Members

**US77-014 [convention]** Binding data is an object with these members, all optional, and no
others. Members whose names begin with `x-` carry no meaning. Absent data is an empty object. Any
other value, any other member, and a member not in the form of this table are not valid:

| Member | Value | Meaning |
| --- | --- | --- |
| `command` | Command names from the top down, separated by single spaces, or an array of them | The command (US77-015) |
| `format` | A string | The declared output to read (§6.3) |
| `stdinFraming` | `"text"` or `"json"` | How `stdin` is written (US77-066) |
| `stdoutFraming` | `"text"`, `"json"` or `"jsonl"` | How standard output is read when the file declares no output (US77-026) |
| `input` | A map, or a JSONata expression | The native input (§8.1) |
| `output` | A JSONata expression | The output value for exit status 0 (US77-052) |
| `failure` | An array of whole numbers from 1 up, or a JSONata expression | Which other exit statuses are answers (US77-053) |

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "command": {
      "oneOf": [
        {"type": "string", "pattern": "^[^ ]+( [^ ]+)*$"},
        {"type": "array", "items": {"type": "string"}, "minItems": 1}
      ]
    },
    "format": {"type": "string"},
    "stdinFraming": {"enum": ["text", "json"]},
    "stdoutFraming": {"enum": ["text", "json", "jsonl"]},
    "input": {
      "oneOf": [
        {"type": "string"},
        {
          "type": "object",
          "properties": {
            "flags": {"type": "object", "additionalProperties": {"$ref": "#/$defs/place"}},
            "args": {"type": "object", "additionalProperties": {"$ref": "#/$defs/place"}},
            "stdin": {"$ref": "#/$defs/place"}
          },
          "additionalProperties": false
        }
      ]
    },
    "output": {"type": "string"},
    "failure": {
      "oneOf": [
        {"type": "string"},
        {"type": "array", "items": {"type": "integer", "minimum": 1}}
      ]
    }
  },
  "patternProperties": {"^x-": true},
  "additionalProperties": false,
  "$defs": {
    "place": {
      "oneOf": [
        {"type": "string"},
        {
          "type": "object",
          "properties": {"const": true},
          "required": ["const"],
          "additionalProperties": false
        }
      ]
    }
  }
}
```

A string that is not a JSONata expression is not valid either. `"stdinFraming": "jsonl"` and an
object for `output` fail this schema, and are excluded by name (US77-090).

### 6.2 The command

**US77-015 [convention]** `command` names the command by the names from the top down, as in
`config add`. The array `["config", "add"]` means the same, and is the way to name a command whose
own name holds a space. Absent, `command` means the tool's top-level command. In `command` an alias
does not name a command. In the words of a call it does (US77-061).

**US77-016 [convention]** A binding is unusable when its command is not in the file, or is
declared twice at the same level.

**US77-017 [incorporated]** A command that declares `subcommand_required` cannot be called
without one of its own ("subcommand is not optional", `reference/cmd.md`), so a binding that names
it is unusable.

**US77-018 [incorporated]** `bin` is "the name of the binary" (`reference/index.md`). It names the
tool, and does not say which file on a computer that is (US77-083).

### 6.3 The output that is read

**US77-019 [incorporated]** A file can declare the *outputs* of a command. Declarations at the
top level apply to every command. A command refines an output it inherits by declaring its name
again, and removes one with `hide` (`reference/output.md`, Inheritance). `select` at the top level
applies to every command in the same way.

**US77-020 [pin]** The outputs and the `select` of the commands on the way down to the command count
too, and the nearest declaration of a name replaces the others. The page speaks of the top level
alone. Usage's library keeps the ones on the way, and the losing reading would drop what a command
declares for the commands below it.

**US77-021 [convention]** If the command has outputs, an invocation reads exactly one of them: the
one `format` names or, without `format`, the default one. If `format` names no output of the
command, or is absent where there is no default, the binding is unusable. This kind does not
guess.

**US77-022 [pin]** The default output is the one marked `default`. A command's only output counts
as its default when no flag selects it. "At most one effective output may be the default"
(`reference/output.md`), so if more than one of the command's outputs is marked, none of them is
the default.

`reference/index.md` shows a sole output, `output "json" framing="json"` and no more, and does not
say what it means. The losing reading, that it is no default, would refuse a tool that always
prints JSON.

**US77-023 [pin]** When `format` names an output, the first line that applies says how it is asked
for:

1. The output has a `select` of its own: that flag is given `true`.
2. The command has a `select`: that flag is given the output's name.
3. The output is the default: nothing is sent.
4. Otherwise the file does not say how to ask for it, and the binding is unusable.

A `select` counts only if it names a flag of the command itself or a `global` flag above it. Usage's
library takes a spelling, with or without its dashes, or the label of US77-040 for that. If the
flag of line 1 takes a value, or the flag of line 2 takes none, the binding is unusable. The two
uses of `select` are Usage's (`reference/output.md`, Selecting an output). The rest is not on the
page.

**US77-024 [convention]** Nothing else may choose the output. A value for a selecting flag in the
native input cannot be sent, whatever the value. The file may also give a selecting flag another
way to be set, such as an environment variable, or a default other than the name of the output
that is read (US77-047, line 3). The invocation then sets that flag itself: a flag that takes a
value gets the output's name, and a flag that selects another output gets `false`. If US77-047
refuses that `false`, the binding is unusable.

**US77-025 [incorporated]** The `framing` of the output says how it is read: `text`, `json` or
`jsonl`, and `text` when it is absent (`reference/output.md`).

**US77-026 [convention]** If the command has no outputs, the binding's `stdoutFraming` says
how standard output is read, with the same three words. Absent means `text`. `format` then makes
the binding unusable. If the command does have outputs, `stdoutFraming` makes the binding
unusable, because it could contradict them.

## 7. Interaction

**US77-027 [convention]** Apply the input mapping to each delivered value. When the
caller gives no value, use the existing absent-input construction once.
Form one command from the supplied places. A constant place of a member map
is fixed by the binding. Omitted places supply nothing. For a variadic
argument or repeated text flag, join its word lists in delivery order.
For a counted flag, add the supplied counts. A zero count contributes no
occurrence. Check the combined count, including self-override (US77-050).
Preserve equal words and empty texts. A flag or argument taking a single
setting cannot receive two settings, even equal ones. Count supplied
settings before forming words. For example, `false` sets a switch off even
when it sends no word (US77-047). An omitted member sets nothing.

Do not concatenate complete command lines. Apply §9 to the command as a whole,
including word order, counts and separators. Leave the checks in US77-048 to
the tool. Join text stdin as in US77-066. Two JSON texts cannot supply the
single JSON text of US77-066. No contribution implies a further launch.

Complete command formation and check the command before starting the
tool. For a command whose formation requires the complete input, wait
for clean input completion. A failed or interrupted input cannot authorize
that launch.

**US77-028 [convention]** An invocation makes at most one run, whatever happens in it.
OpenBindings' `idempotent` does not allow a second. If anything in this document refuses the
invocation, the tool has seen nothing.

**US77-029 [convention]** The tool receives exactly the words §9 forms: as the tool reads them, the
same number, in the same order, each with its whole text. An invocation for which this is not
certain is refused.

**US77-030 [convention]** With `text` and `json`, an invocation gives at most one output value,
after the tool has ended and its output is complete (US77-069). With `jsonl` it gives any number
of values, in the order of their lines, each without waiting for a later line or the end of the run
(§10.2).

**US77-031 [convention]** An invocation can be cancelled by its caller at any time, also by taking no
more values or by a time limit the caller set. It ends as *cancelled*, also when the tool was
stopped for that reason, and gives no value after that. A limit of the host that passes before the
run has started refuses the invocation. A run that a limit of the host ended has no known exit
status, whatever number the stopped tool leaves (US77-081, US77-082). After the tool has ended,
US77-069 holds.

When an invocation is cancelled or a limit passes before its run has ended, the host ends the run as
far as the system allows. Waiting for the tool to end by itself is not enough. How it is ended, and
how long that takes, is open. When a line could not be read or its `output` failed (US77-077), the
invocation has ended, and what happens to the run is the host's to decide: it can end it or let it go
on. In every case effects may have happened, and no outcome says that the tool has stopped.

**US77-032 [convention]** An invocation ends in exactly one of these outcomes:

| Outcome | Means |
| --- | --- |
| Success | `text` and `json`: with one value, or with none when `output` gives none. `jsonl`: with the values given, which can be none |
| Refused | The run did not start. This includes a tool that could not be started |
| Context required | The run did not start, because no tool for `bin` is known (US77-083). A later invocation can proceed when context holds `program` |
| Unsuccessful, `openbindings.usage.noStatus` | The run started, or may have started, and no exit status is known |
| Unsuccessful, `openbindings.usage.status` | The run ended with an exit status that is not an answer |
| Unsuccessful, `openbindings.usage.output` | The run gave output that could not be turned into a value |
| Cancelled | The caller stopped the invocation before its outcome was known (US77-031) |

The three identifiers name these endings, so that a caller can tell them apart. The exit status is
part of an output value only where `output` or `failure` puts it there. What a report says beside the
outcome is not settled here, except that it adds no value of a variable the tool was given, whoever
supplied it. What the tool itself printed can hold one.

**US77-033 [convention]** With `jsonl`, values can come before any outcome except *refused* and
*context required*. No outcome takes them back. An invocation that fails or is cancelled after it
gave values says by its outcome that there may be more that never came.

**US77-034 [convention]** *Context required* is the outcome only when context is all that is known to
be missing: nothing in the file, the binding, the input or the context already given refuses the
invocation, and nothing else is known that would refuse it once the context is there. Otherwise the
invocation is *refused*. So nobody is asked for a program file in vain.

## 8. Value adaptation

### 8.1 `input`

**US77-035 [convention]** The native input is an object with up to three members:

| Member | Holds |
| --- | --- |
| `flags` | An object: flag name to value |
| `args` | An object: argument name to value |
| `stdin` | One value for standard input (§9.5) |

Anything else cannot be sent, and neither can a name in `flags` or `args` that the command does
not have. `flags` and `args` are the names Usage's own test corpus uses for the two groups. Keeping
them apart lets a flag and an argument share a name.

**US77-036 [convention]** `input` turns the operation's input value into the native input. It takes
one of three forms:

- **Absent.** The operation's input value is the native input. With no input value, it is `{}`.
- **A map.** The places of the map supply the native input (US77-037 and US77-038).
- **A string.** The result of the JSONata expression (§8.5). An undefined result is `{}`.

**US77-037 [convention]** A map has the shape of the native input. Each place, which is an entry of
`flags` or `args`, or `stdin`, holds one of these values:

| Value in a place | Supplies |
| --- | --- |
| A string | The top-level member of the input value with that name; nothing when it is absent; `null` when it is `null` |
| `{"const": <value>}` | That JSON value, as if supplied |

One member can supply several places. If any place names a member, a supplied input value must
be an object. This holds even when that place is optional, when the named member is absent and
when other places hold constants. With no input value, only constants supply values.

A map evaluates nothing ([PB-04](../PROJECT-POLICY.md#pb-04-transform-language)). No place takes
the rest of the input. `"*"` is an ordinary member name in `flags` and `args`, and is excluded for
`stdin` (US77-090).

**US77-038 [convention]** A map may use a part of the input value. A member that it does not name is
no part of the native input, whatever its value. It makes neither the binding unusable nor the
invocation one that cannot be sent, and nothing forwards it. The kind reads the binding data and
the supplied value here, never the operation's input schema.

A binding uses no input exactly when its `input` is a map in which every place holds a constant,
including an empty map. Such a map ignores any otherwise admissible value, including `false`,
`null` and arrays. The same constants apply with or without a value. The checks on the native
input apply to every value (US77-027). An absent `input` and an expression
take the whole input value.

**US77-039 [convention]** A place for a flag or argument that the command does not have makes the
binding unusable, whether or not a value comes for it.

### 8.2 Names of flags and arguments

**US77-040 [pin]** A flag's name is its first long spelling, or its first short letter when it
has no long one, without the dashes: `format` for `-F --format <format>`, `C` for `-C <path>`. No
other spelling names it. An ellipsis after a spelling is not part of it, and makes the flag
repeatable as `var` does: `--include... <pattern>` is the flag `include` (`reference/flag.md`). In a
flag and in an argument, `…` means the same as `...`. Usage's library also reads and writes a label
before the spellings, as in `"myid: --weird <w>"`. The pages do not mention it, and the name is
`weird`. A flag with no spelling but its `negate`, as in `flag "credit:" negate="--no-credit"`, goes
by its label, `credit`, and a value for it is excluded (US77-090).

**US77-041 [pin]** An argument's name is the text between its brackets, without a leading `--`
that a space follows: `file` for `<file>...`, `path` for `[-- path]`. An argument with several
names, as in `<from> <to>`, or with `value_names`, goes by the first, as `reference/arg.md` says of
`value_names`: "The first name replaces the argument's own label".

A flag or argument written in a form that no Usage page has, such as `--inspect=<PORT>` or `file`
without brackets, refuses what an unknown word in that place does (US77-011). The exception is a
form that Usage's own library or one of its converters writes when it makes a file, since the author
of such a file need not have chosen it. There are four:

- the label of US77-040;
- `-- <from> <to>` or `-- [from] [to]`, which is several names with `double_dash="required"`;
- `<file...>` or `[file...]` in an `arg`, as its only name and with no dots after the brackets, which
  is `<file>...` or `[file]...`;
- `<+tool>` or `[+tool]` beside `sigil="+"`, which is `<tool>` or `[tool]` with that `sigil`.

Everything else between the outer brackets belongs to the name: `FILE...` for `<FILE...>...`, and
`<id>` for `[<id>]`. Several names of which one holds a space, as in `<my file> <to>`, are refused
like a form that no page has, because Usage's library reads them as one name.

The losing reading takes every form that Usage's library reads. For `file` without brackets the
library says that the argument is required, and no page says so.

**US77-042 [convention]** Names match exactly, letter case included.

**US77-043 [incorporated]** The flags of a command are its own and those of the commands above
it, the top level included. A nearer declaration replaces a `global` flag of the same name
(`argv.md`, Flag scope). The arguments of a command are its own.

Every `use` is resolved first, as `reference/flagset.md` says: the flags of the set stand where the
`use` stands, except one that shares a spelling with a flag that the command itself declares, or with
one that a set has already put there. The sets are taken in the order in which they are named. A set
that uses others is put together in the same way.

What that page calls an error, such as a `use` that names no set, refuses what an unknown word at the
top level does (US77-011).

**US77-044 [convention]** A flag above that is not `global` can share a name with a nearer flag. The
name then means the nearest one, the only flag of that name that a word after the command's own name
can mean (`argv.md`, Flag scope). In `mise env --shell bash` that is the `--shell` of `env`, not the
one of `mise` itself. Binding data has no name for the flag farther above, and none that tells apart
two flags or two arguments that one command declares under one name. A value for either cannot be
sent (US77-090).

### 8.3 What a value sends

**US77-045 [pin]** What each value sends follows from the declaration:

| The file declares | Accepted | Sends |
| --- | --- | --- |
| A flag without a value | `true` | The flag |
| | `false` | US77-047 |
| A flag without a value, but with `count` | A whole number from 0 up | The flag that many times |
| A flag with one value | Text | The flag with that text |
| The same, repeatable (`var`, or an ellipsis after the spelling) | Text, or an array of texts | The flag once per text, in order |
| An argument | Text | One word |
| An argument that takes several (`...`, `var`, or several names) | Text, or an array of texts | One word per text, in order |

A member that is absent adds nothing, and neither does an empty array for a repeatable flag or for
an argument that takes several. Any other value cannot be sent: `null`, a number for anything but
`count`, an object, `true` or `false` for a flag that takes a value, an array where one value is
allowed.

With `count` the tool uses "# of times flag was used" (`reference/flag.md`), and a line has no other
way to say that number. The value is therefore the number itself, read exactly: `2.0` is 2, and
`1.5`, `-1` and `true` cannot be sent. How many words it asks for is settled before any is formed. A
number of words that the implementation cannot give to a run cannot be sent.

A `var` beside `count` changes nothing here. Either lets a flag be given more than once (`argv.md`,
Long flags), and Usage's library counts the flag with and without `var` (`lib/src/parse.rs`). A
`var_min` or `var_max` is then a bound on that number, which the tool checks itself (US77-048).

A flag with a long spelling whose value is optional (`value_optional`,
`default_missing`) takes the same explicit texts as any other flag with one value.
An empty text sends a value too
(US77-059). A member that is absent omits the flag. There is as yet no form for giving
the flag without a value (US77-090).

Usage values are text (`argv.md`, The conformance corpus), so the spelling of a number is the
binding author's choice, as in `$string(limit)`.

**US77-046 [convention]** A flag or argument is *given* when its value sends at least one word.
`false`, `0` for a flag with `count` and an empty array can send none, and then it is not given. After
`0`, as after an absent member, a default or an environment variable can still set the flag. A flag
that §6.3 sets is given too.

**US77-047 [pin]** `false` means that the flag is off when the tool runs. The first line that
applies decides:

1. The flag declares `negate`: that spelling is sent, such as `--no-color`.
2. The flag declares `bool_value` and has a long spelling: `--color=false` is sent. Usage accepts
   this form for long spellings only (`argv.md`, Long flags).
3. The file gives the flag another way to be on: a `default` other than false, `default_if`,
   `env`, `env_fallback`, `deprecated_env`, or a `config` property whose `cli` names it. Leaving
   the flag out might not turn it off, so `false` cannot be sent.
4. Otherwise nothing is sent. Without the flag, it is off.

**US77-048 [convention]** Declared defaults are never sent. A value that breaks `choices`,
`validate`, `conflicts`, `requires`, `group`, `var_min`, the `var_max` of a flag or another
conditional rule can be sent all the same. The tool applies its defaults and these rules, and
answers in its own words. `arg_required_else_help` is one of these too: without a word after the
command's name, the tool is asked for its short help (`reference/cmd.md`), and its exit status
decides as always.

**US77-049 [convention]** An invocation cannot be sent when a flag or argument is not given, the
command itself declares it `required` or, for an argument, writes it in `<...>` (`reference/arg.md`)
and does not set `required=#false`, and the file gives it no `default`, no `default_if`, no
environment variable and no `config` property. This does not apply when the invocation gives a flag
that is `exclusive`, or that has an `action` other than `set`, such as a help flag, because such a
flag stands alone. Nor does it apply to a flag when the invocation gives another one that
`overrides` it, or that it `overrides` (US77-050). Usage's library does not ask for a flag that is
overridden (`lib/src/parse.rs`, `test_flag_override_suppresses_required_check`). No page shows an
argument in `<...>` with `required=#false`. In Usage's library the property then wins, and the
argument is optional. A condition beside either, such as `required_unless`, waives nothing: Usage's
library requires what is `required` or what a condition asks for.

**US77-050 [convention]** Two flags cannot be sent together when one `overrides` the other, and a
repeatable flag that `overrides` itself cannot be sent with more than one value, nor one with
`count` with a number above 1. `overrides` names a flag by a spelling. The pages show no more, but
Usage's library also takes the name it gives the flag: the label before the spellings (US77-040), or
else the flag's name. Usage lets the last one win (`reference/flag.md`), and the members of an
object have no order. The caller would not see that a value was dropped (US77-090).

**US77-051 [convention]** Words go to the tool as UTF-8, or as the system's own Unicode form on
Windows. A word that holds a zero byte cannot be sent, however the words are delivered: a command
line cannot carry it, and the result must not depend on the way. Standard input can carry one.
Text with an unpaired surrogate can be sent in neither.

### 8.4 `output` and `failure`

**US77-052 [convention]** `output` applies to exit status 0. Absent, the value read is the output
value. As a string, the result of the JSONata expression is the output value, and an undefined
result is success with no value. With `jsonl` it applies to each line (US77-076).

**US77-053 [convention]** `failure` applies to every other exit status:

- **Absent.** No other status is an answer.
- **An array of statuses.** Each listed status is an answer, and the value read is the output
  value. It does not pass through `output`. A binding that wants both reshaped writes `failure` as
  an expression. With `jsonl`, US77-082 says what the array decides.
- **A string.** The result of the JSONata expression is the output value, `null` and `false`
  included. An undefined result means that the status is not an answer. With `jsonl` this form is
  excluded (US77-090).

**US77-054 [pin]** The exit status is the number that a program starting this tool on the same
system would see: 0 to 255 on Unix, and an unsigned 32-bit number on Windows. A tool whose own
code returns 256 on Unix has therefore ended with status 0. On Unix, a run ended by a signal has no
exit status, whatever number a shell would show for it. This holds in `failure` and in
`$status`.

### 8.5 Expressions

**US77-055 [convention]** Expressions are JSONata. OA31-047 and OA31-049 to OA31-052, with the
paragraphs that explain them, are rules of this kind as they stand in the OpenAPI 3.1 kind
document at the revision in §3. In them, `openbindings.openapi.response` reads
`openbindings.usage.output`, "before sending" reads "before the run has started", and references to
OA31-048 and OA31-006 read as references to US77-056 and US77-005. The functions and variables that
document adds for HTTP, `$json` and `$headers`, do not exist here.

**US77-056 [convention]** An expression sees this and nothing else:

| Expression | Sees |
| --- | --- |
| `input` | `$`: the operation's input value, or undefined when there is none |
| `output`, `failure` | `$`: the value read from standard output. `$status`: the exit status, a whole number |

There is no way to see standard error, the words sent, the file, the context or the environment.

`$$` is JSONata's name for the whole value. As the value of an object member it gives that value
unchanged, an empty array included, as in `{"stdin": {"requests": $$}}`. (`[$$]` does not keep an
array whole: JSONata adds its items one by one.)

**US77-057 [convention]** `$status` exists only when the tool has ended before the expression
runs. With `jsonl` it is therefore undefined for every line, the last one included.

## 9. The words and the standard input

### 9.1 Order

**US77-058 [pin]** The tool is given these words, in this order. Its own name is not one of
them:

1. For each command from the top down to the one named: the flags given that this command declares
   and that are not `global`, then the name of the next command. The named command itself has no
   next name.
2. The `global` flags given that the named command or a command above it declares, nearest command
   first.
3. `--`, where §9.3 says so.
4. The arguments, in the order the file declares them. A list is full when it has as many values as
   its `var_max`. After the last value of a list that is not full goes its `value_terminator`, if it
   has one and a later argument is given, unless a separator can go there (§9.3). A list
   that would keep that separator as data needs its terminator first.

Flags of one command keep the order of the file.

The `value_terminator` "ends that argument without binding the terminator token"
(`reference/arg.md`). `argv.md` says that an argument after a list without `var_max` can never be
filled. That holds for a list that no word ends. After a full list the word would be a value of the
next argument, and after the last argument given there is nothing to end.

Usage lets flags and arguments mix. Many tools stop reading options at the first plain word, so
flags go first. That is also the order POSIX asks for (Utility Syntax Guideline 9).

A tool whose file sets `multicall` reads the name it is run under as a word too, but skips the
file's `name` and `bin`, not counting a path and a trailing `.exe` (`argv.md`, Multicall). Such a
tool is run under one of those two names. If it would run under any other name, the invocation is
refused.

### 9.2 Flags

**US77-059 [pin]** A flag is written with its first long spelling, else its first short one. One
with `count` is that word again for each time, as in `--verbose --verbose`. A value is written in
one of two ways. The first row that fits decides:

| When | Long flag | Short flag only |
| --- | --- | --- |
| The flag declares `value_optional` or `default_missing` | `--name=value` | Excluded (US77-090) |
| The flag declares `require_equals` | `--name=value` | `-n=value` |
| The value starts with `-`, is longer than one character, and the flag does not declare `allow_hyphen_values` | `--name=value` | `-nvalue` |
| Otherwise | `--name` `value` | `-n` `value` |

Attaching an optional value avoids confusing it with a following argument
(`reference/flag.md`, `value_optional` and `default_missing`). This document chooses
`=` so that even an empty value has its own spelling. For the other flags Usage accepts
only the attached form with `require_equals` and for some leading dashes
(`argv.md`, Long flags and Short flags). It would also take `--offset -1` as two
words, and for a short flag it takes `-n=value` and `-nvalue` alike. The choices among those are
this document's: tools exist that refuse `--name=value`, and a tool that needs it declares
`require_equals`.

Usage's library 7.7.0 differs from the page when a value that starts with `-` follows a short letter
directly: it reads `-C-w` as the value `--w`, and `-C-help` as a call for its help. This document
follows the page (US77-007), so a tool built on that library gets another value than the caller gave.
With `require_equals` the word is `-C=-w`. The library accepts that spelling in ordinary mode.
The distinction matters to tools too. For example, Git 2.48.1 reads `git grep -F -e-force`
as a search for `-force` and `git grep -F -e=-force` as a search for `=-force`. Inserting
`=` unconditionally to accommodate the library would change that search.

In strict mode (`unknown_flags "error"`), usage-lib 7.7.0 can reject `-c=value`
as an unknown flag beginning with `-=`. Its generated parser accepts the attached
value. Dropping the separator can enable a sibling flag in the library. For
example, with `-f --force` and `-c [word]`, it can read `-cforce` as enabling
`force` and giving `c` the text `orce`. A receiver error does not authorize a retry.

### 9.3 The separator

**US77-060 [incorporated]** `--` leads to the first argument that the command declares with
`double_dash="required"`, given or not, past earlier arguments (`reference/arg.md`, Double-Dash
Behavior). When that argument is given, `--` goes just before it. Everything after the `--` is routed
to it, and once it is full to the arguments after it. When it is not given, a later argument that is
declared so cannot be sent, because its value would land in the first (US77-064).

When the argument taking the next word declares `double_dash="preserve"`, it keeps a
literal `--` as a value. That word does not lead to a `required` argument
(`reference/arg.md`, Double-Dash Behavior). A list still taking words counts as the
argument taking the next word.

**US77-061 [pin]** Otherwise, when an argument would be misread, `--` goes before the first
argument. These would be misread:

- a text that starts with `-` and is longer than one character, except a literal `--` that
  its argument keeps as a value (US77-060);
- a text that starts with a `sigil` that this command or one above it declares
  (`reference/sigils.md`, Matching);
- a first argument that names one of the command's own commands, by name or alias, or is `help`
  when the command has commands of its own, even if the file switches the help command off;
- when the command sets `subcommand_precedence_over_arg`, any argument that names one of its
  commands, by name or alias, since such a word ends a list of values (`reference/cmd.md`);
- a text that contains the `delimiter` of its argument, when this command or one above it sets
  `dont_delimit_trailing_values`. Such a text stays whole after `--` (`reference/cmd.md`).

`argv.md` says that a tool with commands "cannot receive a positional whose text equals one of its
subcommand names". The same page says that after `--` "every token" is a value, and both of Usage's
own parsers follow that. The losing reading refuses the text.

**US77-062 [pin]** A text that comes after a value of a `double_dash="automatic"` argument
is not misread. Such an argument turns option reading off once it has a value (`argv.md`, The `--`
separator), so `run npx --help` needs no `--`. Two texts are the exception, because both of Usage's
parsers do something else there than the pages say. After an automatic argument,
the page treats `--` as data. Both parsers keep it for a later preserving list,
as in `x --` with an automatic first argument and a preserving tail. Otherwise
they drop it unless its receiver keeps it (US77-060).
A text for a later argument that is not `automatic`, and that contains that argument's
`delimiter`, stays whole under `dont_delimit_trailing_values` by the page (`reference/cmd.md`), and
they split it. With `--` before the first argument, the pages and both parsers keep either one
whole.

**US77-063 [pin]** The separator `--` is written at most once. In every other case no separator
is sent. This does not count a literal `--` given as data, even several times. By
Usage's grammar a `--` that protects nothing changes no value. Some tools treat it as more than a
separator: `git checkout topic` leaves local edits to a file named `topic` alone, and `git checkout
-- topic` throws them away. The losing reading leaves the choice open, so two implementations could
do different things to one tool. An author whose tool needs `--` declares
`double_dash="required"`.

### 9.4 Every value lands where it was given

**US77-064 [convention]** Read by Usage's rules, the words must select the command that the binding
names, must bind each value to the flag or argument it was given for, and must bind nothing else.
If they would not, the invocation cannot be sent. For example:

- a flag whose spelling means a different flag in that place;
- a switch whose word to send is its `negate` and one of its other spellings too, since Usage's
  parsers do not agree whether that word turns it on or off;
- two flags of one label (US77-040), or one whose label is the name of the other without a label,
  since Usage's library keeps the value of only one of them;
- a flag of a command above that is not `global`, when that command sets
  `args_conflicts_with_subcommands`, because the next command name is then rejected;
- a text equal to the `value_terminator` of its argument, which would end the list;
- a word equal to the `restart_token` of the command, which would start the reading again, also
  after `--` (`reference/cmd.md`);
- a text that contains the `delimiter` of its flag or argument, which would be read as several
  values, unless `dont_delimit_trailing_values` keeps it whole (US77-061);
- an argument given while an earlier one is not, unless `--` jumps to it (US77-060). An argument with
  a `sigil` does not count as an earlier one, since it takes no place in the order
  (`reference/sigils.md`);
- an argument that needs the `--` of US77-060 or US77-061, when the argument that takes the next word there
  declares `double_dash="preserve"`. The `--` would be a value of that one (`reference/arg.md`);
- an argument after one that takes every remaining word, unless `--` jumps to it. An argument with
  `var_max` leaves room when it is given exactly that many. Several names count as a `var_max` of
  their number (`reference/arg.md`). A `value_terminator` leaves room too (US77-058). A preserved
  literal `--` does not by itself disable a later terminator. A terminator cannot end the list after
  the separator or after a value of an `automatic` argument, where `argv.md` makes every word a value and
  Usage's parsers differ. Nor does it where the word itself would be misread (US77-061) or is the
  `restart_token`;
- more texts than an argument's `var_max`;
- a text that needs `--` before it, when the command declares a later argument with
  `double_dash="required"`, whether or not that one is given. The `--` would send the text there.
  This includes `--` after an `automatic` argument unless its own argument keeps it: without a protecting `--` both of
  Usage's parsers drop it, and with one it goes to the `required` argument.

**US77-065 [convention]** Two cases that US77-064 does not need refused cannot be sent either:

- A text that starts with `-` and is longer than one character counts as one that would be misread
  except for literal data under US77-060 and the cases of US77-062. By default Usage reads an option it does not know as a
  plain value, but many tools do not. So such a text is refused where no `--` can protect it
  (US77-090).
- A `double_dash="required"` argument when an `automatic` one before it is given. The pages can be
  read both ways: the `--` is then a value (`argv.md`), or everything after it goes to the
  `required` argument (`reference/arg.md`). Both of Usage's parsers do the second. The words are the
  same in both readings, so nothing that binding data could say would settle it.

### 9.5 Standard input

**US77-066 [convention]** The Usage pages do not describe standard input, so the binding does.
`stdinFraming` says how the value of `stdin` is written:

| `stdinFraming` | `stdin` may be | Written |
| --- | --- | --- |
| `text`, or absent | Text | Its UTF-8 bytes and nothing more |
| `json` | Any JSON value, `null` included | One JSON text in UTF-8, numbers exact, and nothing after it |

For text framing, write the UTF-8 bytes of the supplied texts in
delivery order with no separator or added newline. Empty texts still count
as supplied input (US77-067). A constant stdin place in a member map
supplies its value once for the command. An expression contributes its
result on each evaluation. Check every contribution before launch.
For JSON framing a second supplied value cannot be sent.

Any other value cannot be sent. The binding decides this and the value never does. Otherwise the
text `abc` and the JSON string `"abc"` could not be told apart, and a tool that reads JSON would
sometimes get bad input. In the JSON text, white space, the order of members and the spelling of a
number are free. `text` and `json` are the words Usage has for the framing of an output.

**US77-067 [convention]** With no `stdin` value the tool has no input. Reading then ends at once,
and its standard input is never a terminal. That is not the same as an empty input, and the tool can
tell them apart: `rg` searches the folder in the first case and its input in the second. The empty
text gives an empty input.

**US77-068 [convention]** A tool may end, or close its input, without reading all of it. That is
not an error and changes nothing about the result.

Note: if the host itself is ended from outside, the tool can see that as the end of its input, and
take the part it has read for the whole.

## 10. Reading a result

### 10.1 `text` and `json`

**US77-069 [convention]** The output is *complete* when nothing can be added to it any more. The
end of the tool is not enough: something it started may still be able to write. How long to wait is
the host's choice. If it stops waiting, the output cannot be read. The part received until then is
never taken for the whole.

**US77-070 [pin]** With `text` or `json`, complete output becomes one value:

| Framing | Value | Cannot be read |
| --- | --- | --- |
| `text` | A string: all of the output, exactly, line ends included. A leading byte order mark is not part of it. Empty output is the empty string | Bytes that are not UTF-8 |
| `json` | The value of one JSON text. The last of two equal member names counts. Numbers are exact. A leading byte order mark is ignored | Anything else, empty output and an escape for half a surrogate pair included. Also a number that the implementation cannot hold exactly |

Output larger than the host's bound cannot be read either.

`reference/output.md` calls `text` "Unstructured text" and `json` "One JSON document, read to end
of stream", and leaves the rest open. The readings of JSON are those of OA31-122. The losing
reading of `text` strips the last line end, as a shell does in `$(...)`. It would change a document
that a command returns, and nobody could bring the line end back. An author who does not want it
writes `$replace($, /\n$/, "")`.

**US77-071 [convention]** The tool can see that its output is not a terminal. Standard error is
never part of a value and never changes an outcome.

### 10.2 JSON Lines

**US77-072 [incorporated]** With `jsonl`, standard output is "One JSON document per line, consumed
incrementally" (`reference/output.md`).

**US77-073 [convention]** Each line gives at most one output value. The values keep the order of
the lines, and each is given without waiting for a later line or the end of the run.

**US77-074 [pin]** Only LF ends a line. A CR before it is JSON white space, as are spaces and tabs
around the value. A line of nothing but JSON white space gives no value. A byte order mark at the
start of the output is ignored, and one at the start of a later line is not. The losing reading
calls a blank line an error; the client that Usage's own generator writes skips it.

**US77-075 [pin]** A last line without a line end is a line like any other once the tool has
ended with an answer (US77-082) and the output is complete (US77-069). Otherwise it is not
given, because it may be a part: `2` may be the start of `25`. The losing reading, which that
generated client follows, gives it always.

**US77-076 [convention]** The value read from a line is the value of that line itself: a line
`{"n":1}` gives `{"n":1}`, and a line `[1]` gives `[1]`. `output` is evaluated once per line with
this value as `$`. Without `output`, it is the output value. An undefined result gives no value for
that line, and the next line is read.

**US77-077 [convention]** A line that cannot be read ends the invocation with
`openbindings.usage.output`. What cannot be read is what US77-070 says for `json`. An `output` that
fails for a line does the same. No later line gives a value, and values already given stand. What
becomes of the run is US77-031's.

**US77-078 [limit]** A line longer than the host's bound cannot be read. This bounds one line, not the
output: a long run is no fault. A host that ends the run for its length or time does so
under US77-031.

**US77-079 [convention]** A slow caller loses no value and changes no order.

### 10.3 The exit status decides

**US77-080 [convention]** Exit status 0 is an answer. Any other status is an answer only if the
binding says so in `failure`. Unless `failure` is an expression that uses it, what the tool printed
never makes a status an answer, and neither do the `exit_code` nodes of the file: their words are
prose and do not say which statuses are answers. An exit status alone never shows that nothing was
done: Usage gives no status that meaning, so a run that has started may have had effects, whatever
its status.

**US77-081 [convention]** With `text` or `json`, once the run has started, the first line that applies
decides:

1. No exit status is known: `openbindings.usage.noStatus`.
2. Status 0: read the output. If it cannot be read, `openbindings.usage.output`. Otherwise `output`
   applies.
3. A status in a `failure` array: read the output. If it cannot be read,
   `openbindings.usage.output`. Otherwise the value read is the output value.
4. `failure` is an expression: read the output, with `$` undefined if it cannot be read. Then
   `failure` applies.
5. Any other status: `openbindings.usage.status`.

An expression that fails in line 2 or 4 ends the invocation with `openbindings.usage.output`.

**US77-082 [convention]** With `jsonl`, the lines come before the exit status. Unless the invocation
has ended before (US77-031, US77-077), every line that has ended gives what US77-076 says, whatever
the exit status. Only where the host stops waiting for the output to be complete (US77-069) can one
be missing, and never one that ended before the tool did. The first line that cannot be read decides
the outcome (US77-077). Without one, the first entry of this list that applies decides:

1. No exit status is known: `openbindings.usage.noStatus`.
2. A status that is neither 0 nor in a `failure` array: `openbindings.usage.status`.
3. The output is not complete (US77-069): `openbindings.usage.output`.
4. A last line without a line end is read (US77-075).
5. Success, also when no value was given.

Values already given stand in every case. A `failure` array speaks about the output as a whole:
with a listed status the values that were given are the answer, and none is added.

## 11. Context

### 11.1 The tool and its surroundings

**US77-083 [convention]** Which tool `bin` means where the run is made is binding context. It is
never part of the source, the binding or the operation's input. How it is found is the host's
choice: the implementation can be that tool, can find it, for example on a search path, or can be
given it as `program`. If no tool for `bin` is known, the outcome is *context required* when a
program file would help (US77-034), and a refusal (US77-005) when it would not. An equal name does
not prove that it is the same tool.

**US77-084 [configuration point]** The caller can supply these members of context for an
invocation:

| Member | Form | Means | When nobody supplies it |
| --- | --- | --- | --- |
| `program` | Text, an absolute path | The program file that is the tool | US77-083 |
| `folder` | Text, an absolute path | The folder in which the tool resolves relative paths | The host's choice, usually its own current folder |
| `environment` | An object: variable name to text | The variables the tool sees, and no others | The host's choice |

Any other member carries no meaning under this kind. A member of the table that is supplied is used,
or the invocation is refused. A caller that depends on a folder or a variable supplies it.

**US77-085 [convention]** A member of US77-084 that does not have the form in the table cannot
be sent. Neither can text in one that holds a zero byte or an unpaired surrogate, or a variable
name that is empty or holds `=`.

**US77-086 [incorporated]** A tool can take values that a call leaves out from the
environment. What the words say comes first ("command line, then environment, then default",
`argv.md`, Values not from argv).

**US77-087 [convention]** This kind adds, changes and removes no variable. When the caller omits
`environment`, the host chooses the environment. An empty object supplies an empty environment.

### 11.2 Secrets

**US77-088 [convention]** Source and binding data must not hold a credential (OpenBindings §9). In
`flags` and `args` it would also be visible: other users of the same computer can often read a
running program's words, an author cannot know how the words will be delivered, and Usage has no way
to mark a value as secret. A tool that needs to sign in uses
its own stored login or its environment, and neither is part of a binding (US77-083).

This is a rule for authors. An implementation cannot recognise a secret in a value, so nothing is
refused for it.

## 12. Exclusions and limits

### 12.1 What is left out

**US77-089 [exclusion]** These are outside the current draft. The first row sets the edition boundary. The second requires further work.

| Excluded | Refused when | Reason |
| --- | --- | --- |
| Files for an edition after 7.7.0 | US77-010, as not valid | This kind accepts one edition line, and a later line has a kind of its own |
| `mount` | The command declares it, or is below one that does. At the top level, only the top-level command itself | This draft lacks a way to supply the mounted commands. This is a coverage gap. US77-013 forbids running the declaration while reading the file |

Commands that the file declares beside a `mount` at the top level are matched without running it
(`reference/cmd.md`, Mounting at the top level), so they can be named.

In Usage 7.7.0 a parser can receive the outputs of mounts, keyed by the exact `run`
declarations. With supplied outputs, a missing entry for a reached mount is an error.
The parser does not fall back to a shell (`reference/cmd.md`, `Parser::with_mount_outputs`).

**US77-090 [exclusion]** These are outside it too, but PB-02 allows no reason to leave them out. The
Usage pages settle how to carry each out, or binding data could state it. The two rows that begin
with `count` differ: no Usage page says what it means there. Each is admitted, or the project's
policy gives a reason for it, before this document is published:

| Excluded | Refused when |
| --- | --- |
| An address for the file, `location` | It is in the source data |
| `include` | It is anywhere in the file |
| `clause`, with its `separator` | The command declares it |
| `external_subcommand` | The command declares it, and one of its arguments has a value |
| `default_subcommand` | The top-level command is the target. Any named command works |
| `allow_missing_positional` | The command sets it, and the invocation gives an argument but leaves out a required one or one before it |
| `count` on a flag that takes a value, or that has a `negate` or an `action` other than `set` | The flag has a value |
| `count` on a flag that a `select` names | The invocation would set it (US77-023, US77-024) |
| A repeatable flag without a value and without `count` | The flag has a value |
| `value_optional` or `default_missing` on a flag without a long spelling | The flag has a value |
| A flag that takes several words at once, as in `<a> <b>` or `<a>...` | The flag has a value |
| A flag with no spelling but its `negate` | The flag has a value |
| `sigil` | The argument has a value |
| `jsonl` as `stdinFraming` | It is in the binding |
| `failure` as an expression, with an output read as `jsonl` | The binding has both |
| A map for `output` | It is in the binding |
| `"*"` for `stdin` in a map | It is in the binding |

A flag or argument *has a value* when the native input has a member for it, whatever the value.

These calls cannot be sent, and stand under the same condition:

| Call | Rule |
| --- | --- |
| A value for a name that one command declares for two flags or two arguments | US77-044 |
| A flag above that a nearer flag hides by its name, or a `global` one that it hides by its spelling, though Usage takes it before the command's name | US77-043, US77-044, US77-064 |
| Two flags together, when one `overrides` the other, or two values of a flag that `overrides` itself, or such a flag more than once by its `count` | US77-050 |
| A text that starts with `-`, is longer than one character and is a plain value to Usage, for an argument that stands before one with `double_dash="required"` | US77-065 |
| The same text in or before a list that its `value_terminator` has to end, or after such a list | US77-058, US77-061, US77-065 |
| A `value_terminator` that starts with `-`, where it has to end a list | US77-058, US77-065 |
| A text equal to the `value_terminator` of its list, though Usage takes it as a value where it comes first | US77-064 |

These have no form in binding data, so nothing can ask for them: a flag given without its optional
value (`value_optional`, `default_missing`), several
invocations in one command line (`restart_token`), the name and words of an external command
(`external_subcommand`), how to ask for an output when the file does not say (US77-023), input and
output that are not text, reading an output with another framing than the one the file states, and
the help and version flags and the `help` command that a parser supplies without a declaration
(`argv.md`, Short flags). They stand under the same condition. So does the demand of US77-010 that a
file states `bin`, which no page makes.

Before the separator the two parsers differ on `preserve`. Usage's library keeps the literal `--`
only for a list, and stops reading options at that word. The parser in the generated programs
keeps it for any argument declared that way, and can still read options after it. Whether a
particular call can reach a tool faithfully matters here (US77-005, US77-064).
After a separator both parsers keep a later `--` as data, including for a single value.
For example, `-- --x --` can give the first argument `--x` and the second `--`.

These points of the text are to be settled before then too:

- which value it sees when two names in `environment` differ only in case, on a system where they are
  one variable (US77-084);
- that nothing is sent for an output when `format` is absent, except what US77-024 sends. US77-023
  does not say so itself;
- whether `external_subcommand` at the top level is for that command or for all, where `argv.md` and
  `reference/cmd.md` differ.

An expression for `failure` sees the whole output. With `jsonl` nobody holds the whole output any
more, and its result would come on top of the values already given.

**US77-091 [convention]** Whatever an invocation would need and this document leaves out is refused.
A flag, argument, command or output that an invocation does not use is no reason to refuse, and
neither is an input member that a map does not name (US77-038).

### 12.2 Words of a file that change nothing here

**US77-092 [convention]** These words of Usage 7.7.0 do not change which words an invocation sends
or how its result is read, and are not used:

| Group | Words |
| --- | --- |
| Rules that the tool checks itself (US77-048) | `choices` with `choice`, `strict` and `ignore_case`, `validate`, `validate_error`, `conflicts`, `requires`, `requires_if`, `required_if`, `required_if_eq`, `required_if_eq_all`, `required_unless`, `required_unless_all`, `group` with `multiple`, `var_min`, `var_max` of a flag, `arg_required_else_help`, `subcommand_negates_reqs`, `args_override_self`, `unknown_flags`, `unknown_env` with `prefix` and `allow` |
| Reading that the words of §9 never rely on | `allow_negative_numbers`, `disable_help`, `disable_help_flag`, `disable_help_subcommand`, `disable_version_flag`, `builtin`, `default_subcommand_flags`, `default_subcommand_help`, `default_subcommand_on_empty`, `overrides_default` |
| About the tool | `name` (but see US77-058), `version`, `long_version`, `author`, `license`, `about`, `long_about`, `about_long`, `about_md`, `repository`, `source_code_link_template`, `usage`, `lang`, `effect`, `surface`, `available_if`, `renamed_to`, `deprecated`, `deprecated_warn_at`, `deprecated_remove_at`, `warning`, `note`, `env` as a node of a command or of the top level |
| Help pages | `help`, `long_help`, `help_long`, `help_md`, `help_short`, `help_all`, `help_heading`, `help_template`, `heading`, `header`, `before_help`, `before_help_long`, `before_long_help`, `before_help_md`, `after_help`, `after_help_long`, `after_long_help`, `after_help_md`, `example`, `synopsis`, `logo`, `style`, `term_width`, `max_term_width`, `next_line_help`, `flatten_help`, `display_order`, `subcommand_help_heading`, `subcommand_value_name`, `hide` on anything but an output, `hide_default_value`, `hide_env`, `hide_env_values`, `hide_long_help`, `hide_possible_values`, `hide_short_help` |
| Completion | `complete`, `run`, `descriptions`, `delegate`, `type` |
| An output's content | `media_type`, `schema` |
| Views | `view`, `root`, `globals`. A binding names the command that the view starts at |
| The rest of `config` | `source`, `file`, `format`, `findup`, `scope`, `merge`, `optional`, `since`, `parse`, `x`, `writes_to`, `data_type`, `default_note`, `doc_hint`, `set_hint`, and its value types |

The words the rules use are `min_usage_version`, `bin`, `multicall`, `cmd`, `alias`, `flagset`,
`use`, `flag`, `arg`, `global`, `count`, `var`, `var_max` of an argument, `value_names`, `negate`,
`bool_value`, `require_equals`, `allow_hyphen_values`, `delimiter`, `dont_delimit_trailing_values`,
`value_terminator`, `restart_token`, `double_dash`, `exclusive`, `action` with any value but `set`,
`overrides`, `required`, `default`, `default_if`, `env`, `env_fallback`, `deprecated_env`, `config`
and its `prop` with `cli`, `subcommand_required`, `subcommand_precedence_over_arg`,
`args_conflicts_with_subcommands`, `output`, `select`, `framing` and `hide` on an output. The words
of an `exit_code` can stand in a message, and decide nothing (US77-080). The words left out are those
of §12.1.

### 12.3 Limits

**US77-093 [limit]** These are admitted, with what is not covered:

- A tool that refuses a call itself and one that fails halfway both end with a status that is not
  an answer. The caller cannot tell them apart, and expects that the run had effects.
- The status decides, so a tool that reports a failure in its output and ends with status 0 has
  answered. `output` can shape that value.
- An output that holds bytes which are not UTF-8 cannot be read, whatever its `media_type`.
- The kind does not repeat a run, page through results or answer a question that the tool asks on a
  terminal.

## 13. Security considerations (informative)

Treat files, binding data, input values and what a tool prints as hostile. The rules cited carry
the force.

- **Acting on a binding runs a program.** A file and a binding say which name and which words. The
  host decides whether to run a tool at all (US77-005), and which file on the computer the name means
  (US77-083). A name alone shows neither who wrote the program nor that it is the one the file
  describes. When to ask a person is the host's choice.
- **Nothing in a file runs by being read.** No `mount`, `complete` or `choices` command runs, and
  nothing depends on another file (US77-013).
- **Nothing interprets the words** (US77-029). A shell between the implementation and the tool would
  turn a value into commands. Some systems start programs, scripts among them, through an
  interpreter that joins and splits words again, and where that cannot be ruled out the invocation is
  refused.
- **A value stays a value.** A text that starts with a dash is attached or stands after `--`
  (US77-059, US77-061), and a call in which a text would be read as an option or a command is
  refused (US77-064). This rests on the file: a tool that reads its words in another way than its file
  says can still take a value for an option.
- **A short number can ask for many words** (US77-045). An implementation that forms them first can
  run out of memory.
- **Words are visible.** Other users of the computer can often read them, and logs keep them.
  Standard input and the environment are less exposed (US77-088).
- **The environment travels.** Unless context supplies `environment`, the tool sees what the host
  gives it. That is usually all of the host's own variables, credentials among them (US77-084). A
  `folder` or an `environment` from a party that is not trusted can change which files and settings
  a tool reads.
- **Values can name files.** An argument such as a path reaches whatever the tool may reach. The file
  does not say which values are paths.
- **Outcomes are only as trustworthy as the binding.** `failure` can count a failed run as an answer.
  What a tool prints, on standard error too, is its own words, shown as text and never followed as
  instructions.
- **Unbounded output.** A tool decides how much it prints and for how long. A host bounds what it
  holds (US77-070, US77-078), and a caller cancels what it no longer wants. Files and
  expressions can exhaust memory or time, and an implementation can stop at its own bound.
- **A failure can have acted.** Every outcome but *refused* and *context required* leaves open what
  the tool did, so repeating such an invocation can repeat an effect.

## 14. Realization (informative)

Advice for tools, and one realization through processes and the project's interface drafts, stand on
[a page of their own](realization.md). They add no requirement.

## 15. Rules

Each rule is the text from its identifier to the next identifier or heading (US77-003); this list
gives every rule in order with its label.

- §1 Status and identifier: US77-001 to 002 convention.
- §2 Conventions: US77-003 to 005 convention.
- §3 Authorities: US77-006 convention; US77-007 pin; US77-008 convention.
- §5.1 Form: US77-009 convention.
- §5.2 Checks on the whole file: US77-010 pin.
- §5.3 Words the edition does not have: US77-011 to 012 pin.
- §5.4 Nothing in the file is run or opened: US77-013 convention.
- §6.1 Members: US77-014 convention.
- §6.2 The command: US77-015 to 016 convention; US77-017 to 018 incorporated.
- §6.3 The output that is read: US77-019 incorporated; US77-020 pin; US77-021 convention; US77-022 to 023 pin; US77-024 convention; US77-025 incorporated; US77-026 convention.
- §7 Interaction: US77-027 to 034 convention.
- §8.1 `input`: US77-035 to 039 convention.
- §8.2 Names of flags and arguments: US77-040 to 041 pin; US77-042 convention; US77-043 incorporated; US77-044 convention.
- §8.3 What a value sends: US77-045 pin; US77-046 convention; US77-047 pin; US77-048 to 051 convention.
- §8.4 `output` and `failure`: US77-052 to 053 convention; US77-054 pin.
- §8.5 Expressions: US77-055 to 057 convention.
- §9.1 Order: US77-058 pin.
- §9.2 Flags: US77-059 pin.
- §9.3 The separator: US77-060 incorporated; US77-061 to 063 pin.
- §9.4 Every value lands where it was given: US77-064 to 065 convention.
- §9.5 Standard input: US77-066 to 068 convention.
- §10.1 `text` and `json`: US77-069 convention; US77-070 pin; US77-071 convention.
- §10.2 JSON Lines: US77-072 incorporated; US77-073 convention; US77-074 to 075 pin; US77-076 to 077 convention; US77-078 limit; US77-079 convention.
- §10.3 The exit status decides: US77-080 to 082 convention.
- §11.1 The tool and its surroundings: US77-083 convention; US77-084 configuration point; US77-085 convention; US77-086 incorporated; US77-087 convention.
- §11.2 Secrets: US77-088 convention.
- §12.1 What is left out: US77-089 to 090 exclusion; US77-091 convention.
- §12.2 Words of a file that change nothing here: US77-092 convention.
- §12.3 Limits: US77-093 limit.
