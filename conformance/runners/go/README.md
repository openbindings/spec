# OpenBindings · historical Go conformance runner

This harness replays document and tool fixtures using the archived
[Go SDK](https://github.com/openbindings/openbindings-go). Use it to
investigate historical behavior. Current SDK development lives in
[openbindings/sdk](https://github.com/openbindings/sdk).

## Run

The [module](go.mod) expects an `openbindings-go` checkout beside the
`spec` checkout. Use the revision recorded in the
[historical replay workflow](../../../.github/workflows/historical-compatibility.yml).
With the sibling checkout in place, run from the specification repository root:

```sh
cd conformance/runners/go
GOWORK=off go run .
```

The relative replacement still applies with `GOWORK=off`. A checkout of
the specification alone cannot resolve it.

Flags:

```
  -corpus PATH    path to the conformance/ directory (auto-detected by default)
  -rule  RULE     limit to fixtures for one rule, e.g. OBI-D-03
  -verbose        print per-test pass/fail
  -json           emit JSON summary instead of human output
```

## Exit codes

- `0` — all tests passed
- `1` — one or more mismatches against the SDK
- `2` — usage / IO error

## What "pass" means here

For each test case, the runner unmarshals the embedded `document` into the SDK's `Interface` type and calls `Validate()`. It treats "no parse error AND no validate error" as the SDK's *valid* verdict. The SDK's verdict is then compared against the fixture's `valid` field.

The runner does NOT verify the fixture's `violates` set against the SDK's reported errors, because the Go SDK does not currently emit OBI-D-## rule identifiers in its error output. SDKs that do report rule IDs SHOULD additionally verify the SDK's report contains at least the listed `violates` rules (minimum-set semantics per the corpus README).
