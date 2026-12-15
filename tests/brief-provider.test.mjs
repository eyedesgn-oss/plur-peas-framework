import assert from 'node:assert/strict';
import { test } from 'node:test';
import { clarifySyntheticBrief } from '../brief/providers/clarifications.mjs';

const suggestion = { questions: ['Which products go first?'], draftSpecification: 'Render the fixture catalogue.' };
const reply = (value) => Response.json({
  choices: [{ finish_reason: 'stop', message: { content: JSON.stringify(value) } }],
});

test('fixture mode never calls a model or grants approval', async () => {
  const result = await clarifySyntheticBrief({ fetchImpl: () => assert.fail('Unexpected network request') });
  assert.equal(result.approval, 'pending');
  assert.equal(result.reviewRequired, true);
  assert.ok(result.questions.length);
});

test('OpenAI transport uses the exact host and forwards only the synthetic brief', async () => {
  const result = await clarifySyntheticBrief({
    provider: 'openai', env: { OPENAI_MODEL: 'test-model', OPENAI_API_KEY: '<fixture-token>' },
    fetchImpl: async (url, opts) => {
      assert.equal(url, 'https://api.openai.com/v1/chat/completions');
      assert.equal(opts.redirect, 'error');
      assert.equal(opts.headers.Authorization, 'Bearer <fixture-token>');
      assert.equal(JSON.parse(JSON.parse(opts.body).messages[1].content).requirements.catalogue.source, 'synthetic fixture');
      return reply(suggestion);
    },
  });
  assert.deepEqual(result, { provider: 'openai', reviewRequired: true, approval: 'pending', ...suggestion });
});

test('local transport is loopback-only and receives no hosted credentials', async () => {
  await clarifySyntheticBrief({
    provider: 'local', env: { LOCAL_LLM_MODEL: 'test-local', LOCAL_LLM_PORT: '8080', OPENAI_API_KEY: '<fixture-token>' },
    fetchImpl: async (url, opts) => {
      assert.equal(url, 'http://127.0.0.1:8080/v1/chat/completions');
      assert.equal(opts.headers.Authorization, undefined);
      return reply(suggestion);
    },
  });
});

test('invalid input or attempted provider approval fails closed', async () => {
  await assert.rejects(clarifySyntheticBrief({ provider: 'local', env: { LOCAL_LLM_MODEL: 'test-local', LOCAL_LLM_PORT: 'x:123' }, fetchImpl: () => assert.fail() }), /port/);
  await assert.rejects(clarifySyntheticBrief({
    provider: 'local', env: { LOCAL_LLM_MODEL: 'test-local' },
    fetchImpl: async () => reply({ ...suggestion, approval: 'approved' }),
  }), /invalid shape/i);
});
