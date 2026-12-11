import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'node_modules' && entry.name !== '.next') {
        results.push(...walkFiles(full));
      }
    } else {
      results.push(full);
    }
  }
  return results;
}

describe('Public portfolio isolation', () => {
  it('contains no admin routes or service role key usage', () => {
    const srcDir = path.resolve(process.cwd(), 'src');
    const files = walkFiles(srcDir);
    for (const file of files) {
      if (file.includes('__tests__')) continue;
      const content = fs.readFileSync(file, 'utf8');
      assert.equal(
        content.includes('SUPABASE_SERVICE_ROLE_KEY'),
        false,
        `Service role key must never appear in public app: ${file}`
      );
      assert.equal(
        file.includes(`${path.sep}admin${path.sep}`),
        false,
        `Admin routes must never exist in public app: ${file}`
      );
    }
  });
});
