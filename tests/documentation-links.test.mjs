import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

async function markdownFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await markdownFiles(fullPath));
    else if (entry.isFile() && entry.name.endsWith('.md')) files.push(fullPath);
  }
  return files;
}

test('relative Markdown links point to files or directories in the repository', async () => {
  const errors = [];
  let checked = 0;
  for (const file of await markdownFiles(root)) {
    const content = await readFile(file, 'utf8');
    for (const match of content.matchAll(/\[[^\]]*\]\(([^\s)]+)(?:\s+[^)]*)?\)/g)) {
      const target = match[1].split('#', 1)[0].split('?', 1)[0];
      if (!target || target.startsWith('/') || /^[a-z][a-z\d+.-]*:/i.test(target)) continue;
      let resolved;
      try { resolved = path.resolve(path.dirname(file), decodeURIComponent(target)); }
      catch { errors.push(`${path.relative(root, file)}: invalid encoding`); continue; }
      const relative = path.relative(root, resolved);
      if (relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
        errors.push(`${path.relative(root, file)}: link outside repository: ${target}`);
        continue;
      }
      checked++;
      try { await stat(resolved); }
      catch { errors.push(`${path.relative(root, file)}: missing ${target}`); }
    }
  }
  assert.ok(checked > 0, 'expected at least one relative link');
  assert.deepEqual(errors, []);
});
