# Conformance corpus for the OpenAPI 3.1 kind candidate

This folder is informative. It holds language-neutral vectors for the candidate
[`openbindings.openapi-3.1@1`](../openbindings.openapi-3.1.md). Where a vector and the
document differ, the document governs, and the difference is a defect in one of them.

| File | Holds |
| --- | --- |
| [`requests.json`](requests.json) | 285 request vectors: a complete OBI, input events, context and any scripted responses, with the exact operation requests sent (method, target URL, header lines, content octets) or the outcome when nothing is sent |
| [`responses.json`](responses.json) | 95 response vectors: a complete invocation and scripted responses, with the output values, outcome and code |
| [`format.json`](format.json) | How to run the vectors and compare results |

A request vector's expected requests are compared under the document's request equality
(§9.9): header names ignore case and header values do not, and the multipart boundary and
the case of percent-escapes do not count. A response vector's values compare as JSON
values, member order free and numbers never coerced to binary64.

Every vector lists the rules it exercises in `rules`. The table below is generated from
those arrays. The document's worked examples are Q193, Q239 to Q242, S084, S090 to S092,
S094 and S095, and it names Q072, Q135, S030 and S089 beside them.

## Rules no vector covers

127 of 146 rules have a vector. These have none:

| Rules | Why |
| --- | --- |
| OA31-001 to OA31-007, OA31-009, OA31-011 to OA31-014 | Conventions of the document and its authorities, which no exchange shows |
| OA31-022 | A representation the caller supplies needs a host fixture the format does not define |
| OA31-027 | A limit with no behaviour of its own |
| OA31-045, OA31-046 | Repeats happen below what a scripted exchange observes |
| OA31-061 | No pattern yet separates the two readings without depending on one engine's syntax extensions |
| OA31-063 | Results vary by design |
| OA31-122 | Server identity verification is transport behaviour the fixtures assume |

## Rule to vectors

| Rule | Label | Vectors |
| --- | --- | --- |
| OA31-001 | incorporated | None |
| OA31-002 | convention | None |
| OA31-003 | convention | None |
| OA31-004 | incorporated | None |
| OA31-005 | convention | None |
| OA31-006 | convention | None |
| OA31-007 | convention | None |
| OA31-008 | convention | S011 to S019, S023, S026, S029, S034 to S037, S044 to S046, S071, S072, S076, S078, S086, S087, S089, S091, S093, S094 |
| OA31-009 | convention | None |
| OA31-010 | incorporated | Q022, Q091, Q188 |
| OA31-011 | convention | None |
| OA31-012 | convention | None |
| OA31-013 | pin | None |
| OA31-014 | convention | None |
| OA31-015 | convention | Q035, Q036, Q161 |
| OA31-016 | convention | Q036, Q222 |
| OA31-017 | pin | Q088, Q145, Q151, Q279 |
| OA31-018 | pin | Q049, Q052 to Q054, Q152, Q227 |
| OA31-019 | pin | Q054 |
| OA31-020 | pin | Q097 to Q099, Q127, Q139, Q170, Q189, Q222, Q235, Q254 |
| OA31-021 | pin | Q097 to Q100, Q127, Q139, Q166, Q170, Q181, Q189, Q221, Q235, Q254 |
| OA31-022 | configuration point | None |
| OA31-023 | pin | Q166 |
| OA31-024 | incorporated | Q097 |
| OA31-025 | incorporated | Q181 |
| OA31-026 | pin | Q151, Q187, Q253 |
| OA31-027 | limit | None |
| OA31-028 | pin | Q100 |
| OA31-029 | pin | Q051, Q177 |
| OA31-030 | convention | Q035, Q037, Q162, Q163 |
| OA31-031 | convention | Q037, Q038, Q048, Q192, Q219 |
| OA31-032 | convention | Q284 |
| OA31-033 | pin | Q050, Q250 |
| OA31-034 | pin | Q245 to Q247, Q251 |
| OA31-035 | pin | Q147, Q148, Q187 |
| OA31-036 | pin | Q022, Q230, Q231 |
| OA31-037 | pin | Q022 |
| OA31-038 | pin | Q285 |
| OA31-039 | incorporated | Q026 |
| OA31-040 | pin | Q064 to Q070, Q158, Q193, Q232, Q256, Q257 |
| OA31-041 | incorporated | Q267 |
| OA31-042 | pin | Q070 |
| OA31-043 | pin | Q069, Q232 |
| OA31-044 | convention | Q031, S010, S060 |
| OA31-045 | pin | None |
| OA31-046 | incorporated | None |
| OA31-047 | convention | S055 to S060, S067 |
| OA31-048 | convention | Q193, S084 |
| OA31-049 | convention | Q001, Q042 to Q045, Q047, Q140, Q168, Q169, Q186, Q225, Q275 |
| OA31-050 | convention | Q033, Q193 |
| OA31-051 | convention | Q038 to Q041, Q142, Q193, Q236 to Q241, S076 to S079, S090 to S092, S094, S095 |
| OA31-052 | convention | Q040, Q041, Q236, Q237 |
| OA31-053 | convention | Q040 |
| OA31-054 | convention | S031 to S035, S037, S038, S064, S066, S068, S082 to S088 |
| OA31-055 | convention | Q048, S027 to S030, S036, S039 to S044, S047 to S054, S063, S065, S069, S070, S074, S076 to S081, S089 to S091, S094, S095 |
| OA31-056 | convention | S034, S036, S086, S087 |
| OA31-057 | pin | Q225 |
| OA31-058 | convention | Q042 to Q045, Q047, Q140, Q168, Q169, Q186, Q225, Q275, S031 to S035, S037, S038, S064, S066, S068, S082, S083 |
| OA31-059 | pin | Q169, S033, S035 |
| OA31-060 | pin | Q044, Q045, Q186, Q275 |
| OA31-061 | pin | None |
| OA31-062 | convention | Q047, Q140, Q225, S037 |
| OA31-063 | incorporated | None |
| OA31-064 | convention | Q001, Q023, Q026, Q034 |
| OA31-065 | convention | Q039 |
| OA31-066 | pin | Q032, Q063, Q064, Q155, Q244 |
| OA31-067 | pin | Q281 |
| OA31-068 | convention | Q084, Q185, Q274 |
| OA31-069 | incorporated | Q002 to Q008, Q012 to Q014, Q016 to Q018, Q020, Q142, Q239 |
| OA31-070 | pin | Q020, Q021 |
| OA31-071 | pin | Q002, Q013, Q046 |
| OA31-072 | incorporated | Q009 to Q011, Q015, Q243, Q244 |
| OA31-073 | pin | Q003, Q005, Q006, Q008, Q013, Q014, Q017, Q142, Q160 |
| OA31-074 | pin | Q027, Q029, Q079, Q157, Q172, Q261 |
| OA31-075 | pin | Q002, Q012, Q016, Q018, Q019, Q174, Q190, Q218 |
| OA31-076 | incorporated | Q019 |
| OA31-077 | pin | Q019, Q165, Q216 |
| OA31-078 | pin | Q258 to Q260 |
| OA31-079 | pin | Q009 to Q011, Q030, Q218, Q228 |
| OA31-080 | pin | Q173, Q230, Q266 |
| OA31-081 | incorporated | Q022 |
| OA31-082 | pin | Q024, Q149, Q157, Q213 |
| OA31-083 | pin | Q027 to Q029, Q111, Q135, Q150, Q182, Q215, Q217, Q231, Q266 |
| OA31-084 | pin | Q143, Q144, Q268 |
| OA31-085 | pin | Q040, Q055, Q057, Q058, Q060, Q061, Q065 to Q067, Q168, Q178, Q193, Q238, Q275, Q284 |
| OA31-086 | pin | Q058, Q059, Q062, Q079, Q233 |
| OA31-087 | pin | Q040, Q057 |
| OA31-088 | pin | Q055 to Q057 |
| OA31-089 | incorporated | Q073 |
| OA31-090 | pin | Q073, Q158, Q179, Q242 |
| OA31-091 | pin | Q072, Q074, Q180, Q181, Q194, Q242, Q263 to Q265 |
| OA31-092 | pin | Q072, Q074, Q194 |
| OA31-093 | pin | Q072, Q073, Q076, Q158, Q178, Q180, Q181, Q191, Q257, Q262 |
| OA31-094 | pin | Q074, Q077, Q141, Q179, Q194, Q220, Q242, Q263 |
| OA31-095 | pin | Q282 |
| OA31-096 | limit | Q283 |
| OA31-097 | exclusion | Q075 |
| OA31-098 | pin | Q076 |
| OA31-099 | incorporated | Q082 |
| OA31-100 | pin | Q083 |
| OA31-101 | configuration point | Q081, Q085, Q089, Q099, Q153, Q159, Q240 |
| OA31-102 | pin | Q080, Q081, Q086, Q087, Q171, Q198, Q240, Q241, Q255 |
| OA31-103 | pin | Q088, Q089, Q094, Q095, Q100, Q200, Q201, Q254, Q279 |
| OA31-104 | pin | Q081, Q091, Q092, Q165, Q248 to Q250, S054 |
| OA31-105 | pin | Q229, Q252 |
| OA31-106 | pin | Q093, Q096, Q199, Q206 |
| OA31-107 | pin | Q097 to Q099, Q127, Q139, Q170, Q189, Q222, Q235, Q254 |
| OA31-108 | pin | Q100, Q145, Q221 |
| OA31-109 | incorporated | Q125 |
| OA31-110 | pin | Q105, Q111, Q119 |
| OA31-111 | pin | Q117, Q121 to Q124, Q174, Q175, Q211, Q215, Q269 to Q272 |
| OA31-112 | pin | Q195, Q196 |
| OA31-113 | configuration point | Q101 to Q106, Q120, Q121, Q156, Q164, Q176, Q177, Q270 |
| OA31-114 | pin | Q107, Q111 to Q113, Q118, Q120, Q150, Q214, Q226, Q239, Q269, Q277 |
| OA31-115 | pin | Q114 to Q117, Q156, Q204, Q207 |
| OA31-116 | pin | Q223, Q224 |
| OA31-117 | pin | Q175, Q211, Q212 |
| OA31-118 | pin | Q049, Q184, Q188, Q234, Q267 |
| OA31-119 | pin | Q001 |
| OA31-120 | pin | Q223 |
| OA31-121 | pin | Q025, Q124, Q210, Q274 |
| OA31-122 | incorporated | None |
| OA31-123 | pin | Q146, Q167 |
| OA31-124 | convention | Q138, Q139, Q152, S056 |
| OA31-125 | pin | Q128 to Q137, Q154, Q170, Q182, Q183, Q208, Q209, Q273, S047 to S053, S055, S056, S065, S067, S071, S080, S081 |
| OA31-126 | pin | Q128, Q129, Q136, Q137, Q273, S054 |
| OA31-127 | pin | Q135, Q137, Q154, Q182, Q208, Q209 |
| OA31-128 | convention | Q040, Q055, Q057, Q065 to Q067, Q074, Q168, Q179, Q193, Q194, Q220, Q238, Q242, Q263, Q275, Q284 |
| OA31-129 | convention | S001 to S095 |
| OA31-130 | convention | S025 |
| OA31-131 | pin | S020 to S024, S062, S073 |
| OA31-132 | pin | S019, S061, S062 |
| OA31-133 | pin | S001, S002, S005 to S010, S014 to S018, S072, S075, S092, S093 |
| OA31-134 | pin | S001, S003, S004, S011 to S013 |
| OA31-135 | pin | S032, S038, S064, S066, S068 to S070, S082 to S084 |
| OA31-136 | pin | S039 to S042, S045, S046, S063 |
| OA31-137 | pin | S039, S040, S074 |
| OA31-138 | pin | S041, S043 |
| OA31-139 | convention | Q280 |
| OA31-140 | convention | Q090, Q108, Q109, Q202, Q276 to Q278 |
| OA31-141 | convention | Q110, Q126, Q127, Q159, Q197, Q198, Q240 |
| OA31-142 | pin | Q109, Q110, Q202 to Q205 |
| OA31-143 | convention | Q084, Q085, Q088, Q097, Q098, Q102, Q106, Q110, Q156, Q164, Q171, Q189, Q197, Q205, Q221, Q254, Q270, Q279, S039, S040, S074 |
| OA31-144 | convention | Q106, Q110 |
| OA31-145 | exclusion | Q054, Q071, Q078 |
| OA31-146 | limit | S041 |
