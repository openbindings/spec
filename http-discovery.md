# OpenBindings HTTP Discovery (v0.1.0)

## Abstract

This companion specification defines configuration-free discovery of an OpenBindings interface document (OBI) over HTTP: a service publishes its OBI at the well-known URI path `/.well-known/openbindings`, and unconfigured clients retrieve it from there. It normatively defines the server and client obligations at that endpoint.

This document is a **companion** to the OpenBindings specification (`openbindings.md`). It is normative for implementations that claim conformance to it, and optional for everyone else: software that produces or consumes OBI documents is not required to implement HTTP discovery, an OBI may be obtained through any mechanism without changing its meaning (OpenBindings invariant 4), and other discovery mechanisms (registries, configuration, service meshes) remain valid. Conformance to this specification is claimed and versioned separately from OpenBindings conformance.

Retrieving an OBI through this endpoint retrieves the complete document, including any `dependencies` declarations. Discovery does not register, wire, select, or satisfy those dependencies; those composition behaviors remain outside both this companion and the OpenBindings specification.

## Status of this document

This is version 0.1.0 of OpenBindings HTTP Discovery. It versions independently of OpenBindings; the OBI documents it serves declare their own `openbindings` version, and this specification is agnostic to that value: a server may serve a document of any line, and what the document means, and whether it conforms, is for the OpenBindings text that governs the version it declares (OpenBindings §8.1, §10). Citations of OpenBindings sections and rules in this document refer to version 0.2.0 of that specification; rule identifiers are stable within an OpenBindings line, and an OpenBindings release that changes the substance of a cited section is adopted here by a revision of this specification.

## Notational conventions

The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", "NOT RECOMMENDED", "MAY", and "OPTIONAL" in this document are to be interpreted as described in [BCP 14](https://www.rfc-editor.org/rfc/rfc2119) and [RFC 8174](https://www.rfc-editor.org/rfc/rfc8174) when, and only when, they appear in all capitals.

## 1. Scope

A service MAY publish its OBI at the URI path `/.well-known/openbindings` on its primary origin. The `/.well-known/` namespace follows [RFC 8615](https://www.rfc-editor.org/rfc/rfc8615), which reserves this prefix for interoperable service-metadata endpoints.

This convention addresses the one-interface-per-origin case. Origins that host multiple distinct interfaces (gateways, monorepos, multi-tenant platforms) are out of scope for the well-known convention and rely on other discovery mechanisms. A `404` at this path simply means "no OBI here"; it is not an error condition.

Discovery is publication behavior, not document semantics: fetching an OBI from this path changes nothing about what the document means. A document resolves its references as the text governing its declared version says. The references of a 0.2 document are location-independent, so the URI it was fetched from supplies it no base (OpenBindings invariant 4, §7). Where a line's text resolves references against the URI a document was retrieved from, as 0.1's does for a relative reference, discovery supplies that URI: the one the document was finally retrieved from, after any redirect (DISC-C-02; [RFC 3986](https://www.rfc-editor.org/rfc/rfc3986) §5.1.3). Any identity or cache key a client derives from the fetched URI is its own concern.

## 2. Server contract

A conformant **discovery server** (a service serving an OBI at the well-known path):

- **DISC-S-01**: A successful response to a `GET` to `/.well-known/openbindings` that carries the OBI MUST use `200 OK`, and its body MUST be an OBI document that declares a version and conforms under the OpenBindings text governing that version (OpenBindings §8.1, §10). The server MUST NOT refuse the request solely because the `Accept` header is absent or omits an OBI media type. The OBI is the path's default representation: a successful response to a request without an `Accept` header carries it, as does one to a request sending the Accept header of DISC-C-01. The request is otherwise ordinary HTTP ([RFC 9110](https://www.rfc-editor.org/rfc/rfc9110)), and other answers remain permitted: a redirect (DISC-C-02); `304 Not Modified` where a conditional request calls for it (RFC 9110 §13.1); `401` or `403` where the endpoint gates discovery (DISC-S-03); and, by content negotiation, another representation, such as an HTML page to a browser that prefers one.
- **DISC-S-02**: SHOULD set the response `Content-Type` to `application/vnd.openbindings+json`; `application/json` MAY be used.
- **DISC-S-03**: Where the service would serve the request but publishes no OBI at the path, MUST respond `404 Not Found`. An endpoint that gates discovery behind authentication or authorization MAY instead respond `401`/`403` and need not reveal whether an OBI exists behind it; the `404` expectation applies to a request the endpoint would otherwise serve. Whether to publish an OBI to unauthenticated clients is a deployment decision; this specification does not mandate public discovery.
- **DISC-S-04**: For endpoints intended for public consumption, SHOULD set permissive CORS response headers (for example, `Access-Control-Allow-Origin: *`). Cross-origin discovery is a primary use case; omitting CORS silently breaks browser-side clients. Publishers restricting discovery to specific origins MAY set CORS headers accordingly.

## 3. Client contract

A conformant **discovery client** (a tool fetching an OBI from the well-known path):

- **DISC-C-01**: MUST accept a `200 OK` response served as `application/json` as well as one served as `application/vnd.openbindings+json`, and SHOULD send `Accept: application/vnd.openbindings+json, application/json`.
- **DISC-C-02**: SHOULD follow `3xx` redirects (`301`, `302`, `303`, `307`, `308`), subject to its own redirect policy and limits. Redirects are routine deployment artifacts (HTTP-to-HTTPS upgrades, trailing-slash normalization, CDN frontends); a client that treated them as "no OBI published" would silently disagree with one that followed them. Following a redirect does not change what a document means: a 0.2 document's references are location-independent, and where a line's text resolves references against the retrieval URI, that URI is the one the last redirect led to (§1).
- **DISC-C-03**: MAY treat any response that is not a `200 OK` carrying an OBI document, other than a `304 Not Modified` to its own conditional request, as "no OBI published at this path": a `404`, another `4xx`/`5xx` other than `401`/`403`, or a `200 OK` whose body the client establishes is not an OBI document: unparseable JSON, or a violation of a rule of the OpenBindings text governing the body (OpenBindings §10) that the client has established. A rule the client could not decide, for lack of a resource, a capability, or that text, is not an established violation. A `304` confirms the OBI the client already holds. A `401`/`403` is gated discovery, not absence: DISC-S-03 lets publishers gate the endpoint without revealing whether an OBI exists behind it, so collapsing those statuses into "no OBI published" would discard the one signal a caller can act on (present credentials). How gated discovery is surfaced is tool-defined.

## 4. Security considerations

Discovery inherits the OpenBindings specification's considerations for processing untrusted OBI documents (OpenBindings §9) and adds transport exposure of its own:

- **Plaintext discovery.** Discovery over HTTP is subject to tampering by network intermediaries; fetched content cannot be distinguished from content planted by an on-path attacker. Enforcing TLS for non-loopback origins is the ordinary mitigation.
- **Redirect handling.** Clients following DISC-C-02 apply their scheme and network-range policies per redirect hop, and distinguish the URI a document was requested at from the URI a redirect resolved to when deriving any identity or cache key (OpenBindings defines no canonical identity). A 0.2 document's resolution depends on neither URI; a line whose text resolves references against the retrieval URI uses the one the redirect resolved to (§1).
- **Authenticated endpoints.** DISC-S-03's `401`/`403` allowance exists so publishers need not reveal the existence of gated interfaces; clients should not interpret those statuses as absence.

## 5. IANA considerations

Registration of the well-known URI suffix per [RFC 8615](https://www.rfc-editor.org/rfc/rfc8615), in the [IANA Well-Known URIs registry](https://www.iana.org/assignments/well-known-uris/well-known-uris.xhtml):

- **URI suffix:** `openbindings`
- **Change controller:** openbindings project
- **Reference:** this specification
- **Related information:** the OpenBindings specification defines the OBI document format and registers the `application/vnd.openbindings+json` media type.

## 6. Conformance

Server and client obligations are independent conformance classes: an implementation may claim either or both, and each claim is distinct from any OpenBindings conformance claim. The rules above carry stable identifiers (`DISC-S-##`, `DISC-C-##`) under the same discipline as the OpenBindings rules: within a line, an identifier is never reused or renumbered.

## 7. References

- **[BCP 14]** RFC 2119 / BCP 14. <https://www.rfc-editor.org/rfc/rfc2119>
- **[RFC 8174]** <https://www.rfc-editor.org/rfc/rfc8174>
- **[RFC 3986]** T. Berners-Lee, R. Fielding, L. Masinter, "Uniform Resource Identifier (URI): Generic Syntax," January 2005. <https://www.rfc-editor.org/rfc/rfc3986>
- **[RFC 8615]** M. Nottingham, "Well-Known Uniform Resource Identifiers (URIs)," May 2019. <https://www.rfc-editor.org/rfc/rfc8615>
- **[RFC 9110]** R. Fielding, Ed., M. Nottingham, Ed., J. Reschke, Ed., "HTTP Semantics," June 2022. <https://www.rfc-editor.org/rfc/rfc9110>
- **OpenBindings specification** — `openbindings.md` in this repository.
