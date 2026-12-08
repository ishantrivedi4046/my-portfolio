import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

// Test actual CLI exits so a branch or caller cannot restore the reporting-only bypass.
const CLI_PATH = resolve('scripts/security/check-semgrep.ts');
const SERIOUS_FINDING = {
  errors: [], paths: { scanned: ['src/example.ts'] },
  results: [{ check_id: 'synthetic-high', path: 'src/example.ts', extra: { severity: 'HIGH' } }],
};

test('both branches/default callers enforce every actionable severity and reject reporting bypass', () => {
  const directory = mkdtempSync(join(process.cwd(), '.security-test-'));
  try {
    const reportPath = join(directory, 'report.json');
    const run = (mode?: string) => spawnSync(process.execPath,
      [CLI_PATH, reportPath, 'code', ...(mode ? [mode] : [])], {
        cwd: directory, encoding: 'utf8', env: { ...process.env, GITHUB_STEP_SUMMARY: '' },
      });
    for (const severity of ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL', 'UNKNOWN']) {
      writeFileSync(reportPath, JSON.stringify({ ...SERIOUS_FINDING, results: [{ ...SERIOUS_FINDING.results[0], extra: { severity } }] }));
      assert.equal(run('enforce').status, 1, severity);
      assert.equal(run().status, 1, severity);
    }
    writeFileSync(reportPath, JSON.stringify({ ...SERIOUS_FINDING, results: [] }));
    assert.equal(run().status, 0);
    assert.equal(run('report').status, 1);
    assert.equal(run('invalid-mode').status, 1);
    writeFileSync(reportPath, JSON.stringify({ ...SERIOUS_FINDING, errors: [{ type: 'scan failure' }] }));
    assert.equal(run().status, 1);
    writeFileSync(reportPath, JSON.stringify({ ...SERIOUS_FINDING, paths: { scanned: [] }, results: [] }));
    assert.equal(run().status, 1);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
