# Conformance corpus for the Usage 7.7 kind candidate

This folder is informative. It holds language-neutral cases for the candidate
[`openbindings.usage-7.7@1`](../openbindings.usage-7.7.md). Where a case and the document differ,
the document governs, and the difference is a defect in one of them.

| File | Holds |
| --- | --- |
| [`source.json`](source.json) | 59 cases. The source data, the checks on the whole file, and words the edition does not have |
| [`binding.json`](binding.json) | 61 cases. The binding data, the command, what is left out of it, context, and the order of refusals |
| [`values.json`](values.json) | 122 cases. The native input, the three forms of `input`, names, and what each value sends |
| [`words.json`](words.json) | 117 cases. The words: their order, how a value is written, `--`, and where each value lands |
| [`streams.json`](streams.json) | 65 cases. Standard input, reading `text` and `json`, and which output is read |
| [`outcomes.json`](outcomes.json) | 23 cases. Exit statuses, `output`, `failure` and the outcomes |
| [`lines.json`](lines.json) | 47 cases. Outputs in JSON Lines |
| [`tools.json`](tools.json) | 10 cases. Shortened descriptions of tools |
| [`files/`](files/) | The Usage files the cases name. None describes a complete real tool |
| [`format.json`](format.json) | What each member of a case means, and how to run and compare |

A case gives a source, the data of a binding, an input value and context, what the tool does, and
what must happen: the exact words and standard input with the output values and the outcome, or a
refusal. No tool needs to be installed. A runner can act the tool's part from `run`, or put a
stand-in program in its place that records what it is given.

The expected results were written by hand from the rules. No parser produced them. Where one of
Usage's own two parsers reads the words of a case in another way, `parsersDiffer` says so.

Refusing is always allowed before a run has started (US77-005). A reader that stands on Usage's own
library refuses a whole file in which one command has two default outputs, or a word has a value that
Usage does not have. The four `format-two-defaults` cases and the five `value-in` cases do not apply to
it.

## Rules no case covers

83 of 93 rules have a case. These have none:

| Rules | Why |
| --- | --- |
| US77-001, US77-002, US77-003, US77-006, US77-008 | Conventions of the document and its authorities, which no call shows |
| US77-028 | That a run is started once and never again shows only with a real run, by a tool that counts its starts |
| US77-029 | What a way of making a run does to the words shows only with a real run, by a tool that records them |
| US77-086 | What a tool takes from its environment is the tool's own behaviour |
| US77-088 | A rule for authors. Nothing is refused for it |
| US77-093 | Limits with no behaviour of their own |

Some rules have a part that no case shows. A slow caller (US77-079), a time limit and a caller that
leaves between two lines (US77-031) need time to pass. A tool that is its own implementation and
returns 256, which is exit status 0 on Unix, needs a real run (US77-054). Standard error is not among the
members of a case (US77-071).

## Rule to cases

| Rule | Label | Cases |
| --- | --- | --- |
| US77-001 | convention | None |
| US77-002 | convention | None |
| US77-003 | convention | None |
| US77-004 | convention | tool-itself |
| US77-005 | convention | program-would-not-help, program-not-allowed, order-input-before-implementation, never-starts |
| US77-006 | convention | None |
| US77-007 | pin | name-library-prefix, dash-short |
| US77-008 | convention | None |
| US77-009 | convention | file-absent, file-not-text, file-other-member, file-x-member, example-section-4 |
| US77-010 | pin | file-not-kdl, edition-newer-line, edition-newer-patch, edition-ten, edition-same, edition-older, edition-not-a-version, include, bin-missing, bin-path, example-section-4, script-comments, edition-suffix |
| US77-011 | pin | unknown-top, unknown-elsewhere, unknown-in-flag, unknown-in-flag-above, unknown-in-flag-above-given, unknown-in-arg, unknown-in-global, unknown-in-cmd, unknown-in-flagset, unknown-in-output, unknown-in-other-output, unknown-in-example, unknown-in-complete, unknown-in-flag-argument, unknown-in-select, unknown-in-config, unknown-in-config-off, unknown-in-config-required, unknown-in-config-output, flagset-unknown, flagset-argument, form-equals, form-several-with-space, form-no-brackets, value-in-output, value-in-arg, value-in-flag, value-in-flag-action, value-in-unused-word |
| US77-012 | pin | twice-bin, twice-select, twice-select-elsewhere, twice-output, twice-output-top, twice-default-node, twice-property |
| US77-013 | convention | include, schema-file, mount |
| US77-014 | convention | member-unknown, member-x, member-format-wrong, member-stdinFraming-wrong, member-input-wrong, member-input-slot-wrong, member-output-wrong, member-failure-zero, member-failure-fraction, member-expression-wrong, map-unknown-member, command-array-empty, lines-framing-wrong |
| US77-015 | convention | command-top, command-nested, command-with-space, command-alias, member-command-wrong, member-command-empty, member-command-space-after, command-array, command-array-same, command-array-empty, papers-check, curl |
| US77-016 | convention | command-unknown, command-unknown-nested, command-twice, order-binding-before-input |
| US77-017 | incorporated | command-not-callable |
| US77-018 | incorporated | program-other-name |
| US77-019 | incorporated | format-two-defaults-inherited, format-hidden, format-middle-refines |
| US77-020 | pin | format-inherited, format-hidden, format-middle-refines |
| US77-021 | convention | format-default, format-shared, format-default-named, format-unknown, format-none-usual, format-only-selected, format-two-defaults, format-hidden |
| US77-022 | pin | format-default, format-default-named, format-none-usual, format-only, format-only-named, format-only-selected, format-two-defaults, format-two-defaults-named, format-two-defaults-other, format-two-defaults-inherited |
| US77-023 | pin | example-section-4, format-shared, format-default-named, format-own, format-default-without-flag, format-no-way, format-only-named, format-select-above, format-two-defaults-named, format-two-defaults-other, format-select-no-value, lines-named, papers-check, select-label |
| US77-024 | convention | unknown-in-config-output, format-variable, format-other-default, format-same-default, format-variable-off, format-variable-stuck, format-as-flag, format-as-flag-false |
| US77-025 | incorporated | json-value, format-default, format-shared, format-media-type, format-middle-refines, lines-named |
| US77-026 | convention | json-value, format-without-outputs, framing-with-outputs, lines-by-binding, lines-framing-wrong |
| US77-027 | convention | second-value, map-empty-second, inputs-repeat-equal, inputs-singleton-equal, inputs-off-on, inputs-omit-on, stdin-join, stdin-empty-pair, stdin-fixed, stdin-per-value, stdin-late-invalid, stdin-json-pair |
| US77-028 | convention | None |
| US77-029 | convention | None |
| US77-030 | convention | lines |
| US77-031 | convention | lines-caller-stops |
| US77-032 | convention | program-unknown, never-starts, no-status-unknown |
| US77-033 | convention | lines-output-fails, lines-not-json, lines-failure-late |
| US77-034 | convention | unknown-in-flag, unknown-in-flag-above-given, order-context-form-first, order-binding-before-input, order-input-before-implementation, order-input-before-context |
| US77-035 | convention | flagset-overlap-lost, flagset-nested-own, order-binding-before-input, order-input-before-implementation, native, native-null, expression-not-object, native-flags-list, native-other-member, name-short-refused, name-case, name-argument-unknown, name-shared, papers-check |
| US77-036 | convention | member-input-wrong, no-input, native, native-null, extra-members-expression, expression, expression-undefined, expression-not-object |
| US77-037 | convention | member-input-slot-wrong, stdin-star, map-unknown-member, map, map-absent, map-star-is-a-name, map-not-object, map-constant-none, map-mixed-null, map-mixed-omitted, map-mixed-object, map-stdin-read, map-star-read, papers-check |
| US77-038 | convention | map-no-place, map-empty-false, map-empty-null, map-empty-groups, map-constant-flag, map-constant-argv-stdin, map-constant-none, map-empty-second, map-empty-required, map-extra-member, extra-members-map |
| US77-039 | convention | map-unknown-flag, map-unknown-argument |
| US77-040 | pin | name-short, name-short-refused, name-library-prefix, name-ellipsis, name-ellipsis-sign, switch-negate-only, label-twice, label-twice-one-given |
| US77-041 | pin | name-several, name-dashes, name-ellipsis-sign, form-equals, form-dots-inside, form-dots-inside-optional, form-dots-twice, form-brackets-inside, name-dashes-no-space, form-several-with-space, form-no-brackets, form-sigil-inside, form-sigil-inside-required, separator-several-names |
| US77-042 | convention | name-case |
| US77-043 | incorporated | flagset-own, flagset-unknown, flagset-argument, name-flag-above-too, scope-middle, order-levels, global-own, global-parent, global-top, format-select-above, flagset-twice, flagset-overlap, flagset-overlap-lost, flagset-nested-own |
| US77-044 | convention | name-flag-twice, name-argument-twice, name-flag-above-too, name-flag-nearest |
| US77-045 | pin | name-several, switch-on, switch-on-negate, switch-null, switch-text, text-null, text-number, text-true, text-object, text-list, text-list-null, repeat-list, repeat-one, repeat-empty, arguments-list, arguments-empty-list, name-ellipsis, name-ellipsis-sign, flag-var-max, delimiter-flag-list, count, count-off, count-one, count-two, count-zero, count-absent, count-decimal, count-near, count-fraction, count-negative, count-huge, count-text, count-null, count-list, count-short, count-repeatable, count-repeatable-zero, count-repeatable-few, count-repeatable-many, curl, papers-optional-value, value-optional, default-missing, optional-long-empty, optional-long-leading-equals |
| US77-046 | convention | switch-off, repeat-empty, arguments-empty-list, required-exclusive-off, required-empty-list, overrides-off, count-zero, count-required-zero, count-zero-default, count-repeatable-zero |
| US77-047 | pin | unknown-in-config-off, switch-off, switch-off-negate, switch-off-bool-value, switch-off-bool-value-short, switch-off-bool-value-short-default, switch-off-default-false, switch-off-default, switch-off-default-if, switch-off-env, switch-off-config, format-variable-off, format-variable-stuck, negate-other-spelling-off |
| US77-048 | convention | default-not-sent, choices-not-checked, required-from-variable, help-when-nothing, help-flag-before, help-flag-after, flag-var-max, count-zero-default, count-repeatable-zero, count-repeatable-few, count-repeatable-many |
| US77-049 | convention | unknown-in-config-required, map-empty-required, required-flag, required-argument, required-from-variable, required-exclusive, required-exclusive-off, required-empty-list, required-config, required-set-false, required-sigil, required-default-if, required-and-condition, required-argument-and-condition, required-overridden, required-overrides, count-required, count-required-zero, count-required-absent, count-zero-default |
| US77-050 | convention | overrides, overrides-off, overrides-bare-name, overrides-label, overrides-name-beside-label, overrides-itself, overrides-itself-once, required-overridden, required-overrides, count-overrides-itself, count-overrides-itself-once |
| US77-051 | convention | zero-byte, surrogate, unicode, stdin-zero-byte |
| US77-052 | convention | member-output-wrong, output-expression, output-none |
| US77-053 | convention | member-failure-zero, member-failure-fraction, failure-list, failure-list-no-output, windows-status, failure-expression, failure-expression-undefined, failure-expression-null, failure-expression-false, lines-failure-list, lines-failure-expression, lines-last-listed, papers-check, rg-no-match |
| US77-054 | pin | signal, signal-with-failure, windows-status |
| US77-055 | convention | member-expression-wrong, expression, expression-fails, whole-stdin-empty, output-fails, lines-output-fails |
| US77-056 | convention | extra-members-expression, whole-stdin-one, whole-stdin-empty, whole-stdin-direct, output-status, failure-expression, lines-output-whole |
| US77-057 | convention | output-status, lines-output-no-status |
| US77-058 | pin | multicall, flagset-own, help-flag-before, scope-middle, order-levels, order-file, global-own, global-parent, global-top, papers-check, git-log, curl, name-flag-nearest, terminator-before-next, terminator-full, terminator-nothing-after, terminator-next-value, terminator-no-limit, terminator-two-lists, terminator-before-separator, flagset-twice, flagset-overlap |
| US77-059 | pin | flag-value-automatic, negate-other-spelling, equals-long, equals-short, dash-long, dash-short, dash-allowed, dash-dash-allowed, dash-dash, dash-alone, empty-text, equals-in-value, count-one, count-two, count-short, count-repeatable, equals-short-dash, git-log, short-dash-word, value-optional, default-missing, optional-long-empty, optional-long-leading-equals |
| US77-060 | incorporated | delimiter-whole, separator-required, separator-required-only, separator-second-required, separator-then-more, separator-several-names, git-log, terminator-before-separator, separator-kept, separator-kept-after-first, separator-past-kept, separator-second-required-after-first, preserve, automatic-then-preserve, protected-scalar-preserve |
| US77-061 | pin | separator-dash, separator-dash-alone, separator-command, separator-alias, separator-help, separator-sigil, separator-other-command, separator-automatic-first, delimiter-whole-first, separator-other-command-alias, protected-scalar-preserve |
| US77-062 | pin | separator-automatic, separator-automatic-separator, separator-automatic-separator-last, separator-automatic-later, separator-automatic-and-required, separator-automatic-command, separator-automatic-sigil, separator-automatic-delimiter, automatic-then-preserve |
| US77-063 | pin | separator-dash-alone, separator-other-command-off, separator-automatic, git-checkout, preserve, protected-scalar-preserve |
| US77-064 | convention | delimiter-whole, restart-token, separator-required-only, separator-taken, separator-taken-not-given, flag-blocks-command, flag-blocks-command-global, separator-automatic-later, separator-automatic-and-required, separator-second-required, short-means-other, delimiter-flag, delimiter-argument, terminator, terminator-inside, argument-skipped, argument-after-greedy, var-max-full, var-max-not-full, var-max-over, restart-token-text, restart-token-flag-above, terminator-before-next, terminator-full, terminator-next-value, terminator-no-limit, terminator-two-lists, terminator-after-separator, terminator-automatic, terminator-option, terminator-restart, separator-kept, separator-kept-after-first, separator-past-kept, negate-same-spelling, label-twice, label-twice-one-given, negate-other-spelling, negate-other-spelling-off, separator-second-required-after-first, separator-sigil, sigil-not-given, automatic-then-preserve, protected-scalar-preserve |
| US77-065 | convention | separator-after-automatic |
| US77-066 | convention | member-stdinFraming-wrong, map-constant-argv-stdin, map-constant-none, stdin-text, stdin-text-object, stdin-text-null, stdin-surrogate, stdin-json-object, stdin-json-text, stdin-json-null, stdin-join, stdin-empty-pair, stdin-fixed, stdin-per-value, stdin-late-invalid, stdin-json-pair, papers-check, papers-tidy |
| US77-067 | convention | stdin-none, stdin-empty, stdin-empty-pair |
| US77-068 | convention | stdin-not-read |
| US77-069 | convention | output-held-open, lines-open |
| US77-070 | pin | text-exact, text-empty, text-bom, text-not-utf8, json-value, json-names-twice, json-bom, json-null, json-bad, json-two, json-nan, json-half-pair, json-empty, papers-check, papers-tidy |
| US77-071 | convention | not-a-terminal |
| US77-072 | incorporated | lines, lines-named, lines-by-binding |
| US77-073 | convention | lines |
| US77-074 | pin | lines-crlf, lines-spaces, lines-lone-cr, lines-separator-in-text, lines-empty-lines, lines-none, lines-only-empty, lines-mark, lines-mark-alone, lines-mark-later |
| US77-075 | pin | lines-last-without-end, lines-last-after-failure, lines-last-cut-by-signal, lines-last-not-json, lines-last-listed |
| US77-076 | convention | lines, lines-output, lines-lists, lines-output-same, lines-output-whole, lines-output-skips, lines-output-no-status, lines-output-fails, lines-failure-list-output |
| US77-077 | convention | lines-last-not-json, lines-output-fails, lines-not-json, lines-two-values, lines-comma, lines-value-over-lines, lines-not-text, lines-half-character, lines-same-names, lines-bad-then-failure |
| US77-078 | limit | lines-too-long, lines-much-output |
| US77-079 | convention | lines-caller-stops |
| US77-080 | convention | status, status-words, status-words-nearest, failure-list-unlisted, papers-check-2 |
| US77-081 | convention | signal, signal-with-failure, no-status-unknown, output-fails, output-not-reached, failure-list-unreadable, failure-expression-unreadable, failure-expression-fails, papers-check, papers-check-2 |
| US77-082 | convention | lines-none, lines-only-empty, lines-last-after-failure, lines-last-cut-by-signal, lines-failure-late, lines-failure-list, lines-failure-list-none, lines-failure-list-other, lines-failure-list-output, lines-unknown-end, lines-open, lines-open-failure, lines-last-listed, lines-bad-then-failure |
| US77-083 | convention | program-unknown, program-would-not-help, tool-itself, tool-itself-other-file |
| US77-084 | configuration point | program-other-name, surroundings-own, surroundings-given, surroundings-empty, tool-itself-other-file, context-not-used, context-other-member |
| US77-085 | convention | context-program-relative, context-folder-relative, context-environment-number, context-environment-name, order-context-form-first |
| US77-086 | incorporated | None |
| US77-087 | convention | surroundings-own, surroundings-given, surroundings-empty |
| US77-088 | convention | None |
| US77-089 | exclusion | mount, mount-below, mount-top, mount-top-named |
| US77-090 | exclusion | file-location, include, clause, external-subcommand, external-known, default-subcommand, default-subcommand-named, jsonl-in, output-map, stdin-star, external-argument, form-sigil-inside, switch-negate-only, count-negate, count-action, count-with-value, count-select, repeat-without-value, several-named, several-open, sigil, missing-positional, missing-positional-all, lines-in, lines-failure-expression, papers-two-words |
| US77-091 | convention | unknown-elsewhere, twice-select-elsewhere, mount-top-named, restart-token, external-subcommand, external-known, default-subcommand-named, left-out-not-given, missing-positional-all |
| US77-092 | convention | schema-file, unknown-in-example, unknown-in-complete, format-media-type, value-in-unused-word |
| US77-093 | limit | None |
