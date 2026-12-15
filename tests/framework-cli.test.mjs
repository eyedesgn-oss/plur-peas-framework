import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, unlinkSync, rmdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const cli = fileURLToPath(new URL('../bin/framework.mjs', import.meta.url));
const run = (...args) => spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8' });

test('site command accepts only an approved read-only catalogue artifact', () => {
  const temp = mkdtempSync(join(tmpdir(), 'site-synthetic-test-'));
  const artifact = join(temp, 'brief.json');
  try {
    for (const [options, expected, message] of [
      [['--no-enquiry'], 0, 'matches'],
      [['--no-enquiry', '--pending'], 1, 'approved'],
      [['--no-enquiry', '--checkout'], 1, 'does not implement'],
      [[], 1, 'does not implement'],
    ]) {
      const fixture = run('brief', ...options);
      assert.equal(fixture.status, 0, fixture.stderr);
      writeFileSync(artifact, fixture.stdout);
      const result = run('site', artifact, '--check');
      assert.equal(result.status, expected);
      assert.ok((result.stdout + result.stderr).includes(message));
    }
  } finally { unlinkSync(artifact); rmdirSync(temp); }
});
