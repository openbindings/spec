# Delta conformance corpus for the OpenAPI 3.2 kind candidate

These informative vectors accompany [openbindings.openapi-3.2@1](../openbindings.openapi-3.2.md).
The kind incorporates the [OpenAPI 3.1 document](../../openapi-3.1/openbindings.openapi-3.1.md).
Its [corpus](../../openapi-3.1/conformance/README.md) exercises the common rules.
Use the 3.1 expectations only for inherited behavior. The following base vectors
have different expectations with an equivalent 3.2 description. The defining
text governs each vector.

| 3.1 vector | 3.1 expectation | 3.2 expectation |
| --- | --- | --- |
| Q073 | Send `v=a%7Cb`. | Refuse. `pipeDelimited` cannot encode the scalar items of `v` (Q32-107). `spaceDelimited` has the same limit (Q32-108). |
| Q158 | The exact media key wins and sends `v=a,b`. | The same key wins and sends `v=a&v=b`. Q32-059 shows the per-item encoding. |
| Q242 | Send one `tags` part containing `a,b`. | Send two `tags` parts, containing `a` and `b` in order. See Q32-060. |
| Q257 | The exact media type wins over a range with more matching parameters and sends `v=a,b`. | The same key wins and sends `v=a&v=b`. Q32-059 shows the per-item encoding. |
| Q262 | Send `note=a%0D%0Ab%0D%0Ac%0D%0Ad`. | Preserve the input line breaks as `note=a%0Ab%0D%0Ac%0Dd`. See OA32-018 and Q32-029. |
| Q300 | Refuse the form, whose schema for the omitted `n` admits no type. | Send one part, `m` with the content `x`. Only the schemas of supplied members count (OA32-020). |
| Q392 | The form sends indexed names for `items`. | A named array member applies its encoding to each item. The 3.1 entry makes the 3.2 binding unusable. Without it, omitting the member permits the call and supplying it refuses the request (Q32-138 to Q32-140). |
| S010 | A complete `text/event-stream` 200 response succeeds with its whole body as one string. | The response yields one event object per dispatched event, `{"data":"one"}` then `{"data":"two"}` (OA32-037 to OA32-039). See S32-008. |
| S075 | A complete `multipart/mixed` 200 response succeeds with its body as one Base64 string. | The single part without a `Content-Type` gives `"x"`. S32-009 uses an explicit `text/plain` part and gives `"one"` (OA32-021, OA32-034). |
| S105 | Without `responseMedia`, a complete NDJSON 200 yields the body as Base64. | The response yields one value per record, in order, under OA32-034 (S32-026). |

| File | Contents |
| --- | --- |
| [requests.json](requests.json) | 314 complete invocations with exact request expectations or no-send outcomes |
| [responses.json](responses.json) | 92 complete invocations with scripted responses and expected outputs and outcomes |
| [format.json](format.json) | Counts, the incorporated vector format and its sequence extension |

Run the vectors as the incorporated format describes. Q32-001, Q32-002 and S32-001
exercise the ordinary examples. Q32-184 to Q32-186 show where OA32-021 changes the 3.1
rule for `PATCH`. OA32-001 and OA32-004 to OA32-006 have no vectors
and concern the candidate's presentation, citations or authorities. OA32-035 and
OA32-036 have one vector each (S32-063, S32-064), since most of what they say is no
exchange. The informative [sequence value examples](sequence-values.md) illustrate them.
Multipart request content compares as the same parts in order, whatever the boundary at each level
(OA32-042). `CorpusInner` is the boundary of a nested part.

## Sequence records

OA32-034 changes how a 2xx JSON Lines, NDJSON or JSON text sequence response
is read. Each logical record is mapped on its own and yields at most one value.
Unmapped, that value is the record itself. No value gathers
the records of a 2xx sequence. A sequence with zero records yields no value. An
`output` member map or string applies to each record separately, with the
response's `$status` and `$headers`. The end of the content adds no evaluation.
It can end a last JSON Lines or JSON text sequence record, which is then mapped
like any other. `application/json` content, including an array,
stays one value. A `failure` mapping on a non-2xx response still sees all
records as one array.

Where the transport gives incremental access to the content, each record is
mapped once framing ends it, without waiting for later
records or end of stream. A host whose transport presents only complete content
still maps each record individually. The vectors check the values, their order and
the terminal outcome. They assert nothing about when the server sent a record or
when the host received it.

A malformed record or a failed evaluation after valid records keeps the values
already emitted, then completes with `openbindings.openapi.response`. The
failure requires no value for a record the transport did not make available. In
these vectors every record ended before the failure is available, so its value is
expected.

The earlier candidate reading, now withdrawn, produced one array of every record
for a 2xx sequence. No vector asserts that reading. These vectors changed:

| Vector | Earlier candidate expectation, withdrawn | Current expectation |
| --- | --- | --- |
| S32-004 | `[1,2]` | `1`, then `2` |
| S32-026 | `[{"a":1},{"a":2}]` | `{"a":1}`, then `{"a":2}` |
| S32-028 | `[]` | No value |
| S32-005, S32-006, S32-007 | One array of all records | The value of the one record |

S32-012 and S32-013 keep their expectations and now cite OA32-034 for its limits.
These vectors were added:

| Vector | Shows |
| --- | --- |
| S32-031 | `$sum(n)` gives `2` then `5`, not one `7` |
| S32-032 | An empty sequence under `$count($)` gives no value, not `0` |
| S32-033 | A malformed tail keeps `{"a":1}`, then fails |
| S32-034 | An evaluation failing on the second record keeps `2`, then fails |
| S32-035 | `$` returns each record unchanged, including `[2]` and `null` |
| S32-036 | A member map with a `header` entry applies to each record |
| S32-037 | A string sees each record with `$status` and `$headers`. `$count($)` is 1 for each object. |
| S32-038, S32-039 | String and array `failure` on a non-2xx sequence see one array of all records |
| S32-061 | A transfer cut off in the third record keeps `1` and `2`, then is an exchange failure |
| S32-062 | A malformed record leaves a non-2xx sequence unread, with no earlier record shown |
| S32-063 | One request with a string `input`, then a value per record |
| S32-064 | `minItems` and `itemSchema` change neither the values nor how a record is read |
| S32-065, S32-066 | Empty NDJSON lines give no value and end nothing. A response of empty lines alone has no records |
| S32-067, S32-069 | An NDJSON line of one space, and a blank JSON Lines line, are malformed records |
| S32-068 | Empty lines are no items of the array that `failure` sees |
| S32-070 | A malformed JSON text sequence text keeps `1`, then fails, and the text after it gives no value |
| S32-073, S32-074 | A malformed record, or a failing `output`, before a cut-off decides the outcome |
| S32-075 | A malformed record that has not ended at the cut-off is an exchange failure |
| S32-076 | A `responseMedia` mismatch decides the outcome ahead of a cut-off |
| S32-077 | A record that is an array, empty or nested, is its own value |
| S32-078 | `"*"` gives an object record's members, and fails at a record that is an array |

[format.json](format.json) records the corpus extension. A non-success outcome
with non-empty `valuesJson` means those values were produced, in order, before
that terminal. Every 3.1 failure vector has no values.

## Mixed responses

S32-009 replaces the earlier unreadable-response expectation on the same bytes.
Apply the record timing, output mapping and retained-prefix checks above to each
complete part of a final 2xx `multipart/mixed` response. A closing delimiter
completes the last part before the exchange necessarily succeeds. S32-088
keeps two equal arrays distinct. S32-089 and S32-090 cut the exchange before
and after a closing delimiter. S32-091 delivers the first array before a
malformed JSON part fails the call. S32-092 and S32-093 have identical
content, including the same closing delimiter without a final CRLF. Only
the first reaches a clean end.

## Event streams

OA32-037 to OA32-040 read `text/event-stream` content. In a final 2xx, each
dispatch whose block holds `data` gives one event object, and the record rules
above apply to it. Unmapped, the value is the object. The object has only the fields its own block supplied: `data` joined
with LF and never parsed as JSON, `event` and `id` as strings, and `retry` as an
exact integer. A block not dispatched when complete content ends gives nothing.
A non-2xx event stream gives `failure` one array of all its event objects, and the kind
never reconnects.

Four vectors that asserted the former exclusion changed. Their IDs, fixtures and
scripted responses are kept.

| Vector | Former expectation, withdrawn | Current expectation |
| --- | --- | --- |
| S32-008 | Unsuccessful, `openbindings.openapi.response`, no value | `{"data":"one"}`, then `{"data":"two"}`, success |
| S32-011 | Exchange failure, no value | `{"data":"one"}`, then exchange failure. The event was dispatched before truncation. One request is sent. |
| S32-057 | `{"code":422,"read":false}`, success | `{"code":422,"read":true}`, success |
| S32-058 | Unsuccessful, `openbindings.openapi.response`, no value | `[{"data":"a"}]`, success |

S32-010 keeps its expectation. Its 204 has no content and is not a stream.
These vectors were added:

| Vector | Shows |
| --- | --- |
| S32-040 | Field types: `data` lines joined with LF stay a string though JSON, and `retry: 0150` is `150`. No reconnection |
| S32-041 | No inherited `id`, no implicit `message`, the last `event` wins, and empty `event` and `id` are kept |
| S32-042 | A blank dispatch and blocks without `data` give nothing and pass no `id` on. `data` with no colon is `""`, and two empty `data` lines are LF |
| S32-043 | CR, LF and CR LF line ends, CR LF counted once, and one optional space removed |
| S32-044 | Comments, unknown and differently cased fields, and an `id` with NUL are ignored. Colons after the first stay in the value |
| S32-045 | Invalid `retry` values are ignored, including an empty one, and `000` is `0` |
| S32-046 | Only the leading byte order mark is removed, and invalid octets become U+FFFD |
| S32-047 | A `charset` parameter is not read |
| S32-048 | An undispatched final block is discarded at the end of complete content, with no reconnection |
| S32-049 | A final CR CR at the end of complete content dispatches |
| S32-050 | A string `output` per event, with `$status` and `$headers`. A declared `contentMediaType` leaves `data` a string |
| S32-051, S32-052 | A member map per event, and `"*"` giving each event's members |
| S32-053 | An `output` evaluation failing on a later event keeps the earlier value |
| S32-054, S32-055 | No event objects, from comments and data-less blocks or from zero octets, give no value |
| S32-056 | A 204 labeled `text/event-stream` keeps one view, so `{"body":"b"}` gives `{}` |
| S32-059, S32-060 | An exact `retry` beyond binary64, and a host that cannot hold it |
| S32-071, S32-072 | An array `failure` on a non-2xx event stream gives all events as one array, `[]` for none |

The other vectors keep their expectations.

## Candidate rules

| Rule | Label | Vectors |
| --- | --- | --- |
| OA32-001 | convention | None |
| OA32-002 | convention | Q32-001, Q32-003, Q32-004, Q32-005 |
| OA32-003 | convention | Q32-001, Q32-002, Q32-081, Q32-082, Q32-126, Q32-127, Q32-128, Q32-129, Q32-130, Q32-131, Q32-132, Q32-133, Q32-134, Q32-135, Q32-136, Q32-286, Q32-300, Q32-301, Q32-302, Q32-303, Q32-309, Q32-310, Q32-324, Q32-325, Q32-326, Q32-327, S32-001, S32-002, S32-003, S32-013, S32-014, S32-017, S32-025, S32-027 |
| OA32-004 | convention | None |
| OA32-005 | convention | None |
| OA32-006 | convention | None |
| OA32-007 | convention | Q32-001, Q32-003, Q32-004, Q32-005 |
| OA32-008 | pin | Q32-001, Q32-003, Q32-004, Q32-005, Q32-101, Q32-102, Q32-111, Q32-112 |
| OA32-009 | pin | Q32-006, Q32-007, Q32-008, Q32-009, Q32-010, Q32-037, Q32-063, Q32-064, Q32-065, Q32-090, Q32-113, Q32-114, Q32-115, Q32-175, Q32-307, Q32-308 |
| OA32-010 | pin | Q32-006, Q32-007, Q32-008, Q32-009, Q32-010, Q32-063, Q32-064, Q32-065, Q32-088, Q32-089, Q32-090, Q32-113, Q32-114, Q32-115, Q32-175, Q32-308 |
| OA32-011 | incorporated | Q32-006, Q32-007, Q32-008, Q32-090, Q32-115 |
| OA32-012 | pin | Q32-011, Q32-012, Q32-013, Q32-080, S32-081 |
| OA32-013 | pin | Q32-014, Q32-015, Q32-016, Q32-017, Q32-018, Q32-019, Q32-078, Q32-079, Q32-190, S32-021 |
| OA32-014 | pin | Q32-020, Q32-021, Q32-022, Q32-023, Q32-024, Q32-066, Q32-067, Q32-068, Q32-076, Q32-141, Q32-142, Q32-144, Q32-145, Q32-149, Q32-154, Q32-155, Q32-160, Q32-161, Q32-162, Q32-211, Q32-212, Q32-213, Q32-214, Q32-215, Q32-216, Q32-217, Q32-218, Q32-219, Q32-249, Q32-252, Q32-253, Q32-254, Q32-255, Q32-256, Q32-257, Q32-260, Q32-261, Q32-262, Q32-263, Q32-264, Q32-265, Q32-266, Q32-288, Q32-289, Q32-290, Q32-295, Q32-299, Q32-324, Q32-325 |
| OA32-015 | pin | Q32-025, Q32-026, Q32-027, Q32-083, Q32-094, Q32-095, Q32-103, Q32-104, Q32-105 |
| OA32-016 | pin | Q32-025, Q32-028 |
| OA32-017 | incorporated | Q32-029, Q32-030, Q32-055, Q32-057, Q32-071, Q32-087, Q32-116, Q32-186, S32-022 |
| OA32-018 | incorporated | Q32-020, Q32-029, Q32-203, Q32-217, Q32-248, Q32-249, Q32-258 |
| OA32-019 | incorporated | Q32-029, Q32-034, Q32-053, Q32-059, Q32-060, Q32-061, Q32-068, Q32-072, Q32-100, Q32-107, Q32-108, Q32-110, Q32-118, Q32-119, Q32-125, Q32-134, Q32-135, Q32-138, Q32-139, Q32-210 |
| OA32-020 | pin | Q32-029, Q32-035, Q32-072, Q32-073, Q32-074, Q32-088, Q32-089, Q32-109, Q32-110, Q32-113, Q32-114, Q32-118, Q32-119, Q32-145, Q32-146, Q32-147, Q32-148, Q32-151, Q32-152, Q32-153, Q32-155, Q32-156, Q32-157, Q32-158, Q32-159, Q32-223, Q32-235, Q32-299 |
| OA32-021 | pin | Q32-031, Q32-032, Q32-069, Q32-070, Q32-071, Q32-087, Q32-096, Q32-116, Q32-117, Q32-120, Q32-121, Q32-184, Q32-185, Q32-186, Q32-187, Q32-188, Q32-189, Q32-190, Q32-205, Q32-279, Q32-282, S32-004, S32-005, S32-006, S32-007, S32-008, S32-009, S32-010, S32-011, S32-012, S32-016, S32-026, S32-028, S32-031, S32-032, S32-033, S32-034, S32-035, S32-036, S32-037, S32-038, S32-039, S32-057, S32-058, S32-061, S32-062, S32-064, S32-065, S32-066, S32-067, S32-068, S32-069, S32-070, S32-073, S32-075, S32-088, S32-089, S32-090, S32-091, S32-092, S32-093 |
| OA32-022 | pin | Q32-036, Q32-037, Q32-163, Q32-164, Q32-166, Q32-167, Q32-168, Q32-169, Q32-170, Q32-171, Q32-172, Q32-173, Q32-174, Q32-175, Q32-176, Q32-177, Q32-178, Q32-179, Q32-180, Q32-181, Q32-182, Q32-183, Q32-296, Q32-297, S32-029, S32-030 |
| OA32-023 | pin | Q32-038, Q32-039, Q32-040, Q32-143, Q32-281, Q32-287, Q32-298, Q32-304, Q32-305, Q32-306, S32-020 |
| OA32-024 | convention | Q32-042, Q32-043, Q32-092, Q32-137 |
| OA32-025 | convention | Q32-044, Q32-045, Q32-091 |
| OA32-026 | exclusion | Q32-049, Q32-062, Q32-075, Q32-076, Q32-077, Q32-110, Q32-116, Q32-117, Q32-120, Q32-122, Q32-123, Q32-124, Q32-125, Q32-205, Q32-250, Q32-280, S32-008, S32-009, S32-010, S32-011, S32-013, S32-015, S32-016, S32-018, S32-088, S32-092 |
| OA32-027 | limit | Q32-025, Q32-029, Q32-092, Q32-110, S32-015, S32-079, S32-080 |
| OA32-028 | pin | Q32-046, Q32-087, Q32-116, S32-022 |
| OA32-029 | incorporated | Q32-047, Q32-122, Q32-230 |
| OA32-030 | pin | Q32-029, Q32-034, Q32-053, Q32-059, Q32-060, Q32-061, Q32-068, Q32-072, Q32-100, Q32-107, Q32-108, Q32-134, Q32-135, Q32-138, Q32-139, Q32-140, Q32-141, Q32-150, Q32-193, Q32-224, Q32-232, Q32-237, Q32-239, Q32-240, Q32-241, Q32-242, Q32-243, Q32-244, Q32-245, Q32-246, Q32-247, Q32-248, Q32-249, Q32-250, Q32-251, Q32-256, Q32-257, Q32-258, Q32-259, Q32-270, Q32-283, Q32-293, Q32-294 |
| OA32-031 | pin | Q32-050, Q32-051, Q32-052, Q32-053, Q32-054, Q32-084, Q32-085, Q32-086, Q32-107, Q32-108, Q32-150, Q32-191, Q32-192, Q32-193 |
| OA32-032 | incorporated | Q32-055, Q32-056, Q32-057, Q32-058, S32-019, S32-024 |
| OA32-033 | convention | Q32-037, Q32-163, Q32-164, Q32-165, Q32-166, Q32-167, Q32-168, Q32-169, Q32-170, Q32-171, Q32-172, Q32-173, Q32-174, Q32-179, Q32-181, Q32-182, Q32-183, Q32-194, Q32-195, Q32-275, Q32-296, Q32-297, Q32-307, Q32-308, S32-029, S32-030 |
| OA32-034 | convention | S32-004, S32-005, S32-006, S32-007, S32-009, S32-012, S32-013, S32-026, S32-028, S32-031, S32-032, S32-033, S32-034, S32-035, S32-036, S32-037, S32-038, S32-039, S32-050, S32-051, S32-052, S32-053, S32-056, S32-061, S32-062, S32-063, S32-064, S32-065, S32-066, S32-067, S32-068, S32-069, S32-070, S32-073, S32-074, S32-075, S32-076, S32-077, S32-078, S32-082, S32-083, S32-084, S32-086, S32-088, S32-089, S32-090, S32-091, S32-092, S32-093 |
| OA32-035 | convention | S32-063 |
| OA32-036 | convention | S32-064 |
| OA32-037 | incorporated | Q32-201, Q32-202, Q32-209, S32-008, S32-011, S32-040, S32-041, S32-042, S32-043, S32-044, S32-045, S32-046, S32-047, S32-048, S32-049, S32-057, S32-058, S32-071, S32-072 |
| OA32-038 | pin | Q32-200, Q32-201, S32-008, S32-040, S32-041, S32-042, S32-043, S32-044, S32-045, S32-046, S32-049, S32-054, S32-057, S32-058, S32-059, S32-060, S32-071, S32-072, S32-083, S32-085 |
| OA32-039 | convention | Q32-279, S32-008, S32-011, S32-040, S32-041, S32-042, S32-048, S32-050, S32-051, S32-052, S32-053, S32-054, S32-055, S32-056, S32-057, S32-058, S32-060, S32-071, S32-072, S32-083, S32-084 |
| OA32-040 | limit | S32-011, S32-040, S32-048 |
| OA32-041 | pin | Q32-031, Q32-032, Q32-048, Q32-069, Q32-070, Q32-121, Q32-196, Q32-197, Q32-198, Q32-199, Q32-200, Q32-201, Q32-202, Q32-203, Q32-204, Q32-206, Q32-207, Q32-208, Q32-209, Q32-210 |
| OA32-042 | pin | Q32-033, Q32-099, Q32-220, Q32-221, Q32-222, Q32-223, Q32-224, Q32-225, Q32-226, Q32-227, Q32-228, Q32-229, Q32-230, Q32-231, Q32-232, Q32-233, Q32-234, Q32-235, Q32-236, Q32-237, Q32-238, Q32-239, Q32-240, Q32-241, Q32-242, Q32-243, Q32-244, Q32-245, Q32-246, Q32-247, Q32-251, Q32-267, Q32-270, Q32-276, Q32-277, Q32-284, Q32-285, Q32-291, Q32-292, Q32-326, Q32-327 |
| OA32-043 | convention | Q32-236, Q32-267, Q32-268, Q32-269, Q32-270, Q32-271, Q32-272, Q32-273, Q32-274, Q32-276, Q32-277, Q32-278, Q32-280, Q32-291, Q32-292, Q32-326, Q32-327 |

## Incorporated rules

| Rule | Vectors |
| --- | --- |
| OA31-012 | Q32-003, Q32-004, Q32-005, Q32-101, Q32-102, Q32-111, Q32-112 |
| OA31-015 | Q32-008 |
| OA31-017 | Q32-179 |
| OA31-018 | Q32-090 |
| OA31-019 | Q32-008, Q32-063, Q32-088, Q32-113, Q32-114 |
| OA31-020 | Q32-006, Q32-009, Q32-010, Q32-037, Q32-063, Q32-064, Q32-065, Q32-176, Q32-177, Q32-178, Q32-307, Q32-308 |
| OA31-022 | Q32-036, Q32-174, Q32-177, Q32-178 |
| OA31-023 | Q32-010, Q32-022, Q32-027, Q32-030, Q32-042, Q32-046, Q32-065, Q32-069, Q32-070, Q32-071, Q32-075, Q32-076, Q32-078, Q32-083, Q32-085, Q32-087, Q32-088, Q32-089, Q32-093, Q32-094, Q32-104, Q32-105, Q32-216 |
| OA31-024 | Q32-014, Q32-015, Q32-016, Q32-017, Q32-018, Q32-079, Q32-116, Q32-122, Q32-123, Q32-127, Q32-141, Q32-220, Q32-225, Q32-241, Q32-242, Q32-244, Q32-245, Q32-246, Q32-247, Q32-252, Q32-256, Q32-257, Q32-258, Q32-260, Q32-266, Q32-286 |
| OA31-026 | Q32-014, Q32-015, Q32-016, Q32-017, Q32-018 |
| OA31-027 | Q32-042, Q32-043, Q32-092, Q32-137 |
| OA31-028 | Q32-014, Q32-015, Q32-016, Q32-017, Q32-018, Q32-019, Q32-065, Q32-078 |
| OA31-029 | Q32-022 |
| OA31-031 | Q32-137 |
| OA31-032 | Q32-303 |
| OA31-033 | Q32-002, Q32-029, Q32-030, Q32-031, Q32-032, Q32-048, Q32-069, Q32-070, Q32-071, Q32-080, Q32-096, Q32-116, Q32-120, Q32-121, Q32-123, Q32-184, Q32-185, Q32-186, Q32-187, Q32-188, Q32-189, Q32-190, Q32-205, Q32-278, Q32-282, S32-027 |
| OA31-035 | Q32-096, Q32-132 |
| OA31-036 | Q32-002, Q32-011, Q32-120, Q32-185, Q32-186, Q32-226 |
| OA31-037 | S32-004, S32-005, S32-006, S32-007, S32-008, S32-009, S32-011, S32-013, S32-061, S32-063, S32-088, S32-089, S32-090, S32-092, S32-093 |
| OA31-038 | S32-021, S32-061, S32-089, S32-090, S32-093 |
| OA31-040 | S32-003, S32-025 |
| OA31-041 | S32-063 |
| OA31-042 | Q32-290, Q32-292, Q32-294 |
| OA31-043 | Q32-001, Q32-002, Q32-268, Q32-289, Q32-291, Q32-293, Q32-324, Q32-325, Q32-326, Q32-327, S32-001 |
| OA31-044 | Q32-289, Q32-290, Q32-291, Q32-292, Q32-293, Q32-294, Q32-324, Q32-325, Q32-326, Q32-327 |
| OA31-045 | S32-017, S32-028, S32-031, S32-032, S32-034, S32-035, S32-036, S32-037, S32-050, S32-051, S32-052, S32-053, S32-054, S32-055, S32-056, S32-078 |
| OA31-046 | Q32-116, S32-002, S32-003, S32-012, S32-020, S32-023, S32-038, S32-039, S32-057, S32-058, S32-062, S32-068, S32-071, S32-072 |
| OA31-047 | Q32-295, S32-014, S32-017, S32-031, S32-034, S32-035, S32-037, S32-050, S32-082 |
| OA31-048 | Q32-295, S32-014, S32-037, S32-082, S32-086 |
| OA31-050 | S32-085 |
| OA31-052 | S32-034, S32-053, S32-074 |
| OA31-053 | Q32-020, Q32-160, Q32-161, Q32-162, Q32-268 |
| OA31-054 | Q32-274, Q32-278 |
| OA31-055 | Q32-012, Q32-021, Q32-066, Q32-067, Q32-082, Q32-103, Q32-133, Q32-136, Q32-171, Q32-172, Q32-198, Q32-269, Q32-297, Q32-300, Q32-305 |
| OA31-056 | Q32-035, Q32-049 |
| OA31-058 | Q32-001, Q32-050, Q32-051, Q32-052, Q32-084 |
| OA31-059 | Q32-050, Q32-051, Q32-052, Q32-054, Q32-081, Q32-138, Q32-139, Q32-140, Q32-141, Q32-142, Q32-151, Q32-191, Q32-192, Q32-257, Q32-258, Q32-259 |
| OA31-061 | Q32-025, Q32-103, Q32-150 |
| OA31-062 | Q32-025, Q32-160, Q32-161, Q32-162 |
| OA31-063 | Q32-020, Q32-023, Q32-055, Q32-057, Q32-062, Q32-160, Q32-161, Q32-162, Q32-196, Q32-203, Q32-204, Q32-211, Q32-212, Q32-213, Q32-214, Q32-215, Q32-216, Q32-218 |
| OA31-064 | Q32-023, Q32-028, Q32-098, Q32-160, Q32-161, Q32-162, Q32-211, Q32-212, Q32-213, Q32-214, Q32-215, Q32-218, Q32-309, Q32-310 |
| OA31-067 | Q32-028 |
| OA31-068 | Q32-028 |
| OA31-069 | Q32-020, Q32-021, Q32-024, Q32-066, Q32-081, Q32-082, Q32-144 |
| OA31-070 | Q32-084, Q32-085, Q32-267 |
| OA31-071 | Q32-055, Q32-057, Q32-204 |
| OA31-072 | Q32-025, Q32-026, Q32-083, Q32-094, Q32-095, Q32-103, Q32-104, Q32-105 |
| OA31-073 | Q32-002, Q32-011, Q32-033, Q32-047, Q32-048, Q32-049, Q32-056, Q32-058, Q32-075, Q32-077, Q32-080, Q32-099, Q32-107, Q32-108, Q32-110, Q32-118, Q32-196, Q32-197, Q32-198, Q32-199, Q32-200, Q32-201, Q32-202, Q32-203, Q32-204, Q32-206, Q32-207, Q32-208, Q32-209, Q32-210, Q32-214, Q32-218, Q32-220, Q32-221, Q32-222, Q32-223, Q32-224, Q32-225, Q32-226, Q32-227, Q32-228, Q32-229, Q32-233, Q32-234, Q32-235, Q32-262 |
| OA31-074 | Q32-205, Q32-206, Q32-207, Q32-226 |
| OA31-075 | Q32-097 |
| OA31-076 | Q32-053, Q32-059, Q32-061, Q32-107, Q32-108, Q32-193 |
| OA31-077 | Q32-053, Q32-059, Q32-060, Q32-061, Q32-107, Q32-108, Q32-118, Q32-239, Q32-240 |
| OA31-078 | Q32-029, Q32-034, Q32-035, Q32-047, Q32-072, Q32-074, Q32-099, Q32-100, Q32-106, Q32-109, Q32-110, Q32-118, Q32-122, Q32-123, Q32-124, Q32-125, Q32-126, Q32-146, Q32-147, Q32-156, Q32-157, Q32-158, Q32-159, Q32-220, Q32-221, Q32-222, Q32-223, Q32-225, Q32-233, Q32-234, Q32-238, Q32-241, Q32-242, Q32-243, Q32-244, Q32-245, Q32-246, Q32-247, Q32-248, Q32-252, Q32-253, Q32-254, Q32-256 |
| OA31-079 | Q32-029, Q32-072, Q32-109, Q32-156, Q32-157, Q32-158, Q32-159 |
| OA31-080 | Q32-029, Q32-068, Q32-134 |
| OA31-081 | Q32-020, Q32-029, Q32-035, Q32-107, Q32-108, Q32-109, Q32-145, Q32-154, Q32-203 |
| OA31-082 | Q32-033, Q32-047, Q32-060, Q32-074, Q32-110, Q32-118, Q32-122, Q32-123, Q32-133, Q32-134, Q32-135, Q32-136, Q32-146, Q32-147, Q32-210, Q32-230, Q32-232, Q32-237 |
| OA31-083 | Q32-273 |
| OA31-084 | Q32-073, Q32-118, Q32-119, Q32-235, Q32-277, Q32-280 |
| OA31-088 | Q32-044, Q32-045, Q32-091 |
| OA31-090 | Q32-006, Q32-007, Q32-044, Q32-090, Q32-115 |
| OA31-091 | Q32-028, Q32-043, Q32-137, Q32-149, Q32-160, Q32-161, Q32-162, Q32-261 |
| OA31-095 | Q32-008, Q32-090 |
| OA31-096 | Q32-164, Q32-168, Q32-177, Q32-178, Q32-308 |
| OA31-097 | Q32-169, Q32-170, Q32-181, Q32-182, Q32-194, Q32-299, Q32-301, Q32-302 |
| OA31-098 | Q32-024, Q32-098, Q32-143, Q32-144, Q32-145, Q32-149, Q32-163, Q32-166, Q32-167, Q32-171, Q32-172, Q32-174, Q32-194, Q32-195, Q32-219, Q32-275, Q32-288, Q32-296, Q32-297, Q32-298, Q32-299, Q32-300, Q32-301, Q32-302, Q32-303, Q32-304, Q32-305, Q32-306, Q32-309, Q32-310 |
| OA31-100 | Q32-037, Q32-038, Q32-039, Q32-040, Q32-143, Q32-163, Q32-164, Q32-166, Q32-167, Q32-168, Q32-169, Q32-170, Q32-171, Q32-172, Q32-173, Q32-174, Q32-175, Q32-176, Q32-177, Q32-178, Q32-179, Q32-180, Q32-181, Q32-182, Q32-183, Q32-219, Q32-275, Q32-281, Q32-287, Q32-288, Q32-296, Q32-297, Q32-298, Q32-299, Q32-300, Q32-301, Q32-302, Q32-303, Q32-304, Q32-305, Q32-306, Q32-307, Q32-308 |
| OA31-101 | Q32-001, Q32-036, Q32-039, Q32-041, Q32-098, Q32-144, Q32-181, Q32-182, Q32-309, Q32-310 |
| OA31-103 | Q32-041 |
| OA31-104 | Q32-128, Q32-129, Q32-130 |
| OA31-105 | Q32-001, Q32-032, Q32-046, Q32-087, Q32-116, Q32-117, Q32-131, Q32-132, Q32-279, S32-027 |
| OA31-106 | Q32-128 |
| OA31-113 | Q32-013, Q32-097, S32-081 |
| OA31-114 | Q32-013, Q32-097 |
| OA31-116 | Q32-002, Q32-129 |
| OA31-117 | S32-001, S32-002, S32-003, S32-004, S32-005, S32-006, S32-007, S32-008, S32-009, S32-011, S32-012, S32-025, S32-026, S32-027, S32-028, S32-031, S32-032, S32-033, S32-034, S32-038, S32-039, S32-057, S32-058, S32-061, S32-062, S32-065, S32-066, S32-067, S32-068, S32-069, S32-070, S32-071, S32-072, S32-073, S32-074, S32-075, S32-076, S32-081, S32-088, S32-089, S32-090, S32-091, S32-092, S32-093 |
| OA31-118 | S32-015, S32-016, S32-018, S32-019, S32-022, S32-023, S32-024, S32-064, S32-079, S32-080 |
| OA31-119 | S32-010, S32-028, S32-032, S32-055, S32-056 |
| OA31-121 | S32-001, S32-002, S32-004, S32-005, S32-006, S32-007, S32-008, S32-009, S32-013, S32-015, S32-016, S32-018, S32-019, S32-022, S32-023, S32-024, S32-026, S32-028, S32-047, S32-079, S32-080, S32-088, S32-092 |
| OA31-122 | S32-059, S32-060 |
| OA31-123 | S32-012, S32-014, S32-031, S32-035, S32-036, S32-037, S32-038, S32-050, S32-051 |
| OA31-124 | S32-020, S32-021, S32-029, S32-030 |
| OA31-125 | S32-020, S32-029, S32-030 |
| OA31-126 | Q32-106, Q32-122, Q32-175, Q32-176 |
| OA31-127 | Q32-183 |
| OA31-128 | Q32-173, Q32-175 |
| OA31-130 | Q32-007, Q32-038, Q32-040, Q32-044, Q32-091, Q32-115, Q32-165, Q32-166, Q32-167, Q32-168, Q32-173, Q32-180, Q32-194, Q32-288, Q32-296, Q32-298, Q32-304, Q32-306 |
| OA31-132 | Q32-250 |
| OA31-136 | Q32-283, Q32-284, Q32-285 |
| OA31-143 | S32-083, S32-084, S32-085, S32-086 |
