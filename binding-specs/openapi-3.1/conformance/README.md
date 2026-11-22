# Conformance corpus for the OpenAPI 3.1 kind candidate

This folder is informative. It holds language-neutral vectors for the candidate
[`openbindings.openapi-3.1@1`](../openbindings.openapi-3.1.md). Where a vector and the
document differ, the document governs, and the difference is a defect in one of them.

| File | Holds |
| --- | --- |
| [`requests.json`](requests.json) | 238 request vectors: a complete OBI, input events, context and any scripted responses, with the exact operation requests sent (method, target URL, header lines, content octets) or the outcome when nothing is sent |
| [`responses.json`](responses.json) | 83 response vectors: a complete invocation and scripted responses, with the output values, outcome and code |
| [`format.json`](format.json) | How to run the vectors and compare results |

A request vector's expected requests are compared under the document's request equality
(§9.9), so header order, the case of percent-escapes and the multipart boundary do not
count. A response vector's values are exact JSON texts; numbers are never coerced to
binary64.

The vectors cover parameter styles and the value-to-wire table, content and media
selection, forms and multipart (the OpenAPI multiple-file upload included), servers and
the live-document rule, security election and credential destinations, redirects, the
response precedence, the response view, the 401 rule, value adaptation in all three
`input` forms and both `failure` forms, and the adversarial cases a security review named:
host variables that move the destination, non-canonical credential keys, loopback and
look-alike hosts, cross-origin redirects, header and cookie injection, emitted-name
collisions, ambient credentials and hostile names.
