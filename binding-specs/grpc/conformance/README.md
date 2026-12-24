# Conformance corpus for the gRPC kind candidate

This folder is informative. It holds language-neutral rows for the candidate
[`openbindings.grpc@1`](../openbindings.grpc.md). Where a row and the document differ, the document
governs, and the difference is a defect in one of them.

<!-- generated: files -->
516 rows cover 78 of the document's 82 rules: 163 in [`data.json`](data.json), 102 in [`input.json`](input.json), 49 in [`output.json`](output.json), 97 in [`exchange.json`](exchange.json), 74 in [`adaptation.json`](adaptation.json), 31 in [`context.json`](context.json).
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
| GRPC-P-11 | §2.1 | convention | G-101, G-513, G-514, G-219, G-220 |
| GRPC-P-12 | §2.1 | convention | G-060, G-126 |
| GRPC-P-13 | §2.2 | convention | None |
| GRPC-P-14 | §2.2 | convention | None |
| GRPC-D-04 | §3 | convention | G-001, G-003 to G-009 |
| GRPC-D-01 | §3 | convention | G-001, G-011 to G-014, G-053, G-070 |
| GRPC-P-15 | §3 | convention | G-003, G-051, G-052, G-054, G-057, G-059 to G-061, G-065, G-075, G-381, G-382, G-437 to G-439, G-441 to G-444, G-473 to G-488, G-495, G-496, G-498, G-513, G-514 |
| GRPC-P-16 | §3 | incorporated | G-047, G-048, G-066 to G-068, G-160, G-166, G-169, G-170, G-399, G-400, G-188, G-209, G-210, G-212 |
| GRPC-P-01 | §3 | pin | G-070 to G-075, G-462 |
| GRPC-P-17 | §3 | pin | G-070, G-076 to G-078, G-083 to G-085, G-387 to G-391, G-430, G-441 to G-444, G-477, G-489, G-490, G-494, G-500 |
| GRPC-P-18 | §3 | convention | G-079, G-080, G-361 |
| GRPC-D-02 | §4 | convention | G-001, G-009, G-010, G-015 to G-030, G-385 |
| GRPC-P-02 | §4 | convention | G-001, G-079, G-081, G-087 to G-089, G-091 to G-093, G-333, G-334 |
| GRPC-P-19 | §4 | incorporated | G-099, G-100 |
| GRPC-P-20 | §4 | pin | G-099 |
| GRPC-P-21 | §4 | convention | G-098 |
| GRPC-D-08 | §5 | pin | G-014, G-046 to G-051, G-383, G-440, G-476, G-479, G-486, G-499 |
| GRPC-D-09 | §5 | pin | G-053 to G-058, G-062, G-063, G-066, G-382, G-384, G-437, G-473 to G-475, G-477, G-478, G-480 to G-485, G-487 to G-494, G-496 to G-498, G-500 to G-502 |
| GRPC-D-11 | §5 | pin | G-383, G-384, G-475 |
| GRPC-D-10 | §5 | incorporated | G-067, G-069, G-386, G-189 |
| GRPC-P-22 | §6 | convention | G-086, G-103 |
| GRPC-D-05 | §7 | convention | G-001, G-031 to G-035, G-268, G-291 to G-298 |
| GRPC-D-03 | §7 | convention | G-001, G-033, G-036 to G-041, G-043, G-045 |
| GRPC-P-23 | §7 | convention | G-042 to G-044, G-052, G-059, G-076 |
| GRPC-P-04 | §8 | incorporated | G-001, G-002, G-034, G-118, G-120, G-180, G-216, G-224, G-232, G-425, G-324 |
| GRPC-P-24 | §8 | incorporated | G-001 |
| GRPC-P-25 | §8 | pin | G-214, G-215 |
| GRPC-P-26 | §8 | convention | G-216 to G-219 |
| GRPC-P-27 | §8 | incorporated | G-221 to G-223, G-226, G-425, G-314 |
| GRPC-P-28 | §8 | incorporated | G-233, G-234 |
| GRPC-P-29 | §8 | incorporated | G-222, G-235, G-236, G-368, G-369 |
| GRPC-P-30 | §8 | incorporated | G-247, G-248, G-378 |
| GRPC-P-03 | §9.1 | incorporated | G-001, G-058, G-109 to G-114, G-117, G-124, G-127, G-130, G-137 to G-140, G-149, G-177 to G-179, G-393, G-395, G-504, G-505, G-507, G-508, G-510, G-511, G-277, G-282, G-290 |
| GRPC-P-31 | §9.1 | convention | G-121 to G-123, G-395, G-396 |
| GRPC-P-32 | §9.1 | pin | G-121 to G-123, G-125 to G-129, G-131 to G-136, G-273 |
| GRPC-P-33 | §9.1 | pin | G-109, G-110, G-118, G-119, G-147, G-148, G-150, G-165, G-223, G-300, G-315 |
| GRPC-P-34 | §9.1 | incorporated | G-115 to G-117, G-142, G-144, G-146, G-148, G-151, G-152, G-162, G-454, G-455, G-274, G-301 |
| GRPC-P-35 | §9.1 | pin | G-141 to G-145, G-393, G-394, G-446 to G-448, G-284, G-286 |
| GRPC-P-63 | §9.1 | pin | G-399 to G-401, G-426, G-445, G-467 |
| GRPC-P-36 | §9.1 | pin | G-153 to G-159 |
| GRPC-P-37 | §9.1 | pin | G-160 to G-167, G-173, G-195, G-205, G-452, G-289 |
| GRPC-P-38 | §9.1 | pin | G-085, G-160, G-168, G-169, G-194, G-287 |
| GRPC-P-39 | §9.1 | pin | G-083, G-084, G-387, G-171 to G-175, G-397, G-398, G-506 to G-511, G-204, G-206, G-408, G-409, G-512 |
| GRPC-P-78 | §9.1 | pin | G-503, G-506 |
| GRPC-P-64 | §9.1 | pin | G-402, G-403, G-456, G-463 to G-465, G-470, G-472, G-509, G-404 to G-407, G-457, G-466, G-471 |
| GRPC-P-40 | §9.1 | pin | G-176 |
| GRPC-P-41 | §9.1 | convention | G-225 to G-227, G-307, G-317 to G-319 |
| GRPC-P-05 | §9.2 | incorporated | G-001, G-069, G-386, G-501, G-180 to G-183, G-192, G-194, G-203, G-204, G-211, G-212, G-512, G-435, G-436 |
| GRPC-P-43 | §9.2 | pin | G-391, G-184, G-185, G-187, G-451 to G-453 |
| GRPC-P-44 | §9.2 | pin | G-186 to G-190, G-196 |
| GRPC-P-45 | §9.2 | limit | G-191, G-193 |
| GRPC-P-46 | §9.2 | pin | G-387, G-195 to G-202, G-205 to G-210, G-213, G-215, G-405 to G-409, G-452, G-457, G-466, G-410 to G-413, G-468, G-328 |
| GRPC-P-47 | §9.2 | convention | G-002, G-221, G-224, G-228 to G-230, G-363, G-410 to G-413, G-431 to G-434, G-461, G-312, G-327 |
| GRPC-P-48 | §9.3 | configuration point | G-080, G-102 to G-105, G-333 to G-336, G-345, G-346 |
| GRPC-P-49 | §9.3 | configuration point | G-088 to G-090, G-092, G-094 to G-098, G-339 to G-341 |
| GRPC-P-06 | §9.4 | incorporated | G-001, G-229, G-231, G-232, G-237, G-367, G-410, G-432, G-458, G-327 |
| GRPC-P-51 | §9.4 | convention | G-003, G-087, G-093, G-101, G-392, G-213, G-229, G-239, G-247, G-320, G-325 |
| GRPC-P-52 | §9.4 | pin | G-073, G-101, G-388, G-389, G-430, G-462, G-227, G-237, G-238, G-240 to G-246, G-265, G-266, G-362 to G-373, G-377, G-431, G-433, G-434, G-458 to G-461, G-468, G-515, G-516, G-469 |
| GRPC-P-53 | §9.4 | convention | G-073, G-081, G-082, G-084, G-107, G-108, G-311 |
| GRPC-P-07 | §9.5 | convention | G-251, G-261 |
| GRPC-P-65 | §9.5 | convention | G-342 to G-352, G-361, G-449, G-450 |
| GRPC-P-54 | §9.5 | pin | G-079, G-251 to G-260, G-414 to G-424, G-352 to G-355 |
| GRPC-P-55 | §9.5 | convention | G-098, G-102, G-263, G-345, G-346 |
| GRPC-P-56 | §9.6 | convention | G-094, G-095, G-106, G-251, G-261, G-262, G-337 to G-340, G-342, G-351, G-353, G-354, G-356 to G-359, G-449 |
| GRPC-P-57 | §9.6 | convention | G-082, G-087, G-104, G-238 |
| GRPC-P-58 | §9.6 | pin | G-392, G-264 to G-266, G-370, G-379, G-356 to G-360 |
| GRPC-P-08 | §9.6 | pin | G-249, G-250, G-372, G-373 |
| GRPC-P-59 | §9.6 | pin | G-250, G-372 to G-379 |
| GRPC-P-67 | §9.7 | convention | G-268, G-269, G-271, G-280, G-299 to G-302, G-312 to G-316, G-467 |
| GRPC-P-68 | §9.7 | convention | G-268, G-270, G-272 to G-281, G-285, G-289, G-290 |
| GRPC-P-69 | §9.7 | convention | G-282 to G-288, G-426, G-445 |
| GRPC-P-70 | §9.7 | convention | G-268, G-269, G-312 to G-314, G-320 to G-328, G-331, G-435, G-436, G-469 |
| GRPC-P-71 | §9.7 | pin | G-331, G-332, G-427 to G-429, G-435, G-436 |
| GRPC-P-72 | §9.8 | pin | G-269, G-303, G-305 to G-309, G-311, G-317 to G-323, G-329, G-330 |
| GRPC-P-73 | §9.8 | convention | G-271, G-302 to G-304, G-310 |
| GRPC-P-60 | §9.9 | convention | G-112, G-267 |
| GRPC-P-61 | §10 | exclusion | G-022, G-023, G-064, G-065, G-380, G-381, G-499 |
| GRPC-P-62 | §10 | limit | G-014, G-184, G-239, G-246, G-249, G-262, G-332 |
<!-- end -->
