import { closeSync, constants, fstatSync, openSync, readFileSync, readSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';

const schema = JSON.parse(readFileSync(new URL('./handoff-v0.1.schema.json', import.meta.url), 'utf8'));
const maxBytes = 16 * 1024;
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const own = Object.hasOwn;

// Evaluates the schema keywords used by the bundled v0.1 schema only;
// this is not a general-purpose JSON Schema engine.
function check(value, rule, path, errors) {
  const fail = reason => errors.push(`${path}: ${reason}`);
  if (rule.type === 'object' && !object(value) ||
      rule.type === 'array' && !Array.isArray(value) ||
      rule.type === 'boolean' && typeof value !== 'boolean') {
    fail('wrong type');
    return;
  }
  if (own(rule, 'const') && !isDeepStrictEqual(value, rule.const)) fail('unexpected value');
  if (rule.enum && !rule.enum.some(item => isDeepStrictEqual(value, item))) fail('value not allowed');
  if (object(value)) {
    if (rule.required) {
      for (const key of rule.required) if (!own(value, key)) errors.push(`${path}.${key}: required`);
    }
    const properties = rule.properties;
    if (rule.additionalProperties === false &&
        Object.keys(value).some(key => !own(properties, key))) fail('unexpected property');
    if (properties) {
      for (const [key, property] of Object.entries(properties)) {
        if (own(value, key)) check(value[key], property, `${path}.${key}`, errors);
      }
    }
  }
  if (Array.isArray(value)) {
    if (value.length < (rule.minItems ?? 0) || value.length > (rule.maxItems ?? Infinity)) fail('wrong array length');
    rule.prefixItems?.forEach((item, index) => {
      if (index < value.length) check(value[index], item, `${path}[${index}]`, errors);
    });
  }
  for (const compositionalRule of rule.allOf ?? []) check(value, compositionalRule, path, errors);
  if (rule.not && conforms(value, rule.not)) fail('inactive requirement must be omitted');
  if (rule.if) {
    const branch = conforms(value, rule.if) ? rule.then : rule.else;
    if (branch) check(value, branch, path, errors);
  }
}

function conforms(value, rule) {
  const errors = [];
  check(value, rule, '$', errors);
  return errors.length === 0;
}

export function validateHandoffArtifact(value) {
  if (object(value) && object(value.brief) && value.brief.approval === 'pending') {
    return { ok: false, errors: ['$.brief.approval: pending; approved handoff required'] };
  }
  const errors = [];
  // ASVS 2.2.1: allowlist of versioned keys and values, including branch consistency.
  check(value, schema, '$', errors);
  return { ok: errors.length === 0, errors: [...new Set(errors)] };
}

function rejectDuplicateKeys(text) {
  // JSON.parse has already checked syntax. Inspect structural tokens before
  // accepting the parsed result, since duplicate names normally use last-wins.
  const scopes = [];
  let previous;
  for (const [token] of text.matchAll(/"(?:[^"\\]|\\.)*"|[{}\[\]:,]/gs)) {
    if (token === '{') scopes.push(new Set());
    else if (token === '[') scopes.push(null);
    else if (token === '}' || token === ']') scopes.pop();
    else if (token === ':') {
      const key = JSON.parse(previous);
      const keys = scopes.at(-1);
      if (keys.has(key)) throw new Error('duplicate object key');
      keys.add(key);
    }
    previous = token;
  }
}

export function readArtifact(path) {
  // ASVS V1.5: parse bounded UTF-8 data, never evaluate input or load remote schemas.
  const fd = openSync(path, constants.O_RDONLY | constants.O_NONBLOCK);
  try {
    const stats = fstatSync(fd);
    if (!stats.isFile() || stats.size > maxBytes) throw new Error('ineligible input');
    const data = Buffer.alloc(maxBytes + 1);
    let used = 0;
    while (used < data.length) {
      const got = readSync(fd, data, used, data.length - used, null);
      if (got === 0) break;
      used += got;
    }
    if (used > maxBytes) throw new Error('ineligible input');
    const text = new TextDecoder('utf-8', { fatal: true }).decode(data.subarray(0, used));
    const artifact = JSON.parse(text);
    rejectDuplicateKeys(text);
    return artifact;
  } finally {
    closeSync(fd);
  }
}

function main(args) {
  if (args.length !== 1 || args[0].startsWith('-')) {
    console.error('Usage: node brief/contracts/validate.mjs <artifact.json>');
    return 2;
  }
  let artifact;
  try {
    artifact = readArtifact(args[0]);
  } catch {
    // Do not echo paths, arbitrary keys or values from an untrusted artifact.
    console.error('Invalid artifact: expected a readable UTF-8 JSON file (maximum 16 KiB).');
    return 1;
  }
  const result = validateHandoffArtifact(artifact);
  if (!result.ok) {
    for (const error of result.errors) console.error(error);
    return 1;
  }
  console.log('Valid approved synthetic handoff (v0.1).');
  return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = main(process.argv.slice(2));
}
