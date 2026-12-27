# Cases for operation graphs

24 December 2026, last changed on 27 December ([what changed](../cases-2/CHANGES.md)), for the [sixth draft of the rules](../openbindings.operation-graph.md). Plain JSON that any runner can execute. The rules are in [the text](../openbindings.operation-graph.md). Where a case and that text differ, the text governs. Every supplier is scripted: nothing reaches a network, and no program is needed.

| File | About |
| --- | --- |
| [approval.json](approval.json) | An approval before a payment, with local and remote operations together. A no, no answer, a failure after the answer, an unknown outcome |
| [failure.json](failure.json) | Refusals, missing sign-ins, lost answers, cancelling, a side branch that fails |
| [values.json](values.json) | A filter that gives nothing, no input, two branches into one combine, the same operation twice, exact values |
| [repetition.json](repetition.json) | Several values and an operation that takes one |
| [nesting.json](nesting.json) | A graph within a graph, circles, levels, context and consent within |
| [suppliers.json](suppliers.json) | A replaced supplier, choices, dependencies, context for one node |
| [unread.json](unread.json) | A call that ends before it has taken everything |
| [each.json](each.json) | Graphs with `each`: a refusal after a payment, a feed that fails, cancelling, two branches |
| [facts.json](facts.json) | What is known and not known about a binding, and operations that use no input |
| [stop.json](stop.json) | Calls that are at work when a run stops, a replaced supplier, a circle that no document shows, slow readers, a host that makes one call after another |
| [data.json](data.json) | Binding data that is or is not a graph. Put each `data` into the `document` in place of the text there. A graph that is not valid is refused with the cause `graph` |

`open: [1]` says that the expected result depends on the first open question (section 14 of the text).

## What a case holds

| Member | Meaning |
| --- | --- |
| `id`, `about`, `rules` | The main rules it is about |
| `tests` | On the case or on one run. `"pattern"`: the expected result shows [the execution pattern](../execution-pattern.md) or the settings of a host, and not the kind. [What a case tests](../README.md#what-a-case-tests) says how to judge such a run. Absent: the kind |
| `documents` | One or more OpenBindings documents, by name. A graph's source has the kind `openbindings.operation-graph@1`. Put the private kind string of your runner in its place |
| `suppliers` | The scripts. A binding of any other kind (`example.local@1`, `example.remote@1`) has the name of a script as its `data` |
| `runs` | One or more runs. They do not depend on one another |

### A script

| Member | Meaning |
| --- | --- |
| `takes` | What the kind says of this binding. `"one"`: at most one value in a call. `"many"`: several. `"none"`: it uses no input. Absent: the kind does not say |
| `gives` | `"one"`: at most one value in a call. `"each"`: at most one for each value it takes. `"many"`: the kind says that it gives a series, although it took at most one. Absent: the kind does not say, or says that only the answer decides |
| `acts` | `"close"`: it waits until its input has closed, then answers once to all values together. `"each"`: it answers to each value as it comes, and ends in success after its input has closed. `"first"`: it answers to the first value at once and ends, without looking at the others. If its input closes without a value, it ends in success |
| `answers` | The first entry that fits is used. If none fits, the runner has sent something wrong, and the case has failed |
| `effect` | `true`: count one effect each time it answers, unless the answer has `noEffect` |
| `needsContext` | Without context, the call ends in *context required* with this description, before it answers. The runner cannot learn it before the call |
| `saysTaken` | `true`: when the call ends, the runner is told how many values it took |
| `saysNoMore` | `true`: with the first value that it takes, it says that it takes no more input |

An answer:

| Member | Meaning |
| --- | --- |
| `to` | What it fits. For `"close"`, the list of all values, and with `anyOrder` in any order. Otherwise the one value. Absent: everything |
| `give` | The values given, in order |
| `giveNumbersTo` | In place of `give`: the numbers from 1 to this one |
| `giveSame` | In place of `give`: `true` gives the value back that it was handed |
| `asksFor` | In place of `give`: the script asks the same host for this binding, as a new request with the same values. If that request ends in success, so does the call, without a value. Otherwise the call fails |
| `end` | How the call ends after that: `refused`, `contextRequired`, `failed`, or `never` (it stays open until it is cancelled). Absent: success, for `"each"` after the last value |
| `reason`, `description`, `identifier`, `data` | What a refusal, a request for context or a failure carries. A refusal can have a `reason`, `data`, both or neither. Where they stand in the report, see [below](#how-these-cases-write-a-report) |
| `saysNoEffect` | `true`: with this end, the supplier says that nothing was carried out |

A script says nothing about effects when it is cancelled.

### A run

| Member | Meaning |
| --- | --- |
| `run` | The document and the binding that the caller asks for |
| `input` | The caller's values, in order. Then the input closes. With `"inputEnd": "breaksOff"` it breaks off instead |
| `choices` | What the host chose. `operations` name a binding of the document asked for, for all its nodes, also in graphs within. So do `nodes`, where a node of a graph within is written with the names that lead to it: `rest/draft`. `dependencies` name a document and a binding. A dependency of a document other than the one asked for is written `<document>/<key>` |
| `context` | The context that the caller gives for the run (OG-042). A runner that takes no context from callers leaves these runs out |
| `host` | What the host is like. `canActOn`: the only kinds besides graphs that the runner can act on. `levels`: how many graphs can be inside one another. `willNotCall`: scripts that the host will not call, for example because a consent was not given. `knownMissing`: context that is missing for a script, with its description. The last two are known before the first call. `facts`: what the host supplies about a script that does not say it (`takes`, `gives`). `waitAfterStop`: milliseconds after which calls that are still open are cut off. `requestsInside`: how many requests can be inside one another. `consentRefusedOnTheWay`: scripts for which the host asks for a consent just before the call, and the answer is no. `timeLimit`: milliseconds after which the host stops the run. `holds`: how many values the host can hold in one place. A runner without such a setting ignores it. `callsAtOnce`: `1` for a host that makes one call after another. A runner that is never like that leaves these runs out |
| `cancelAfterOutputs` | The caller cancels after so many values and takes no more |
| `goneAfterOutputs` | After so many values the caller goes away without a word, and the host does not keep the run |
| `during` | While this script works, the host's document gets other data for one binding |
| `caller` | How the caller reads: `pauseMs` between two values, `beginsAfterMs`, or `neverReads`. `waitsForAnswer`: the caller gives the next value, and ends the input, only after getting one more value |
| `late` | These scripts take a step only when nothing else in the run can happen. Each value that a script gives, and its end, is a step of its own. If several of them could, the first in the list goes first. A pause of a few hundred milliseconds before each step does it, longer for each place in the list. It needs a runner that does not wait for one branch before it begins another |
| `expect` | The result, or a list of results that are all allowed |

### An expected result

| Member | Meaning |
| --- | --- |
| `end` | `success`, `refused`, `contextRequired`, `failed` or `cancelled` |
| `outputs` | The caller's values, in order, or `{"anyOrder": [...]}`. `{"numbersTo": n}`: the numbers from 1 to n. `{"beginningOfNumbersTo": n}`: any number of them from the start |
| `calls` | For each script, one entry for each of its calls: the values it was handed. Also `{"anyOrder": [...]}`, or `{"begin": [...]}` if more values can follow. The calls of one script can come in any order. **A script that is not named was not called** |
| `effects` | The counted effects. A script that is not named had none |
| `report` | What the report says (OG-036), in the [notation below](#how-these-cases-write-a-report). A runner can use another form. Whoever plays the case translates it: they may rename and rearrange, and add nothing that the runner did not say. A report that says it is not complete is compared only in what it holds. Absent: not compared |
| `nodeMayBeNamed` | The report can also have a `node` |
| `maybeCalls` | These scripts can have been called or not. Do not compare their calls |
| `callsAtMost`, `effectsAtMost` | The largest numbers allowed. `calls` and `effects` are then absent |
| `cancelled` | The calls of these scripts were cancelled. A script that is still at work after the run has ended is a mistake |
| `varies` | Leave these nodes out when you compare the report's `calls` |
| `needs` | For `contextRequired`: the names of the nodes, from the outside in, and the description |
| `gotContext` | For each script, the context that each of its calls got, `null` for none |

Compare JSON values, not text. One case holds a number that does not fit into a double.

### How these cases write a report

This is a notation, and no rule for runners. The kind says what a caller can learn (OG-036): what stopped the run, at which node, what a call ended with, and what became of the calls. How that is written is open. A report is an object with these members:

| Member | Present | Value |
| --- | --- | --- |
| `cause` | Always | A word for what stopped the run, from [the pattern](../execution-pattern.md#8-what-a-report-says). Translate the words of your runner into it |
| `node` | For `supplier`, `loop`, `several`, `call`. For `notTaken` and `host`, if a node is concerned | The name of a node of this graph |
| `outcome` | For `call` | `"refused"` or `"contextRequired"` as in OG-035. `"failed"`: every other end |
| `identifier` | For `call`, if the call ended with one | That string, unchanged |
| `data` | For `call` with the outcome `refused` or `failed`, if the call ended with data or with a reason | That JSON value, unchanged. If it has both, the data |
| `reason` | If the call has both | The reason, unchanged |
| `needs` | For `call` with the outcome `contextRequired` | An object. `nodes` is a list: the node's name and, if its call was itself a graph, the names within, from the outside in. `description` is what the call said, unchanged |
| `finishedRuns` | If the graph has `each` and a run had begun | How many runs ended in success |
| `calls` | If a call began | An object. Its member names are the nodes that were called. Each value is an object with the words of OG-035 and how often each applies, without those that are 0. With `each`, it counts all runs |

If the call was itself a graph, its own report is in `data`. It has the form of whoever carried out that graph, and is translated in the same way. If that graph ended in *context required*, it has no report, and `needs` names the inner node. What was wrong in a graph within, found before the first call, is written as if the inner graph had been called and had refused. `calls` is then absent, since none was made.

## What these cases do not show

- They were written by the author of the text, partly after proposals of the check, and played by a simulation of the same author. That finds slips, not mistakes of thought.
- The cases are meant for a host that can have several calls open. One that makes one call after another can refuse more of them (OG-006, OG-032).
- The three cases of `stop.json` that need a host or a clock (`supplier-replaced-during-the-run`, `circle-that-no-document-shows`, `slow-caller`) were played in the simulation only in a simple form: without a clock, and with a copy of the documents. The same holds for `time-is-up`, `caller-never-reads` and `more-than-the-host-holds`.
- `payment-at-work-on-another-branch`, `not-over-in-time` and `within-ends-well-after-a-stop` show what a runner SHOULD do. One that cuts off the payment differs from them, and has to say why.
- No case names OG-001 to OG-004, OG-006, OG-007, OG-014, OG-040, OG-049, OG-050, OG-054 and OG-055. They define words, or a case could only repeat the sentence.
- A native reference into another document has no case, because the format of these cases has no addresses for documents.
