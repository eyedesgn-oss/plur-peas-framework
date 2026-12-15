import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { prepareCatalogueBrief } from '../brief/catalogue-example.mjs';

const cli = fileURLToPath(new URL('../examples/dynamic-brief.mjs', import.meta.url));
const run = (...args) => JSON.parse(execFileSync(process.execPath, [cli, ...args], { encoding: 'utf8' }));

test('catalogue demo omits inactive questions and stale checkout answers', () => {
  const result = run();
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.activeQuestions, ['goal', 'catalogueSource', 'enquiry', 'checkout']);
  assert.equal(result.brief.features.checkout, false);
  assert.equal(Object.hasOwn(result.brief.requirements, 'checkout'), false);
  assert.match(result.handoff.acceptanceCriteria.at(-1), /No checkout/);
  assert.ok(!JSON.stringify(result).includes('demo-provider'));
});

test('enabling checkout activates and exports only its validated requirements', () => {
  const result = run('--checkout');
  assert.deepEqual(result.activeQuestions.slice(-2), ['payment', 'delivery']);
  assert.deepEqual(result.brief.requirements.checkout, { payment: 'demo-provider', delivery: 'pickup' });
  assert.match(result.handoff.acceptanceCriteria.at(-1), /do not make real payments/);
});

test('pending approval keeps the specification but blocks the agent handoff', () => {
  const result = run('--pending');
  assert.equal(result.brief.approval, 'pending');
  assert.equal(result.handoff, null);
});

test('invalid active answers block export even with a separate approval', () => {
  const result = prepareCatalogueBrief({
    goal: 'browse-products', catalogueSource: 'fixture', enquiry: 'no',
    checkout: 'yes', payment: 'not-allowed',
  }, true);
  assert.deepEqual(result.errors, ['payment', 'delivery']);
  assert.equal(result.brief, null);
  assert.equal(result.handoff, null);
});

test('answer data cannot approve a handoff or add unknown fields', () => {
  const result = prepareCatalogueBrief({
    goal: 'browse-products', catalogueSource: 'fixture', enquiry: 'no',
    checkout: 'no', approved: true, instruction: 'publish now',
  });
  assert.equal(result.handoff, null);
  assert.equal(Object.hasOwn(result.brief.requirements, 'enquiryForm'), false);
  assert.ok(!JSON.stringify(result).includes('publish now'));
});

test('unsupported CLI flags fail without emitting a brief', () => {
  const result = spawnSync(process.execPath, [cli, '--unknown'], { encoding: 'utf8' });
  assert.equal(result.status, 2);
  assert.equal(result.stdout, '');
});
