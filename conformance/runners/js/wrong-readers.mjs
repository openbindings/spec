// Misreadings of openbindings.md. Each is a change of one place in reader/:
// `replace` occurs there once and becomes `by`. `cites` is the rule or section
// misread, `caughtBy` a case citing it that must notice.
export const wrongReaders = [
  // Rules of section 10
  {
    cites: "OBI-01", misreading: "accepts a repeated member name",
    file: "parse.js", replace: "if (names.has(value)) problem ??=", by: "if (false) problem ??=",
    caughtBy: "document/OBI-01.json#/tests/2",
  },
  {
    cites: "OBI-01", misreading: "accepts an unpaired surrogate escape",
    file: "parse.js", replace: "if (!value.isWellFormed()) problem ??=", by: "if (false) problem ??=",
    caughtBy: "document/OBI-01.json#/tests/22",
  },
  {
    cites: "OBI-02", misreading: "does not check the text against the derived schema",
    file: "check.js", replace: "if (!structural(value)) fail(2,", by: "if (false) fail(2,",
    caughtBy: "document/OBI-02.json#/tests/29",
  },
  {
    cites: "OBI-02", misreading: "does not check an adopted object against its definition",
    file: "native.js", replace: "if (!conformsTo(roles[role],plain)) fail(2)", by: "",
    caughtBy: "document/section-10.json#/tests/1",
  },
  {
    cites: "OBI-03", misreading: "rejects a malformed version without naming OBI-03",
    file: "check.js", replace: "if (!match) fail(3,", by: "if (false) fail(3,",
    caughtBy: "document/OBI-03.json#/tests/3",
  },
  {
    cites: "OBI-03", misreading: "refuses build metadata",
    file: "check.js", replace: "if (!match) fail(3,", by: "if (!match || value.openbindings.includes('+')) fail(3,",
    caughtBy: "document/OBI-03.json#/tests/2",
  },
  {
    cites: "OBI-04", misreading: "rejects an empty key or alias without naming OBI-04",
    file: "check.js", replace: "if (typeof value !== 'string' || value.length === 0) {", by: "if (false) {",
    caughtBy: "document/OBI-04.json#/tests/15",
  },
  {
    cites: "OBI-04", misreading: "allows only names made of ASCII letters, digits, '_', '-' and '.'",
    file: "check.js", replace: "if (typeof value !== 'string' || value.length === 0) {", by: "if (!/^[A-Za-z0-9_][-A-Za-z0-9_.]*$/.test(value)) {",
    caughtBy: "document/OBI-04.json#/tests/9",
  },
  {
    cites: "OBI-05", misreading: "accepts an identifier shared by two operations",
    file: "check.js", replace: "if (identifiers.has(value) && identifiers.get(value) !== owner)", by: "if (false)",
    caughtBy: "document/OBI-05.json#/tests/1",
  },
  {
    cites: "OBI-05", misreading: "rejects an alias repeated within one operation",
    file: "check.js", replace: "identifiers.has(value) && identifiers.get(value) !== owner", by: "identifiers.has(value)",
    caughtBy: "document/OBI-05.json#/tests/3",
  },
  {
    cites: "OBI-06", misreading: "accepts a binding to an unknown operation",
    file: "check.js", replace: "if (Object.hasOwn(value, 'operation') &&", by: "if (map !== 'bindings' && Object.hasOwn(value, 'operation') &&",
    caughtBy: "document/OBI-06.json#/tests/1",
  },
  {
    cites: "OBI-06", misreading: "lets a binding name an operation by its alias",
    file: "check.js", replace: "!hasKey(doc.operations, value.operation)",
    by: "!hasKey(doc.operations, value.operation) && !(map === 'bindings' && entries(doc.operations).some(([, op]) => op.aliases?.includes(value.operation)))",
    caughtBy: "document/OBI-06.json#/tests/3",
  },
  {
    cites: "OBI-07", misreading: "accepts a binding to an unknown source",
    file: "check.js", replace: "!hasKey(doc.sources, value.source)", by: "false",
    caughtBy: "document/OBI-07.json#/tests/1",
  },
  {
    cites: "OBI-08", misreading: "accepts a dependency on an unknown operation",
    file: "check.js", replace: "if (Object.hasOwn(value, 'operation') &&", by: "if (map !== 'dependencies' && Object.hasOwn(value, 'operation') &&",
    caughtBy: "document/OBI-08.json#/tests/3",
  },
  {
    cites: "OBI-09", misreading: "accepts any dialect in $schema",
    file: "check.js", replace: "if (Object.hasOwn(schema, '$schema') &&", by: "if (false &&",
    caughtBy: "document/OBI-09.json#/tests/7",
  },
  {
    cites: "OBI-10", misreading: "does not check schemas against the meta-schemas",
    file: "check.js", replace: "if (!meta(schema)) fail(10,", by: "if (false) fail(10,",
    caughtBy: "document/OBI-10.json#/tests/9",
  },
  {
    cites: "OBI-11", misreading: "rejects a relative schema reference without naming OBI-11",
    file: "check.js", replace: "if (!parsed || (!parsed.scheme && !local)) {", by: "if (!parsed) {",
    caughtBy: "document/OBI-11.json#/tests/3",
  },
  {
    cites: "OBI-11", misreading: "accepts a relative $id at an OBI position",
    file: "check.js", replace: "if (parent === document && !parsed?.scheme) fail(11,", by: "if (parent === document && !parsed) fail(11,",
    caughtBy: "document/OBI-11.json#/tests/18",
  },
  {
    cites: "OBI-12", misreading: "accepts a same-document reference to nothing",
    file: "check.js", replace: "if (!found) fail(12,", by: "if (false) fail(12,",
    caughtBy: "document/OBI-12.json#/tests/20",
  },
  {
    cites: "OBI-13", misreading: "accepts a repeated plain name",
    file: "check.js", replace: "if (resource === document) fail(13,", by: "if (false) fail(13,",
    caughtBy: "document/OBI-13.json#/tests/9",
  },
  {
    cites: "OBI-13", misreading: "accepts a repeated $id",
    file: "check.js", replace: "fail(13, path + '/$id', 'Duplicate resolved identifier')", by: "",
    caughtBy: "document/OBI-13.json#/tests/10",
  },
  {
    cites: "OBI-14", misreading: "accepts $dynamicAnchor in the document resource",
    file: "check.js", replace: "if (resource === document && Object.hasOwn(schema, '$dynamicAnchor')) {", by: "if (false) {",
    caughtBy: "document/OBI-14.json#/tests/0",
  },
  {
    cites: "OBI-15", misreading: "follows a native reference that has other members",
    file: "native.js", replace: "if (!conformsTo('NativeReference',plain)) {", by: "if (typeof plain.$ref !== 'string') {",
    caughtBy: "document/OBI-15.json#/tests/16",
  },
  {
    cites: "OBI-15", misreading: "treats a malformed native reference as missing evidence",
    file: "native.js", replace: "if (!next) { fail(15); return }", by: "if (!next) { pending.set(identity,new Set([role])); return }",
    caughtBy: "document/OBI-15.json#/tests/8",
  },
  {
    cites: "OBI-16", misreading: "accepts a chain of native references that never ends",
    file: "native.js", replace: "if (visited.has(identity)) { fail(16); return }", by: "if (visited.has(identity)) return",
    caughtBy: "document/OBI-16.json#/tests/15",
  },
  {
    cites: "OBI-16", misreading: "treats an absent target as missing evidence",
    file: "native.js", replace: "if (plain===undefined) { fail(16); return }", by: "if (plain===undefined) { pending.set(identity,new Set([role])); return }",
    caughtBy: "document/OBI-16.json#/tests/9",
  },

  // Sections
  {
    cites: "5", misreading: "judges an author's claim instead of recording it",
    file: "check.js", replace: "      checkNames(value, fail)\n      checkSchemas(value, fail)", by: "      checkNames(value, fail)\n      checkSchemas(value, fail)\n      if (entries(value.bindings).some(([, b]) => b?.idempotent)) fail(2)",
    caughtBy: "document/section-5.json#/tests/0",
  },
  {
    cites: "5.1", misreading: "identifies an operation by its key alone",
    file: "observe.js", replace: " && !op.aliases?.includes(name)", by: "",
    caughtBy: "NAMES-01",
  },
  {
    cites: "5.1", misreading: "reads an example without a schema as a true claim",
    file: "observe.js", replace: "'no-schema': 'no-claim'", by: "'no-schema': 'true'",
    caughtBy: "EXAMPLES-01",
  },
  {
    cites: "5.2", misreading: "reads schemas in a source's data",
    file: "check.js", replace: "  for (const [key, schema] of entries(doc.schemas)) yield", by: "  for (const [key, source] of entries(doc.sources)) if (isObject(source?.data)) yield [pointer('/sources', key) + '/data', source.data]\n  for (const [key, schema] of entries(doc.schemas)) yield",
    caughtBy: "document/section-5.2.json#/tests/0",
  },
  {
    cites: "5.3", misreading: "takes the lower value as the stronger preference",
    file: "observe.js", replace: "keys[difference > 0 ? 0 : 1]", by: "keys[difference > 0 ? 1 : 0]",
    caughtBy: "PREFERENCE-01",
  },
  {
    cites: "5.3", misreading: "ignores a negative preference",
    file: "observe.js", replace: "a.preference && b.preference", by: "a.preference?.sign >= 0 && b.preference?.sign >= 0",
    caughtBy: "PREFERENCE-02",
  },
  {
    cites: "5.3", misreading: "reads an omitted preference as zero",
    file: "observe.js", replace: "const difference = comparable ? a.preference.compare(b.preference) : 0", by: "const value = x => Number(x.preference?.source ?? 0)\n  const difference = a.operation === b.operation ? value(a) - value(b) : 0",
    caughtBy: "PREFERENCE-03",
  },
  {
    cites: "5.3", misreading: "ranks a deprecated binding below one that declares no less",
    file: "observe.js", replace: "const difference = comparable ? a.preference.compare(b.preference) : 0", by: "const stale = x => Number(x.deprecated === true)\n  const difference = (comparable ? a.preference.compare(b.preference) : 0) || stale(b) - stale(a)",
    caughtBy: "PREFERENCE-04",
  },
  {
    cites: "5.3", misreading: "ranks every deprecated binding last",
    file: "observe.js", replace: "comparable ? a.preference.compare(b.preference) : 0", by: "(b.deprecated === true) - (a.deprecated === true) || (comparable ? a.preference.compare(b.preference) : 0)",
    caughtBy: "PREFERENCE-06",
  },
  {
    cites: "5.3", misreading: "orders equal preferences as written",
    file: "observe.js", replace: "a.preference.compare(b.preference) : 0", by: "a.preference.compare(b.preference) || 1 : 0",
    caughtBy: "PREFERENCE-07",
  },
  {
    cites: "5.3", misreading: "compares preferences across operations",
    file: "observe.js", replace: "a.operation === b.operation && ", by: "",
    caughtBy: "PREFERENCE-08",
  },
  {
    cites: "5.3", misreading: "compares preferences by their spelling",
    file: "observe.js", replace: "a.preference.compare(b.preference)", by: "Number(a.preference.source !== b.preference.source) && (a.preference.compare(b.preference) || 1)",
    caughtBy: "PREFERENCE-09",
  },
  {
    cites: "5.3", misreading: "reads an extension as the preference",
    file: "observe.js", replace: "keys.map(key => entry(doc.bindings, key))", by: "keys.map(key => entry(doc.bindings, key)).map(x => ({...x, preference: x.preference ?? x['x-preference']}))",
    caughtBy: "PREFERENCE-11",
  },
  {
    cites: "5.3", misreading: "reads an extension as the deprecation",
    file: "observe.js", replace: "doc.bindings[key].deprecated === true", by: "(doc.bindings[key].deprecated ?? doc.bindings[key]['x-deprecated']) === true",
    caughtBy: "PREFERENCE-10",
  },
  {
    cites: "5.3", misreading: "reads every deprecated field as a recommendation, also false",
    file: "observe.js", replace: "doc.bindings[key].deprecated === true", by: "Object.hasOwn(doc.bindings[key], 'deprecated')",
    caughtBy: "PREFERENCE-12",
  },
  {
    cites: "5.5", misreading: "says that every value satisfies its schema",
    file: "evaluate.js", replace: "return !!visit(schema,value,'',[])", by: "return true",
    caughtBy: "VALUES-02",
  },
  {
    cites: "5.5", misreading: "says that a value fails a schema whose pattern it cannot read",
    file: "evaluate.js", replace: "?? choose('undefined','pattern',pattern,text)", by: "?? false",
    caughtBy: "VALUES-25",
  },
  {
    cites: "5.5", misreading: "offers no meta-schemas when it evaluates values",
    file: "inventory.js", replace: "[...defaults, ...records]", by: "records",
    caughtBy: "VALUES-81",
  },
  {
    cites: "6", misreading: "compares kinds without regard to case",
    file: "observe.js", replace: "kinds.includes(kind)", by: "kinds.some(k => k.toLowerCase() === kind.toLowerCase())",
    caughtBy: "KINDS-02",
  },
  {
    cites: "7", misreading: "evaluates an adopted schema among the consumer's schemas",
    file: "observe.js", replace: "positions.get(given.operation)", by: "undefined",
    caughtBy: "NATIVE-06",
  },
  {
    cites: "7.4", misreading: "resolves $dynamicRef like $ref",
    file: "inventory.js", replace: "if (dynamic && node && target.dynamic.has(fragment)) {", by: "if (false) {",
    caughtBy: "DYNAMIC-01",
  },
  {
    cites: "10", misreading: "assesses a text of another line",
    file: "check.js", replace: "if (match && (match[1] !== '0' || match[2] !== '2' || match[4] !== undefined)) {", by: "if (match && match[4] !== undefined) {",
    caughtBy: "CONFORMANCE-07",
  },
  {
    cites: "10", misreading: "calls a document valid although evidence is missing",
    file: "native.js", replace: "complete?'conformant':'undetermined'", by: "'conformant'",
    caughtBy: "document/section-10.json#/tests/2",
  },
  {
    cites: "10", misreading: "overlooks that two uses of a missing object exclude each other",
    file: "native.js", replace: "if (uses.size>1 &&", by: "if (false &&",
    caughtBy: "document/section-10.json#/tests/60",
  },
  {
    cites: "12", misreading: "rejects an extension at the top of the document",
    file: "check.js", replace: "      checkNames(value, fail)\n      checkSchemas(value, fail)", by: "      checkNames(value, fail)\n      checkSchemas(value, fail)\n      if (Object.keys(value).some(k => k.startsWith('x-'))) fail(2)",
    caughtBy: "document/section-12.json#/tests/0",
  },
];
