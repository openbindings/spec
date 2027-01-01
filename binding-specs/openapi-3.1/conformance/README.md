# Conformance corpus for the OpenAPI 3.1 kind candidate

This folder is informative. It holds language-neutral vectors for the candidate
[`openbindings.openapi-3.1@1`](../openbindings.openapi-3.1.md). Where a vector and the
document differ, the document governs, and the difference is a defect in one of them.

| File | Holds |
| --- | --- |
| [`requests.json`](requests.json) | 598 request vectors: a complete OBI, input events, context and any scripted responses, with the exact operation requests sent (method, target URL, header lines, content octets) or the outcome when nothing is sent |
| [`responses.json`](responses.json) | 168 response vectors: a complete invocation and scripted responses, with the output values, outcome and code |
| [`format.json`](format.json) | How to run the vectors and compare results |

A request vector whose `inputEvents` hold no close event gives no outcome, since the document
names none for input that breaks off. It passes when no operation request has been sent by the
point `format.json` gives.

A request vector's expected requests are compared under the document's request equality
(§9.9): header names ignore case and header values do not, and the multipart boundary and
the case of percent-escapes do not count. A response vector's values compare as JSON
values, member order free and numbers never coerced to binary64.

Every vector lists the rules it exercises in `rules`. The table below is generated from
those arrays. The document's worked examples are Q193, Q239 to Q242, S084, S090 to S092,
S094, S095 and S125, and it names Q072, Q135, Q487, Q488, S030 and S089 beside them.

## Rules no vector covers

127 of 140 rules have a vector. These have none:

| Rules | Why |
| --- | --- |
| OA31-001 to OA31-004, OA31-006, OA31-008, OA31-009 | Conventions of the document and its authorities, which no exchange shows |
| OA31-016 | A representation the caller supplies needs a host fixture the format does not define |
| OA31-021 | A limit with no behaviour of its own |
| OA31-038, OA31-039 | Repeats happen below what a scripted exchange observes |
| OA31-051 | No pattern yet separates the two readings without depending on one engine's syntax extensions |
| OA31-110 | Server identity verification is transport behaviour the fixtures assume |

What OA31-037 says about sending and an early response has no vector either. `format.json`
has a successful send observed before the next scripted response, so no script can place a
response while request content is still being sent.

## Rule to vectors

| Rule | Label | Vectors |
| --- | --- | --- |
| OA31-001 | convention | None |
| OA31-002 | convention | None |
| OA31-003 | incorporated | None |
| OA31-004 | convention | None |
| OA31-005 | convention | Q477, Q601 |
| OA31-006 | convention | None |
| OA31-007 | incorporated | Q022, Q091, Q188, S102 |
| OA31-008 | convention | None |
| OA31-009 | convention | None |
| OA31-010 | convention | Q035, Q036, Q161, Q222 |
| OA31-011 | pin | Q083, Q088, Q145, Q151, Q279, Q316 |
| OA31-012 | pin | Q049, Q052 to Q054, Q227, Q235, Q320 to Q322 |
| OA31-013 | pin | Q052, Q363 to Q366 |
| OA31-014 | pin | Q097 to Q099, Q127, Q139, Q170, Q189, Q235, Q254, Q321, Q504 to Q508 |
| OA31-015 | pin | Q097 to Q100, Q127, Q166, Q170, Q181, Q189, Q221, Q235, Q254 |
| OA31-016 | configuration point | None |
| OA31-017 | pin | Q139, Q166 |
| OA31-018 | incorporated | Q097, Q254 |
| OA31-019 | incorporated | Q100, Q166, Q181, Q316 |
| OA31-020 | pin | Q151, Q187, Q253 |
| OA31-021 | limit | None |
| OA31-022 | pin | Q100 |
| OA31-023 | pin | Q051, Q177, Q312, Q367 to Q370, Q458, Q468, Q471, Q475 |
| OA31-024 | convention | Q035, Q037, Q038, Q048, Q162, Q163, Q192, Q219, Q313, Q331, Q333 to Q335, Q345, Q347, Q348, Q356, Q371 to Q376, Q386, Q390, Q392, Q402, Q440, Q441, Q503 |
| OA31-025 | convention | Q284 |
| OA31-026 | pin | Q050, Q250 |
| OA31-027 | pin | Q245 to Q247, Q251, Q380, Q382 |
| OA31-028 | pin | Q147, Q148, Q187 |
| OA31-029 | pin | Q022, Q230, Q231, Q367, Q369 |
| OA31-030 | pin | Q022 |
| OA31-031 | pin | Q285, Q380 to Q383, Q404 |
| OA31-032 | incorporated | Q026, Q560, Q561 |
| OA31-033 | pin | Q064 to Q070, Q158, Q193, Q232, Q256, Q257, Q301 to Q303, Q305, Q319, Q340 to Q344, Q348, Q389 to Q391, Q464 to Q471, Q474 to Q476, Q484 to Q486, Q542, S106 |
| OA31-034 | incorporated | Q267, S102 |
| OA31-035 | pin | Q070, Q358, Q389 to Q391 |
| OA31-036 | pin | Q069, Q232, Q233, Q301 to Q305, Q317, Q319, Q340 to Q342, Q465, Q466, Q470, Q474, Q476, Q484, Q485, Q542 |
| OA31-037 | convention | Q031, Q477, Q601, Q602, S010, S060 |
| OA31-038 | pin | None |
| OA31-039 | incorporated | None |
| OA31-040 | convention | S011 to S019, S023, S026, S029, S034 to S037, S044 to S046, S055 to S060, S067, S071, S072, S076, S078, S086, S087, S089, S091, S093, S094, S097, S100, S101 |
| OA31-041 | convention | Q001, Q042 to Q045, Q047, Q140, Q168, Q169, Q186, Q225, Q275, Q487, Q510, Q512, Q514, Q515, Q517, Q528 to Q539, Q584, Q585, Q588, Q589, Q599, Q600 |
| OA31-042 | convention | Q033, Q193, Q599, Q600 |
| OA31-043 | convention | Q039 to Q041, Q142, Q193, Q236 to Q241, Q384, Q473, Q488 to Q490, Q509, Q511, Q513, Q516, Q593, Q594, Q595, Q596, Q597, Q598, Q601, Q602, S076 to S079, S090 to S092, S094, S095 |
| OA31-044 | convention | Q040, Q041, Q236, Q237, Q384, Q473, Q481, Q509 to Q517, Q593, Q594, Q595, Q596, Q597, Q598, Q601, Q602 |
| OA31-045 | convention | S001, S031 to S035, S037, S038, S064, S066, S068, S082 to S088, S097, S099, S110 to S112, S125, S137, S138, S152, S156 |
| OA31-046 | convention | Q336, S027 to S030, S036, S039 to S044, S047 to S053, S063, S065, S069, S070, S074, S076 to S081, S089 to S091, S094 to S096, S098, S104, S113, S114, S120, S122, S124, S141 |
| OA31-047 | pin | Q225, Q327, Q329, Q528 to Q539, S156, S158, S160 |
| OA31-048 | convention | Q042 to Q045, Q047, Q140, Q168, Q169, Q186, Q225, Q275, Q528 to Q539, Q584, Q585, Q588, Q589, S031 to S035, S037, S038, S064, S066, S068, S082, S083, S156, S158, S164 |
| OA31-049 | pin | Q169, S033, S035 |
| OA31-050 | pin | Q044, Q045, Q186, Q275, Q327 to Q329, Q534, Q584 to Q590, S159 |
| OA31-051 | pin | None |
| OA31-052 | convention | Q047, Q140, Q225, Q327, Q328, Q586, Q587, Q590, S034 to S037 |
| OA31-053 | convention | Q001, Q022, Q023, Q026, Q033, Q034, Q193, Q238 |
| OA31-054 | convention | Q039, Q502 |
| OA31-055 | pin | Q009 to Q011, Q032, Q063, Q064, Q155, Q185, Q244, Q314, Q359, Q362, Q380, Q381, Q405, Q414, Q417, Q419, Q423, Q432, Q438, Q471, Q513, Q514, Q544, Q545, Q549, Q551, Q559, Q564, Q566 |
| OA31-056 | pin | Q281 |
| OA31-057 | convention | Q084, Q185, Q274, Q426 |
| OA31-058 | incorporated | Q002 to Q008, Q012 to Q014, Q016 to Q018, Q020, Q142, Q239, Q330, Q375, Q393 |
| OA31-059 | pin | Q020, Q021, Q173, Q195, Q196, Q313, Q330, Q371 to Q376, Q392 to Q402, Q437, Q439 to Q441, Q447 to Q449, Q472, Q487 |
| OA31-060 | pin | Q002, Q013, Q046 |
| OA31-061 | incorporated | Q009 to Q011, Q015, Q243, Q244, Q314, Q423, Q431, Q439, Q440, Q447, Q448, Q563, Q571 |
| OA31-062 | pin | Q003, Q005, Q006, Q008, Q013, Q014, Q017, Q018, Q022, Q160, Q393 |
| OA31-063 | pin | Q027, Q029, Q079, Q157, Q172, Q261, Q287, Q292, Q314, Q315, Q402, Q457, Q458, Q564, Q565 |
| OA31-064 | pin | Q002, Q012, Q016 to Q019, Q174, Q190, Q218, Q371 to Q374, Q393, Q574, Q575, Q577, Q579 |
| OA31-065 | incorporated | Q019 |
| OA31-066 | pin | Q019, Q165, Q216, Q424 |
| OA31-067 | pin | Q258 to Q260 |
| OA31-068 | pin | Q009 to Q011, Q030, Q218, Q228, Q382, Q383 |
| OA31-069 | pin | Q173, Q174, Q195, Q196, Q230, Q266, Q380, Q404, Q430, Q436, Q437, Q473 |
| OA31-070 | incorporated | Q022, Q487 |
| OA31-071 | pin | Q024, Q149, Q157, Q213, Q487 |
| OA31-072 | pin | Q027 to Q029, Q111, Q135, Q150, Q182, Q215, Q217, Q231, Q266, Q425, Q455, Q456, Q459 |
| OA31-073 | pin | Q055, Q057, Q058, Q060, Q061, Q065 to Q067, Q071, Q168, Q178, Q193, Q233, Q238, Q275, Q284, Q301 to Q305, Q317, Q337, Q338, Q347, Q363 to Q366, Q451, Q470, Q474, Q476, Q528 to Q542 |
| OA31-074 | pin | Q058, Q059, Q062, Q079, Q233, Q288 to Q292, Q304 to Q306, Q317, Q318, Q323 to Q326, Q497 |
| OA31-075 | pin | Q055 to Q057 |
| OA31-076 | incorporated | Q073, Q158, Q179, Q242, Q257, Q295, Q296, Q392 |
| OA31-077 | pin | Q073, Q158, Q179, Q242, Q257, Q286, Q290, Q324, Q325, Q337 |
| OA31-078 | pin | Q072, Q074, Q078, Q180, Q181, Q194, Q242, Q263 to Q265, Q282, Q286, Q289, Q298 to Q300, Q307 to Q309, Q337, Q347 to Q350, Q354, Q355, Q363 to Q366, Q385 to Q387, Q410 to Q412, Q460 to Q463 |
| OA31-079 | pin | Q181, Q263 to Q265, Q300, Q308, Q309, Q316, Q337, Q339, Q363 to Q366, Q445, Q460 to Q463 |
| OA31-080 | pin | Q072, Q074, Q194, Q293, Q294, Q297, Q299, Q360, Q361, Q491 |
| OA31-081 | pin | Q072 to Q074, Q076, Q079, Q158, Q178, Q180, Q181, Q191, Q242, Q257, Q262, Q286 to Q288, Q292, Q297, Q298, Q307, Q308, Q366, Q385, Q386, Q392, Q411 |
| OA31-082 | pin | Q074, Q077, Q141, Q179, Q194, Q220, Q242, Q263, Q289, Q290, Q309, Q325, Q326, Q337, Q347, Q348, Q359 to Q366, Q488 to Q497 |
| OA31-083 | pin | Q283, Q412, Q413 |
| OA31-084 | pin | Q075, Q293 to Q296, Q299, Q337 to Q339, Q412, Q413 |
| OA31-085 | pin | Q076, Q297 to Q299, Q307 |
| OA31-086 | incorporated | Q082 |
| OA31-087 | pin | Q083 |
| OA31-088 | configuration point | Q081, Q085, Q089, Q099, Q153, Q159, Q240 |
| OA31-089 | pin | Q080, Q081, Q086, Q087, Q171, Q198, Q240, Q241, Q255, Q442 to Q444, Q446 |
| OA31-090 | pin | Q088, Q089, Q094, Q095, Q097, Q100, Q200, Q201, Q254, Q279 |
| OA31-091 | pin | Q081, Q091, Q092, Q165, Q203, Q204, Q248 to Q250, Q252, Q380 to Q383, Q403 to Q406, Q426, Q427, Q435, Q436, Q444, Q480, Q568, Q576, S054 |
| OA31-092 | pin | Q229, Q252, Q404, Q405, Q434 |
| OA31-093 | pin | Q093, Q096, Q199, Q206, S080, S081 |
| OA31-094 | pin | Q097 to Q099, Q127, Q170, Q189, Q254 |
| OA31-095 | pin | Q100, Q145, Q221 |
| OA31-096 | incorporated | Q125, Q378 |
| OA31-097 | pin | Q105, Q111, Q119, Q125, Q407, Q548, Q552 to Q554, Q558, Q560, Q565, Q577 |
| OA31-098 | pin | Q117, Q121 to Q124, Q156, Q175 to Q177, Q195, Q196, Q211, Q215, Q269 to Q272, Q310, Q377 to Q379, Q406, Q407, Q414 to Q433, Q436, Q437, Q449, Q456, Q480, Q483, Q504 to Q508, Q518 to Q527, Q543 to Q559, Q561 to Q581, S108, S109, S114, S117, S168 |
| OA31-100 | configuration point | Q101 to Q106, Q117, Q120 to Q124, Q156, Q164, Q175 to Q177, Q196, Q198, Q207, Q211, Q215, Q270, Q272, Q310, Q377 to Q379, Q406, Q407, Q414 to Q423, Q427, Q428, Q431 to Q433, Q482, Q483, Q504 to Q508, Q518 to Q527, Q543 to Q570, Q573, Q576, Q579 to Q581 |
| OA31-101 | pin | Q107, Q111 to Q113, Q118, Q120, Q150, Q193, Q214, Q226, Q239, Q240, Q269, Q271, Q277, Q377, Q378, Q560, Q572, Q574, Q575 |
| OA31-102 | pin | Q114 to Q117, Q156, Q204, Q207, Q310 |
| OA31-103 | pin | Q223, Q224 |
| OA31-104 | pin | Q175, Q211, Q212, Q351 to Q353, Q438, Q450 to Q454 |
| OA31-105 | pin | Q049, Q166, Q184, Q188, Q193, Q234, Q239, Q240, Q267, Q331, Q332, Q335, Q336, Q345, Q346, Q357, Q358, Q388, Q408, Q409, S106, S107 |
| OA31-106 | pin | Q001, Q212, Q438 |
| OA31-107 | pin | Q223 |
| OA31-108 | pin | Q025, Q124, Q210, Q274 |
| OA31-109 | pin | Q143, Q144, Q268 |
| OA31-110 | incorporated | None |
| OA31-111 | pin | Q146, Q167 |
| OA31-112 | convention | Q138, Q139, Q152, S056, S118 to S124 |
| OA31-113 | pin | Q128 to Q137, Q154, Q170, Q182, Q183, Q208, Q209, Q273, Q311, Q454, Q478 to Q480, S045 to S056, S065, S067, S071, S080, S081, S115 to S117, S123 |
| OA31-114 | pin | Q128 to Q134, Q136, Q137, Q273, Q454, Q478 to Q480, S054 |
| OA31-115 | pin | Q130, Q133 to Q135, Q137, Q154, Q170, Q182, Q183, Q208, Q209, Q311, Q454, Q478 to Q480 |
| OA31-116 | convention | Q055, Q057, Q065 to Q067, Q074, Q168, Q179, Q193, Q194, Q220, Q238, Q242, Q263, Q275, Q284, Q301 to Q303, Q352, Q438, Q470 |
| OA31-117 | convention | S001 to S106, S110 to S124, S136, S143 to S148, S151 to S154, S165 to S167 |
| OA31-118 | convention | Q388, S025, S107, S140 |
| OA31-119 | pin | S020 to S024, S032, S062, S073, S079, S088, S103, S110 to S112 |
| OA31-120 | pin | S019, S061, S062, S068 |
| OA31-121 | pin | S001, S002, S005 to S010, S014 to S018, S025, S054, S072, S075, S077, S090, S092, S093, S099, S102, S104, S105, S107, S110 to S112, S141 to S145, S165 to S167 |
| OA31-122 | pin | S003, S004, S011 to S013, S076, S094 |
| OA31-123 | pin | S030, S032, S038, S047 to S053, S064, S066, S068 to S070, S080 to S085, S087, S089, S095, S097, S122, S138 |
| OA31-124 | pin | S039 to S043, S045, S046, S063, S074, S096, S098, S108, S109, S113, S114, S124, S168 |
| OA31-125 | pin | S039, S040, S074, S098, S109, S113, S114, S124, S168 |
| OA31-126 | convention | Q035, Q280, Q572 |
| OA31-127 | convention | Q090, Q108, Q109, Q202, Q276 to Q278, Q543 |
| OA31-128 | convention | Q110, Q126, Q127, Q159, Q197, Q198, Q205, Q240, Q525 |
| OA31-129 | pin | Q109, Q110, Q202 to Q205 |
| OA31-130 | convention | Q084, Q085, Q088, Q097, Q098, Q101, Q102, Q106, Q110, Q117, Q124, Q156, Q164, Q171, Q189, Q197, Q205, Q207, Q211, Q221, Q254, Q270, Q272, Q279, Q310, Q379, Q416, Q418, Q420, Q428, Q433, Q483, Q504, Q506, Q518, Q521, Q522, Q526, Q527, Q543, Q545 to Q547, Q557, Q562, Q563, Q567, Q570, S039, S040, S074, S098, S109, S113, S114, S124, S168 |
| OA31-131 | convention | Q106, Q110, Q197 |
| OA31-132 | exclusion | Q054, Q071 |
| OA31-133 | limit | Q540 to Q542, S105, S165 to S167 |
| OA31-136 | convention | Q488 to Q493, Q498 to Q501 |
| OA31-137 | configuration point | S125 to S127, S131, S134, S140 to S142, S154, S155 |
| OA31-138 | pin | S126 to S132, S136, S147 to S151, S153, S155 |
| OA31-139 | incorporated | S125, S133 to S135 |
| OA31-140 | pin | S125, S133, S134, S159 |
| OA31-141 | convention | S125 to S132, S136 to S139, S147 to S155, S157, S161, S162, S164 |
| OA31-142 | limit | S135 |
| OA31-143 | convention | S125, S157 to S164 |
