import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('the actual promotion guard allows only same-repository develop', () => {
  // Exercise the reviewed workflow shell directly, rather than copying its logic.
  const workflow = readFileSync('.github/workflows/branch-policy.yml', 'utf8');
  const marker = '        run: |\n';
  assert.ok(workflow.includes(marker), 'Promotion guard shell block must exist');
  const script = workflow.slice(workflow.indexOf(marker) + marker.length)
    .split('\n').map((line) => line.slice(10)).join('\n');
  for (const [branch, repository, expected] of [
    ['develop', 'owner/repository', 0],
    ['feature/example', 'owner/repository', 1],
    ['develop', 'fork/repository', 1],
    ['develop; echo unexpected', 'owner/repository', 1],
  ] as const) {
    const result = spawnSync('sh', ['-c', script], {
      encoding: 'utf8', env: {
        ...process.env, HEAD_BRANCH: branch, HEAD_REPOSITORY: repository,
        GITHUB_REPOSITORY: 'owner/repository',
      },
    });
    assert.equal(result.status, expected, result.stderr);
  }
});

test('changing a PR target reruns all target-dependent policies', () => {
  // Without edited events, an earlier develop reporting result could outlive retargeting.
  for (const file of ['security.yml', 'application.yml', 'branch-policy.yml']) {
    const workflow = readFileSync(`.github/workflows/${file}`, 'utf8');
    const prBlock = workflow.split('  pull_request:\n')[1]?.split(/\n  \w/)[0];
    assert.ok(prBlock, `${file} must handle pull requests`);
    assert.match(prBlock, /types: \[[^\]]*\bedited\b[^\]]*\]/, `${file} must rerun on target edits`);
  }
});

test('Dependabot PRs publish their reports while fork PRs stay excluded', () => {
  // A skipped publisher never reports the required security-reporting checks.
  const security = readFileSync('.github/workflows/security.yml', 'utf8');
  const publisher = security.split('\n  publish:\n')[1]?.split('\n    runs-on:')[0];
  assert.ok(publisher, 'Publisher job must exist');
  assert.doesNotMatch(publisher, /github\.actor/);
  assert.match(publisher, /head\.repo\.full_name == github\.repository/);
});

test('protected branch workflows cannot downgrade findings or omit dependency auditing', () => {
  const security = readFileSync('.github/workflows/security.yml', 'utf8');
  assert.match(security, /FINDING_POLICY: enforce/);
  assert.doesNotMatch(security, /--audit-on/);
  assert.match(security, /environment: security-scanning/);
  const application = readFileSync('.github/workflows/application.yml', 'utf8');
  assert.match(application, /run: npm run audit:security/);
  assert.match(application, /run: npm run typecheck/);
});
