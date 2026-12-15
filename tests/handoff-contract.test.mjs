import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, rmdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { prepareCatalogueBrief } from '../brief/catalogue-example.mjs';
import { validateHandoffArtifact } from '../brief/contracts/validate.mjs';

const cli = fileURLToPath(new URL('../brief/contracts/validate.mjs', import.meta.url));
const example = fileURLToPath(new URL('../examples/dynamic-brief.mjs', import.meta.url));

const prepare = (approved = true, checkout = 'no', enquiry = 'yes', delivery = 'pickup') =>
  prepareCatalogueBrief({
    goal: 'browse-products', catalogueSource: 'fixture', enquiry, checkout,
    payment: 'demo-provider', delivery,
  }, approved);

test('validates every supported feature combination and both demo delivery options', () => {
  for (const checkout of ['yes', 'no']) {
    for (const enquiry of ['yes', 'no']) {
      for (const delivery of ['pickup', 'shipping']) {
        assert.deepEqual(validateHandoffArtifact(prepare(true, checkout, enquiry, delivery)), { ok: true, errors: [] });
      }
    }
  }
});

test('rejects pending approval and fake embedded approval markers', () => {
  const draft = prepare(false);
  assert.match(validateHandoffArtifact(draft).errors.join(' '), /pending; approved handoff required/);
  draft.handoff = prepare().handoff;
  assert.equal(validateHandoffArtifact(draft).ok, false);
  draft.brief.approval = true;
  assert.equal(validateHandoffArtifact(draft).ok, false);
});

test('rejects malformed, version-mismatched, stale or injected data', () => {
  const mutations = [
    value => { value.brief.schemaVersion = '9.0'; },
    value => { value.brief.questionSetVersion = '9.0'; },
    value => { value.meta = { approved: true }; },
    value => { value.brief.requirements.catalogue.collections.push('unexpected'); },
    value => { value.brief.requirements.checkout = { payment: 'demo-provider', delivery: 'pickup' }; },
    value => { value.brief.features.checkout = true; },
    value => { value.activeQuestions.push('payment', 'delivery'); },
    value => { delete value.brief.requirements.enquiryForm; },
    value => { value.brief.features.enquiryForm = false; },
    value => { value.handoff.task = 'outside the example'; },
    value => { value.handoff.acceptanceCriteria.push('outside the example'); },
    value => { value.handoff.acceptanceCriteria[2] = prepare(true, 'yes').handoff.acceptanceCriteria[2]; },
    value => { Object.defineProperty(value.brief, '__proto__', { enumerable: true, value: true }); },
    value => { value.errors = ['payment']; },
  ];
  for (const mutate of mutations) {
    const artifact = prepare();
    mutate(artifact);
    assert.equal(validateHandoffArtifact(artifact).ok, false, mutate.toString());
  }
  for (const artifact of [undefined, null, [], {}, { brief: null, handoff: null }]) {
    assert.equal(validateHandoffArtifact(artifact).ok, false);
  }
});

test('CLI validates actual generator output and never echoes rejected material', () => {
  const dir = mkdtempSync(join(tmpdir(), 'handoff-test-'));
  const path = join(dir, 'artifact.json');
  const validate = (...args) => spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8' });
  try {
    for (const opts of [[], ['--checkout']]) {
      writeFileSync(path, execFileSync(process.execPath, [example, ...opts]));
      const valid = validate(path);
      assert.equal(valid.status, 0, valid.stderr);
      assert.match(valid.stdout, /Valid approved synthetic handoff/);
    }

    writeFileSync(path, execFileSync(process.execPath, [example, '--pending']));
    const pending = validate(path);
    assert.equal(pending.status, 1);
    assert.match(pending.stderr, /pending; approved handoff required/);
    assert.equal(pending.stdout, '');

    const marker = 'DO NOT ECHO TEST PAYLOAD';
    writeFileSync(path, marker);
    const malformed = validate(path);
    assert.equal(malformed.status, 1);
    assert.equal(malformed.stderr.includes(marker), false);
    assert.equal(malformed.stdout, '');

    const injected = prepare();
    injected[marker] = marker;
    writeFileSync(path, JSON.stringify(injected));
    const rejected = validate(path);
    assert.equal(rejected.status, 1);
    assert.equal(rejected.stderr.includes(marker), false);

    // The second equivalent spelling must not override an earlier approval.
    const duplicate = JSON.stringify(prepare()).replace('"approval":"approved"', '"approval":"pending","\\u0061pproval":"approved"');
    writeFileSync(path, duplicate);
    assert.equal(validate(path).status, 1);

    writeFileSync(path, Buffer.alloc(17 * 1024));
    assert.equal(validate(path).status, 1);
    assert.equal(validate(dir).status, 1);
    assert.equal(validate().status, 2);
    assert.equal(validate(path, '--unknown').status, 2);
  } finally {
    rmSync(path, { force: true });
    rmdirSync(dir);
  }
});
