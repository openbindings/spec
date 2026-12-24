# Conformance corpus for the gRPC kind candidate

This folder is informative. It holds language-neutral rows for the candidate
[`openbindings.grpc@1`](../openbindings.grpc.md). Where a row and the document differ, the document
governs, and the difference is a defect in one of them.

<!-- generated: files -->
267 rows cover 68 of the document's 72 rules: 108 in [`data.json`](data.json), 71 in [`input.json`](input.json), 36 in [`output.json`](output.json), 52 in [`exchange.json`](exchange.json).
<!-- end -->

[`format.json`](format.json) says how to run and compare them. The document's examples are G-001 and
G-002. `node scripts/verify-grpc-kind.mjs` checks the rows against the document, and with `--protoc`
that the request octets are what a Protobuf compiler writes. It does not run an implementation, so it
is no evidence that one conforms.

## Rules no row covers

| Rules | Why |
| --- | --- |
| GRPC-P-09, GRPC-P-10 | Conventions of the document, which no exchange shows |
| GRPC-P-13, GRPC-P-14 | They name the authorities and their order. The rows for the rules resting on them show the effect |

## Rows by rule

<!-- generated: rules -->
| Rule | Section | Label | Rows |
| --- | --- | --- | --- |
| GRPC-D-06 | §1 | convention | G-001 |
| GRPC-D-07 | §1 | convention | G-047, G-048, G-066 |
| GRPC-P-09 | §2.1 | incorporated | None |
| GRPC-P-10 | §2.1 | convention | None |
| GRPC-P-11 | §2.1 | convention | G-101, G-219, G-220 |
| GRPC-P-12 | §2.1 | convention | G-060, G-126 |
| GRPC-P-13 | §2.2 | convention | None |
| GRPC-P-14 | §2.2 | convention | None |
| GRPC-D-04 | §3 | convention | G-001, G-003 to G-009 |
| GRPC-D-01 | §3 | convention | G-001, G-011 to G-014, G-053, G-070 |
| GRPC-P-15 | §3 | convention | G-003, G-051, G-052, G-054, G-057, G-059 to G-061, G-065, G-075 |
| GRPC-P-16 | §3 | incorporated | G-047, G-048, G-066 to G-068, G-160, G-166, G-169, G-170, G-188, G-209, G-210, G-212 |
| GRPC-P-01 | §3 | pin | G-070 to G-075 |
| GRPC-P-17 | §3 | pin | G-070, G-076 to G-078, G-083 to G-085 |
| GRPC-P-18 | §3 | convention | G-079, G-080 |
| GRPC-D-02 | §4 | convention | G-001, G-009, G-010, G-015 to G-030 |
| GRPC-P-02 | §4 | convention | G-001, G-079, G-081, G-087 to G-089, G-091 to G-093 |
| GRPC-P-19 | §4 | incorporated | G-099, G-100 |
| GRPC-P-20 | §4 | pin | G-099 |
| GRPC-P-21 | §4 | convention | G-090 |
| GRPC-D-08 | §5 | pin | G-014, G-046 to G-051 |
| GRPC-D-09 | §5 | pin | G-053 to G-058, G-062, G-063, G-066 |
| GRPC-D-10 | §5 | incorporated | G-067, G-069, G-189 |
| GRPC-P-22 | §6 | convention | G-086, G-103 |
| GRPC-D-05 | §7 | convention | G-001, G-031 to G-035 |
| GRPC-D-03 | §7 | convention | G-001, G-033, G-036 to G-041, G-043, G-045 |
| GRPC-P-23 | §7 | convention | G-042 to G-044, G-052, G-059, G-076 |
| GRPC-P-04 | §8 | incorporated | G-001, G-002, G-034, G-118, G-120, G-216, G-224, G-232 |
| GRPC-P-24 | §8 | incorporated | G-001 |
| GRPC-P-25 | §8 | pin | G-214, G-215 |
| GRPC-P-26 | §8 | convention | G-216 to G-219 |
| GRPC-P-27 | §8 | incorporated | G-221 to G-223, G-226 |
| GRPC-P-28 | §8 | incorporated | G-233, G-234 |
| GRPC-P-29 | §8 | incorporated | G-222, G-235, G-236 |
| GRPC-P-30 | §8 | incorporated | G-247, G-248 |
| GRPC-P-03 | §9.1 | incorporated | G-001, G-058, G-109 to G-114, G-117, G-124, G-127, G-130, G-137 to G-140, G-149, G-177 to G-179 |
| GRPC-P-31 | §9.1 | convention | G-121 to G-123 |
| GRPC-P-32 | §9.1 | pin | G-121 to G-123, G-125 to G-129, G-131 to G-136 |
| GRPC-P-33 | §9.1 | pin | G-109, G-110, G-118, G-119, G-147, G-148, G-150, G-165, G-223 |
| GRPC-P-34 | §9.1 | incorporated | G-115 to G-117, G-142, G-144, G-146, G-148, G-151, G-152, G-162 |
| GRPC-P-35 | §9.1 | pin | G-141 to G-145 |
| GRPC-P-36 | §9.1 | pin | G-153 to G-159 |
| GRPC-P-37 | §9.1 | pin | G-160 to G-167, G-173, G-195, G-205 |
| GRPC-P-38 | §9.1 | pin | G-085, G-160, G-168, G-169, G-194 |
| GRPC-P-39 | §9.1 | pin | G-083, G-084, G-171 to G-175, G-204, G-206 |
| GRPC-P-40 | §9.1 | pin | G-176 |
| GRPC-P-41 | §9.1 | convention | G-225 to G-227 |
| GRPC-P-05 | §9.2 | incorporated | G-001, G-069, G-180 to G-183, G-192, G-194, G-203, G-204, G-211, G-212 |
| GRPC-P-42 | §9.2 | convention | G-002, G-120, G-180 |
| GRPC-P-43 | §9.2 | pin | G-184, G-185, G-187 |
| GRPC-P-44 | §9.2 | pin | G-186 to G-190, G-196 |
| GRPC-P-45 | §9.2 | limit | G-191, G-193 |
| GRPC-P-46 | §9.2 | pin | G-195 to G-202, G-205 to G-210, G-213, G-215 |
| GRPC-P-47 | §9.2 | convention | G-002, G-221, G-224, G-228 to G-230 |
| GRPC-P-48 | §9.3 | configuration point | G-080, G-102 to G-105 |
| GRPC-P-49 | §9.3 | configuration point | G-088 to G-090, G-092, G-094 to G-098 |
| GRPC-P-50 | §9.3 | convention | G-006, G-267 |
| GRPC-P-06 | §9.4 | incorporated | G-001, G-229, G-231, G-232, G-237 |
| GRPC-P-51 | §9.4 | convention | G-003, G-087, G-093, G-101, G-213, G-229, G-239, G-247 |
| GRPC-P-52 | §9.4 | pin | G-073, G-101, G-227, G-237, G-238, G-240 to G-246, G-265, G-266 |
| GRPC-P-53 | §9.4 | convention | G-073, G-081, G-082, G-084, G-107, G-108 |
| GRPC-P-07 | §9.5 | convention | G-251, G-261 |
| GRPC-P-54 | §9.5 | pin | G-079, G-251 to G-260 |
| GRPC-P-55 | §9.5 | convention | G-098, G-102, G-263 |
| GRPC-P-56 | §9.6 | convention | G-106, G-251, G-261, G-262 |
| GRPC-P-57 | §9.6 | convention | G-082, G-087, G-104, G-238 |
| GRPC-P-58 | §9.6 | pin | G-264 to G-266 |
| GRPC-P-08 | §9.6 | pin | G-249, G-250 |
| GRPC-P-59 | §9.6 | incorporated | G-250 |
| GRPC-P-60 | §9.7 | convention | G-112, G-267 |
| GRPC-P-61 | §10 | exclusion | G-022, G-023, G-064, G-065 |
| GRPC-P-62 | §10 | limit | G-014, G-184, G-239, G-246, G-249, G-262 |
<!-- end -->
