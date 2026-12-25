# What is new, and why

25 December 2026. Compared with the [first cases](../cases/README.md).

## Repaired cases

| Case | What changed |
| --- | --- |
| `supplier-replaced-during-the-run` | A second run on the same host shows that the replacement took place |
| `cancel-a-live-answer` | In the second run, the caller goes away without a word, and nobody may tell the runner. Both runs now say that the call was cancelled |
| `value-left-and-said` | The payment is handed all three refunds and ends only after its input has closed. So only its own word shows that two were left |
| `one-call-after-another` | Says how many calls may be open together |
| `one-place-and-two-graphs-in-a-row` | The same |
| `one-place-and-a-value-around-the-approver` | Three more runs: no value at all, two places, and one place with the whole input there beforehand |
| `one-place-and-nothing-known` | One more run, with two places |
| `one-place-and-each` | One more run, with two places |

## New cases

Each shows a part of a rule that no case, or only one, showed before.

| Case | Rules | What it shows |
| --- | --- | --- |
| `one-place-and-two-branches` | OG-028, OG-032 | Two operations could work at the same time, but the host has one place. So they work one after the other, and `combine` begins when both are over. If it began with the first answer, it would keep the place that the other operation needs. |
| `one-place-and-a-longer-branch` | OG-032 | One branch has one operation, the other has two. `combine` may take the only place when both branches are over, and not before. |
| `two-live-answers` | OG-032 | Two logs that never end, and two places. Both must give their value. One log after the other would give only one. |
| `one-place-and-two-that-read-the-caller` | OG-029, OG-032 | Two operations take the values of the caller as they come. As long as the caller can still give one, both must be open. If the whole input is there before the run begins, one can follow the other. |
| `two-places-and-a-run-that-needs-both` | OG-027, OG-032 | In a run of `readBoth`, `sum` works while `pages` still gives. That takes two places. `note` takes values from the open caller, and needs a third. |
| `two-places-and-a-value-straight-through` | OG-027, OG-032 | `passOn` logs each value and hands it on as it is. What reaches `show` comes straight from the feed. With two places, the host can refuse the graph beforehand, or let `show` wait until the feed and all runs of `passOn` are over. It may not begin and then stop on the way. |
| `two-places-and-the-next-run` | OG-027, OG-032, OG-046 | Each run of `readBoth` needs two places. At the end of the first run one is free. If `join` took it, the second run could not go on. A host may refuse this graph beforehand, but it may not begin and then stop on the way. |
| `two-places-and-a-graph-that-has-stopped` | OG-032, OG-033, OG-053 | The graph within has two calls open, and one fails. The other is cancelled, but needs a moment to end, and until then it keeps its place. The run fails because of the failure within, and not because a place is missing. |
| `one-place-and-no-limit-given` | OG-032, OG-045 | The only place is taken by a call that never ends. The case names no limit of time, but a host with few places has to have one of its own. |
| `one-place-and-three-levels` | OG-019, OG-032 | Graphs within graphs take no place, however deep they are. The two calls in the innermost one follow each other. |
| `two-places-and-nothing-known` | OG-032, OG-051 | Nothing is known about three bindings in a row. All three can have to be open together, so two places are not shown to be enough. |
| `nobody-reads-and-the-host-is-full` | OG-032, OG-034 | The caller takes no value, and the host holds ten. The feed has to wait with the next one. The case names no limit of time, and the run must end all the same. |
| `nobody-reads-and-all-calls-have-ended` | OG-032, OG-034 | The feed has given three values and ended well, and the caller takes none of them. The caller does not have all values, so this is no success. The run must end all the same. |
| `cancelled-although-it-could-end` | OG-033 | `check` fails while `payEach` works on the first refund. More refunds can come, so its input is open, and it is cancelled at once. The host would give it time, but it is not left to end. |
| `left-to-end-because-it-takes-no-more` | OG-033, OG-053 | `check` fails while `payFirst` works. Its input is open too, but it has said that it takes no more. So it is left to end. |
| `cancel-reaches-a-payment-within` | OG-036, OG-039 | The caller cancels while a payment works in a graph within. It is cancelled at once, although the host would give it time to end. |
| `nothing-begins-after-a-stop-2` | OG-033 | `check` fails. `pay` already has its value and waits only for `silent`. `book` waits for the value of `slow`. Both `silent` and `slow` still end well, and neither `pay` nor `book` begins. |
| `input-breaks-off-while-a-run-works` | OG-027, OG-038 | The run hands the refund back at once, and the caller breaks off while the payment works. The run at work goes on to its end, and then the whole ends. |
| `several-for-one-that-uses-no-input` | OG-023, OG-052 | The feed gives two values, and `restart` uses no input. Both values count as taken, and `restart` is called once, without a value. |
| `takes-one-at-most-and-uses-none` | OG-023, OG-051, OG-052 | The kind says two things about `restart`: it takes at most one value, and it uses no input. The second decides. |
| `a-fact-from-the-host` | OG-023, OG-051 | The kind does not say how many values the payment takes, but the host does. So the graph is refused before the first call. |
| `gives-more-than-the-host-said` | OG-031, OG-051 | The host says that `check` gives at most one value, and it gives two. `use` could take both, but gets neither. |
| `several-out-of-each-into-a-graph` | OG-016, OG-023 | A graph with `each` gives several receipts. The operation that takes only one of them is in another graph within. |
| `a-circle-further-down` | OG-016, OG-020, OG-036 | Two graphs within call each other. The graph that was asked for is not part of the circle. The payment is not made. |
| `sign-in-and-a-refused-call-within` | OG-016, OG-024 | `check` lacks a sign-in, and the host will not call `pay`, which is in a graph within. A sign-in would not help, so the caller is not asked for one. |
| `nobody-uses-the-receipt` | OG-033, OG-034, OG-056 | No edge takes what `pay` answers. The payment is made all the same, the run waits for it, and it fails if the payment fails. |
| `nothing-for-the-caller` | OG-034, OG-056 | No edge leads to `$output`. Both operations are called, and the run ends in success without a value. |
| `the-binding-leaves-a-member-out` | OG-033, OG-052 | The binding hands on two of three members. That is what its author wanted, and no loss. |
| `large-numbers-out-of-a-call` | OG-031, OG-036 | Numbers that do not fit into a double come out of a call as they were given, as a value and in a report. |

## New in the format

| Member | Why it is needed |
| --- | --- |
| `openAtMost` in a result | Without it, nothing says that a host kept to its places |
| `callsAtOnce` above 1 | Most of OG-032 is about how several places are shared |
| `wholeInput` in `host` | OG-032 treats a caller who can still give values differently |
| `usesInput` in a script | A kind can say that a binding takes at most one value, and that it uses none |
| `leavesOut` in a script | Shows that what a binding leaves out counts as taken |
| `lingers` in a script | A cancelled call can need a moment to end, and keeps its place until then |
| `"own"` for `timeLimit` | OG-032 asks the host for a limit of its own. If the case gives one, that cannot be seen |
| A number for `saysTaken` | What a supplier says can differ from what it was handed |
| `afterwards` in a run | Shows in the next run that a replacement took place |

Two descriptions are more exact: when `saysNoMore` is said, and how a caller goes away (`goneAfterOutputs`).
