# Delta conformance corpus for the OpenAPI 2.0 kind candidate

This folder is informative. It holds language-neutral vectors for the candidate
[`openbindings.openapi-2.0@1`](../openbindings.openapi-2.0.md). Where a vector and the
document differ, the document governs, and the difference is a defect in one of them.

The kind incorporates the [OpenAPI 3.1 kind document](../../openapi-3.1/openbindings.openapi-3.1.md)
and states each difference, so this corpus is a delta: it covers the differences and
shows, with a few ordinary calls, that the incorporated rules apply to OpenAPI 2.0
descriptions. The [OpenAPI 3.1 corpus](../../openapi-3.1/conformance/README.md) exercises
the incorporated rules on OpenAPI 3.1 descriptions.

| File | Holds |
| --- | --- |
| [`requests.json`](requests.json) | 275 request vectors: a complete OBI, input events, context and any resources, with the exact operation requests sent or the outcome when nothing is sent |
| [`responses.json`](responses.json) | 49 response vectors: a complete invocation and scripted responses, with the output values, outcome and code |
| [`format.json`](format.json) | The counts, and how this corpus departs from the [OpenAPI 3.1 corpus format](../../openapi-3.1/conformance/format.json) it uses |

Vectors are run and compared as the OpenAPI 3.1 corpus format describes at the revision
OA20-003 names, under the 3.1 document's request equality (§9.9), with the candidate identifier
`openbindings.openapi-2.0@1`. Every vector lists the OA20 and OA31 rules it exercises in
`rules`; the tables below are generated from those arrays. The document's examples are
Q20-001, Q20-002, S20-001 and S20-002.

## Rules no vector covers

43 of the document's 48 rules have a vector. These have none:

| Rules | Why |
| --- | --- |
| OA20-001 and OA20-004 to OA20-006 | Conventions of the document, its authorities and its citations, which no exchange shows |
| OA20-044 | It changes nothing in the rules on repeats, which the 3.1 corpus exercises |

## OA20 rule to vectors

| Rule | Label | Vectors |
| --- | --- | --- |
| OA20-001 | convention | None |
| OA20-002 | convention | Q20-001, Q20-007 |
| OA20-003 | convention | Q20-001, Q20-031, Q20-163, Q20-164, Q20-171, Q20-234 to Q20-236, Q20-240, Q20-241, Q20-248 to Q20-253, Q20-274, Q20-275, Q20-276, Q20-277, S20-001, S20-008, S20-018, S20-023, S20-027, S20-044 to S20-047 |
| OA20-004 | convention | None |
| OA20-005 | convention | None |
| OA20-006 | convention | None |
| OA20-007 | convention | Q20-001, Q20-006 to Q20-008 |
| OA20-008 | pin | Q20-011, Q20-146 |
| OA20-009 | pin | Q20-001, Q20-003 to Q20-006 |
| OA20-010 | convention | Q20-009, Q20-010, Q20-207 to Q20-210, S20-037 |
| OA20-011 | incorporated | Q20-011 to Q20-013, Q20-035, Q20-037, Q20-046, Q20-047, Q20-063 |
| OA20-012 | pin | Q20-013 |
| OA20-013 | pin | Q20-013 |
| OA20-014 | convention | Q20-001, Q20-014 to Q20-017, Q20-175, Q20-178, S20-033, S20-042, S20-043 |
| OA20-015 | pin | Q20-001, Q20-009, Q20-015 |
| OA20-016 | pin | Q20-018 |
| OA20-017 | pin | Q20-135, Q20-136, Q20-139, Q20-140, Q20-165, Q20-166, Q20-179, Q20-182 |
| OA20-018 | pin | Q20-021 to Q20-025, Q20-212 to Q20-217 |
| OA20-019 | convention | Q20-002, Q20-018 to Q20-020, Q20-195, Q20-198, Q20-237 to Q20-239, Q20-275, Q20-276, Q20-277 |
| OA20-020 | convention | Q20-002, Q20-026 to Q20-030, Q20-118, Q20-198, Q20-199 |
| OA20-021 | pin | Q20-032 to Q20-047, Q20-205, Q20-206 |
| OA20-022 | incorporated | Q20-001, Q20-002, Q20-048 to Q20-053, Q20-065 to Q20-069, Q20-132 |
| OA20-023 | pin | Q20-052, Q20-054 to Q20-059, Q20-266 |
| OA20-024 | pin | Q20-060 to Q20-079, Q20-129 to Q20-131, Q20-201, Q20-269 |
| OA20-025 | pin | Q20-080 to Q20-083 |
| OA20-026 | pin | Q20-001, Q20-048 to Q20-053, Q20-082 |
| OA20-027 | pin | Q20-002, Q20-027, Q20-029, Q20-086, Q20-088, Q20-089, Q20-094, Q20-096, Q20-098, Q20-100, Q20-102 to Q20-104, Q20-106, Q20-180, Q20-185, Q20-254 |
| OA20-048 | convention | Q20-084 to Q20-087, Q20-090 to Q20-093, Q20-095, Q20-097, Q20-099, Q20-101, Q20-184 to Q20-192, Q20-194, Q20-203, Q20-204, Q20-227 |
| OA20-028 | pin | Q20-107 to Q20-118 |
| OA20-029 | pin | Q20-002, Q20-119 to Q20-134, Q20-175 to Q20-177, Q20-181, Q20-195 to Q20-197, Q20-199 to Q20-202, Q20-228 |
| OA20-030 | exclusion | Q20-104, Q20-105 |
| OA20-031 | pin | Q20-135 to Q20-138, Q20-179 to Q20-183, Q20-228 to Q20-230 |
| OA20-032 | pin | Q20-139, Q20-140, Q20-221 |
| OA20-033 | pin | Q20-001, Q20-141, Q20-142, Q20-144 to Q20-147, Q20-150 to Q20-154, Q20-211, Q20-218 to Q20-220, Q20-222, Q20-224 to Q20-226 |
| OA20-034 | pin | Q20-142 to Q20-145, Q20-223, Q20-225 |
| OA20-049 | convention | Q20-141, Q20-142, Q20-222 to Q20-226 |
| OA20-035 | pin | Q20-148 to Q20-150, Q20-218 to Q20-220, Q20-224, Q20-225 |
| OA20-036 | incorporated | Q20-155 to Q20-158, Q20-193, Q20-242 to Q20-245, S20-025, S20-026 |
| OA20-037 | pin | Q20-001, Q20-157 to Q20-162, Q20-193, Q20-242, Q20-243, Q20-246, Q20-270, Q20-271 |
| OA20-038 | pin | Q20-165, Q20-166, Q20-247, Q20-255 to Q20-263, Q20-265 to Q20-269, S20-049 |
| OA20-039 | pin | Q20-159 |
| OA20-040 | pin | Q20-016, Q20-017, Q20-208, S20-001 to S20-007, S20-009, S20-014, S20-015, S20-027, S20-032 |
| OA20-041 | pin | Q20-001, Q20-167 to Q20-170, Q20-172 to Q20-174, Q20-210, S20-035 |
| OA20-042 | pin | S20-009 to S20-017, S20-034, S20-036, S20-041, S20-048 |
| OA20-043 | pin | S20-003, S20-019, S20-020, S20-028 to S20-032 |
| OA20-044 | convention | None |
| OA20-046 | exclusion | Q20-007, Q20-105, Q20-154, Q20-226, S20-024 |
| OA20-047 | limit | Q20-231 to Q20-233, Q20-254, S20-021, S20-022, S20-038 to S20-041 |

## Incorporated rules these vectors also exercise

| Rule | Vectors |
| --- | --- |
| OA31-010 | Q20-008 |
| OA31-012 | Q20-003, Q20-009 |
| OA31-015 | Q20-013, Q20-046, Q20-047 |
| OA31-023 | Q20-021, Q20-042, Q20-209, Q20-214 to Q20-217 |
| OA31-024 | Q20-178 |
| OA31-029 | Q20-212, Q20-213 |
| OA31-033 | Q20-091 to Q20-093, Q20-095, Q20-097, Q20-099, Q20-101, Q20-102, Q20-107 to Q20-117, Q20-186, Q20-187, Q20-194, Q20-204, Q20-254 |
| OA31-036 | Q20-096, Q20-229, Q20-230 |
| OA31-041 | Q20-031, Q20-235, Q20-238, Q20-248 to Q20-253 |
| OA31-043 | Q20-001, Q20-002, Q20-274, Q20-275, Q20-276, Q20-277 |
| OA31-044 | Q20-234 to Q20-241, Q20-274, Q20-275, Q20-276, Q20-277 |
| OA31-045 | S20-008, S20-013, S20-022, S20-044 |
| OA31-046 | S20-003, S20-004, S20-006, S20-007, S20-032 |
| OA31-047 | Q20-248 to Q20-252, S20-036, S20-044 |
| OA31-048 | Q20-248 to Q20-253, S20-048 |
| OA31-049 | Q20-253 |
| OA31-050 | S20-047 |
| OA31-054 | Q20-026 |
| OA31-055 | Q20-073, Q20-183, Q20-240, Q20-256, Q20-257, Q20-264 |
| OA31-056 | Q20-039 |
| OA31-060 | Q20-054 |
| OA31-064 | Q20-270, Q20-271 |
| OA31-068 | Q20-079 |
| OA31-073 | Q20-088, Q20-089, Q20-098, Q20-106, Q20-128, Q20-185, Q20-231 to Q20-233, Q20-254 |
| OA31-075 | Q20-085 |
| OA31-081 | Q20-119 |
| OA31-082 | Q20-002, Q20-122, Q20-134, Q20-196 |
| OA31-085 | Q20-126, Q20-200 |
| OA31-089 | Q20-143 |
| OA31-091 | Q20-074 to Q20-076, Q20-153, Q20-211 |
| OA31-093 | Q20-154, Q20-226 |
| OA31-094 | Q20-148 to Q20-150, Q20-224, Q20-225 |
| OA31-095 | Q20-218 to Q20-220 |
| OA31-097 | Q20-155, Q20-259 to Q20-261, Q20-263 |
| OA31-098 | Q20-077, Q20-161, Q20-163, Q20-164, Q20-246, Q20-255 to Q20-265, Q20-267 to Q20-271, S20-049 |
| OA31-100 | Q20-001, Q20-156 to Q20-158, Q20-193, Q20-242 to Q20-247, Q20-255 to Q20-265, Q20-267, Q20-268 |
| OA31-101 | Q20-001, Q20-157, Q20-159, Q20-243, Q20-270, Q20-271 |
| OA31-102 | Q20-160 |
| OA31-105 | Q20-167, Q20-174, Q20-210 |
| OA31-113 | Q20-171, S20-027 |
| OA31-115 | Q20-171, Q20-221 |
| OA31-117 | S20-001, S20-002, S20-016, S20-031, S20-035 |
| OA31-118 | S20-019, S20-021, S20-037 |
| OA31-119 | S20-017, S20-020, S20-029 |
| OA31-121 | S20-001, S20-018, S20-021, S20-023, S20-024, S20-035, S20-037 to S20-040 |
| OA31-124 | S20-025, S20-026, S20-049 |
| OA31-125 | S20-025, S20-049 |
| OA31-130 | Q20-144, Q20-146, Q20-148, Q20-156, Q20-158, Q20-218, Q20-223, Q20-224, Q20-242, Q20-246, Q20-247, Q20-255, Q20-258, Q20-262, Q20-265, Q20-267, S20-049 |
| OA31-133 | Q20-231 to Q20-233, Q20-254, S20-038 to S20-040 |
| OA31-136 | Q20-195 to Q20-197 |
| OA31-137 | S20-033, S20-034, S20-042, S20-043, S20-045 |
| OA31-138 | S20-033, S20-042 |
| OA31-139 | S20-043 |
| OA31-140 | S20-043 |
| OA31-141 | S20-033, S20-042, S20-043, S20-045, S20-046 |
| OA31-143 | S20-045 to S20-048 |
