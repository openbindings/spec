# Delta conformance corpus for the OpenAPI 3.0 kind candidate

This folder is informative. It holds language-neutral vectors for the candidate
[`openbindings.openapi-3.0@1`](../openbindings.openapi-3.0.md). Where a vector and the
document differ, the document governs, and the difference is a defect in one of them.

The kind incorporates the [OpenAPI 3.1 kind document](../../openapi-3.1/openbindings.openapi-3.1.md)
and states each difference, so this corpus is a delta: it covers the differences and
shows, with a few ordinary calls, that the incorporated rules apply to OpenAPI 3.0
descriptions. The [OpenAPI 3.1 corpus](../../openapi-3.1/conformance/README.md) exercises
the incorporated rules on OpenAPI 3.1 descriptions.

| File | Holds |
| --- | --- |
| [`requests.json`](requests.json) | 102 request vectors: a complete OBI, input events, context and any resources, with the exact operation requests sent or the outcome when nothing is sent |
| [`responses.json`](responses.json) | 15 response vectors: a complete invocation and scripted responses, with the output values, outcome and code |
| [`format.json`](format.json) | The counts, and how this corpus departs from the [OpenAPI 3.1 corpus format](../../openapi-3.1/conformance/format.json) it uses |

Vectors are run and compared as the OpenAPI 3.1 corpus format describes, under the 3.1
document's request equality (§9.9), with the candidate identifier
`openbindings.openapi-3.0@1`. Every vector lists the OA30 and OA31 rules it exercises in
`rules`; the tables below are generated from those arrays. The document's examples are
Q30-001, Q30-002, Q30-012, Q30-024 and S30-001.

## Rules no vector covers

22 of the document's 26 rules have a vector. These have none:

| Rules | Why |
| --- | --- |
| OA30-001, OA30-004 to OA30-006 | Conventions of the document, its authorities and its citations, which no exchange shows |

## OA30 rule to vectors

| Rule | Label | Vectors |
| --- | --- | --- |
| OA30-001 | convention | None |
| OA30-002 | convention | Q30-001, Q30-005, Q30-006 |
| OA30-003 | convention | Q30-001, Q30-002, Q30-051 to Q30-057, Q30-060 to Q30-067, Q30-069 to Q30-074, Q30-092 to Q30-099, Q30-104, Q30-105, Q30-106, S30-001 to S30-004, S30-006 to S30-009, S30-013 to S30-015 |
| OA30-004 | convention | None |
| OA30-005 | convention | None |
| OA30-006 | incorporated | None |
| OA30-007 | convention | Q30-001, Q30-003 to Q30-006 |
| OA30-008 | pin | Q30-001, Q30-003 to Q30-005, Q30-049, Q30-050 |
| OA30-009 | convention | Q30-007, Q30-008, Q30-085, Q30-086 |
| OA30-010 | incorporated | Q30-009 to Q30-011, Q30-082 |
| OA30-011 | pin | Q30-012, Q30-013 |
| OA30-012 | pin | Q30-014 |
| OA30-013 | pin | Q30-015 to Q30-022, S30-005 |
| OA30-014 | pin | Q30-023 |
| OA30-015 | incorporated | Q30-024, Q30-025, Q30-058, Q30-071 to Q30-074, Q30-077 |
| OA30-016 | pin | Q30-024, Q30-026 to Q30-030, Q30-034, Q30-047, Q30-048, Q30-058, Q30-059, Q30-079 to Q30-084 |
| OA30-017 | pin | Q30-009, Q30-011, Q30-030, Q30-033, Q30-034, Q30-047, Q30-048, Q30-075, Q30-076, Q30-079 to Q30-084, Q30-087 to Q30-089 |
| OA30-018 | pin | Q30-023, Q30-046 |
| OA30-019 | pin | Q30-031, Q30-043 to Q30-045, Q30-068, Q30-078, Q30-084 |
| OA30-020 | pin | Q30-028, Q30-032, Q30-045, Q30-046 |
| OA30-021 | pin | Q30-035 to Q30-038 |
| OA30-022 | pin | Q30-039 |
| OA30-023 | pin | Q30-040 |
| OA30-024 | incorporated | Q30-041, Q30-042 |
| OA30-025 | exclusion | Q30-005, Q30-006 |
| OA30-026 | limit | Q30-026, Q30-028, Q30-047, S30-010 to S30-012 |

## Incorporated rules these vectors also exercise

| Rule | Vectors |
| --- | --- |
| OA31-012 | Q30-003, Q30-007, Q30-049, Q30-050 |
| OA31-015 | Q30-011 |
| OA31-020 | Q30-010 |
| OA31-023 | Q30-010, Q30-021, Q30-039, Q30-054 |
| OA31-024 | Q30-055, Q30-058, Q30-059, Q30-064 |
| OA31-026 | Q30-007 |
| OA31-032 | Q30-097 |
| OA31-033 | Q30-002, Q30-022, Q30-056, Q30-059, S30-009 |
| OA31-035 | Q30-070 |
| OA31-036 | Q30-002, Q30-056 |
| OA31-040 | S30-003, S30-006, S30-007 |
| OA31-042 | Q30-091 |
| OA31-043 | Q30-001, Q30-002, Q30-090, Q30-104, Q30-105, Q30-106, S30-001 |
| OA31-044 | Q30-090, Q30-091, Q30-104, Q30-105, Q30-106 |
| OA31-046 | S30-002, S30-003, S30-008 |
| OA31-053 | Q30-016 |
| OA31-054 | Q30-017 |
| OA31-055 | Q30-015, Q30-016, Q30-018 to Q30-020, Q30-071, Q30-074, Q30-092 |
| OA31-058 | Q30-001, Q30-051 to Q30-053 |
| OA31-059 | Q30-051 to Q30-053, Q30-075 to Q30-077 |
| OA31-064 | Q30-098, Q30-099 |
| OA31-070 | Q30-012 |
| OA31-071 | Q30-012, Q30-013 |
| OA31-072 | Q30-014 |
| OA31-073 | Q30-002, Q30-022, Q30-026 to Q30-028, Q30-047, Q30-058, Q30-080 |
| OA31-076 | Q30-023 |
| OA31-077 | Q30-023 |
| OA31-078 | Q30-009, Q30-011, Q30-023 to Q30-025, Q30-027, Q30-058 to Q30-063, Q30-068, Q30-079, Q30-080, Q30-082 to Q30-084, Q30-087 to Q30-089 |
| OA31-080 | Q30-024, Q30-029, Q30-030, Q30-072, Q30-073 |
| OA31-081 | Q30-011, Q30-023, Q30-024, Q30-028, Q30-032, Q30-045, Q30-046 |
| OA31-082 | Q30-009, Q30-024 to Q30-026, Q30-029, Q30-047, Q30-058, Q30-059, Q30-071, Q30-072, Q30-073, Q30-074, Q30-079 |
| OA31-083 | Q30-078 |
| OA31-088 | Q30-037 |
| OA31-089 | Q30-035 to Q30-038 |
| OA31-090 | Q30-039 |
| OA31-097 | Q30-040, Q30-094 to Q30-096 |
| OA31-098 | Q30-041, Q30-092 to Q30-099 |
| OA31-100 | Q30-040 to Q30-042, Q30-092 to Q30-097 |
| OA31-101 | Q30-001, Q30-040, Q30-098, Q30-099 |
| OA31-103 | Q30-041 |
| OA31-104 | Q30-065 to Q30-067 |
| OA31-105 | Q30-001, Q30-008, Q30-055, Q30-057, Q30-069, Q30-070, Q30-085, Q30-086, S30-009 |
| OA31-106 | Q30-065 |
| OA31-116 | Q30-002, Q30-024, Q30-066 |
| OA31-117 | S30-001 to S30-009 |
| OA31-118 | S30-010 to S30-012 |
| OA31-121 | S30-001, S30-002, S30-005, S30-008, S30-010 to S30-012, S30-014 |
| OA31-124 | S30-004 |
| OA31-125 | S30-004 |
| OA31-130 | Q30-042, Q30-093, S30-004 |
| OA31-137 | S30-013 to S30-015 |
| OA31-138 | S30-013 |
| OA31-140 | S30-015 |
| OA31-141 | S30-013, S30-015 |
| OA31-143 | S30-015 |
