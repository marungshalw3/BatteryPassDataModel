/**
 * Convert a composed JSON Schema (draft-07, self-contained with `$defs`) into
 * Mongoose + Zod + JSON-Schema outputs. Self-contained — no external deps.
 *
 * Input shape: the output of `../BatteryPass/make-composed-schema.sh`, i.e. a
 * single valid schema whose `$ref`s resolve against its own `$defs`.
 */

export type Node =
  | {
      k: 'object';
      props: Field[];
      /** `additionalProperties: false` / `unevaluatedProperties: false` → reject unknown keys. */
      closed?: boolean;
      /** `anyOf: [{ required: [...] }, ...]` — at least one key-set must be fully present. */
      requireAnyOf?: string[][];
      /** `dependentRequired` — if the key is present, so must the listed keys be. */
      dependentRequired?: Record<string, string[]>;
      desc?: string;
    }
  /** Open key/value object with no fixed properties (e.g. EU `multiLanguage`: `{ "en-GB": "…" }`). */
  | { k: 'map'; keyPattern?: string; value: Node; minProperties?: number; desc?: string }
  | { k: 'array'; items: Node; minItems?: number; maxItems?: number; uniqueItems?: boolean; desc?: string }
  | { k: 'string'; format?: string; pattern?: string; enum?: string[]; minLength?: number; const?: string; desc?: string }
  | { k: 'number'; int?: boolean; minimum?: number; maximum?: number; desc?: string }
  | { k: 'boolean'; const?: boolean; desc?: string }
  | { k: 'date'; desc?: string }
  | { k: 'any'; desc?: string };

export interface Field {
  key: string;
  node: Node;
  required: boolean;
}

type Defs = Record<string, any>;

/** Follow $ref chains (cycle-guarded) to the underlying schema node. */
function followRef(raw: any, defs: Defs, seen: Set<string>): any {
  let n = raw, guard = 0;
  while (n && typeof n === 'object' && n.$ref && guard++ < 200) {
    const name = String(n.$ref).split('/').pop()!;
    if (seen.has(name)) return { type: 'object' };
    seen.add(name);
    n = defs[name];
  }
  return n || {};
}

/** Merge a node with all its `allOf` members (own props win on conflict). */
function mergeView(raw: any, defs: Defs, seen: Set<string>) {
  const n = followRef(raw, defs, new Set(seen));
  const props: Record<string, any> = { ...(n.properties ?? {}) };
  const required = new Set<string>(n.required ?? []);
  let items = n.items, en = n.enum, type = n.type, format = n.format, pattern = n.pattern;
  let minItems = n.minItems, maxItems = n.maxItems;
  let minLength = n.minLength, minimum = n.minimum, maximum = n.maximum, uniqueItems = n.uniqueItems;
  let minProperties = n.minProperties, propertyNames = n.propertyNames, cnst = n.const;
  let additional = n.additionalProperties;
  let closed = n.additionalProperties === false || n.unevaluatedProperties === false;
  // `anyOf` whose members are pure `{ required: [...] }` constraints (no types of their own).
  const requireAnyOf: string[][] = [];
  if (Array.isArray(n.anyOf) && n.anyOf.every((a: any) => a && Array.isArray(a.required) && Object.keys(a).length === 1)) {
    requireAnyOf.push(...n.anyOf.map((a: any) => a.required.map(String)));
  }
  const dependentRequired: Record<string, string[]> = { ...(n.dependentRequired ?? {}) };
  const desc: string | undefined = raw.description || raw.title || n.description || n.title;
  for (const sub of n.allOf ?? []) {
    const m = mergeView(sub, defs, new Set(seen));
    for (const [k, v] of Object.entries(m.props)) if (!(k in props)) props[k] = v;
    m.required.forEach((x) => required.add(x));
    if (items == null) items = m.items;
    if (minItems == null) minItems = m.minItems;
    if (maxItems == null) maxItems = m.maxItems;
    if (en == null) en = m.enum;
    if (!type) type = m.type;
    if (!format) format = m.format;
    if (!pattern) pattern = m.pattern;
    if (minLength == null) minLength = m.minLength;
    if (minimum == null) minimum = m.minimum;
    if (maximum == null) maximum = m.maximum;
    if (uniqueItems == null) uniqueItems = m.uniqueItems;
    if (minProperties == null) minProperties = m.minProperties;
    if (propertyNames == null) propertyNames = m.propertyNames;
    if (cnst === undefined) cnst = m.const;
    if (additional === undefined) additional = m.additional;
    if (m.requireAnyOf.length && !requireAnyOf.length) requireAnyOf.push(...m.requireAnyOf);
    for (const [k, v] of Object.entries(m.dependentRequired)) if (!(k in dependentRequired)) dependentRequired[k] = v;
    // A closed member is NOT propagated: an allOf extension adds keys the base did not know about.
  }
  return {
    props, required, items, minItems, maxItems, enum: en, type, format, pattern, desc,
    minLength, minimum, maximum, uniqueItems, minProperties, propertyNames, const: cnst,
    additional, closed, requireAnyOf, dependentRequired,
  };
}

/** Resolve a raw JSON-Schema node into the normalized IR, following $ref + merging allOf. */
export function resolve(raw: any, defs: Defs, seen: Set<string> = new Set()): Node {
  if (!raw || typeof raw !== 'object') return { k: 'any' };
  const m = mergeView(raw, defs, seen);
  const desc = m.desc;

  if (Array.isArray(m.enum)) return { k: 'string', enum: m.enum.map(String), desc };

  // An object with no declared properties but a key/value shape is a map, not an empty object —
  // an empty z.object({}) would silently strip every key.
  if (!Object.keys(m.props).length && m.type === 'object' && !m.closed) {
    return {
      k: 'map',
      ...(typeof m.propertyNames?.pattern === 'string' ? { keyPattern: m.propertyNames.pattern } : {}),
      value: m.additional && typeof m.additional === 'object' ? resolve(m.additional, defs, seen) : { k: 'any' },
      ...(typeof m.minProperties === 'number' ? { minProperties: m.minProperties } : {}),
      desc,
    };
  }

  if (Object.keys(m.props).length || m.type === 'object') {
    const props: Field[] = Object.entries(m.props).map(([key, child]) => ({
      key,
      node: resolve(child, defs, seen),
      required: m.required.has(key),
    }));
    return {
      k: 'object',
      props,
      ...(m.closed ? { closed: true } : {}),
      ...(m.requireAnyOf.length ? { requireAnyOf: m.requireAnyOf } : {}),
      ...(Object.keys(m.dependentRequired).length ? { dependentRequired: m.dependentRequired } : {}),
      desc,
    };
  }
  if (m.type === 'array' || m.items != null) {
    return {
      k: 'array',
      items: resolve(m.items ?? {}, defs, seen),
      ...(typeof m.minItems === 'number' ? { minItems: m.minItems } : {}),
      ...(typeof m.maxItems === 'number' ? { maxItems: m.maxItems } : {}),
      ...(m.uniqueItems === true ? { uniqueItems: true } : {}),
      desc,
    };
  }
  if (m.type === 'string') {
    if (m.format === 'date-time' || m.format === 'date') return { k: 'date', desc };
    return {
      k: 'string',
      format: m.format,
      ...(typeof m.pattern === 'string' && m.pattern ? { pattern: m.pattern } : {}),
      ...(typeof m.minLength === 'number' && m.minLength > 0 ? { minLength: m.minLength } : {}),
      ...(typeof m.const === 'string' ? { const: m.const } : {}),
      desc,
    };
  }
  const bounds = {
    ...(typeof m.minimum === 'number' ? { minimum: m.minimum } : {}),
    ...(typeof m.maximum === 'number' ? { maximum: m.maximum } : {}),
  };
  if (m.type === 'integer') return { k: 'number', int: true, ...bounds, desc };
  if (m.type === 'number') return { k: 'number', ...bounds, desc };
  if (m.type === 'boolean') return { k: 'boolean', ...(typeof m.const === 'boolean' ? { const: m.const } : {}), desc };
  return { k: 'any', desc };
}

/** Load a composed schema file and resolve it to the root IR node. */
export function load(schema: any): Node {
  const defs: Defs = schema.$defs ?? schema.definitions ?? schema.components?.schemas ?? {};
  return resolve(schema, defs);
}

// ---- helpers ----
const jsdoc = (desc: string | undefined, pad: string): string =>
  desc ? `${pad}/** ${desc.replace(/\s+/g, ' ').replace(/\*\//g, '*\\/').slice(0, 160)} */\n` : '';

// ---- emitters ----
export function toJsonSchema(node: Node): any {
  switch (node.k) {
    case 'object': {
      const properties: Record<string, any> = {};
      const required: string[] = [];
      for (const p of node.props) {
        properties[p.key] = toJsonSchema(p.node);
        if (p.required) required.push(p.key);
      }
      return {
        type: 'object',
        ...(node.desc ? { description: node.desc } : {}),
        properties,
        ...(required.length ? { required } : {}),
        ...(node.requireAnyOf ? { anyOf: node.requireAnyOf.map((r) => ({ required: r })) } : {}),
        ...(node.dependentRequired ? { dependentRequired: node.dependentRequired } : {}),
        ...(node.closed ? { additionalProperties: false } : {}),
      };
    }
    case 'map': return {
      type: 'object',
      ...(node.desc ? { description: node.desc } : {}),
      ...(node.keyPattern ? { propertyNames: { pattern: node.keyPattern } } : {}),
      ...(node.minProperties != null ? { minProperties: node.minProperties } : {}),
      ...(node.value.k !== 'any' ? { additionalProperties: toJsonSchema(node.value) } : {}),
    };
    case 'array': return {
      type: 'array',
      items: toJsonSchema(node.items),
      ...(node.minItems != null ? { minItems: node.minItems } : {}),
      ...(node.maxItems != null ? { maxItems: node.maxItems } : {}),
      ...(node.uniqueItems ? { uniqueItems: true } : {}),
    };
    case 'string': return node.enum
      ? { type: 'string', enum: node.enum }
      : {
          type: 'string',
          ...(node.const != null ? { const: node.const } : {}),
          ...(node.format ? { format: node.format } : {}),
          ...(node.pattern ? { pattern: node.pattern } : {}),
          ...(node.minLength != null ? { minLength: node.minLength } : {}),
        };
    case 'number': return {
      type: node.int ? 'integer' : 'number',
      ...(node.minimum != null ? { minimum: node.minimum } : {}),
      ...(node.maximum != null ? { maximum: node.maximum } : {}),
    };
    case 'boolean': return { type: 'boolean', ...(node.const != null ? { const: node.const } : {}) };
    case 'date': return { type: 'string', format: 'date-time' };
    default: return {};
  }
}

export interface ZodOptions {
  /**
   * Keep unknown keys on the ROOT object (`.passthrough()`). JSON Schema allows additional
   * properties unless told otherwise, and the BatteryPass v3 / EU registry schemas rely on that for
   * voluntary data elements; Zod's default would silently strip them. Nested objects keep Zod's
   * default unless the schema closes them (`additionalProperties: false` → `.strict()`).
   */
  openRoot?: boolean;
}

export function toZod(node: Node, indent = 1, opts: ZodOptions = {}): string {
  const pad = '  '.repeat(indent);
  switch (node.k) {
    case 'object': {
      const lines = node.props.map((p) => {
        let e = toZod(p.node, indent + 1);
        if (!p.required) e += '.optional()';
        return `${jsdoc(p.node.desc, pad)}${pad}${JSON.stringify(p.key)}: ${e},`;
      });
      const close = '  '.repeat(indent - 1);
      let e = `z.object({\n${lines.join('\n')}\n${close}})`;
      if (node.closed) e += '.strict()';
      else if (opts.openRoot && indent === 1) e += '.passthrough()';
      const checks: string[] = [];
      if (node.requireAnyOf) {
        const groups = JSON.stringify(node.requireAnyOf);
        const label = node.requireAnyOf.map((g) => g.join(' + ')).join(' | ');
        checks.push(
          `${pad}if (!${groups}.some((g) => g.every((k) => v[k] !== undefined))) {\n`
          + `${pad}  ctx.addIssue({ code: 'custom', message: ${JSON.stringify(`At least one of: ${label}`)} });\n`
          + `${pad}}`,
        );
      }
      if (node.dependentRequired) {
        checks.push(
          `${pad}for (const [k, deps] of Object.entries(${JSON.stringify(node.dependentRequired)} as Record<string, string[]>)) {\n`
          + `${pad}  if (v[k] === undefined) continue;\n`
          + `${pad}  for (const d of deps) if (v[d] === undefined) ctx.addIssue({ code: 'custom', path: [d], message: \`${'${d}'} is required when ${'${k}'} is present\` });\n`
          + `${pad}}`,
        );
      }
      if (checks.length) {
        e += `.superRefine((o, ctx) => {\n${pad}const v = o as Record<string, unknown>;\n${checks.join('\n')}\n${close}})`;
      }
      return e;
    }
    case 'map': {
      const key = node.keyPattern ? `z.string().regex(${regexLiteral(node.keyPattern)})` : 'z.string()';
      let e = `z.record(${key}, ${toZod(node.value, indent)})`;
      if (node.minProperties != null) {
        e += `.refine((r) => Object.keys(r).length >= ${node.minProperties}, { message: 'At least ${node.minProperties} entr${node.minProperties === 1 ? 'y' : 'ies'} required' })`;
      }
      return e;
    }
    case 'array': {
      let e = `z.array(${toZod(node.items, indent)})`;
      if (node.minItems != null) e += `.min(${node.minItems})`;
      if (node.maxItems != null) e += `.max(${node.maxItems})`;
      if (node.uniqueItems) e += `.refine((a) => new Set(a.map((x) => JSON.stringify(x))).size === a.length, { message: 'Items must be unique' })`;
      return e;
    }
    case 'string':
      if (node.enum) return `z.enum([${node.enum.map((v) => JSON.stringify(v)).join(', ')}])`;
      if (node.const != null) return `z.literal(${JSON.stringify(node.const)})`;
      return (node.format === 'uri' ? 'z.string().url()' : 'z.string()')
        + (node.minLength != null ? `.min(${node.minLength})` : '')
        + (node.pattern ? `.regex(${regexLiteral(node.pattern)})` : '');
    case 'number':
      return (node.int ? 'z.number().int()' : 'z.number()')
        + (node.minimum != null ? `.min(${node.minimum})` : '')
        + (node.maximum != null ? `.max(${node.maximum})` : '');
    case 'boolean': return node.const != null ? `z.literal(${node.const})` : 'z.boolean()';
    case 'date': return 'z.coerce.date()';
    default: return 'z.any()';
  }
}

export function toMongoose(node: Node, indent = 1): string {
  const pad = '  '.repeat(indent);
  switch (node.k) {
    case 'object': {
      const lines = node.props.map((p) => {
        const child = p.node;
        let def: string;
        if (child.k === 'array') {
          // Mongoose's `required` validator on an array checks `value.length > 0`, not just
          // presence — which is exactly the schema's "required + minItems: 1". Emitted as the
          // `{ type: [...], required: true }` long form because a bare `[Inner]` has nowhere to
          // hang options. An OPTIONAL array stays the bare form: Mongoose defaults it to `[]`,
          // and forcing a minimum on a field the schema does not require would reject documents
          // the model considers valid.
          const arr = toMongoose(child, indent + 1);
          def = p.required ? `{ type: ${arr}, required: true }` : arr;
        } else if (child.k === 'object') def = toMongoose(child, indent + 1);
        else {
          const t = scalarType(child);
          const opts = [`type: ${t}`];
          if (p.required) opts.push('required: true');
          if (child.k === 'string' && child.enum) opts.push(`enum: [${child.enum.map((v) => JSON.stringify(v)).join(', ')}]`);
          if (child.k === 'string' && !child.enum && child.const != null) opts.push(`enum: [${JSON.stringify(child.const)}]`);
          if (child.k === 'string' && child.pattern) opts.push(`match: ${regexLiteral(child.pattern)}`);
          if (child.k === 'string' && child.minLength != null) opts.push(`minlength: ${child.minLength}`);
          if (child.k === 'number' && child.minimum != null) opts.push(`min: ${child.minimum}`);
          if (child.k === 'number' && child.maximum != null) opts.push(`max: ${child.maximum}`);
          def = `{ ${opts.join(', ')} }`;
        }
        return `${jsdoc(child.desc, pad)}${pad}${JSON.stringify(p.key)}: ${def},`;
      });
      return `{\n${lines.join('\n')}\n${'  '.repeat(indent - 1)}}`;
    }
    case 'array': {
      const it = node.items;
      const inner = it.k === 'object' || it.k === 'array' ? toMongoose(it, indent) : scalarType(it);
      return `[${inner}]`;
    }
    default: return scalarType(node);
  }
}

/**
 * A JSON Schema `pattern` as a JS regex literal.
 *
 * Only an UNESCAPED `/` outside a character class needs escaping — it is the one thing that would
 * terminate the literal early. Inside `[...]` a `/` is already literal, and escaping it there
 * produces a needless `\\/` that lint flags (no-useless-escape) in the generated file. These
 * patterns are single-line by definition, so nothing else can break out.
 */
function regexLiteral(pattern: string): string {
  let out = '';
  let inClass = false;
  for (let i = 0; i < pattern.length; i++) {
    const ch = pattern[i];
    if (ch === '\\') {
      out += ch + (pattern[i + 1] ?? '');
      i++;
      continue;
    }
    if (ch === '[') inClass = true;
    else if (ch === ']') inClass = false;
    out += ch === '/' && !inClass ? '\\/' : ch;
  }
  return `/${out}/`;
}

function scalarType(node: Node): string {
  switch (node.k) {
    case 'string': return 'String';
    case 'number': return 'Number';
    case 'boolean': return 'Boolean';
    case 'date': return 'Date';
    default: return 'Schema.Types.Mixed';
  }
}
