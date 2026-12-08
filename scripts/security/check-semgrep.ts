import { appendFileSync, readFileSync } from 'node:fs';
import { parseSemgrep } from './semgrep-policy.ts';

// These positional arguments are supplied by the reviewed workflow, never PR text.
const REPORT = process.argv[2];
const PRODUCT = process.argv[3];
// The remediation rollout is complete: no branch may downgrade vulnerability findings.
const FINDING_POLICY = process.argv[4] ?? 'enforce';

try {
  if (!REPORT || !['code', 'dependencies'].includes(PRODUCT)) throw new Error('Expected a report path and code/dependencies product');
  if (FINDING_POLICY !== 'enforce') throw new Error('Only enforce finding policy is supported');
  // A rollout mode never skips report validation or lockfile coverage.
  // No baseline loader: every actionable source/dependency finding blocks both protected branches.
  const rawReport: unknown = JSON.parse(readFileSync(REPORT, 'utf8'));
  const findings = parseSemgrep(rawReport, PRODUCT as 'code' | 'dependencies');
  // Log only engine metadata so the owner can verify cross-file usage without raw source output.
  if (PRODUCT === 'code' && typeof rawReport === 'object' && rawReport !== null
      && 'interfile_languages_used' in rawReport) {
    console.log(`Cross-file languages used: ${JSON.stringify(rawReport.interfile_languages_used)}`);
  }
  const blocking = findings;
  // Findings remain in logs and SARIF even when their gate fails.
  for (const finding of blocking) console.error(`SECURITY_FINDING ${JSON.stringify(finding)}`);
  if (process.env.GITHUB_STEP_SUMMARY) {
    appendFileSync(process.env.GITHUB_STEP_SUMMARY,
      `## Semgrep ${PRODUCT}\n\nPolicy: ${FINDING_POLICY}. Actionable findings: ${findings.length}; would block in strict mode: ${blocking.length}.\n\n`
      + '| Severity | Dependency | Advisory | Reachable |\n| --- | --- | --- | --- |\n'
      + findings.map((finding) => `| ${finding.severity} | ${finding.dependency.replaceAll('|', '/')} | ${finding.advisory.replaceAll('|', '/')} | ${finding.reachable} |`).join('\n') + '\n');
  }
  if (blocking.length > 0) process.exitCode = 1;
  else console.log(`Semgrep ${PRODUCT} policy passed; no actionable security findings`);
} catch (error: unknown) {
  // Missing/authentication/error/incomplete coverage failures are never downgraded.
  console.error(error instanceof Error ? error.message : 'Semgrep policy failed');
  process.exitCode = 1;
}
