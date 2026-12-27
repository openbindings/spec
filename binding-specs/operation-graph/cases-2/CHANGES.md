# What is new, and why

25 to 27 December 2026. Compared with the [first cases](../cases/README.md).

The parts for 25 and 26 December name the rules as they were then. Since 27 December, OG-032 holds only
two results. What it said about places, room and time is in [the execution pattern](../execution-pattern.md),
and so are the naming of what is not known (`named`), the causes of a report and the counting of levels.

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

## Changed on 26 December

The text now says that a runner waits where it is not known what a binding takes or gives. So these
older cases have another result, or needed another script. Everything else is as it was.

| Case | Rules | What changed |
| --- | --- | --- |
| `not-known-and-the-check-fails` in [facts.json](../cases/facts.json) | OG-029, OG-031 | The payment is never made. Before, it could be made |
| `one-place-and-nothing-known`, in both folders | OG-029, OG-032 | One place is enough, because the second call waits for the first. Before, the host refused |
| `two-places-and-nothing-known` in [places.json](places.json) | OG-029, OG-032 | Two places are enough, and only one is used |
| `within-that-began-nothing` in [stop.json](../cases/stop.json) | OG-029, OG-031 | Same result. The kind of `watch` now says that it can give several values, or its value would be held back. Nothing is known about what `pay` takes, or the graph would be refused |

New are the cases in [waiting.json](waiting.json). None of them rests on the undecided question.

| Case | Rules | What it shows |
| --- | --- | --- |
| `check-gives-a-value-and-fails` | OG-031, OG-046, OG-051 | `check` gives a value and then fails. Its kind does not say how many values it can give, so the value is held back until the call has ended, and `pay` is never called. That `pay` can take several values makes no difference. If the host says that `check` can give several, `pay` can have acted on the first one. |
| `not-known-beside-one-that-gives-several` | OG-029, OG-031, OG-051 | Two operations lead to `use`, which takes several values. It is known that `feed` gives several, so its value moves on at once, although the call is not over. It is not known what `check` gives, so its value waits for the end of its call, and that call fails. |
| `one-feed-and-two-readers` | OG-029, OG-049, OG-051 | A feed gives two values and then fails. `show` is known to take several values and gets both as they come. Nothing is known about `pay`, so it waits for the end of the feed and is never called. |
| `two-ways-into-one-that-is-not-known` | OG-029, OG-049, OG-051 | `check` has ended well and `audit` is still at work. Nothing is known about `pay`, so it waits for both. `audit` fails, and nothing is paid. |
| `the-caller-talks-to-one-that-is-not-known` | OG-029, OG-031 | Only the caller feeds `echo`, and only the caller gets what it gives. Nothing is known about it, and nothing is held back: the caller gives the second value only after getting the first answer. For the same reason no runner may keep the values until the end. |
| `the-caller-gets-it-and-then-it-fails` | OG-031, OG-035 | `check` gives a value and then fails, and its kind does not say how many values it can give. The caller still gets the value. |
| `not-known-in-a-graph-within` | OG-019, OG-031, OG-051 | The same `check` stands in a graph within. There, its value is held back in front of `$output` too. Otherwise the payment outside would act on it. |
| `not-known-within-behind-a-feed-that-fails` | OG-019, OG-029 | The feed fails after its first value. Inside the graph that it feeds, nothing is known about `pay`. It waits until the feed has ended, as it would outside. |
| `a-live-stream-in-front-of-one-that-is-not-known` | OG-029, OG-032, OG-046, OG-051 | `log` never ends. If nothing is known about `filter`, it never begins, and the host's limit for waiting ends the run. If the host says what `filter` takes and gives, the stream flows on. |
| `a-live-log-beside-a-value-that-is-held-back` | OG-031, OG-032, OG-045 | The caller reads a log that goes on without end. Beside it, `check` has given a value and does not end. The kind does not say how many it can give, so the value is held back, and `file` waits for it. The host's limit for waiting ends the run, although the log still delivers. |
| `a-log-that-delivers` | OG-032, OG-045 | The host has few places, and nothing may wait longer than a second. The log gives a value every 300 milliseconds and works for more than two seconds. Nothing waits, so the run goes on to its end. |
| `a-log-that-is-silent-at-first` | OG-032, OG-045 | Two logs say nothing for longer than the host lets anything wait. The first shows that its answer has begun, as a service does with the status and headers of a response. So nothing waits for an answer, and the run goes on. The second shows nothing, and the host's limit ends the run. |
| `held-back-values-fill-the-host` | OG-031, OG-032 | `check` gives a hundred values, and its kind does not say how many it can give. The host can hold ten. Letting `check` wait would not help, because only its end frees the values. So the host stops the run. A host without such a setting holds all of them. |
| `a-graph-within-is-at-work-when-the-outer-one-stops` | OG-033, OG-035, OG-036 | `check` fails while `pay` works in a graph within. The payment is left to end. `book` would come next in that graph and does not begin. |
| `another-sign-in` | OG-033, OG-046 | The service refuses the first sign-in. The kind of `pay` says that such a request was not carried out, and permits a further invocation. The host may ask the same supplier once more with another sign-in. It is still one call, and one payment. Or the run ends and asks for a sign-in. |
| `another-sign-in-is-refused-too` | OG-033, OG-035 | The service refuses every sign-in. The host may ask once more, and never a third time, although nothing was carried out. |
| `another-sign-in-is-not-permitted` | OG-033, OG-035 | The service refuses the sign-in, but a condition of the kind is not met, for example because a redirect was followed. So the call fails, and nothing is asked twice. |
| `another-sign-in-is-in-the-report` | OG-033, OG-036 | `pay` succeeds with a second sign-in, and then `book` fails. The report counts one call of `pay`, and names the second invocation. |
| `no-other-sign-in-after-the-stop` | OG-033 | `check` fails while `pay` is still open, and `pay` is left to end. It ends in context required. Its kind would permit a further invocation, but the run has stopped, so nobody asks it again. |
| `only-the-answer-decides` | OG-023, OG-031, OG-051 | The kind of `invoice` says that the answer can be one value or a series, and that only the answer decides. So it is not known, and the graph is not refused although `pay` takes one value. One value comes, and it is paid. |
| `a-conversation-in-a-graph-within` | OG-019, OG-029, OG-031 | Graphs that only pass on what the caller and `echo` say to each other. The caller gives the second value only after getting the first answer. Nothing is known about `echo`, and nothing is held back, as if the caller had called it directly. |
| `the-input-breaks-off-in-front-of-one-that-is-not-known` | OG-029, OG-038, OG-046 | The caller's input breaks off after one value. If nothing is known about `pay`, it can have paid. If it is known that it takes one value, it has not begun. |
| `the-caller-gets-it-and-then-it-is-refused` | OG-031, OG-035, OG-046 | `check` gives a value, and then says that nothing was carried out. If it is not known how many values it gives, the caller has got one, and the run has failed. If it is known that it gives one, the caller gets nothing, and the run is refused. |
| `for-the-caller-and-for-a-node` | OG-031 | What `check` gives goes to the caller and to `pay`, and it is not known how many values it gives. The caller gets the value at once and only once. `pay` gets it after the call has ended in success. |
| `begun-and-then-nothing` | OG-032, OG-045 | Status and headers are there, and then nothing comes any more. The kind says that `pay` gives one value. So the call still waits, and the host's limit ends the run. |
| `waiting-values-fill-the-host` | OG-029, OG-032, OG-051 | `reserve` has ended well. Then `feed` gives a hundred values, and it is not known what `use` takes. So they wait in front of it, and the host can hold ten. The run fails after the reservation was made. A host without such a setting holds all of them. |
| `a-graph-in-another-document` | OG-016, OG-017, OG-041 | `main` and `shop` both have a dependency `bank`, and `main` reaches the graph `order` in `shop`. That graph uses only what the host chose and stored for `shop`. If that is missing, the bank and the sign-in of `main` never take its place. |
| `values-before-a-failure` | OG-031, OG-046 | `read` gives two values to the caller and to `sum`, and `sum` fails at the end. The run ends by itself and nobody needs a value earlier, so a runner may hand over the values at the end. It hands them over all the same. |

| New in the format | Why it is needed |
| --- | --- |
| `named` in a result | OG-051 asks the runner to name what is not known before the first call |
| `waitLimit` in `host`, `pauseMs` in a script | OG-032 limits what waits, and not a run that delivers |
| `showsBeginning` in a script | A call whose answer has begun does not wait for an answer (OG-032) |
| `refusesSignIn` and `permitsAnother` in a script, `invocations` in a result, `askedAgain` in a report | OG-033 lets the host ask the same supplier once more only if its kind permits that, counts both as one call, and has the report name it |
| `stored` in `host` | Two documents can have different sign-ins for the same service |

## Changed on 27 December

A graph that is the supplier of a node is now called like any other operation. The outer graph does
not steer, check or report what happens in it (OG-019, OG-033). So nine older cases have other
results.

| Case | Rules | What changed |
| --- | --- | --- |
| `a-graph-within-is-at-work-when-the-outer-one-stops` in [waiting.json](waiting.json) | OG-019, OG-033 | `book` is called after the outer run has stopped, because `order` is left to end as a whole. Before, only the payment ended |
| `check-fails-while-payEach-pays` in [stop.json](../cases/stop.json) | OG-019, OG-033 | The input of `payEach` is open, so the call is cancelled, with the payment in it. Before, the payment was left to end. This result rests on the first open question |
| `within-is-not-valid` in [nesting.json](../cases/nesting.json), two runs | OG-016, OG-024 | A second result: the mistake shows when the graph within is called, and the payment before it was made |
| `a-graph-in-another-document` in [waiting.json](waiting.json), first run | OG-016, OG-024 | A second result, for the same reason |
| `within-that-began-nothing` in [stop.json](../cases/stop.json) | OG-035 | `order` was cancelled, so it may have acted. That it had no effect is still right if it says so. Before, only that was right |
| `not-known-within-behind-a-feed-that-fails` in [waiting.json](waiting.json) | OG-035 | The same |
| `cancel-reaches-a-graph-within` in [nesting.json](../cases/nesting.json), two runs | OG-036 | The report need not hold what the graph within says of itself. Calls and effects are the same |
| `cancel-reaches-a-payment-within` in [stopping.json](stopping.json) | OG-036 | The same |
| `cancel-after-two-payments` in [each.json](../cases/each.json) | OG-036 | The same. Two results are left of four, because the others differed only in that part |

New are the cases in [within.json](within.json). None of them rests on the first open question.

| Case | Rules | What it shows |
| --- | --- | --- |
| `a-graph-or-a-service` | OG-019, OG-033, OG-034, OG-035 | `settleRefund` is a graph that pays and then notifies, or one service that does both. The outer graph gets the same from each: the same ending, the same values, the same count of its calls. If `check` fails while `settleRefund` works, the payment is made and the customer is notified, with the graph as with the service. An edge from `check` to `settle` would prevent both. |
| `an-open-input-within` | OG-019, OG-033, OG-035, OG-039 | More refunds can come, so the input of `settleRefund` is open when `check` fails. The call is cancelled as a whole and at once, although the host would give it time. A graph is no exception, not even in the middle of a payment. |
| `the-time-after-a-stop-ends-a-graph-within` | OG-033, OG-035, OG-053 | `check` fails, and `order` is left to end. It pays, and then waits for `notify`, which never ends. When the host's time after a stop is up, `order` is cancelled with everything in it. |
| `cancel-ends-every-step-within` | OG-019, OG-039 | The caller cancels while `order` pays. That is no stop: the payment is cancelled at once, and `book`, the next step within, does not begin. |
| `no-supplier-within` | OG-016, OG-017, OG-024, OG-046 | Nobody chose between the two ways to archive, which happens in a graph within. A host that knows it beforehand refuses, and nothing is paid. Otherwise it shows when `file` is called, after the payment. If `file` is never called, the run ends in success. |
| `a-sign-in-known-to-be-missing-within` | OG-024, OG-034, OG-043 | The host knows before the first call that a sign-in is missing for the second step. Nothing is called, also not the fee before it. It makes no difference whether that step is a service, or a graph in which the last call needs the sign-in. |
| `a-circle-that-the-host-chose` | OG-016, OG-020 | A graph pays and then calls its dependency `next`. If the host chose the same graph for it, the graph is within itself. It is refused, and nothing is paid. With another choice there is no circle. |
| `another-sign-in-within-after-an-outer-stop` | OG-019, OG-033, OG-035, OG-040 | `check` fails, and `order` is left to end. Within `order`, the service then refuses the sign-in. That run has not stopped, so its host may ask once more. The outer run does not ask again for `order`. |
| `supplier-replaced-within-before-it-begins` | OG-018, OG-019, OG-054 | While `reserve` works, the host gets another way to pay. `pay` is in a graph within that has not begun. The outer graph says nothing about its suppliers. They are settled when its run begins, unless the host has fixed them before. So the payment goes either way, and it is made once. |
| `a-wrong-name-in-the-context-within` | OG-016, OG-024, OG-042 | The caller gives context for `order`, a graph within, and names a node there that does not exist. The outer run is not refused for that name itself. If the mistake is known before the first call, nothing is called. Otherwise it shows when `order` is called, and the fee has been taken. |

Three more are in [before.json](before.json). The last one rests on the first open question.

| Case | Rules | What it shows |
| --- | --- | --- |
| `a-missing-sign-in-chooses-nothing` | OG-016, OG-017 | There are two ways to pay, and nobody chose. The host knows that the sign-in for the first is missing. That does not make the second the chosen one: both kinds are supported, so there is no supplier. If the host chose the second, it pays. |
| `a-binding-that-cannot-be-read-chooses-nothing` | OG-009, OG-016, OG-017 | The reference of one binding leads nowhere. Nobody knows which operation it belongs to. So the one other way to pay does not count as chosen, and nothing is paid. |
| `supplier-replaced-between-two-payments` | OG-018, OG-027 | The first payment is at work when the host gets another way to pay. The suppliers were settled when the whole began. So the second payment goes the old way too, or the whole stops. It never goes the new way. |

| New in the format | Why it is needed |
| --- | --- |
| `tests` on a case or a run | Says that it shows [the execution pattern](../execution-pattern.md) or a host, and not the kind. No case was taken away for that |

`within` is gone from the notation for reports, because the kind no longer asks for it. `permitsAnother`
now says that the kind names no number. Then there is one further attempt at most (OG-033). Four
marked cases say which part of their result is the kind's all the same. Some cases name other rules than before, because OG-021, OG-037 and OG-044 are no longer rules.
